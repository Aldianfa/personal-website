import { useEffect, useState } from 'react'
import {
  ABOUT_TABLES,
  createAdminAboutItem,
  deleteAdminAboutItem,
  getAdminAboutItems,
  patchAdminAboutItem,
  pruneTranslations,
  reorderAdminAboutItems,
  updateAdminAboutItem,
} from '../../lib/aboutAdminQueries'
import { AwardIcon } from '../../lib/aboutIcons'
import { ACCENT_COLORS, AWARD_ICON_OPTIONS, getAccentClasses } from '../../lib/aboutPresets'
import { useAdminToast } from '../../components/admin/adminContexts'
import ConfirmModal from '../../components/admin/ConfirmModal'

const AWARD_COLOR_KEYS = ['amber', 'emerald', 'blue', 'purple', 'rose', 'indigo']

const EMPTY_FORM = {
  title: '',
  issuer: '',
  period: '',
  category: '',
  description: '',
  accent_color: 'amber',
  icon_type: 'medal',
  id_title: '',
  id_issuer: '',
  id_period: '',
  id_category: '',
  id_description: '',
  is_published: true,
}

const inputBase =
  'w-full rounded-xl border border-black/10 bg-surface/40 px-3.5 py-2 text-sm text-ink outline-none transition placeholder:text-muted/65 focus:border-accent focus:bg-paper focus:ring-2 focus:ring-accent/15'
const labelBase = 'mb-1 block text-xs font-semibold uppercase tracking-wider text-muted'

function hasIdTranslation(item) {
  const idObj = item?.translations?.id
  if (!idObj) return false
  return Object.values(idObj).some((v) => Boolean(String(v || '').trim()))
}

