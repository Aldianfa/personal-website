import { useEffect, useState } from 'react'
import {
  ABOUT_TABLES,
  cleanCommaList,
  cleanStringList,
  createAdminAboutItem,
  deleteAdminAboutItem,
  getAdminAboutItems,
  patchAdminAboutItem,
  pruneTranslations,
  reorderAdminAboutItems,
  updateAdminAboutItem,
} from '../../lib/aboutAdminQueries'
import { useAdminToast } from '../../components/admin/adminContexts'
import ConfirmModal from '../../components/admin/ConfirmModal'

const EMPTY_FORM = {
  organization: '',
  role: '',
  period: '',
  location: '',
  description: '',
  highlightsText: '',
  skillsText: '',
  id_organization: '',
  id_role: '',
  id_period: '',
  id_location: '',
  id_description: '',
  id_highlightsText: '',
  is_published: true,
}

const inputBase =
  'w-full rounded-xl border border-black/10 bg-surface/40 px-3.5 py-2 text-sm text-ink outline-none transition placeholder:text-muted/65 focus:border-accent focus:bg-paper focus:ring-2 focus:ring-accent/15'
const labelBase = 'mb-1 block text-xs font-semibold uppercase tracking-wider text-muted'

function hasIdTranslation(item) {
  const idObj = item?.translations?.id
  if (!idObj) return false
  return Object.values(idObj).some((v) =>
    Array.isArray(v) ? v.length > 0 : Boolean(String(v || '').trim())
  )
}

