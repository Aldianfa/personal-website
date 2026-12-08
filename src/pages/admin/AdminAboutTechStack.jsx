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
import { isValidOptionalHttpUrl } from '../../lib/adminQueries'
import { TechStackIcon } from '../../lib/aboutIcons'
import { ACCENT_COLORS, TECH_ICON_OPTIONS, getAccentClasses } from '../../lib/aboutPresets'
import { useAdminToast } from '../../components/admin/adminContexts'
import ConfirmModal from '../../components/admin/ConfirmModal'

const COLOR_KEYS = Object.keys(ACCENT_COLORS)

const EMPTY_FORM = {
  name: '',
  category: '',
  id_category: '',
  icon_key: 'code',
  icon_url: '',
  accent_color: 'blue',
  is_published: true,
}

const inputBase =
  'w-full rounded-xl border border-black/10 bg-surface/40 px-3.5 py-2 text-sm text-ink outline-none transition placeholder:text-muted/65 focus:border-accent focus:bg-paper focus:ring-2 focus:ring-accent/15'
const labelBase = 'mb-1 block text-xs font-semibold uppercase tracking-wider text-muted'

export default function AdminAboutTechStack() {
  const { pushToast } = useAdminToast()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [reordering, setReordering] = useState(false)
  const [busyId, setBusyId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const prev = document.title
    document.title = 'About Tech Stack | Studio CMS'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    let active = true
    getAdminAboutItems(ABOUT_TABLES.techStack)
      .then((data) => {
        if (active) setItems(data)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load tech stack.')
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
  }

  const startEdit = (item) => {
    setEditingId(item.id)
    setForm({
      name: item.name || '',
      category: item.category || '',
      id_category: item.translations?.id?.category || '',
      icon_key: item.icon_key || 'code',
      icon_url: item.icon_url || '',
      accent_color: item.accent_color || 'blue',
      is_published: Boolean(item.is_published),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.name.trim()) {
      pushToast('Technology name is required.', 'error')
      return
    }
    if (!isValidOptionalHttpUrl(form.icon_url)) {
      pushToast('Custom Icon URL must start with http:// or https://.', 'error')
      return
    }

    const payload = {
      name: form.name.trim(),
      category: form.category.trim() || null,
      icon_key: form.icon_key || 'code',
      icon_url: form.icon_url.trim() || null,
      accent_color: form.accent_color || 'blue',
      translations: pruneTranslations({ id: { category: form.id_category } }, ['category']),
      is_published: Boolean(form.is_published),
      sort_order: editingId
        ? items.find((item) => item.id === editingId)?.sort_order ?? items.length
        : items.length,
    }

    setSaving(true)
    try {
      if (editingId) {
        const updated = await updateAdminAboutItem(ABOUT_TABLES.techStack, editingId, payload)
        setItems((prev) => prev.map((row) => (row.id === editingId ? updated : row)))
        pushToast(`Updated "${updated.name}".`)
        resetForm()
      } else {
        const created = await createAdminAboutItem(ABOUT_TABLES.techStack, payload)
        setItems((prev) => [...prev, created])
        pushToast(`Added "${created.name}".`)
        resetForm()
      }
    } catch (err) {
      pushToast(err.message || 'Could not save tech stack item.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublished = async (item) => {
    setBusyId(item.id)
    try {
      const updated = await patchAdminAboutItem(ABOUT_TABLES.techStack, item.id, {
        is_published: !item.is_published,
      })
      setItems((prev) => prev.map((row) => (row.id === item.id ? updated : row)))
      pushToast(updated.is_published ? 'Published on /about.' : 'Hidden from /about.')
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
      await reorderAdminAboutItems(ABOUT_TABLES.techStack, nextList)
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
      await deleteAdminAboutItem(ABOUT_TABLES.techStack, deleteTarget.id)
      setItems((prev) => prev.filter((row) => row.id !== deleteTarget.id))
      if (editingId === deleteTarget.id) resetForm()
      pushToast(`Deleted "${deleteTarget.name}".`)
      setDeleteTarget(null)
    } catch (err) {
      pushToast(err.message || 'Could not delete tech stack item.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">About Page</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Tech Stack</h1>
        <p className="mt-1 text-sm text-muted">
          Manage the Tech Stack cards and squircle icons displayed on{' '}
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
              {editingId ? 'Edit Stack Item' : 'Add Stack Item'}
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

          {/* Live preview tile */}
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-black/[0.06] bg-surface/50 p-3.5">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${getAccentClasses(form.accent_color)}`}
            >
              <TechStackIcon
                iconKey={form.icon_key}
                iconUrl={isValidOptionalHttpUrl(form.icon_url) ? form.icon_url.trim() : null}
                name={form.name || 'Preview'}
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink">
                {form.name.trim() || 'Technology Name'}
              </p>
              <p className="truncate text-xs text-muted">
                {form.category.trim() || 'Category label'}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3.5">
            <div>
              <label htmlFor="stack-name" className={labelBase}>Name *</label>
              <input
                id="stack-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="e.g. Laravel, React, PostgreSQL"
                className={inputBase}
              />
            </div>

            <div>
              <label htmlFor="stack-cat-en" className={labelBase}>Category (EN)</label>
              <input
                id="stack-cat-en"
                type="text"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
                placeholder="e.g. Backend Framework"
                className={inputBase}
              />
            </div>

            <div>
              <label htmlFor="stack-cat-id" className={labelBase}>Category (ID · optional)</label>
              <input
                id="stack-cat-id"
                type="text"
                value={form.id_category}
                onChange={(e) => updateField('id_category', e.target.value)}
                placeholder={form.category || 'mis. Framework Backend'}
                className={inputBase}
              />
            </div>

            <div>
              <label htmlFor="stack-icon-key" className={labelBase}>Built-in Icon</label>
              <select
                id="stack-icon-key"
                value={form.icon_key}
                onChange={(e) => updateField('icon_key', e.target.value)}
                className={inputBase}
              >
                {TECH_ICON_OPTIONS.map((opt) => (
                  <option key={opt.key} value={opt.key}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="stack-icon-url" className={labelBase}>
                Or Custom Icon URL (optional)
              </label>
              <input
                id="stack-icon-url"
                type="url"
                value={form.icon_url}
                onChange={(e) => updateField('icon_url', e.target.value)}
                placeholder="https://... (overrides built-in icon)"
                className={inputBase}
              />
            </div>

            <div>
              <span className={labelBase}>Accent Color</span>
              <div className="flex flex-wrap gap-1.5">
                {COLOR_KEYS.map((colorKey) => (
                  <button
                    key={colorKey}
                    type="button"
                    onClick={() => updateField('accent_color', colorKey)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                      form.accent_color === colorKey
                        ? 'border-ink bg-paper text-ink shadow-xs'
                        : 'border-black/[0.06] bg-surface/50 text-muted hover:text-ink'
                    }`}
                  >
                    <span className={`h-2.5 w-2.5 rounded-full ${ACCENT_COLORS[colorKey].dot}`} />
                    {ACCENT_COLORS[colorKey].label}
                  </button>
                ))}
              </div>
            </div>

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
            {saving ? 'Saving...' : editingId ? 'Update Stack Item' : 'Add Stack Item'}
          </button>
        </form>

        {/* List */}
        <div className="min-w-0 space-y-2.5">
          {loading ? (
            [0, 1, 2, 3].map((i) => <div key={i} className="h-20 animate-pulse rounded-2xl bg-paper" />)
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6">
              <p className="text-sm font-semibold text-red-900">Could not load tech stack</p>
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
              <p className="text-sm font-semibold text-ink">No tech stack items yet</p>
              <p className="mt-1 text-xs text-muted">Add your tools using the form on the left.</p>
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border bg-paper transition ${
                  editingId === item.id ? 'border-accent/40' : 'border-black/[0.06]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${getAccentClasses(item.accent_color)}`}
                    >
                      <TechStackIcon
                        iconKey={item.icon_key}
                        iconUrl={item.icon_url}
                        name={item.name}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-sm font-semibold text-ink">{item.name}</span>
                        {item.translations?.id?.category && (
                          <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                            EN + ID
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs text-muted">{item.category || '—'}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="flex items-center rounded-full border border-black/[0.08] bg-surface/50 p-0.5">
                      <button
                        type="button"
                        disabled={index === 0 || reordering}
                        onClick={() => handleMove(index, -1)}
                        className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 hover:bg-paper disabled:opacity-30"
                        aria-label={`Move ${item.name} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={index === items.length - 1 || reordering}
                        onClick={() => handleMove(index, 1)}
                        className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 hover:bg-paper disabled:opacity-30"
                        aria-label={`Move ${item.name} down`}
                      >
                        ↓
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleTogglePublished(item)}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                        item.is_published
                          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                          : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                      }`}
                    >
                      {item.is_published ? 'Published' : 'Draft'}
                    </button>

                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="cursor-pointer rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white hover:bg-ink/85"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="cursor-pointer rounded-full px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.name}"?`}
        description="This permanently removes this item from your About Tech Stack."
        confirmLabel="Delete item"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