export default function AdminAboutAwards() {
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
    document.title = 'Awards | Studio CMS'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    let active = true
    getAdminAboutItems(ABOUT_TABLES.awards)
      .then((data) => {
        if (active) setItems(data)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load awards.')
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
      title: item.title || '',
      issuer: item.issuer || '',
      period: item.period || '',
      category: item.category || '',
      description: item.description || '',
      accent_color: item.accent_color || 'amber',
      icon_type: item.icon_type || 'medal',
      id_title: idTrans.title || '',
      id_issuer: idTrans.issuer || '',
      id_period: idTrans.period || '',
      id_category: idTrans.category || '',
      id_description: idTrans.description || '',
      is_published: Boolean(item.is_published),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.title.trim()) {
      pushToast('Award title (English) is required.', 'error')
      return
    }

    const payload = {
      title: form.title.trim(),
      issuer: form.issuer.trim() || null,
      period: form.period.trim() || null,
      category: form.category.trim() || null,
      description: form.description.trim() || null,
      accent_color: form.accent_color || 'amber',
      icon_type: form.icon_type || 'medal',
      translations: pruneTranslations(
        {
          id: {
            title: form.id_title,
            issuer: form.id_issuer,
            period: form.id_period,
            category: form.id_category,
            description: form.id_description,
          },
        },
        ['title', 'issuer', 'period', 'category', 'description']
      ),
      is_published: Boolean(form.is_published),
      sort_order: editingId
        ? items.find((item) => item.id === editingId)?.sort_order ?? items.length
        : items.length,
    }

    setSaving(true)
    try {
      if (editingId) {
        const updated = await updateAdminAboutItem(ABOUT_TABLES.awards, editingId, payload)
        setItems((prev) => prev.map((row) => (row.id === editingId ? updated : row)))
        pushToast(`Updated "${updated.title}".`)
        resetForm()
      } else {
        const created = await createAdminAboutItem(ABOUT_TABLES.awards, payload)
        setItems((prev) => [...prev, created])
        pushToast(`Added "${created.title}".`)
        resetForm()
      }
    } catch (err) {
      pushToast(err.message || 'Could not save award.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublished = async (item) => {
    setBusyId(item.id)
    try {
      const updated = await patchAdminAboutItem(ABOUT_TABLES.awards, item.id, {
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
      await reorderAdminAboutItems(ABOUT_TABLES.awards, nextList)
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
      await deleteAdminAboutItem(ABOUT_TABLES.awards, deleteTarget.id)
      setItems((prev) => prev.filter((row) => row.id !== deleteTarget.id))
      if (editingId === deleteTarget.id) resetForm()
      pushToast(`Deleted "${deleteTarget.title}".`)
      setDeleteTarget(null)
    } catch (err) {
      pushToast(err.message || 'Could not delete award.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">About Page</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Honors &amp; Awards</h1>
        <p className="mt-1 text-sm text-muted">
          Manage awards, recognitions, and competition milestones shown on{' '}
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
              {editingId ? 'Edit Award' : 'Add Award'}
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
                  <label htmlFor="award-title" className={labelBase}>Award Title *</label>
                  <input
                    id="award-title"
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => updateField('title', e.target.value)}
                    placeholder="e.g. Outstanding Project Award"
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="award-issuer" className={labelBase}>Issuer / Organization</label>
                  <input
                    id="award-issuer"
                    type="text"
                    value={form.issuer}
                    onChange={(e) => updateField('issuer', e.target.value)}
                    placeholder="e.g. Faculty of Computer Science"
                    className={inputBase}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="award-period" className={labelBase}>Year / Period</label>
                    <input
                      id="award-period"
                      type="text"
                      value={form.period}
                      onChange={(e) => updateField('period', e.target.value)}
                      placeholder="2024"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="award-cat" className={labelBase}>Category</label>
                    <input
                      id="award-cat"
                      type="text"
                      value={form.category}
                      onChange={(e) => updateField('category', e.target.value)}
                      placeholder="Innovation"
                      className={inputBase}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="award-desc" className={labelBase}>Description</label>
                  <textarea
                    id="award-desc"
                    rows={3}
                    value={form.description}
                    onChange={(e) => updateField('description', e.target.value)}
                    placeholder="What you were recognized for..."
                    className={inputBase}
                  />
                </div>

                {/* Icon & Color picker */}
                <div className="rounded-2xl border border-black/[0.06] bg-surface/40 p-3.5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${getAccentClasses(form.accent_color, 'amber')}`}
                    >
                      <AwardIcon type={form.icon_type} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-ink">Badge Icon &amp; Accent</p>
                      <p className="text-[11px] text-muted">Shown on /about Awards tab</p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {AWARD_ICON_OPTIONS.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => updateField('icon_type', opt.key)}
                        className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                          form.icon_type === opt.key
                            ? 'bg-ink text-white'
                            : 'border border-black/[0.08] bg-paper text-ink/75 hover:text-ink'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {AWARD_COLOR_KEYS.map((colorKey) => (
                      <button
                        key={colorKey}
                        type="button"
                        onClick={() => updateField('accent_color', colorKey)}
                        title={ACCENT_COLORS[colorKey].label}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                          form.accent_color === colorKey
                            ? 'border-ink bg-paper text-ink shadow-xs'
                            : 'border-black/[0.06] bg-paper/70 text-muted hover:text-ink'
                        }`}
                      >
                        <span className={`h-2.5 w-2.5 rounded-full ${ACCENT_COLORS[colorKey].dot}`} />
                        {ACCENT_COLORS[colorKey].label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="text-[11px] text-muted">
                  Optional Indonesian translation. Blank fields fall back to English.
                </p>
                <div>
                  <label htmlFor="award-id-title" className={labelBase}>Award Title (ID)</label>
                  <input
                    id="award-id-title"
                    type="text"
                    value={form.id_title}
                    onChange={(e) => updateField('id_title', e.target.value)}
                    placeholder={form.title || 'Nama penghargaan...'}
                    className={inputBase}
                  />
                </div>
                <div>
                  <label htmlFor="award-id-issuer" className={labelBase}>Issuer (ID)</label>
                  <input
                    id="award-id-issuer"
                    type="text"
                    value={form.id_issuer}
                    onChange={(e) => updateField('id_issuer', e.target.value)}
                    placeholder={form.issuer || 'Penyelenggara...'}
                    className={inputBase}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="award-id-period" className={labelBase}>Period (ID)</label>
                    <input
                      id="award-id-period"
                      type="text"
                      value={form.id_period}
                      onChange={(e) => updateField('id_period', e.target.value)}
                      placeholder={form.period || '2024'}
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="award-id-cat" className={labelBase}>Category (ID)</label>
                    <input
                      id="award-id-cat"
                      type="text"
                      value={form.id_category}
                      onChange={(e) => updateField('id_category', e.target.value)}
                      placeholder={form.category || 'Inovasi'}
                      className={inputBase}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="award-id-desc" className={labelBase}>Description (ID)</label>
                  <textarea
                    id="award-id-desc"
                    rows={3}
                    value={form.id_description}
                    onChange={(e) => updateField('id_description', e.target.value)}
                    placeholder={form.description || 'Deskripsi pencapaian...'}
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
            {saving ? 'Saving...' : editingId ? 'Update Award' : 'Add Award'}
          </button>
        </form>

        {/* List */}
        <div className="min-w-0 space-y-3">
          {loading ? (
            [0, 1, 2].map((i) => <div key={i} className="h-28 animate-pulse rounded-3xl bg-paper" />)
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6">
              <p className="text-sm font-semibold text-red-900">Could not load awards</p>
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
              <p className="text-sm font-semibold text-ink">No awards yet</p>
              <p className="mt-1 text-xs text-muted">Add your honors &amp; recognitions on the left.</p>
            </div>
          ) : (
            items.map((item, index) => (
              <article
                key={item.id}
                className={`overflow-hidden rounded-3xl border bg-paper transition ${
                  editingId === item.id ? 'border-accent/40' : 'border-black/[0.06]'
                }`}
              >
                <div className="flex items-start gap-4 p-5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${getAccentClasses(item.accent_color, 'amber')}`}
                  >
                    <AwardIcon type={item.icon_type} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                        {hasIdTranslation(item) && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            EN + ID
                          </span>
                        )}
                      </div>
                      {item.period && (
                        <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted">
                          {item.period}
                        </span>
                      )}
                    </div>
                    {item.issuer && (
                      <p className="mt-0.5 text-xs font-semibold text-accent">{item.issuer}</p>
                    )}
                    {item.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{item.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.05] bg-surface/40 px-4 py-2.5 sm:px-5">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-full border border-black/[0.08] bg-paper p-0.5">
                      <button
                        type="button"
                        disabled={index === 0 || reordering}
                        onClick={() => handleMove(index, -1)}
                        className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 hover:bg-surface disabled:opacity-30"
                        aria-label={`Move ${item.title} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === items.length - 1 || reordering}
                        onClick={() => handleMove(index, 1)}
                        className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 hover:bg-surface disabled:opacity-30"
                        aria-label={`Move ${item.title} down`}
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
        title={`Delete "${deleteTarget?.title}"?`}
        description="This permanently removes this award from your About page."
        confirmLabel="Delete award"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
