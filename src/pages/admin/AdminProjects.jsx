import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  deleteProject,
  getAdminProjects,
  patchProject,
  reorderProjects,
} from '../../lib/adminQueries'
import { useAdminToast } from '../../components/admin/adminContexts'
import ConfirmModal from '../../components/admin/ConfirmModal'
import CountryBadge from '../../components/CountryBadge'
import { getProjectImages } from '../../lib/projectMedia'

export default function AdminProjects() {
  const { pushToast } = useAdminToast()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all') // all | published | draft | featured
  const [busyIds, setBusyIds] = useState(() => new Set())
  const [reordering, setReordering] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const prev = document.title
    document.title = 'Projects | Studio CMS'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    let active = true
    getAdminProjects()
      .then((data) => {
        if (active) setProjects(data)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load projects.')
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

  const stats = useMemo(() => {
    const published = projects.filter((p) => p.is_published).length
    const featured = projects.filter((p) => p.is_featured).length
    return {
      total: projects.length,
      published,
      draft: projects.length - published,
      featured,
    }
  }, [projects])

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase()
    return projects.filter((project) => {
      if (filter === 'published' && !project.is_published) return false
      if (filter === 'draft' && project.is_published) return false
      if (filter === 'featured' && !project.is_featured) return false
      if (!q) return true
      const techNames = (project.project_technologies || [])
        .map((pt) => pt.technologies?.name || '')
        .join(' ')
        .toLowerCase()
      return (
        (project.title || '').toLowerCase().includes(q) ||
        (project.slug || '').toLowerCase().includes(q) ||
        (project.summary || '').toLowerCase().includes(q) ||
        techNames.includes(q)
      )
    })
  }, [projects, search, filter])

  const canReorder = filter === 'all' && !search.trim() && projects.length > 1

  const setItemBusy = (id, isBusy) => {
    setBusyIds((prev) => {
      const next = new Set(prev)
      if (isBusy) next.add(id)
      else next.delete(id)
      return next
    })
  }

  const handleTogglePublished = async (project) => {
    const nextValue = !project.is_published
    setItemBusy(project.id, true)
    try {
      const updated = await patchProject(project.id, { is_published: nextValue })
      setProjects((prev) =>
        prev.map((item) => (item.id === project.id ? { ...item, ...updated } : item))
      )
      pushToast(nextValue ? `"${project.title}" published.` : `"${project.title}" moved to draft.`)
    } catch (err) {
      pushToast(err.message || 'Could not update status.', 'error')
    } finally {
      setItemBusy(project.id, false)
    }
  }

  const handleToggleFeatured = async (project) => {
    const nextValue = !project.is_featured
    setItemBusy(project.id, true)
    try {
      const updated = await patchProject(project.id, { is_featured: nextValue })
      setProjects((prev) =>
        prev.map((item) => (item.id === project.id ? { ...item, ...updated } : item))
      )
      pushToast(nextValue ? `"${project.title}" marked as featured.` : `Removed featured badge from "${project.title}".`)
    } catch (err) {
      pushToast(err.message || 'Could not update featured state.', 'error')
    } finally {
      setItemBusy(project.id, false)
    }
  }

  const handleMove = async (index, direction) => {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= projects.length || reordering) return

    const reordered = [...projects]
    const [moved] = reordered.splice(index, 1)
    reordered.splice(targetIndex, 0, moved)
    const normalized = reordered.map((item, idx) => ({ ...item, sort_order: idx }))

    const previous = projects
    setProjects(normalized)
    setReordering(true)
    try {
      await reorderProjects(reordered)
      pushToast('Project order saved.')
    } catch (err) {
      setProjects(previous)
      pushToast(err.message || 'Could not save order.', 'error')
    } finally {
      setReordering(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteProject(deleteTarget)
      setProjects((prev) => prev.filter((item) => item.id !== deleteTarget.id))
      pushToast(`Deleted "${deleteTarget.title}".`)
      setDeleteTarget(null)
    } catch (err) {
      pushToast(err.message || 'Failed to delete project.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Work &amp; Case Studies
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">Projects</h1>
          <p className="mt-1 text-sm text-muted">
            Manage items displayed on <code className="rounded bg-black/[0.05] px-1.5 py-0.5 text-xs text-ink">/work</code> and <code className="rounded bg-black/[0.05] px-1.5 py-0.5 text-xs text-ink">/work/:slug</code>.
          </p>
        </div>

        <Link
          to="/admin/projects/new"
          className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-accent/90 sm:self-auto"
        >
          <span aria-hidden="true" className="text-base leading-none">+</span>
          New Project
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: 'Total', value: stats.total },
          { label: 'Published', value: stats.published, tone: 'text-emerald-700' },
          { label: 'Drafts', value: stats.draft, tone: 'text-amber-700' },
          { label: 'Featured', value: stats.featured, tone: 'text-accent' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-black/[0.06] bg-paper px-4 py-3.5"
          >
            <p className="text-xs font-medium text-muted">{stat.label}</p>
            <p className={`mt-1 text-2xl font-semibold tracking-tight ${stat.tone || 'text-ink'}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, slug, or tool..."
            className="w-full rounded-full border border-black/[0.08] bg-paper px-4 py-2 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: `All (${stats.total})` },
            { id: 'published', label: `Published (${stats.published})` },
            { id: 'draft', label: `Drafts (${stats.draft})` },
            { id: 'featured', label: `Featured (${stats.featured})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                filter === tab.id
                  ? 'bg-ink text-white'
                  : 'border border-black/[0.07] bg-paper text-ink/70 hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-3xl border border-black/[0.05] bg-paper"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6">
          <h2 className="text-base font-semibold text-red-900">Could not load projects</h2>
          <p className="mt-1 text-sm text-red-800/85">{error}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={retryLoad}
              className="cursor-pointer rounded-full bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800"
            >
              Try again
            </button>
          </div>
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-black/15 bg-paper px-6 py-16 text-center">
          <h2 className="text-lg font-semibold text-ink">No projects yet</h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted">
            Add your first project with a cover image, case study notes, and tech stack.
          </p>
          <Link
            to="/admin/projects/new"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90"
          >
            + Create first project
          </Link>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-black/[0.06] bg-paper px-6 py-12 text-center">
          <p className="text-sm font-medium text-ink">No projects match your filter.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('')
              setFilter('all')
            }}
            className="mt-3 cursor-pointer text-xs font-semibold text-accent hover:underline"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProjects.map((project, index) => {
            const techList = (project.project_technologies || [])
              .map((pt) => pt.technologies)
              .filter(Boolean)
            const gallery = getProjectImages(project)
            const coverUrl = gallery[0]?.url || project.cover_image
            const editPath = `/admin/projects/${encodeURIComponent(project.slug || project.id)}`
            const isBusy = busyIds.has(project.id)

            return (
              <article
                key={project.id}
                className="overflow-hidden rounded-3xl border border-black/[0.06] bg-paper transition hover:border-black/[0.12]"
              >
                {/* Top content row */}
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:p-5">
                  {/* Thumbnail */}
                  <Link
                    to={editPath}
                    className="relative flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-surface sm:h-24 sm:w-36"
                  >
                    {coverUrl ? (
                      <img
                        src={coverUrl}
                        alt={project.title}
                        className="h-full w-full object-contain p-1.5"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-[11px] font-medium text-muted">No cover</span>
                    )}
                    {gallery.length > 1 && (
                      <span className="absolute bottom-1.5 right-1.5 rounded-full bg-ink/80 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                        {gallery.length} imgs
                      </span>
                    )}
                  </Link>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={editPath}
                        className="truncate text-lg font-semibold tracking-tight text-ink hover:text-accent"
                      >
                        {project.title}
                      </Link>

                      {project.year && (
                        <span className="rounded-md bg-surface px-2 py-0.5 text-[11px] font-medium text-muted">
                          {project.year}
                        </span>
                      )}

                      {project.country_code && (
                        <CountryBadge
                          code={project.country_code}
                          lang="en"
                          className="rounded-md border border-black/[0.06] bg-surface/70 px-2 py-0.5 text-[11px] font-medium text-ink/80"
                        />
                      )}

                      {project.is_featured && (
                        <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                          Featured
                        </span>
                      )}

                      {project.translations?.id &&
                        Object.values(project.translations.id).some((v) => String(v || '').trim()) && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            EN + ID
                          </span>
                        )}
                    </div>

                    <p className="mt-0.5 truncate font-mono text-xs text-muted">
                      /work/{project.slug}
                    </p>

                    {project.summary && (
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink/70">
                        {project.summary}
                      </p>
                    )}

                    {techList.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {techList.slice(0, 6).map((tech) => (
                          <span
                            key={tech.id}
                            className="rounded-md border border-black/[0.06] bg-surface/70 px-2 py-0.5 text-[11px] text-ink/75"
                          >
                            {tech.name}
                          </span>
                        ))}
                        {techList.length > 6 && (
                          <span className="px-1 text-[11px] text-muted">
                            +{techList.length - 6} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom action footer */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-black/[0.05] bg-surface/40 px-4 py-2.5 sm:px-5">
                  <div className="flex flex-wrap items-center gap-2">
                    {canReorder && (
                      <div
                        className="flex items-center rounded-full border border-black/[0.08] bg-paper p-0.5"
                        aria-label="Reorder project"
                      >
                        <button
                          type="button"
                          disabled={index === 0 || reordering}
                          onClick={() => handleMove(index, -1)}
                          title="Move up"
                          aria-label={`Move ${project.title} up`}
                          className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 transition hover:bg-surface hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          disabled={index === filteredProjects.length - 1 || reordering}
                          onClick={() => handleMove(index, 1)}
                          title="Move down"
                          aria-label={`Move ${project.title} down`}
                          className="cursor-pointer rounded-full px-2 py-0.5 text-xs text-ink/70 transition hover:bg-surface hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          ↓
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleTogglePublished(project)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition disabled:opacity-50 ${
                        project.is_published
                          ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100'
                          : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 hover:bg-amber-100'
                      }`}
                    >
                      {project.is_published ? 'Published' : 'Draft'}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleFeatured(project)}
                      title={project.is_featured ? 'Unfeature project' : 'Mark as featured'}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition disabled:opacity-50 ${
                        project.is_featured
                          ? 'border-accent/25 bg-accent/10 text-accent'
                          : 'border-black/[0.08] bg-paper text-muted hover:text-ink'
                      }`}
                    >
                      {project.is_featured ? '★ Featured' : '☆ Feature'}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {project.is_published && project.slug && (
                      <Link
                        to={`/work/${encodeURIComponent(project.slug)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open live page"
                        className="rounded-full border border-black/[0.08] bg-paper px-3 py-1 text-xs font-medium text-ink/75 transition hover:border-black/15 hover:text-ink"
                      >
                        Live &#8599;
                      </Link>
                    )}

                    <Link
                      to={editPath}
                      className="rounded-full bg-ink px-3.5 py-1 text-xs font-semibold text-white transition hover:bg-ink/85"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(project)}
                      className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={`Delete "${deleteTarget?.title}"?`}
        description="This permanently removes the project and its technology links. Uploaded cover media in portfolio-media will also be removed."
        confirmLabel="Delete project"
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