export default function AdminAboutOrganizations() {
  const { pushToast } = useAdminToast()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  const [editingId, setEditingId] = useState(null)
  const [contentLang, setContentLang] = useState('en')
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [reordering, setReordering] = useState(false)
  const [busyId, setBusyId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const prev = document.title
    document.title = 'Organizations | Studio CMS'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    let active = true
    getAdminAboutItems(ABOUT_TABLES.organizations)
      .then((data) => {
        if (active) setItems(data)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load organizational roles.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [attempt])

  const retryLoad = () => {
    setLoading(true)
    setError('')
    setAttempt((v) => v + 1)
  }

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setContentLang('en')
  }

  const startEdit = (item) => {
    const idTrans = item.translations?.id || {}
    setEditingId(item.id)
    setContentLang('en')
    setForm({
      organization: item.organization || '',
      role: item.role || '',
      period: item.period || '',
      location: item.location || '',
      description: item.description || '',
      highlightsText: Array.isArray(item.highlights) ? item.highlights.join('\n') : '',
      skillsText: Array.isArray(item.skills) ? item.skills.join(', ') : '',
      id_organization: idTrans.organization || '',
      id_role: idTrans.role || '',
      id_period: idTrans.period || '',
      id_location: idTrans.location || '',
      id_description: idTrans.description || '',
      id_highlightsText: Array.isArray(idTrans.highlights) ? idTrans.highlights.join('\n') : '',
      is_published: Boolean(item.is_published),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.organization.trim() || !form.role.trim()) {
      pushToast('Organization and Role (English) are required.', 'error')
      return
    }

    const payload = {
      organization: form.organization.trim(),
      role: form.role.trim(),
      period: form.period.trim() || null,
      location: form.location.trim() || null,
      description: form.description.trim() || null,
      highlights: cleanStringList(form.highlightsText),
      skills: cleanCommaList(form.skillsText),
      translations: pruneTranslations(
        {
          id: {
            organization: form.id_organization,
            role: form.id_role,
            period: form.id_period,
            location: form.id_location,
            description: form.id_description,
            highlights: form.id_highlightsText,
          },
        },
        ['organization', 'role', 'period', 'location', 'description'],
        ['highlights']
      ),
      is_published: Boolean(form.is_published),
      sort_order: editingId
        ? items.find((item) => item.id === editingId)?.sort_order ?? items.length
        : items.length,
    }

    setSaving(true)
    try {
      if (editingId) {
        const updated = await updateAdminAboutItem(ABOUT_TABLES.organizations, editingId, payload)
        setItems((prev) => prev.map((row) => (row.id === editingId ? updated : row)))
        pushToast(`Updated "${updated.organization}".`)
        resetForm()
      } else {
        const created = await createAdminAboutItem(ABOUT_TABLES.organizations, payload)
        setItems((prev) => [...prev, created])
        pushToast(`Added "${created.organization}".`)
        resetForm()
      }
    } catch (err) {
      pushToast(err.message || 'Could not save organizational role.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublished = async (item) => {
    setBusyId(item.id)
    try {
      const updated = await patchAdminAboutItem(ABOUT_TABLES.organizations, item.id, {
        is_published: !item.is_published,
      })
      setItems((prev) => prev.map((row) => (row.id === item.id ? updated : row)))
      pushToast(updated.is_published ? 'Published on /about.' : 'Moved to draft.')
    } catch (err) {
      pushToast(err.message || 'Could not update status.', 'error')
    } finally {
      setBusyId(null)
    }
  }

  const handleMove = async (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= items.length || reordering) return
    const nextList = [...items]
    const [moved] = nextList.splice(index, 1)
    nextList.splice(target, 0, moved)
    const normalized = nextList.map((row, idx) => ({ ...row, sort_order: idx }))
    const prev = items
    setItems(normalized)
    setReordering(true)
    try {
      await reorderAdminAboutItems(ABOUT_TABLES.organizations, nextList)
      pushToast('Order saved.')
    } catch (err) {
      setItems(prev)
      pushToast(err.message || 'Could not save order.', 'error')
    } finally {
      setReordering(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteAdminAboutItem(ABOUT_TABLES.organizations, deleteTarget.id)
      setItems((prev) => prev.filter((row) => row.id !== deleteTarget.id))
      if (editingId === deleteTarget.id) resetForm()
      pushToast(`Deleted "${deleteTarget.organization}".`)
      setDeleteTarget(null)
    } catch (err) {
      pushToast(err.message || 'Could not delete organizational role.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">About Page</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Organizations</h1>
        <p className="mt-1 text-sm text-muted">
          Manage leadership roles, communities, and communication impact displayed on{' '}
          <code className="rounded bg-black/[0.05] px-1.5 py-0.5 text-xs text-ink">/about</code>.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="min-w-0 self-start rounded-3xl border border-black/[0.06] bg-paper p-5 sm:p-6 lg:sticky lg:top-6"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-ink">
              {editingId ? 'Edit Organization' : 'Add Organization'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="cursor-pointer text-xs font-medium text-muted hover:text-ink"
              >
                Cancel
              </button>
            )}
          </div>

          {/* EN / ID switcher */}
          <div className="mt-3 flex items-center justify-between rounded-xl border border-black/[0.06] bg-surface/60 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setContentLang('en')}
              className={`flex-1 cursor-pointer rounded-lg py-1.5 transition ${
                contentLang === 'en' ? 'bg-ink text-white' : 'text-muted hover:text-ink'
              }`}
            >
              English (EN)
            </button>
            <button
              type="button"
              onClick={() => setContentLang('id')}
              className={`flex-1 cursor-pointer rounded-lg py-1.5 transition ${
                contentLang === 'id' ? 'bg-ink text-white' : 'text-muted hover:text-ink'
              }`}
            >
              Indonesia (ID)
            </button>
          </div>

          <div className="mt-4 space-y-3.5">
            {contentLang === 'en' ? (
              <>
                <div>
                  <label htmlFor="org-name" className={labelBase}>Organization *</label>
                  <input
                    id="org-name"
                    type="text"
                    required
                    value={form.organization}
                    onChange={(e) => updateField('organization', e.target.value)}
                    placeholder="e.g. HMPS Encoder / GDSC Maliki"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="org-role" className={labelBase}>Role / Position *</label>
                  <input
                    id="org-role"
                    type="text"
                    required
                    value={form.role}
                    onChange={(e) => updateField('role', e.target.value)}
                    placeholder="e.g. Vice Chairman"
                    className={inputBase}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="org-period" className={labelBase}>Period</label>
                    <input
                      id="org-period"
                      type="text"
                      value={form.period}
                      onChange={(e) => updateField('period', e.target.value)}
                      placeholder="Jul 2022 — Dec 2022"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="org-location" className={labelBase}>Institution / Location</label>
                    <input
                      id="org-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      placeholder="UIN Malang"
                      className={inputBase}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="org-desc" className={labelBase}>Summary</label>
                  <textarea
                    id="org-desc"
                    rows={3}
                    value={form.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Overview of leadership scope and focus..."
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="org-highlights" className={labelBase}>
                    Leadership Highlights (1 per line)
                  </label>
                  <textarea
                    id="org-highlights"
                    rows={4}
                    value={form.highlightsText}
                    onChange={(e) => updateField('highlightsText', e.target.value)}
                    placeholder="Managed 7 divisions with 60 members&#10;Organized 15+ IT workshops..."
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="org-skills" className={labelBase}>
                    Skills / Tags (comma-separated)
                  </label>
                  <input
                    id="org-skills"
                    type="text"
                    value={form.skillsText}
                    onChange={(e) => updateField('skillsText', e.target.value)}
                    placeholder="Leadership, Partnership, Public Relations"
                    className={inputBase}
                  />
                </div>
              </>
            ) : (
              <>
                <p className="text-[11px] text-muted">
                  Optional Indonesian translation. Blank fields automatically fall back to English.
                </p>
                <div>
                  <label htmlFor="org-id-name" className={labelBase}>Organization (ID)</label>
                  <input
                    id="org-id-name"
                    type="text"
                    value={form.id_organization}
                    onChange={(e) => updateField('id_organization', e.target.value)}
                    placeholder={form.organization || 'Nama organisasi...'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="org-id-role" className={labelBase}>Role (ID)</label>
                  <input
                    id="org-id-role"
                    type="text"
                    value={form.id_role}
                    onChange={(e) => updateField('id_role', e.target.value)}
                    placeholder={form.role || 'Jabatan / peran...'}
                    className={inputBase}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="org-id-period" className={labelBase}>Period (ID)</label>
                    <input
                      id="org-id-period"
                      type="text"
                      value={form.id_period}
                      onChange={(e) => updateField('id_period', e.target.value)}
                      placeholder={form.period || 'Jul 2022 — Des 2022'}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="org-id-location" className={labelBase}>Location (ID)</label>
                    <input
                      id="org-id-location"
                      type="text"
                      value={form.id_location}
                      onChange={(e) => updateField('id_location', e.target.value)}
                      placeholder={form.location || 'Lokasi / kampus...'}
                      className={inputBase}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="org-id-desc" className={labelBase}>Summary (ID)</label>
                  <textarea
                    id="org-id-desc"
                    rows={3}
                    value={form.id_description}
                    onChange={(e) => updateField('id_description', e.target.value)}
                    placeholder={form.description || 'Ringkasan peran organisasi...'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="org-id-highlights" className={labelBase}>
                    Leadership Highlights (ID · 1 per line)
                  </label>
                  <textarea
                    id="org-id-highlights"
                    rows={4}
                    value={form.id_highlightsText}
                    onChange={(e) => updateField('id_highlightsText', e.target.value)}
                    placeholder={form.highlightsText || 'Satu pencapaian per baris...'}
                    className={inputBase}
                  />
                </div>
              </>
            )}

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-black/[0.06] bg-surface/50 px-3.5 py-2.5">
              <span className="text-xs font-medium text-ink">Published on /about</span>
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => updateField('is_published', e.target.checked)}
                className="h-4 w-4 accent-accent"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-5 w-full cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent/90 disabled:opacity-60"
          >
            {saving ? 'Saving...' : editingId ? 'Update Organization' : 'Add Organization'}
          </button>
        </form>

        {/* List */}
        <div className="min-w-0 space-y-3">
          {loading ? (
            [0, 1, 2].map((i) => <div key={i} className="h-32 animate-pulse rounded-3xl bg-paper" />)
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6">
              <p className="text-sm font-semibold text-red-900">Could not load organizations</p>
              <p className="mt-1 text-sm text-red-800/85">{error}</p>
              <button
                type="button"
                onClick={retryLoad}
                className="mt-4 cursor-pointer rounded-full bg-red-700 px-4 py-1.5 text-xs font-semibold text-white"
              >
                Try again
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-black/15 bg-paper px-6 py-14 text-center">
              <p className="text-sm font-semibold text-ink">No organizational roles yet</p>
              <p className="mt-1 text-xs text-muted">
                Add your first leadership or community role using the form on the left.
              </p>
            </div>
          ) : (
            items.map((item, index) => (
              <article
                key={item.id}
                className={`overflow-hidden rounded-3xl border bg-paper transition ${
                  editingId === item.id ? 'border-accent/40' : 'border-black/[0.06]'
                }`}
              >
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-ink">{item.organization}</h3>
                        {hasIdTranslation(item) && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            EN + ID
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-accent">{item.role}</p>
                      {item.location && (
                        <p className="mt-0.5 text-[11px] text-muted">{item.location}</p>
                      )}
                    </div>
                    {item.period && (
                      <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-medium text-muted">
                        {item.period}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.description}</p>
                  )}

                  {Array.isArray(item.highlights) && item.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1 text-xs text-muted">
                      {item.highlights.slice(0, 3).map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{hl}</span>
                        </li>
                      ))}
                      {item.highlights.length > 3 && (
                        <li className="text-[11px] italic">
                          +{item.highlights.length - 3} more highlight(s)
                        </li>
                      )}
                    </ul>
                  )}

                  {Array.isArray(item.skills) && item.skills.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-black/[0.06] bg-surface/70 px-2 py-0.5 text-[11px] text-ink/75"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.05] bg-surface/40 px-4 py-2.5 sm:px-5">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-full border border-black/[0.08] bg-paper p-0.5">
                      <button
                        type="button"
                        disabled={index === 0 || reordering}
                        onClick={() => handleMove(index, -1)}
                        className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 hover:bg-surface disabled:opacity-30"
                        aria-label={`Move ${item.organization} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === items.length - 1 || reordering}
                        onClick={() => handleMove(index, 1)}
                        className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 hover:bg-surface disabled:opacity-30"
                        aria-label={`Move ${item.organization} down`}
                      >
                        ↓
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleTogglePublished(item)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                        item.is_published
                          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                          : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                      }`}
                    >
                      {item.is_published ? 'Published' : 'Draft'}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="cursor-pointer rounded-full bg-ink px-3.5 py-1 text-xs font-semibold text-white hover:bg-ink/85"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.organization}"?`}
        description="This permanently removes this organizational entry from your About page."
        confirmLabel="Delete organization"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
