import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  createProject,
  createTechnology,
  deleteManagedMediaByUrl,
  deleteProject,
  getAdminProjectBySlugOrId,
  getAdminTechnologies,
  isManagedMediaUrl,
  isValidOptionalHttpUrl,
  slugify,
  updateProject,
  uploadProjectCover,
} from '../../lib/adminQueries'
import { getProjectImages } from '../../lib/projectMedia'
import { localizeProject, TRANSLATIONS } from '../../lib/i18n'
import { COUNTRY_OPTIONS } from '../../lib/countryPresets'
import { useAdminToast } from '../../components/admin/adminContexts'
import ConfirmModal from '../../components/admin/ConfirmModal'
import ProjectImageSlider from '../../components/ProjectImageSlider'
import CountryBadge, { CountryFlag } from '../../components/CountryBadge'

const EMPTY_ID_TRANSLATION = {
  title: '',
  summary: '',
  role: '',
  context: '',
  description: '',
}

const EMPTY_FORM = {
  title: '',
  slug: '',
  year: new Date().getFullYear(),
  country_code: '',
  summary: '',
  role: '',
  context: '',
  description: '',
  translations: {
    id: { ...EMPTY_ID_TRANSLATION },
  },
  gallery_images: [],
  project_url: '',
  github_url: '',
  is_published: false,
  is_featured: false,
  sort_order: 0,
}

const inputBase =
  'w-full rounded-xl border border-black/10 bg-surface/40 px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/65 focus:border-accent focus:bg-paper focus:ring-2 focus:ring-accent/15'
const labelBase = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted'

function formatMediaLabel(url) {
  try {
    const parsed = new URL(url)
    const parts = parsed.pathname.split('/').filter(Boolean)
    const last = parts[parts.length - 1]
    if (last) return decodeURIComponent(last)
    return parsed.hostname
  } catch {
    return url
  }
}

