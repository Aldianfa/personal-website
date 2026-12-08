import { supabase } from '../supabaseClient'
import { getProjectImages } from './projectMedia'
import { normalizeCountryCode } from './countryPresets'

export const MEDIA_BUCKET = 'portfolio-media'
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024 // 5 MB
export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
]

export function slugify(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function isValidOptionalHttpUrl(value) {
  const trimmed = String(value || '').trim()
  if (!trimmed) return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function formatSupabaseError(error, fallback = 'Something went wrong.') {
  if (!error) return fallback
  const message = error.message || fallback
  if (error.code === '23505') {
    if (message.includes('slug')) {
      return 'That slug is already in use. Please choose a different slug.'
    }
    return 'A duplicate entry already exists.'
  }
  if (error.code === '42501' || message.toLowerCase().includes('row-level security')) {
    return 'Permission denied by Supabase RLS. Make sure you ran docs/sql/cms-setup.sql and are signed in as admin.'
  }
  if (error.code === '42703') {
    return 'Database column missing. Please run docs/sql/cms-setup.sql in the Supabase SQL Editor.'
  }
  return message
}

function extractStoragePathFromPublicUrl(publicUrl) {
  if (!publicUrl || typeof publicUrl !== 'string') return null
  const marker = `/storage/v1/object/public/${MEDIA_BUCKET}/`
  const idx = publicUrl.indexOf(marker)
  if (idx === -1) return null
  const rawPath = publicUrl.slice(idx + marker.length).split('?')[0]
  try {
    return decodeURIComponent(rawPath)
  } catch {
    return rawPath
  }
}

export function isManagedMediaUrl(url) {
  return Boolean(extractStoragePathFromPublicUrl(url))
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export async function signInAdmin(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  })
  if (error) throw new Error(formatSupabaseError(error, 'Failed to sign in.'))
  return data
}

export async function signOutAdmin() {
  const { error } = await supabase.auth.signOut()
  if (error) throw new Error(formatSupabaseError(error, 'Failed to sign out.'))
}

export async function getAdminSession() {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw new Error(formatSupabaseError(error, 'Failed to read session.'))
  return data.session
}

export function subscribeAdminAuth(callback) {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session)
  })
  return () => subscription.unsubscribe()
}

// ---------------------------------------------------------------------------
// Media Storage
// ---------------------------------------------------------------------------

