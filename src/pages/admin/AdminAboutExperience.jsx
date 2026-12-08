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
  company: '',
  role: '',
  period: '',
  description: '',
  achievementsText: '',
  skillsText: '',
  id_company: '',
  id_role: '',
  id_period: '',
  id_description: '',
  id_achievementsText: '',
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

export default function AdminAboutExperience() {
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
    document.title = 'Work Experience | Studio CMS'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    let active = true
    getAdminAboutItems(ABOUT_TABLES.experiences)
      .then((data) => {
        if (active) setItems(data)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load work experiences.')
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
      company: item.company || '',
      role: item.role || '',
      period: item.period || '',
      description: item.description || '',
      achievementsText: Array.isArray(item.achievements) ? item.achievements.join('\n') : '',
      skillsText: Array.isArray(item.skills) ? item.skills.join(', ') : '',
      id_company: idTrans.company || '',
      id_role: idTrans.role || '',
      id_period: idTrans.period || '',
      id_description: idTrans.description || '',
      id_achievementsText: Array.isArray(idTrans.achievements)
        ? idTrans.achievements.join('\n')
        : '',
      is_published: Boolean(item.is_published),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.company.trim() || !form.role.trim()) {
      pushToast('Company and Role (English) are required.', 'error')
      return
    }

    const payload = {
      company: form.company.trim(),
      role: form.role.trim(),
      period: form.period.trim() || null,
      description: form.description.trim() || null,
      achievements: cleanStringList(form.achievementsText),
      skills: cleanCommaList(form.skillsText),
      translations: pruneTranslations(
        {
          id: {
            company: form.id_company,
            role: form.id_role,
            period: form.id_period,
            description: form.id_description,
            achievements: form.id_achievementsText,
          },
        },
        ['company', 'role', 'period', 'description'],
        ['achievements']
      ),
      is_published: Boolean(form.is_published),
      sort_order: editingId
        ? items.find((item) => item.id === editingId)?.sort_order ?? items.length
        : items.length,
    }

    setSaving(true)
    try {
      if (editingId) {
        const updated = await updateAdminAboutItem(ABOUT_TABLES.experiences, editingId, payload)
        setItems((prev) => prev.map((row) => (row.id === editingId ? updated : row)))
        pushToast(`Updated "${updated.company}".`)
        resetForm()
      } else {
        const created = await createAdminAboutItem(ABOUT_TABLES.experiences, payload)
        setItems((prev) => [...prev, created])
        pushToast(`Added "${created.company}".`)
        resetForm()
      }
    } catch (err) {
      pushToast(err.message || 'Could not save experience.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublished = async (item) => {
    setBusyId(item.id)
    try {
      const updated = await patchAdminAboutItem(ABOUT_TABLES.experiences, item.id, {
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
      await reorderAdminAboutItems(ABOUT_TABLES.experiences, nextList)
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
      await deleteAdminAboutItem(ABOUT_TABLES.experiences, deleteTarget.id)
      setItems((prev) => prev.filter((row) => row.id !== deleteTarget.id))
      if (editingId === deleteTarget.id) resetForm()
      pushToast(`Deleted "${deleteTarget.company}".`)
      setDeleteTarget(null)
    } catch (err) {
      pushToast(err.message || 'Could not delete experience.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">About Page</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Work Experience</h1>
        <p className="mt-1 text-sm text-muted">
          Manage career roles, achievements, and skills displayed on{' '}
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
              {editingId ? 'Edit Experience' : 'Add Experience'}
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
                  <label htmlFor="exp-company" className={labelBase}>Company *</label>
                  <input
                    id="exp-company"
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => updateField('company', e.target.value)}
                    placeholder="e.g. Medicare Health Systems"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-role" className={labelBase}>Role *</label>
                  <input
                    id="exp-role"
                    type="text"
                    required
                    value={form.role}
                    onChange={(e) => updateField('role', e.target.value)}
                    placeholder="e.g. Full-Stack Developer"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-period" className={labelBase}>Period</label>
                  <input
                    id="exp-period"
                    type="text"
                    value={form.period}
                    onChange={(e) => updateField('period', e.target.value)}
                    placeholder="e.g. 2024 — Present"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-desc" className={labelBase}>Description</label>
                  <textarea
                    id="exp-desc"
                    rows={3}
                    value={form.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Summary of responsibilities..."
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-ach" className={labelBase}>Achievements (1 per line)</label>
                  <textarea
                    id="exp-ach"
                    rows={4}
                    value={form.achievementsText}
                    onChange={(e) => updateField('achievementsText', e.target.value)}
                    placeholder="Developed 12+ clinical modules&#10;Optimized relational queries..."
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-skills" className={labelBase}>Skills (comma-separated)</label>
                  <input
                    id="exp-skills"
                    type="text"
                    value={form.skillsText}
                    onChange={(e) => updateField('skillsText', e.target.value)}
                    placeholder="Laravel, Filament, PHP, PostgreSQL"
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
                  <label htmlFor="exp-id-company" className={labelBase}>Company (ID)</label>
                  <input
                    id="exp-id-company"
                    type="text"
                    value={form.id_company}
                    onChange={(e) => updateField('id_company', e.target.value)}
                    placeholder={form.company || 'Nama perusahaan...'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-id-role" className={labelBase}>Role (ID)</label>
                  <input
                    id="exp-id-role"
                    type="text"
                    value={form.id_role}
                    onChange={(e) => updateField('id_role', e.target.value)}
                    placeholder={form.role || 'Jabatan / peran...'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-id-period" className={labelBase}>Period (ID)</label>
                  <input
                    id="exp-id-period"
                    type="text"
                    value={form.id_period}
                    onChange={(e) => updateField('id_period', e.target.value)}
                    placeholder={form.period || 'mis. 2024 — Sekarang'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-id-desc" className={labelBase}>Description (ID)</label>
                  <textarea
                    id="exp-id-desc"
                    rows={3}
                    value={form.id_description}
                    onChange={(e) => updateField('id_description', e.target.value)}
                    placeholder={form.description || 'Ringkasan tanggung jawab...'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="exp-id-ach" className={labelBase}>Achievements (ID · 1 per line)</label>
                  <textarea
                    id="exp-id-ach"
                    rows={4}
                    value={form.id_achievementsText}
                    onChange={(e) => updateField('id_achievementsText', e.target.value)}
                    placeholder={form.achievementsText || 'Satu pencapaian per baris...'}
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
            {saving ? 'Saving...' : editingId ? 'Update Experience' : 'Add Experience'}
          </button>
        </form>

        {/* List */}
        <div className="min-w-0 space-y-3">
          {loading ? (
            [0, 1, 2].map((i) => <div key={i} className="h-32 animate-pulse rounded-3xl bg-paper" />)
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6">
              <p className="text-sm font-semibold text-red-900">Could not load experiences</p>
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
              <p className="text-sm font-semibold text-ink">No work experience entries yet</p>
              <p className="mt-1 text-xs text-muted">Add your first role using the form on the left.</p>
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
                        <h3 className="text-base font-semibold text-ink">{item.company}</h3>
                        {hasIdTranslation(item) && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            EN + ID
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold text-accent">{item.role}</p>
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

                  {Array.isArray(item.achievements) && item.achievements.length > 0 && (
                    <ul className="mt-3 space-y-1 text-xs text-muted">
                      {item.achievements.slice(0, 3).map((ach, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{ach}</span>
                        </li>
                      ))}
                      {item.achievements.length > 3 && (
                        <li className="text-[11px] italic">
                          +{item.achievements.length - 3} more achievement(s)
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
                        aria-label={`Move ${item.company} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === items.length - 1 || reordering}
                        onClick={() => handleMove(index, 1)}
                        className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 hover:bg-surface disabled:opacity-30"
                        aria-label={`Move ${item.company} down`}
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
        title={`Delete "${deleteTarget?.company}"?`}
        description="This permanently removes this work experience entry from your About page."
        confirmLabel="Delete experience"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