function ProjectLivePreview({ form, selectedTechs, previewLang, onChangePreviewLang }) {
  const localized = localizeProject(form, previewLang)
  const d = TRANSLATIONS[previewLang]?.projectDetail || TRANSLATIONS.en.projectDetail
  const images = localized.gallery_images || []
  const liveUrl = isValidOptionalHttpUrl(form.project_url) ? form.project_url.trim() : ''
  const githubUrl = isValidOptionalHttpUrl(form.github_url) ? form.github_url.trim() : ''

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between rounded-2xl border border-black/[0.06] bg-paper px-4 py-3">
        <span className="text-xs font-semibold text-muted">Preview language</span>
        <div className="flex items-center rounded-full border border-black/[0.08] bg-surface p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onChangePreviewLang('en')}
            className={`cursor-pointer rounded-full px-3 py-1 transition ${
              previewLang === 'en' ? 'bg-ink text-white' : 'text-muted hover:text-ink'
            }`}
          >
            English (EN)
          </button>
          <button
            type="button"
            onClick={() => onChangePreviewLang('id')}
            className={`cursor-pointer rounded-full px-3 py-1 transition ${
              previewLang === 'id' ? 'bg-ink text-white' : 'text-muted hover:text-ink'
            }`}
          >
            Indonesia (ID)
          </button>
        </div>
      </div>

      {/* Gallery card preview */}
      <section className="rounded-3xl border border-black/[0.06] bg-paper p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            /work Card Preview ({previewLang.toUpperCase()})
          </p>
          {images.length > 1 && (
            <span className="text-xs text-muted">
              Auto-slides ({images.length} images)
            </span>
          )}
        </div>
        <div className="mx-auto max-w-lg overflow-hidden rounded-[2rem] border border-black/[0.06] bg-surface p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              {form.country_code && (
                <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-muted">
                  <CountryBadge code={form.country_code} lang={previewLang} />
                  {form.year && <span aria-hidden="true">·</span>}
                  {form.year && <span>{form.year}</span>}
                </div>
              )}
              <h3 className="text-2xl font-semibold tracking-tight text-ink">
                {localized.title?.trim() || 'Untitled project'}
              </h3>
              {localized.summary?.trim() && (
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/60">
                  {localized.summary.trim()}
                </p>
              )}
            </div>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-paper text-sm">
              &#8599;
            </span>
          </div>
          <div className="mt-5 flex aspect-[6/5] items-center justify-center overflow-hidden rounded-2xl bg-paper p-4">
            <ProjectImageSlider
              images={images}
              title={localized.title || 'Project'}
              variant="card"
              intervalMs={3500}
              emptyFallback={<span className="text-xs text-muted">{d.previewComingSoon}</span>}
            />
          </div>
        </div>
      </section>

      {/* Detail page preview */}
      <section className="rounded-3xl border border-black/[0.06] bg-paper p-6 sm:p-8">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          /work/{form.slug || 'slug'} Detail Preview ({previewLang.toUpperCase()})
        </p>

        <header className="pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            <span>{d.selectedWork}{form.year ? ` / ${form.year}` : ''}</span>
            {form.country_code && (
              <>
                <span aria-hidden="true" className="text-ink/25">·</span>
                <CountryBadge
                  code={form.country_code}
                  lang={previewLang}
                  className="normal-case tracking-normal font-medium text-ink/75"
                />
              </>
            )}
          </div>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {localized.title?.trim() || 'Untitled project'}
          </h2>
          {localized.summary?.trim() && (
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
              {localized.summary.trim()}
            </p>
          )}
          {(liveUrl || githubUrl) && (
            <div className="mt-4 flex flex-wrap gap-3">
              {liveUrl && (
                <span className="inline-flex min-h-10 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white">
                  {d.visitWebsite} &#8599;
                </span>
              )}
              {githubUrl && (
                <span className="inline-flex min-h-10 items-center rounded-full bg-surface px-5 text-sm font-semibold text-ink">
                  {d.sourceCode} &#8599;
                </span>
              )}
            </div>
          )}
        </header>

        <ProjectImageSlider
          images={images}
          title={localized.title || 'Project'}
          variant="detail"
          intervalMs={4000}
          emptyFallback={
            <figure className="flex min-h-52 items-center justify-center rounded-[2rem] bg-surface p-5">
              <figcaption className="py-12 text-sm text-muted">
                {d.previewComingSoon}
              </figcaption>
            </figure>
          }
        />

        <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10">
          <aside className="min-w-0 space-y-6 self-start rounded-[2rem] border border-black/[0.04] bg-surface p-6">
            {form.country_code && (
              <div className="border-b border-black/[0.06] pb-5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {d.location}
                </h3>
                <div className="mt-3 text-sm font-medium text-ink/85">
                  <CountryBadge code={form.country_code} lang={previewLang} />
                </div>
              </div>
            )}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {d.myRole}
              </h3>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/80">
                {localized.role?.trim() || d.roleFallback}
              </p>
            </div>
            <div className="border-t border-black/[0.06] pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {d.tools}
              </h3>
              {selectedTechs.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {selectedTechs.map((tech) => (
                    <li
                      key={tech.id}
                      className="rounded-lg border border-black/[0.04] bg-paper px-3 py-1.5 text-xs text-ink/75"
                    >
                      {tech.name}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-muted">{d.toolsFallback}</p>
              )}
            </div>
          </aside>

          <div className="space-y-8">
            {[
              {
                title: d.context,
                content: localized.context,
                fallback: d.contextFallback,
              },
              {
                title: d.description,
                content: localized.description,
                fallback: d.descriptionFallback,
              },
            ].map((section) => (
              <div key={section.title}>
                <h3 className="text-xl font-semibold tracking-tight">{section.title}</h3>
                <div className="mt-3 space-y-4 text-sm leading-7 text-ink/75 md:text-base">
                  {section.content?.trim() ? (
                    section.content
                      .split(/\n\s*\n/)
                      .filter(Boolean)
                      .map((paragraph, idx) => (
                        <p key={idx} className="whitespace-pre-line break-words">
                          {paragraph}
                        </p>
                      ))
                  ) : (
                    <p className="text-muted">{section.fallback}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default function AdminProjectEditor() {
  const { slug: routeSlug } = useParams()
  const isNew = !routeSlug
  const navigate = useNavigate()
  const { pushToast } = useAdminToast()

  const [projectId, setProjectId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [slugLocked, setSlugLocked] = useState(!isNew)
  const [selectedTechIds, setSelectedTechIds] = useState([])
  const [allTechnologies, setAllTechnologies] = useState([])
  const [techSearch, setTechSearch] = useState('')
  const [showQuickAddTech, setShowQuickAddTech] = useState(false)
  const [quickTechName, setQuickTechName] = useState('')
  const [quickTechCategory, setQuickTechCategory] = useState('')
  const [addingTech, setAddingTech] = useState(false)

  const [externalImageUrl, setExternalImageUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [notFound, setNotFound] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploadingCount, setUploadingCount] = useState(0)
  const [dragActive, setDragActive] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [mode, setMode] = useState('edit') // edit | preview
  const [contentLang, setContentLang] = useState('en') // en | id
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [savedMediaUrls, setSavedMediaUrls] = useState([])

  const fileInputRef = useRef(null)
  const sessionUploadedUrlsRef = useRef(new Set())
  const syncedSlugRef = useRef(null)
  const uploading = uploadingCount > 0

  useEffect(() => {
    const prev = document.title
    document.title = isNew
      ? 'New Project | Studio CMS'
      : `${form.title || 'Edit Project'} | Studio CMS`
    return () => {
      document.title = prev
    }
  }, [isNew, form.title])

  // Warn before closing tab with unsaved changes
  useEffect(() => {
    if (!dirty) return
    const handleBeforeUnload = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [dirty])

  useEffect(() => {
    // Skip full reload when we just saved and redirected to the updated slug
    if (!isNew && syncedSlugRef.current && syncedSlugRef.current === routeSlug) {
      syncedSlugRef.current = null
      return
    }

    let active = true
    async function load() {
      setLoading(true)
      setLoadError('')
      setNotFound(false)
      try {
        const [techs, project] = await Promise.all([
          getAdminTechnologies(),
          isNew ? Promise.resolve(null) : getAdminProjectBySlugOrId(routeSlug),
        ])
        if (!active) return
        setAllTechnologies(techs)

        if (!isNew && !project) {
          setProjectId(null)
          setNotFound(true)
          return
        }

        if (project) {
          const initialGallery = getProjectImages(project)
          const idTrans = project.translations?.id || {}
          setProjectId(project.id)
          setForm({
            title: project.title || '',
            slug: project.slug || '',
            year: project.year ?? '',
            country_code: project.country_code || '',
            summary: project.summary || '',
            role: project.role || '',
            context: project.context || '',
            description: project.description || '',
            translations: {
              id: {
                title: idTrans.title || '',
                summary: idTrans.summary || '',
                role: idTrans.role || '',
                context: idTrans.context || '',
                description: idTrans.description || '',
              },
            },
            gallery_images: initialGallery,
            project_url: project.project_url || '',
            github_url: project.github_url || '',
            is_published: Boolean(project.is_published),
            is_featured: Boolean(project.is_featured),
            sort_order: project.sort_order ?? 0,
          })
          setSavedMediaUrls(initialGallery.map((item) => item.url))
          setSlugLocked(true)
          const linkedIds = (project.project_technologies || [])
            .map((pt) => pt.technology_id || pt.technologies?.id)
            .filter(Boolean)
          setSelectedTechIds(linkedIds)

          // Normalize legacy UUID URL to clean slug URL
          if (project.slug && routeSlug !== project.slug) {
            syncedSlugRef.current = project.slug
            navigate(`/admin/projects/${encodeURIComponent(project.slug)}`, { replace: true })
          }
        } else {
          setProjectId(null)
          setForm(EMPTY_FORM)
          setSavedMediaUrls([])
          setSlugLocked(false)
          setSelectedTechIds([])
        }
        setDirty(false)
      } catch (err) {
        if (active) setLoadError(err.message || 'Failed to load editor data.')
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
    }
  }, [routeSlug, isNew, navigate])

  const updateField = (key, value) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value }
      if (key === 'title' && !slugLocked) {
        next.slug = slugify(value)
      }
      return next
    })
    setDirty(true)
  }

  const updateLocalizedField = (key, value) => {
    if (contentLang === 'en') {
      updateField(key, value)
      return
    }
    setForm((prev) => ({
      ...prev,
      translations: {
        ...prev.translations,
        [contentLang]: {
          ...(prev.translations?.[contentLang] || {}),
          [key]: value,
        },
      },
    }))
    setDirty(true)
  }

  const getLocalizedFieldValue = (key) => {
    if (contentLang === 'en') return form[key] || ''
    return form.translations?.[contentLang]?.[key] || ''
  }

  const hasIndonesianContent = useMemo(() => {
    const idFields = form.translations?.id || {}
    const hasText = Object.values(idFields).some((v) => String(v || '').trim())
    const hasCaptions = (form.gallery_images || []).some((img) => String(img.caption_id || '').trim())
    return hasText || hasCaptions
  }, [form.translations, form.gallery_images])

  const toggleTechnology = (techId) => {
    setSelectedTechIds((prev) =>
      prev.includes(techId) ? prev.filter((item) => item !== techId) : [...prev, techId]
    )
    setDirty(true)
  }

  const selectedTechObjects = useMemo(() => {
    const idSet = new Set(selectedTechIds)
    return allTechnologies.filter((t) => idSet.has(t.id))
  }, [allTechnologies, selectedTechIds])

  const filteredTechnologies = useMemo(() => {
    const q = techSearch.trim().toLowerCase()
    if (!q) return allTechnologies
    return allTechnologies.filter(
      (tech) =>
        (tech.name || '').toLowerCase().includes(q) ||
        (tech.category || '').toLowerCase().includes(q)
    )
  }, [allTechnologies, techSearch])

  // -------------------------------------------------------------------------
  // Gallery Handlers (multi-upload, URL add, reorder, set cover, caption, remove)
  // -------------------------------------------------------------------------

  const handleUploadFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter(Boolean)
    if (files.length === 0) return

    setUploadingCount((prev) => prev + files.length)
    const added = []
    let failedCount = 0
    let lastError = ''

    for (const file of files) {
      try {
        const { publicUrl } = await uploadProjectCover(file, form.slug || form.title || 'project')
        sessionUploadedUrlsRef.current.add(publicUrl)
        added.push({ url: publicUrl, caption: '' })
      } catch (err) {
        failedCount += 1
        lastError = err.message || 'Upload failed.'
      } finally {
        setUploadingCount((prev) => Math.max(0, prev - 1))
      }
    }

    if (added.length > 0) {
      setForm((prev) => ({
        ...prev,
        gallery_images: [...prev.gallery_images, ...added],
      }))
      setDirty(true)
      pushToast(
        added.length === 1
          ? 'Image uploaded to gallery.'
          : `${added.length} images uploaded to gallery.`
      )
    }

    if (failedCount > 0) {
      pushToast(
        failedCount === 1
          ? lastError
          : `${failedCount} file(s) failed: ${lastError}`,
        'error'
      )
    }

    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleAddExternalUrl = () => {
    const trimmed = externalImageUrl.trim()
    if (!trimmed) return
    if (!isValidOptionalHttpUrl(trimmed)) {
      pushToast('Image URL must start with http:// or https://.', 'error')
      return
    }
    if (form.gallery_images.some((item) => item.url === trimmed)) {
      pushToast('That image URL is already in the gallery.', 'error')
      return
    }
    setForm((prev) => ({
      ...prev,
      gallery_images: [...prev.gallery_images, { url: trimmed, caption: '' }],
    }))
    setExternalImageUrl('')
    setDirty(true)
  }

  const handleMoveImage = (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= form.gallery_images.length) return
    setForm((prev) => {
      const next = [...prev.gallery_images]
      const [moved] = next.splice(index, 1)
      next.splice(target, 0, moved)
      return { ...prev, gallery_images: next }
    })
    setDirty(true)
  }

  const handleSetAsCover = (index) => {
    if (index <= 0 || index >= form.gallery_images.length) return
    setForm((prev) => {
      const next = [...prev.gallery_images]
      const [picked] = next.splice(index, 1)
      next.unshift(picked)
      return { ...prev, gallery_images: next }
    })
    setDirty(true)
  }

  const handleUpdateCaption = (index, caption) => {
    const field = contentLang === 'id' ? 'caption_id' : 'caption'
    setForm((prev) => ({
      ...prev,
      gallery_images: prev.gallery_images.map((item, idx) =>
        idx === index ? { ...item, [field]: caption } : item
      ),
    }))
    setDirty(true)
  }

  const handleRemoveImage = async (index) => {
    const target = form.gallery_images[index]
    if (!target) return
    setForm((prev) => ({
      ...prev,
      gallery_images: prev.gallery_images.filter((_, idx) => idx !== index),
    }))
    setDirty(true)

    // Delete immediately only if uploaded in this unsaved session and not saved in DB
    if (
      sessionUploadedUrlsRef.current.has(target.url) &&
      !savedMediaUrls.includes(target.url)
    ) {
      sessionUploadedUrlsRef.current.delete(target.url)
      await deleteManagedMediaByUrl(target.url)
    }
  }

  const handleQuickAddTech = async (event) => {
    event.preventDefault()
    const name = quickTechName.trim()
    if (!name) return
    setAddingTech(true)
    try {
      const created = await createTechnology({
        name,
        slug: slugify(name),
        category: quickTechCategory.trim(),
      })
      setAllTechnologies((prev) =>
        [...prev, created].sort((a, b) => a.name.localeCompare(b.name))
      )
      setSelectedTechIds((prev) => [...new Set([...prev, created.id])])
      setQuickTechName('')
      setQuickTechCategory('')
      setShowQuickAddTech(false)
      setDirty(true)
      pushToast(`Added "${created.name}" and linked it.`)
    } catch (err) {
      pushToast(err.message || 'Could not add technology.', 'error')
    } finally {
      setAddingTech(false)
    }
  }

  const handleSave = useCallback(
    async (event) => {
      if (event) event.preventDefault()
      if (saving || uploading) return

      if (!form.title.trim()) {
        pushToast('Project title is required.', 'error')
        return
      }
      const cleanSlug = slugify(form.slug || form.title)
      if (!cleanSlug) {
        pushToast('A valid URL slug is required.', 'error')
        return
      }
      if (cleanSlug === 'new') {
        pushToast('Slug "new" is reserved. Please choose another slug.', 'error')
        return
      }
      if (!isValidOptionalHttpUrl(form.project_url)) {
        pushToast('Website URL must start with http:// or https://.', 'error')
        return
      }
      if (!isValidOptionalHttpUrl(form.github_url)) {
        pushToast('GitHub URL must start with http:// or https://.', 'error')
        return
      }
      for (const item of form.gallery_images) {
        if (!isValidOptionalHttpUrl(item.url)) {
          pushToast('All gallery image URLs must start with http:// or https://.', 'error')
          return
        }
      }

      setSaving(true)
      try {
        const payload = {
          ...form,
          slug: cleanSlug,
          cover_image: form.gallery_images[0]?.url || '',
        }

        if (isNew || !projectId) {
          const created = await createProject(payload, selectedTechIds)
          const persistedUrls = getProjectImages(created).map((item) => item.url)
          setProjectId(created.id)
          setSavedMediaUrls(persistedUrls)
          setDirty(false)
          pushToast(`Project "${created.title}" created.`)
          syncedSlugRef.current = created.slug
          navigate(`/admin/projects/${encodeURIComponent(created.slug)}`, { replace: true })
        } else {
          const previousUrls = savedMediaUrls
          const updated = await updateProject(projectId, payload, selectedTechIds)
          const updatedGallery = getProjectImages(updated)
          const nextUrls = updatedGallery.map((item) => item.url)

          setForm((prev) => ({
            ...prev,
            slug: updated.slug,
            gallery_images: updatedGallery,
          }))
          setSavedMediaUrls(nextUrls)
          setDirty(false)

          // Clean up removed managed media objects from Supabase Storage
          const nextUrlSet = new Set(nextUrls)
          for (const prevUrl of previousUrls) {
            if (!nextUrlSet.has(prevUrl) && isManagedMediaUrl(prevUrl)) {
              await deleteManagedMediaByUrl(prevUrl)
            }
          }

          if (updated.slug && updated.slug !== routeSlug) {
            syncedSlugRef.current = updated.slug
            navigate(`/admin/projects/${encodeURIComponent(updated.slug)}`, { replace: true })
          }
          pushToast('Changes saved.')
        }
      } catch (err) {
        pushToast(err.message || 'Could not save project.', 'error')
      } finally {
        setSaving(false)
      }
    },
    [form, isNew, navigate, projectId, pushToast, routeSlug, savedMediaUrls, saving, selectedTechIds, uploading]
  )

  // Cmd+S / Ctrl+S quick save
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
        event.preventDefault()
        handleSave()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleSave])

  const handleDeleteCurrent = async () => {
    if (!projectId) return
    setDeleting(true)
    try {
      await deleteProject({
        id: projectId,
        cover_image: savedMediaUrls[0] || form.gallery_images[0]?.url || '',
        gallery_images: [...new Set([...savedMediaUrls, ...form.gallery_images.map((i) => i.url)])],
      })
      setDirty(false)
      pushToast(`Deleted "${form.title}".`)
      navigate('/admin/projects', { replace: true })
    } catch (err) {
      pushToast(err.message || 'Could not delete project.', 'error')
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-12 w-64 animate-pulse rounded-2xl bg-paper" />
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="h-[520px] animate-pulse rounded-3xl bg-paper" />
          <div className="h-[420px] animate-pulse rounded-3xl bg-paper" />
        </div>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6">
        <h1 className="text-lg font-semibold text-red-900">Failed to load project</h1>
        <p className="mt-1 text-sm text-red-800/85">{loadError}</p>
        <Link
          to="/admin/projects"
          className="mt-4 inline-flex rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white"
        >
          &#8592; Back to Projects
        </Link>
      </div>
    )
  }

  if (notFound) {
    return (
      <div className="rounded-3xl border border-black/[0.06] bg-paper p-10 text-center">
        <h1 className="text-xl font-semibold">Project not found</h1>
        <p className="mt-2 text-sm text-muted">This project may have been deleted.</p>
        <Link
          to="/admin/projects"
          className="mt-5 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white"
        >
          Back to Projects
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 pb-12">
      {/* Sticky editor toolbar */}
      <div className="sticky top-[68px] z-20 rounded-2xl border border-black/[0.08] bg-paper/95 px-4 py-3 shadow-xs backdrop-blur-xl lg:top-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/projects"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-paper px-3 py-1.5 text-xs font-medium text-ink/75 transition hover:text-ink"
            >
              &#8592; Projects
            </Link>
            <h1 className="max-w-[240px] truncate text-base font-semibold tracking-tight sm:max-w-md sm:text-lg">
              {isNew ? 'New Project' : form.title || 'Untitled Project'}
            </h1>
            {dirty && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-900">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Unsaved
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Edit / Preview switcher */}
            <div className="flex items-center rounded-full border border-black/[0.08] bg-paper p-0.5">
              <button
                type="button"
                onClick={() => setMode('edit')}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                  mode === 'edit' ? 'bg-ink text-white' : 'text-muted hover:text-ink'
                }`}
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => setMode('preview')}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition ${
                  mode === 'preview' ? 'bg-ink text-white' : 'text-muted hover:text-ink'
                }`}
              >
                Preview
              </button>
            </div>

            {!isNew && form.is_published && form.slug && (
              <Link
                to={`/work/${encodeURIComponent(form.slug)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-black/[0.08] bg-paper px-3.5 py-1.5 text-xs font-medium text-ink/75 hover:text-ink"
              >
                View Live &#8599;
              </Link>
            )}

            <button
              type="submit"
              disabled={saving || uploading}
              className="cursor-pointer rounded-full bg-accent px-5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? 'Saving...' : isNew ? 'Create Project' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {mode === 'preview' ? (
        <ProjectLivePreview
          form={form}
          selectedTechs={selectedTechObjects}
          previewLang={contentLang}
          onChangePreviewLang={setContentLang}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {/* Left main column */}
          <div className="min-w-0 space-y-6">
            {/* Content language switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/[0.06] bg-paper px-4 py-3">
              <div>
                <p className="text-xs font-semibold text-ink">Content Language</p>
                <p className="text-[11px] text-muted">
                  {contentLang === 'en'
                    ? 'Primary English version (required title & slug).'
                    : 'Optional Indonesian version — empty fields automatically fall back to English.'}
                </p>
              </div>
              <div className="flex items-center rounded-full border border-black/[0.08] bg-surface p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setContentLang('en')}
                  className={`cursor-pointer rounded-full px-3 py-1 transition ${
                    contentLang === 'en' ? 'bg-ink text-white' : 'text-muted hover:text-ink'
                  }`}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => setContentLang('id')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 transition ${
                    contentLang === 'id' ? 'bg-ink text-white' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>Indonesia (ID)</span>
                  {hasIndonesianContent && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        contentLang === 'id' ? 'bg-emerald-400' : 'bg-emerald-500'
                      }`}
                      title="Has Indonesian translation"
                    />
                  )}
                </button>
              </div>
            </div>

            {/* Basic info */}
            <section className="rounded-3xl border border-black/[0.06] bg-paper p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-ink">Identity</h2>
                <span className="rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                  {contentLang.toUpperCase()}
                </span>
              </div>
              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="proj-title" className={labelBase}>
                    Project Title {contentLang === 'en' ? '*' : '(ID · optional)'}
                  </label>
                  <input
                    id="proj-title"
                    type="text"
                    required={contentLang === 'en'}
                    value={getLocalizedFieldValue('title')}
                    onChange={(e) => updateLocalizedField('title', e.target.value)}
                    placeholder={
                      contentLang === 'id'
                        ? form.title || 'Judul proyek dalam Bahasa Indonesia...'
                        : 'e.g. Medicare EMR Platform'
                    }
                    className={inputBase}
                  />
                </div>

                {contentLang === 'en' && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label
                        htmlFor="proj-slug"
                        className="text-xs font-semibold uppercase tracking-wider text-muted"
                      >
                        URL Slug *
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setSlugLocked(false)
                          updateField('slug', slugify(form.title))
                        }}
                        className="cursor-pointer text-[11px] font-medium text-accent hover:underline"
                      >
                        Generate from title
                      </button>
                    </div>
                    <div className="flex items-center overflow-hidden rounded-xl border border-black/10 bg-surface/40 focus-within:border-accent focus-within:bg-paper focus-within:ring-2 focus-within:ring-accent/15">
                      <span className="border-r border-black/[0.07] bg-surface px-3 py-2.5 font-mono text-xs text-muted">
                        /work/
                      </span>
                      <input
                        id="proj-slug"
                        type="text"
                        required
                        value={form.slug}
                        onChange={(e) => {
                          setSlugLocked(true)
                          updateField('slug', e.target.value)
                        }}
                        onBlur={() => updateField('slug', slugify(form.slug))}
                        placeholder="medicare-emr"
                        className="w-full bg-transparent px-3 py-2.5 font-mono text-sm text-ink outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="proj-summary" className={labelBase}>
                    Short Summary {contentLang === 'id' ? '(ID · optional)' : ''}
                  </label>
                  <textarea
                    id="proj-summary"
                    rows={2}
                    value={getLocalizedFieldValue('summary')}
                    onChange={(e) => updateLocalizedField('summary', e.target.value)}
                    placeholder={
                      contentLang === 'id'
                        ? form.summary || 'Ringkasan singkat 1–2 kalimat dalam Bahasa Indonesia...'
                        : 'One or two crisp sentences displayed on the /work card and detail header.'
                    }
                    className={inputBase}
                  />
                </div>
              </div>
            </section>

            {/* Project Gallery (Multi-image + Auto-slider) */}
            <section className="rounded-3xl border border-black/[0.06] bg-paper p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-ink">
                    Project Gallery ({form.gallery_images.length})
                  </h2>
                  <p className="text-xs text-muted">
                    Upload multiple screenshots — image #1 is the cover; 2+ images auto-slide on{' '}
                    <code className="text-[11px]">/work</code> and{' '}
                    <code className="text-[11px]">/work/:slug</code>.
                  </p>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                className="hidden"
                onChange={(e) => handleUploadFiles(e.target.files)}
              />

              {/* Multi-file dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragActive(true)
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault()
                  setDragActive(false)
                  if (e.dataTransfer.files?.length) {
                    handleUploadFiles(e.dataTransfer.files)
                  }
                }}
                className={`mt-4 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-7 text-center transition ${
                  dragActive
                    ? 'border-accent bg-accent/5'
                    : 'border-black/10 bg-surface/50'
                }`}
              >
                <p className="text-sm font-medium text-ink">
                  {uploading
                    ? `Uploading ${uploadingCount} image${uploadingCount > 1 ? 's' : ''}...`
                    : 'Drag & drop one or multiple images here'}
                </p>
                <p className="mt-1 text-xs text-muted">
                  JPG, PNG, WebP, GIF, or AVIF · max 5 MB each
                </p>
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-3.5 cursor-pointer rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-ink/85 disabled:opacity-50"
                >
                  {uploading ? 'Uploading...' : 'Select images'}
                </button>
              </div>

              {/* Add external URL */}
              <div className="mt-4">
                <label htmlFor="proj-add-url" className={labelBase}>
                  Or Add Image by URL
                </label>
                <div className="flex gap-2">
                  <input
                    id="proj-add-url"
                    type="url"
                    value={externalImageUrl}
                    onChange={(e) => setExternalImageUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleAddExternalUrl()
                      }
                    }}
                    placeholder="https://..."
                    className={inputBase}
                  />
                  <button
                    type="button"
                    disabled={!externalImageUrl.trim()}
                    onClick={handleAddExternalUrl}
                    className="shrink-0 cursor-pointer rounded-xl border border-black/10 bg-paper px-4 py-2 text-xs font-semibold text-ink transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Add URL
                  </button>
                </div>
              </div>

              {/* Ordered images list */}
              {form.gallery_images.length > 0 && (
                <div className="mt-5 space-y-3">
                  {form.gallery_images.map((img, index) => (
                    <div
                      key={img.url}
                      className="flex flex-col gap-3 overflow-hidden rounded-2xl border border-black/[0.06] bg-surface/40 p-3 sm:flex-row sm:items-center"
                    >
                      <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl bg-paper sm:h-20 sm:w-28">
                        <img
                          src={img.url}
                          alt={img.caption || `Slide ${index + 1}`}
                          className="h-full w-full object-contain p-1"
                        />
                        <span
                          className={`absolute left-1.5 top-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            index === 0
                              ? 'bg-accent text-white'
                              : 'bg-ink/75 text-white'
                          }`}
                        >
                          {index === 0 ? 'Cover' : `#${index + 1}`}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <a
                            href={img.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={img.url}
                            className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted hover:text-accent hover:underline"
                          >
                            {formatMediaLabel(img.url)}
                          </a>
                          {isManagedMediaUrl(img.url) && (
                            <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                              Storage
                            </span>
                          )}
                        </div>
                        <input
                          type="text"
                          value={contentLang === 'id' ? img.caption_id || '' : img.caption || ''}
                          onChange={(e) => handleUpdateCaption(index, e.target.value)}
                          placeholder={
                            contentLang === 'id'
                              ? img.caption || 'Caption slide dalam Bahasa Indonesia (opsional)...'
                              : 'Optional caption shown below this slide...'
                          }
                          className="w-full rounded-lg border border-black/[0.08] bg-paper px-3 py-1.5 text-xs text-ink outline-none placeholder:text-muted/65 focus:border-accent"
                        />
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5 sm:flex-col sm:items-end">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => handleMoveImage(index, -1)}
                            title="Move up"
                            aria-label={`Move image ${index + 1} earlier`}
                            className="cursor-pointer rounded-lg border border-black/[0.08] bg-paper px-2 py-1 text-xs text-ink/75 hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            disabled={index === form.gallery_images.length - 1}
                            onClick={() => handleMoveImage(index, 1)}
                            title="Move down"
                            aria-label={`Move image ${index + 1} later`}
                            className="cursor-pointer rounded-lg border border-black/[0.08] bg-paper px-2 py-1 text-xs text-ink/75 hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            ↓
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          {index > 0 && (
                            <button
                              type="button"
                              onClick={() => handleSetAsCover(index)}
                              className="cursor-pointer rounded-full border border-black/[0.08] bg-paper px-2.5 py-1 text-[11px] font-medium text-ink/75 hover:text-accent"
                            >
                              Set cover
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(index)}
                            className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium text-red-600 hover:bg-red-50"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Case Study Detail */}
            <section className="rounded-3xl border border-black/[0.06] bg-paper p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-ink">Case Study Details</h2>
                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {contentLang.toUpperCase()}
                  </span>
                </div>
                <span className="text-xs text-muted">
                  Separate paragraphs with a blank line
                </span>
              </div>

              <div className="mt-4 space-y-5">
                <div>
                  <label htmlFor="proj-role" className={labelBase}>
                    My Role {contentLang === 'id' ? '(ID · optional)' : ''}
                  </label>
                  <textarea
                    id="proj-role"
                    rows={3}
                    value={getLocalizedFieldValue('role')}
                    onChange={(e) => updateLocalizedField('role', e.target.value)}
                    placeholder={
                      contentLang === 'id'
                        ? form.role || 'Peran dan tanggung jawab dalam Bahasa Indonesia...'
                        : 'Lead Software Developer — designed schema, built clinical modules, and deployed production infrastructure.'
                    }
                    className={inputBase}
                  />
                </div>

                <div>
                  <label htmlFor="proj-context" className={labelBase}>
                    Context {contentLang === 'id' ? '(ID · optional)' : ''}
                  </label>
                  <textarea
                    id="proj-context"
                    rows={5}
                    value={getLocalizedFieldValue('context')}
                    onChange={(e) => updateLocalizedField('context', e.target.value)}
                    placeholder={
                      contentLang === 'id'
                        ? form.context || 'Latar belakang, pengguna, dan masalah yang diselesaikan...'
                        : 'Background, audience, constraints, and problem being addressed...'
                    }
                    className={inputBase}
                  />
                </div>

                <div>
                  <label htmlFor="proj-description" className={labelBase}>
                    Description {contentLang === 'id' ? '(ID · optional)' : ''}
                  </label>
                  <textarea
                    id="proj-description"
                    rows={7}
                    value={getLocalizedFieldValue('description')}
                    onChange={(e) => updateLocalizedField('description', e.target.value)}
                    placeholder={
                      contentLang === 'id'
                        ? form.description || 'Keputusan arsitektur, fitur utama, tantangan teknis, dan dampaknya...'
                        : 'Architecture decisions, key features, technical challenges, and impact...'
                    }
                    className={inputBase}
                  />
                </div>
              </div>
            </section>
          </div>

          {/* Right sidebar column */}
          <div className="min-w-0 space-y-6">
            {/* Publishing */}
            <section className="rounded-3xl border border-black/[0.06] bg-paper p-5">
              <h2 className="text-sm font-semibold text-ink">Publishing</h2>

              <div className="mt-4 space-y-3">
                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-black/[0.06] bg-surface/50 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-ink">Published</p>
                    <p className="text-xs text-muted">Visible on /work and /work/:slug</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.is_published}
                    onChange={(e) => updateField('is_published', e.target.checked)}
                    className="h-4 w-4 accent-accent"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-black/[0.06] bg-surface/50 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-ink">Featured</p>
                    <p className="text-xs text-muted">Pinned first on Work &amp; Home</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) => updateField('is_featured', e.target.checked)}
                    className="h-4 w-4 accent-accent"
                  />
                </label>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="proj-year" className={labelBase}>
                    Year
                  </label>
                  <input
                    id="proj-year"
                    type="number"
                    min="2000"
                    max="2100"
                    value={form.year}
                    onChange={(e) => updateField('year', e.target.value)}
                    placeholder="2025"
                    className={inputBase}
                  />
                </div>

                <div>
                  <label htmlFor="proj-order" className={labelBase}>
                    Sort Order
                  </label>
                  <input
                    id="proj-order"
                    type="number"
                    value={form.sort_order}
                    onChange={(e) => updateField('sort_order', e.target.value)}
                    className={inputBase}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="proj-country" className={labelBase}>
                  Country / Region
                </label>
                <div className="flex items-center gap-2.5">
                  {form.country_code && (
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/[0.08] bg-surface/60">
                      <CountryFlag code={form.country_code} className="h-4 w-6" />
                    </span>
                  )}
                  <select
                    id="proj-country"
                    value={form.country_code}
                    onChange={(e) => updateField('country_code', e.target.value)}
                    className={inputBase}
                  >
                    <option value="">None (hidden)</option>
                    {COUNTRY_OPTIONS.map((opt) => (
                      <option key={opt.code} value={opt.code}>
                        {opt.en} ({opt.code})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Links */}
            <section className="rounded-3xl border border-black/[0.06] bg-paper p-5">
              <h2 className="text-sm font-semibold text-ink">External Links</h2>
              <div className="mt-4 space-y-4">
                <div>
                  <label htmlFor="proj-url" className={labelBase}>
                    Website URL
                  </label>
                  <input
                    id="proj-url"
                    type="url"
                    value={form.project_url}
                    onChange={(e) => updateField('project_url', e.target.value)}
                    placeholder="https://example.com"
                    className={inputBase}
                  />
                </div>

                <div>
                  <label htmlFor="proj-github" className={labelBase}>
                    Source Code / GitHub URL
                  </label>
                  <input
                    id="proj-github"
                    type="url"
                    value={form.github_url}
                    onChange={(e) => updateField('github_url', e.target.value)}
                    placeholder="https://github.com/..."
                    className={inputBase}
                  />
                </div>
              </div>
            </section>

            {/* Tools / Technologies Picker */}
            <section className="rounded-3xl border border-black/[0.06] bg-paper p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-ink">
                  Tools &amp; Stack ({selectedTechIds.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setShowQuickAddTech((prev) => !prev)}
                  className="cursor-pointer text-xs font-semibold text-accent hover:underline"
                >
                  {showQuickAddTech ? 'Close' : '+ Quick add'}
                </button>
              </div>

              {showQuickAddTech && (
                <div className="mt-3 space-y-2.5 rounded-2xl border border-accent/20 bg-accent/[0.04] p-3">
                  <input
                    type="text"
                    value={quickTechName}
                    onChange={(e) => setQuickTechName(e.target.value)}
                    placeholder="Tool name (e.g. Laravel)"
                    className="w-full rounded-lg border border-black/10 bg-paper px-3 py-1.5 text-xs text-ink outline-none focus:border-accent"
                  />
                  <input
                    type="text"
                    value={quickTechCategory}
                    onChange={(e) => setQuickTechCategory(e.target.value)}
                    placeholder="Category (optional, e.g. Backend)"
                    className="w-full rounded-lg border border-black/10 bg-paper px-3 py-1.5 text-xs text-ink outline-none focus:border-accent"
                  />
                  <button
                    type="button"
                    disabled={addingTech || !quickTechName.trim()}
                    onClick={handleQuickAddTech}
                    className="w-full cursor-pointer rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent/90 disabled:opacity-50"
                  >
                    {addingTech ? 'Adding...' : 'Add & select tool'}
                  </button>
                </div>
              )}

              {selectedTechObjects.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {selectedTechObjects.map((tech) => (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => toggleTechnology(tech.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs font-medium text-white transition hover:bg-ink/80"
                    >
                      <span>{tech.name}</span>
                      <span aria-hidden="true" className="text-[10px] opacity-75">
                        ✕
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-3">
                <input
                  type="search"
                  value={techSearch}
                  onChange={(e) => setTechSearch(e.target.value)}
                  placeholder="Filter tools..."
                  className="w-full rounded-xl border border-black/[0.08] bg-surface/50 px-3 py-1.5 text-xs text-ink outline-none focus:border-accent focus:bg-paper"
                />
              </div>

              <div className="mt-3 max-h-56 space-y-1 overflow-y-auto pr-1">
                {filteredTechnologies.length === 0 ? (
                  <p className="py-4 text-center text-xs text-muted">
                    No matching tools. Use &ldquo;+ Quick add&rdquo; above.
                  </p>
                ) : (
                  filteredTechnologies.map((tech) => {
                    const checked = selectedTechIds.includes(tech.id)
                    return (
                      <button
                        key={tech.id}
                        type="button"
                        onClick={() => toggleTechnology(tech.id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                          checked
                            ? 'bg-accent/10 font-semibold text-accent'
                            : 'text-ink/80 hover:bg-surface'
                        }`}
                      >
                        <span className="truncate">{tech.name}</span>
                        <span className="ml-2 shrink-0 text-[10px] text-muted">
                          {checked ? 'Selected' : tech.category || ''}
                        </span>
                      </button>
                    )
                  })
                )}
              </div>
            </section>

            {/* Danger zone */}
            {!isNew && (
              <section className="rounded-3xl border border-red-200/70 bg-red-50/40 p-5">
                <h2 className="text-sm font-semibold text-red-900">Danger Zone</h2>
                <p className="mt-1 text-xs text-red-800/75">
                  Permanently delete this project and all uploaded gallery images.
                </p>
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(true)}
                  className="mt-3 cursor-pointer rounded-full border border-red-300 bg-paper px-4 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-600 hover:text-white"
                >
                  Delete Project
                </button>
              </section>
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        open={showDeleteModal}
        title={`Delete "${form.title}"?`}
        description={
          'This action cannot be undone. The project, its technology links, and all uploaded gallery images will be permanently removed.'
        }
        confirmLabel="Delete project"
        busy={deleting}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteCurrent}
      />
    </form>
  )
}