export async function uploadProjectCover(file, slugHint = 'project') {
  if (!file) throw new Error('No file selected.')
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Unsupported image type. Use JPG, PNG, WebP, GIF, or AVIF.')
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error('Image is too large. Maximum size is 5 MB.')
  }

  const extMap = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'image/avif': 'avif',
  }
  const ext = extMap[file.type] || 'webp'
  const safeBase = slugify(slugHint) || 'project'
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
  const filePath = `projects/${safeBase}-${uniqueSuffix}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from(MEDIA_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false,
    })

  if (uploadError) {
    if (uploadError.message?.toLowerCase().includes('bucket not found')) {
      throw new Error(
        `Storage bucket "${MEDIA_BUCKET}" not found. Run docs/sql/cms-setup.sql in Supabase SQL Editor first.`
      )
    }
    throw new Error(formatSupabaseError(uploadError, 'Failed to upload image.'))
  }

  const { data } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath)
  return {
    publicUrl: data.publicUrl,
    path: filePath,
  }
}

export async function deleteManagedMediaByUrl(publicUrl) {
  const path = extractStoragePathFromPublicUrl(publicUrl)
  if (!path) return false
  const { error } = await supabase.storage.from(MEDIA_BUCKET).remove([path])
  if (error) {
    console.warn('Could not remove previous storage object:', error.message)
    return false
  }
  return true
}

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

function normalizeGalleryImages(rawGallery, fallbackCover) {
  const seen = new Set()
  const gallery = []

  const add = (url, caption = '', captionId = '') => {
    const cleanUrl = String(url || '').trim()
    if (!cleanUrl || seen.has(cleanUrl)) return
    seen.add(cleanUrl)
    const entry = {
      url: cleanUrl,
      caption: String(caption || '').trim(),
    }
    const cleanCaptionId = String(captionId || '').trim()
    if (cleanCaptionId) {
      entry.caption_id = cleanCaptionId
    }
    gallery.push(entry)
  }

  if (Array.isArray(rawGallery)) {
    for (const item of rawGallery) {
      if (typeof item === 'string') add(item, '', '')
      else if (item && typeof item === 'object') {
        add(item.url, item.caption, item.caption_id)
      }
    }
  }

  if (gallery.length === 0 && fallbackCover) {
    add(fallbackCover, '', '')
  }

  return gallery
}

function normalizeTranslations(rawTranslations) {
  if (!rawTranslations || typeof rawTranslations !== 'object') return {}
  const result = {}
  const fields = ['title', 'summary', 'role', 'context', 'description']

  for (const [langCode, values] of Object.entries(rawTranslations)) {
    if (!values || typeof values !== 'object') continue
    const cleaned = {}
    for (const key of fields) {
      const text = String(values[key] || '').trim()
      if (text) cleaned[key] = text
    }
    if (Object.keys(cleaned).length > 0) {
      result[langCode] = cleaned
    }
  }

  return result
}

function normalizeProjectPayload(raw) {
  const yearNum =
    raw.year === '' || raw.year === null || raw.year === undefined
      ? null
      : Number.parseInt(raw.year, 10)
  const sortOrderNum =
    raw.sort_order === '' || raw.sort_order === null || raw.sort_order === undefined
      ? 0
      : Number.parseInt(raw.sort_order, 10)

  const galleryImages = normalizeGalleryImages(raw.gallery_images, raw.cover_image)
  const coverImage = galleryImages[0]?.url || String(raw.cover_image || '').trim() || null
  const translations = normalizeTranslations(raw.translations)
  const countryCode = normalizeCountryCode(raw.country_code) || null

  return {
    title: String(raw.title || '').trim(),
    slug: slugify(raw.slug || raw.title),
    year: Number.isNaN(yearNum) ? null : yearNum,
    country_code: countryCode,
    summary: String(raw.summary || '').trim() || null,
    role: String(raw.role || '').trim() || null,
    context: String(raw.context || '').trim() || null,
    description: String(raw.description || '').trim() || null,
    cover_image: coverImage,
    gallery_images: galleryImages,
    translations,
    project_url: String(raw.project_url || '').trim() || null,
    github_url: String(raw.github_url || '').trim() || null,
    is_featured: Boolean(raw.is_featured),
    is_published: Boolean(raw.is_published),
    sort_order: Number.isNaN(sortOrderNum) ? 0 : sortOrderNum,
  }
}

async function syncProjectTechnologies(projectId, technologyIds) {
  const desired = [...new Set((technologyIds || []).filter(Boolean))]

  const { data: existingRows, error: fetchError } = await supabase
    .from('project_technologies')
    .select('technology_id')
    .eq('project_id', projectId)

  if (fetchError) {
    throw new Error(formatSupabaseError(fetchError, 'Failed to load linked technologies.'))
  }

  const current = new Set((existingRows || []).map((row) => row.technology_id))
  const desiredSet = new Set(desired)

  const toDelete = [...current].filter((id) => !desiredSet.has(id))
  const toInsert = desired.filter((id) => !current.has(id))

  if (toDelete.length > 0) {
    const { error: deleteError } = await supabase
      .from('project_technologies')
      .delete()
      .eq('project_id', projectId)
      .in('technology_id', toDelete)
    if (deleteError) {
      throw new Error(formatSupabaseError(deleteError, 'Failed to remove unlinked technologies.'))
    }
  }

  if (toInsert.length > 0) {
    const { error: insertError } = await supabase
      .from('project_technologies')
      .insert(toInsert.map((technology_id) => ({ project_id: projectId, technology_id })))
    if (insertError) {
      throw new Error(formatSupabaseError(insertError, 'Failed to link technologies.'))
    }
  }
}

export async function getAdminProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select(`
      *,
      project_technologies (
        technology_id,
        technologies (*)
      )
    `)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to fetch projects.'))
  }
  return data || []
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function getAdminProjectBySlugOrId(slugOrId) {
  const key = String(slugOrId || '').trim()
  if (!key) return null

  const selectQuery = `
      *,
      project_technologies (
        technology_id,
        technologies (*)
      )
    `

  // Try matching by slug first
  const { data: bySlug, error: slugError } = await supabase
    .from('projects')
    .select(selectQuery)
    .eq('slug', key)
    .maybeSingle()

  if (slugError) {
    throw new Error(formatSupabaseError(slugError, 'Failed to load project.'))
  }
  if (bySlug) return bySlug

  // Graceful fallback if someone opens an older UUID link
  if (UUID_REGEX.test(key)) {
    const { data: byId, error: idError } = await supabase
      .from('projects')
      .select(selectQuery)
      .eq('id', key)
      .maybeSingle()

    if (idError) {
      throw new Error(formatSupabaseError(idError, 'Failed to load project.'))
    }
    return byId
  }

  return null
}

function isMissingColumnCacheError(error, columnName) {
  if (!error) return false
  const msg = String(error.message || '').toLowerCase()
  return (
    (error.code === 'PGRST204' || error.code === '42703' || msg.includes('schema cache')) &&
    msg.includes(columnName.toLowerCase())
  )
}

async function writeProjectWithColumnFallback(operation, payload) {
  let attemptPayload = { ...payload }
  for (let i = 0; i < 3; i += 1) {
    const res = await operation(attemptPayload)
    if (!res.error) return res

    if (
      'translations' in attemptPayload &&
      isMissingColumnCacheError(res.error, 'translations')
    ) {
      if (Object.keys(attemptPayload.translations || {}).length > 0) {
        throw new Error(
          'Column "translations" is missing in Supabase. Run docs/sql/cms-setup.sql in the Supabase SQL Editor to save Indonesian translations.'
        )
      }
      delete attemptPayload.translations
      continue
    }

    if (
      'country_code' in attemptPayload &&
      isMissingColumnCacheError(res.error, 'country_code')
    ) {
      if (attemptPayload.country_code) {
        throw new Error(
          'Column "country_code" is missing in Supabase. Run docs/sql/cms-setup.sql in the Supabase SQL Editor to save project country.'
        )
      }
      delete attemptPayload.country_code
      continue
    }

    return res
  }
  return operation(attemptPayload)
}

export async function createProject(rawPayload, technologyIds = []) {
  const payload = normalizeProjectPayload(rawPayload)

  const { data, error } = await writeProjectWithColumnFallback(
    (body) => supabase.from('projects').insert(body).select('*').single(),
    payload
  )

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to create project.'))
  }

  if (technologyIds.length > 0) {
    await syncProjectTechnologies(data.id, technologyIds)
  }

  return data
}

export async function updateProject(id, rawPayload, technologyIds = []) {
  const payload = normalizeProjectPayload(rawPayload)

  const { data, error } = await writeProjectWithColumnFallback(
    (body) => supabase.from('projects').update(body).eq('id', id).select('*').single(),
    payload
  )

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to update project.'))
  }

  await syncProjectTechnologies(id, technologyIds)
  return data
}

export async function patchProject(id, partial) {
  const { data, error } = await supabase
    .from('projects')
    .update(partial)
    .eq('id', id)
    .select('*')
    .single()

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to update project.'))
  }
  return data
}

export async function reorderProjects(orderedProjects) {
  const updates = orderedProjects
    .map((project, index) => ({ id: project.id, nextOrder: index, prevOrder: project.sort_order }))
    .filter((item) => item.nextOrder !== item.prevOrder)

  for (const item of updates) {
    const { error } = await supabase
      .from('projects')
      .update({ sort_order: item.nextOrder })
      .eq('id', item.id)
    if (error) {
      throw new Error(formatSupabaseError(error, 'Failed to save project order.'))
    }
  }
}

export async function deleteProject(project) {
  const { error } = await supabase.from('projects').delete().eq('id', project.id)
  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to delete project.'))
  }
  const urlsToClean = new Set(getProjectImages(project).map((item) => item.url))
  if (project.cover_image) urlsToClean.add(project.cover_image)
  for (const url of urlsToClean) {
    await deleteManagedMediaByUrl(url)
  }
}

// ---------------------------------------------------------------------------
// Technologies
// ---------------------------------------------------------------------------

function normalizeTechnologyPayload(raw) {
  const name = String(raw.name || '').trim()
  return {
    name,
    slug: slugify(raw.slug || name),
    category: String(raw.category || '').trim() || null,
    icon_url: String(raw.icon_url || '').trim() || null,
  }
}

export async function getAdminTechnologies() {
  const { data, error } = await supabase
    .from('technologies')
    .select(`
      *,
      project_technologies (
        project_id
      )
    `)
    .order('category', { ascending: true, nullsFirst: false })
    .order('name', { ascending: true })

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to load technologies.'))
  }

  return (data || []).map((item) => ({
    ...item,
    project_count: item.project_technologies?.length || 0,
  }))
}

export async function createTechnology(rawPayload) {
  const payload = normalizeTechnologyPayload(rawPayload)
  const { data, error } = await supabase
    .from('technologies')
    .insert(payload)
    .select('*')
    .single()

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to create technology.'))
  }
  return { ...data, project_count: 0 }
}

export async function updateTechnology(id, rawPayload) {
  const payload = normalizeTechnologyPayload(rawPayload)
  const { data, error } = await supabase
    .from('technologies')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single()

  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to update technology.'))
  }
  return data
}

export async function deleteTechnology(id) {
  const { error } = await supabase.from('technologies').delete().eq('id', id)
  if (error) {
    throw new Error(formatSupabaseError(error, 'Failed to delete technology.'))
  }
}
