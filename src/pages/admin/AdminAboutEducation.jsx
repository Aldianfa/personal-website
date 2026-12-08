import { useEffect, useState } from 'react'
import {
  ABOUT_TABLES,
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
  institution: '',
  degree: '',
  period: '',
  location: '',
  description: '',
  modulesText: '',
  id_institution: '',
  id_degree: '',
  id_period: '',
  id_location: '',
  id_description: '',
  id_modulesText: '',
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

export default function AdminAboutEducation() {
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
    document.title = 'Education | Studio CMS'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    let active = true
    getAdminAboutItems(ABOUT_TABLES.education)
      .then((data) => {
        if (active) setItems(data)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load education entries.')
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
      institution: item.institution || '',
      degree: item.degree || '',
      period: item.period || '',
      location: item.location || '',
      description: item.description || '',
      modulesText: Array.isArray(item.modules) ? item.modules.join('\n') : '',
      id_institution: idTrans.institution || '',
      id_degree: idTrans.degree || '',
      id_period: idTrans.period || '',
      id_location: idTrans.location || '',
      id_description: idTrans.description || '',
      id_modulesText: Array.isArray(idTrans.modules) ? idTrans.modules.join('\n') : '',
      is_published: Boolean(item.is_published),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.institution.trim() || !form.degree.trim()) {
      pushToast('Institution and Degree (English) are required.', 'error')
      return
    }

    const payload = {
      institution: form.institution.trim(),
      degree: form.degree.trim(),
      period: form.period.trim() || null,
      location: form.location.trim() || null,
      description: form.description.trim() || null,
      modules: cleanStringList(form.modulesText),
      translations: pruneTranslations(
        {
          id: {
            institution: form.id_institution,
            degree: form.id_degree,
            period: form.id_period,
            location: form.id_location,
            description: form.id_description,
            modules: form.id_modulesText,
          },
        },
        ['institution', 'degree', 'period', 'location', 'description'],
        ['modules']
      ),
      is_published: Boolean(form.is_published),
      sort_order: editingId
        ? items.find((item) => item.id === editingId)?.sort_order ?? items.length
        : items.length,
    }

    setSaving(true)
    try {
      if (editingId) {
        const updated = await updateAdminAboutItem(ABOUT_TABLES.education, editingId, payload)
        setItems((prev) => prev.map((row) => (row.id === editingId ? updated : row)))
        pushToast(`Updated "${updated.degree}".`)
        resetForm()
      } else {
        const created = await createAdminAboutItem(ABOUT_TABLES.education, payload)
        setItems((prev) => [...prev, created])
        pushToast(`Added "${created.degree}".`)
        resetForm()
      }
    } catch (err) {
      pushToast(err.message || 'Could not save education entry.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublished = async (item) => {
    setBusyId(item.id)
    try {
      const updated = await patchAdminAboutItem(ABOUT_TABLES.education, item.id, {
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
      await reorderAdminAboutItems(ABOUT_TABLES.education, nextList)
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
      await deleteAdminAboutItem(ABOUT_TABLES.education, deleteTarget.id)
      setItems((prev) => prev.filter((row) => row.id !== deleteTarget.id))
      if (editingId === deleteTarget.id) resetForm()
      pushToast(`Deleted "${deleteTarget.degree}".`)
      setDeleteTarget(null)
    } catch (err) {
      pushToast(err.message || 'Could not delete education entry.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">About Page</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Education</h1>
        <p className="mt-1 text-sm text-muted">
          Manage academic degrees, institutions, and focus modules shown on{' '}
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
              {editingId ? 'Edit Education' : 'Add Education'}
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
                  <label htmlFor="edu-degree" className={labelBase}>Degree / Program *</label>
                  <input
                    id="edu-degree"
                    type="text"
                    required
                    value={form.degree}
                    onChange={(e) => updateField('degree', e.target.value)}
                    placeholder="e.g. Bachelor of Computer Science"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="edu-inst" className={labelBase}>Institution *</label>
                  <input
                    id="edu-inst"
                    type="text"
                    required
                    value={form.institution}
                    onChange={(e) => updateField('institution', e.target.value)}
                    placeholder="e.g. Universitas Indonesia"
                    className={inputBase}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="edu-period" className={labelBase}>Period</label>
                    <input
                      id="edu-period"
                      type="text"
                      value={form.period}
                      onChange={(e) => updateField('period', e.target.value)}
                      placeholder="2020 — 2024"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="edu-loc" className={labelBase}>Location</label>
                    <input
                      id="edu-loc"
                      type="text"
                      value={form.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      placeholder="Indonesia"
                      className={inputBase}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="edu-desc" className={labelBase}>Description</label>
                  <textarea
                    id="edu-desc"
                    rows={3}
                    value={form.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="Specialization, thesis, or focus..."
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="edu-modules" className={labelBase}>Core Focus Modules (1 per line)</label>
                  <textarea
                    id="edu-modules"
                    rows={4}
                    value={form.modulesText}
                    onChange={(e) => updateField('modulesText', e.target.value)}
                    placeholder="Relational Database Systems&#10;Software Architecture"
                    className={inputBase}
                  />
                </div>
              </>
            ) : (
              <>
                <p className="text-[11px] text-muted">
                  Optional Indonesian translation. Blank fields fall back to English.
                </p>
                <div>
                  <label htmlFor="edu-id-degree" className={labelBase}>Degree / Program (ID)</label>
                  <input
                    id="edu-id-degree"
                    type="text"
                    value={form.id_degree}
                    onChange={(e) => updateField('id_degree', e.target.value)}
                    placeholder={form.degree || 'Sarjana Ilmu Komputer...'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="edu-id-inst" className={labelBase}>Institution (ID)</label>
                  <input
                    id="edu-id-inst"
                    type="text"
                    value={form.id_institution}
                    onChange={(e) => updateField('id_institution', e.target.value)}
                    placeholder={form.institution || 'Nama universitas...'}
                    className={inputBase}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="edu-id-period" className={labelBase}>Period (ID)</label>
                    <input
                      id="edu-id-period"
                      type="text"
                      value={form.id_period}
                      onChange={(e) => updateField('id_period', e.target.value)}
                      placeholder={form.period || '2020 — 2024'}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="edu-id-loc" className={labelBase}>Location (ID)</label>
                    <input
                      id="edu-id-loc"
                      type="text"
                      value={form.id_location}
                      onChange={(e) => updateField('id_location', e.target.value)}
                      placeholder={form.location || 'Indonesia'}
                      className={inputBase}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="edu-id-desc" className={labelBase}>Description (ID)</label>
                  <textarea
                    id="edu-id-desc"
                    rows={3}
                    value={form.id_description}
                    onChange={(e) => updateField('id_description', e.target.value)}
                    placeholder={form.description || 'Deskripsi spesialisasi...'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="edu-id-modules" className={labelBase}>Core Focus Modules (ID · 1 per line)</label>
                  <textarea
                    id="edu-id-modules"
                    rows={4}
                    value={form.id_modulesText}
                    onChange={(e) => updateField('id_modulesText', e.target.value)}
                    placeholder={form.modulesText || 'Satu bidang fokus per baris...'}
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
            {saving ? 'Saving...' : editingId ? 'Update Education' : 'Add Education'}
          </button>
        </form>

        {/* List */}
        <div className="min-w-0 space-y-3">
          {loading ? (
            [0, 1].map((i) => <div key={i} className="h-32 animate-pulse rounded-3xl bg-paper" />)
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6">
              <p className="text-sm font-semibold text-red-900">Could not load education</p>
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
              <p className="text-sm font-semibold text-ink">No education entries yet</p>
              <p className="mt-1 text-xs text-muted">Add your academic background using the form on the left.</p>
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
                        <h3 className="text-base font-semibold text-ink">{item.degree}</h3>
                        {hasIdTranslation(item) && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            EN + ID
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-muted">
                        {item.institution}
                        {item.location ? ` • ${item.location}` : ''}
                      </p>
                    </div>
                    {item.period && (
                      <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-medium text-muted">
                        {item.period}
                      </span>
                    )}
                  </div>

                  {item.description && (
                    <p className="mt-2.5 text-sm leading-relaxed text-ink/75">{item.description}</p>
                  )}

                  {Array.isArray(item.modules) && item.modules.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.modules.map((mod) => (
                        <span
                          key={mod}
                          className="rounded-md border border-black/[0.06] bg-surface/70 px-2 py-0.5 text-[11px] text-ink/75"
                        >
                          {mod}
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
                        aria-label={`Move ${item.degree} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === items.length - 1 || reordering}
                        onClick={() => handleMove(index, 1)}
                        className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 hover:bg-surface disabled:opacity-30"
                        aria-label={`Move ${item.degree} down`}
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
        title={`Delete "${deleteTarget?.degree}"?`}
        description="This permanently removes this education entry from your About page."
        confirmLabel="Delete education"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
