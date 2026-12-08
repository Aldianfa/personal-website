import { useEffect, useMemo, useState } from 'react'
import {
  createTechnology,
  deleteTechnology,
  getAdminTechnologies,
  isValidOptionalHttpUrl,
  slugify,
  updateTechnology,
} from '../../lib/adminQueries'
import { useAdminToast } from '../../components/admin/adminContexts'
import ConfirmModal from '../../components/admin/ConfirmModal'

const EMPTY_TECH = {
  name: '',
  slug: '',
  category: '',
  icon_url: '',
}

const CATEGORY_SUGGESTIONS = [
  'Frontend',
  'Backend',
  'Database',
  'Cloud & DevOps',
  'Mobile',
  'Design',
  'Tooling',
]

const inputBase =
  'w-full rounded-xl border border-black/10 bg-surface/40 px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/65 focus:border-accent focus:bg-paper focus:ring-2 focus:ring-accent/15'
const labelBase = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted'

export default function AdminTechnologies() {
  const { pushToast } = useAdminToast()
  const [technologies, setTechnologies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_TECH)
  const [slugLocked, setSlugLocked] = useState(false)
  const [saving, setSaving] = useState(false)

  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const prev = document.title
    document.title = 'Technologies | Studio CMS'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    let active = true
    getAdminTechnologies()
      .then((data) => {
        if (active) setTechnologies(data)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load technologies.')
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
    setAttempt((value) => value + 1)
  }

  const categories = useMemo(() => {
    const set = new Set()
    technologies.forEach((tech) => {
      if (tech.category?.trim()) set.add(tech.category.trim())
    })
    return [...set].sort((a, b) => a.localeCompare(b))
  }, [technologies])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return technologies.filter((tech) => {
      if (categoryFilter === 'uncategorized' && tech.category?.trim()) return false
      if (
        categoryFilter !== 'all' &&
        categoryFilter !== 'uncategorized' &&
        (tech.category || '').trim() !== categoryFilter
      ) {
        return false
      }
      if (!q) return true
      return (
        (tech.name || '').toLowerCase().includes(q) ||
        (tech.slug || '').toLowerCase().includes(q) ||
        (tech.category || '').toLowerCase().includes(q)
      )
    })
  }, [technologies, search, categoryFilter])

  const updateField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'name' && !slugLocked) {
        next.slug = slugify(value)
      }
      return next
    })
  }

  const startEdit = (tech) => {
    setEditingId(tech.id)
    setForm({
      name: tech.name || '',
      slug: tech.slug || '',
      category: tech.category || '',
      icon_url: tech.icon_url || '',
    })
    setSlugLocked(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(EMPTY_TECH)
    setSlugLocked(false)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.name.trim()) {
      pushToast('Technology name is required.', 'error')
      return
    }
    const cleanSlug = slugify(form.slug || form.name)
    if (!cleanSlug) {
      pushToast('A valid slug is required.', 'error')
      return
    }
    if (!isValidOptionalHttpUrl(form.icon_url)) {
      pushToast('Icon URL must start with http:// or https://.', 'error')
      return
    }

    setSaving(true)
    try {
      if (editingId) {
        const updated = await updateTechnology(editingId, { ...form, slug: cleanSlug })
        setTechnologies((prev) =>
          prev
            .map((item) => (item.id === editingId ? { ...item, ...updated } : item))
            .sort((a, b) => (a.name || '').localeCompare(b.name || ''))
        )
        pushToast(`Updated "${updated.name}".`)
        resetForm()
      } else {
        const created = await createTechnology({ ...form, slug: cleanSlug })
        setTechnologies((prev) =>
          [...prev, created].sort((a, b) => (a.name || '').localeCompare(b.name || ''))
        )
        pushToast(`Added "${created.name}".`)
        resetForm()
      }
    } catch (err) {
      pushToast(err.message || 'Could not save technology.', 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteTechnology(deleteTarget.id)
      setTechnologies((prev) => prev.filter((item) => item.id !== deleteTarget.id))
      if (editingId === deleteTarget.id) resetForm()
      pushToast(`Deleted "${deleteTarget.name}".`)
      setDeleteTarget(null)
    } catch (err) {
      pushToast(err.message || 'Failed to delete technology.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Tools &amp; Stack
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Technologies</h1>
        <p className="mt-1 text-sm text-muted">
          Master list of tools linked to projects via{' '}
          <code className="rounded bg-black/[0.05] px-1.5 py-0.5 text-xs text-ink">
            project_technologies
          </code>
          .
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* Create / Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="min-w-0 self-start rounded-3xl border border-black/[0.06] bg-paper p-5 sm:p-6 lg:sticky lg:top-20"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-ink">
              {editingId ? 'Edit Technology' : 'Add Technology'}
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

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="tech-name" className={labelBase}>
                Name *
              </label>
              <input
                id="tech-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="e.g. React, Laravel, PostgreSQL"
                className={inputBase}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="tech-slug"
                  className="text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  Slug *
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setSlugLocked(false)
                    updateField('slug', slugify(form.name))
                  }}
                  className="cursor-pointer text-[11px] font-medium text-accent hover:underline"
                >
                  Auto
                </button>
              </div>
              <input
                id="tech-slug"
                type="text"
                required
                value={form.slug}
                onChange={(e) => {
                  setSlugLocked(true)
                  updateField('slug', e.target.value)
                }}
                onBlur={() => updateField('slug', slugify(form.slug))}
                placeholder="react"
                className={`${inputBase} font-mono`}
              />
            </div>

            <div>
              <label htmlFor="tech-category" className={labelBase}>
                Category
              </label>
              <input
                id="tech-category"
                type="text"
                list="tech-category-suggestions"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
                placeholder="Frontend, Backend, Database..."
                className={inputBase}
              />
              <datalist id="tech-category-suggestions">
                {[...new Set([...CATEGORY_SUGGESTIONS, ...categories])].map((cat) => (
                  <option key={cat} value={cat} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="tech-icon" className={labelBase}>
                Icon URL (optional)
              </label>
              <input
                id="tech-icon"
                type="url"
                value={form.icon_url}
                onChange={(e) => updateField('icon_url', e.target.value)}
                placeholder="https://..."
                className={inputBase}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="mt-5 w-full cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent/90 disabled:opacity-60"
          >
            {saving ? 'Saving...' : editingId ? 'Update Technology' : 'Add Technology'}
          </button>
        </form>

        {/* List */}
        <div className="min-w-0 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search technologies..."
              className="w-full rounded-full border border-black/[0.08] bg-paper px-4 py-2 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15 sm:max-w-xs"
            />

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                  categoryFilter === 'all'
                    ? 'bg-ink text-white'
                    : 'border border-black/[0.07] bg-paper text-ink/70 hover:text-ink'
                }`}
              >
                All ({technologies.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                    categoryFilter === cat
                      ? 'bg-ink text-white'
                      : 'border border-black/[0.07] bg-paper text-ink/70 hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="space-y-2.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-16 animate-pulse rounded-2xl bg-paper" />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-red-200 bg-red-50/70 p-5">
              <p className="text-sm font-semibold text-red-900">Could not load technologies</p>
              <p className="mt-1 text-sm text-red-800/85">{error}</p>
              <button
                type="button"
                onClick={retryLoad}
                className="mt-3 cursor-pointer rounded-full bg-red-700 px-4 py-1.5 text-xs font-semibold text-white"
              >
                Try again
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-3xl border border-black/[0.06] bg-paper px-6 py-12 text-center">
              <p className="text-sm font-medium text-ink">
                {technologies.length === 0
                  ? 'No technologies added yet.'
                  : 'No technologies match your search.'}
              </p>
              <p className="mt-1 text-xs text-muted">
                {technologies.length === 0
                  ? 'Create your first tool using the form on the left.'
                  : 'Try another search term or category.'}
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-black/[0.06] bg-paper divide-y divide-black/[0.05]">
              {filtered.map((tech) => (
                <div
                  key={tech.id}
                  className={`flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 ${
                    editingId === tech.id ? 'bg-accent/[0.04]' : ''
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {tech.icon_url ? (
                      <img
                        src={tech.icon_url}
                        alt=""
                        className="h-7 w-7 shrink-0 rounded-lg border border-black/[0.06] bg-surface object-contain p-1"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-surface text-xs font-semibold text-muted">
                        {(tech.name || '?').slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate text-sm font-semibold text-ink">
                          {tech.name}
                        </span>
                        {tech.category && (
                          <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted">
                            {tech.category}
                          </span>
                        )}
                      </div>
                      <p className="truncate font-mono text-[11px] text-muted">
                        {tech.slug} · {tech.project_count}{' '}
                        {tech.project_count === 1 ? 'project' : 'projects'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => startEdit(tech)}
                      className="cursor-pointer rounded-full border border-black/[0.08] bg-paper px-3 py-1 text-xs font-medium text-ink/80 transition hover:border-black/15 hover:text-ink"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(tech)}
                      className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.name}"?`}
        description={
          deleteTarget?.project_count > 0
            ? `This tool is currently linked to ${deleteTarget.project_count} project(s). Deleting it removes those links but keeps the projects intact.`
            : 'This permanently deletes the technology from your CMS.'
        }
        confirmLabel="Delete technology"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
