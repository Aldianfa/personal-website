import { supabase } from '../supabaseClient'
import {
  DEFAULT_CMS_APPEARANCE,
  normalizeCmsAppearance,
  readCachedCmsAppearance,
  writeCachedCmsAppearance,
} from './cmsAppearancePresets'

export const DOCUMENTS_BUCKET = 'portfolio-documents'
export const BRANDING_BUCKET = 'portfolio-media'
export const MAX_CV_BYTES = 10 * 1024 * 1024 // 10 MB
export const MAX_LOGO_BYTES = 2 * 1024 * 1024 // 2 MB

function isValidOptionalHttpUrl(value) {
  const trimmed = String(value || '').trim()
  if (!trimmed) return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

function formatSettingsError(error, fallback) {
  if (!error) return fallback
  const msg = error.message || fallback
  if (error.code === '42501' || msg.toLowerCase().includes('row-level security')) {
    return 'Permission denied by Supabase RLS. Make sure you ran docs/sql/site-settings-cms-setup.sql and are signed in as admin.'
  }
  return msg
}

export const DEFAULT_SITE_SETTINGS = {
  id: 'default',
  email: 'aldianfa7@gmail.com',
  website_label: 'izzul.dev',
  cv_url: '/cv.pdf',
  cv_filename: 'CV-Aldian-Faizzul-Anwar.pdf',
  linkedin_url: 'https://www.linkedin.com/in/aldianfa/',
  github_url: 'https://github.com/Aldianfa',
  instagram_url: '',
  x_url: '',
  cms_appearance: DEFAULT_CMS_APPEARANCE,
}

function extractDocumentPathFromUrl(publicUrl) {
  if (!publicUrl || typeof publicUrl !== 'string') return null
  const marker = `/storage/v1/object/public/${DOCUMENTS_BUCKET}/`
  const idx = publicUrl.indexOf(marker)
  if (idx === -1) return null
  const rawPath = publicUrl.slice(idx + marker.length).split('?')[0]
  try {
    return decodeURIComponent(rawPath)
  } catch {
    return rawPath
  }
}

export function isManagedDocumentUrl(url) {
  return Boolean(extractDocumentPathFromUrl(url))
}

export function isValidCvUrl(value) {
  const trimmed = String(value || '').trim()
  if (!trimmed) return true
  if (trimmed.startsWith('/')) return true
  return isValidOptionalHttpUrl(trimmed)
}

/**
 * Returns a URL suitable for triggering a direct file download.
 * For Supabase Storage public URLs, appends `?download=<filename>` so browsers
 * download the PDF directly with the chosen filename instead of only opening inline.
 */
export function getCvDownloadUrl(cvUrl, filename = 'CV-Izzul.pdf') {
  const cleanUrl = String(cvUrl || '').trim() || DEFAULT_SITE_SETTINGS.cv_url
  const cleanName = String(filename || '').trim() || DEFAULT_SITE_SETTINGS.cv_filename

  if (cleanUrl.includes('/storage/v1/object/public/')) {
    try {
      const parsed = new URL(cleanUrl)
      parsed.searchParams.set('download', cleanName)
      return parsed.toString()
    } catch {
      return cleanUrl
    }
  }
  return cleanUrl
}

export function mergeSiteSettings(row) {
  const cachedAppearance = readCachedCmsAppearance()
  if (!row || typeof row !== 'object') {
    return {
      ...DEFAULT_SITE_SETTINGS,
      cms_appearance: cachedAppearance,
    }
  }
  const hasRemoteAppearance =
    row.cms_appearance &&
    typeof row.cms_appearance === 'object' &&
    Object.keys(row.cms_appearance).length > 0
  const mergedAppearance = hasRemoteAppearance
    ? normalizeCmsAppearance(row.cms_appearance)
    : cachedAppearance

  if (hasRemoteAppearance) {
    writeCachedCmsAppearance(mergedAppearance)
  }

  return {
    id: row.id || 'default',
    email: String(row.email || '').trim() || DEFAULT_SITE_SETTINGS.email,
    website_label: String(row.website_label || '').trim() || DEFAULT_SITE_SETTINGS.website_label,
    cv_url: String(row.cv_url || '').trim() || DEFAULT_SITE_SETTINGS.cv_url,
    cv_filename: String(row.cv_filename || '').trim() || DEFAULT_SITE_SETTINGS.cv_filename,
    linkedin_url: String(row.linkedin_url || '').trim(),
    github_url: String(row.github_url || '').trim(),
    instagram_url: String(row.instagram_url || '').trim(),
    x_url: String(row.x_url || '').trim(),
    cms_appearance: mergedAppearance,
    updated_at: row.updated_at || null,
  }
}

export async function getSiteSettings() {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle()

  if (error || !data) {
    return mergeSiteSettings(null)
  }
  return mergeSiteSettings(data)
}

export async function getAdminSiteSettings() {
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle()

  if (error) {
    if (error.code === '42P01' || error.message?.toLowerCase().includes('does not exist')) {
      throw new Error(
        'Table "site_settings" not found. Run docs/sql/site-settings-cms-setup.sql in the Supabase SQL Editor first.'
      )
    }
    throw new Error(formatSettingsError(error, 'Failed to load site settings.'))
  }
  return mergeSiteSettings(data)
}

export async function saveSiteSettings(raw) {
  const appearance = normalizeCmsAppearance(raw.cms_appearance)
  writeCachedCmsAppearance(appearance)

  const payload = {
    id: 'default',
    email: String(raw.email || '').trim() || null,
    website_label: String(raw.website_label || '').trim() || null,
    cv_url: String(raw.cv_url || '').trim() || null,
    cv_filename: String(raw.cv_filename || '').trim() || 'CV-Izzul.pdf',
    linkedin_url: String(raw.linkedin_url || '').trim() || null,
    github_url: String(raw.github_url || '').trim() || null,
    instagram_url: String(raw.instagram_url || '').trim() || null,
    x_url: String(raw.x_url || '').trim() || null,
    cms_appearance: appearance,
  }

  let { data, error } = await supabase
    .from('site_settings')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single()

  // Graceful retry if cms_appearance column is not yet migrated in Supabase
  if (
    error &&
    (error.code === 'PGRST204' ||
      error.code === '42703' ||
      String(error.message || '').toLowerCase().includes('cms_appearance'))
  ) {
    const fallbackPayload = { ...payload }
    delete fallbackPayload.cms_appearance
    const retry = await supabase
      .from('site_settings')
      .upsert(fallbackPayload, { onConflict: 'id' })
      .select('*')
      .single()
    data = retry.data ? { ...retry.data, cms_appearance: appearance } : retry.data
    error = retry.error
  }

  if (error) {
    if (error.code === '42P01' || error.message?.toLowerCase().includes('does not exist')) {
      throw new Error(
        'Table "site_settings" not found. Run docs/sql/site-settings-cms-setup.sql in the Supabase SQL Editor first.'
      )
    }
    throw new Error(formatSettingsError(error, 'Failed to save site settings.'))
  }
  return mergeSiteSettings({ ...data, cms_appearance: appearance })
}

export async function uploadCmsBrandLogo(file) {
  if (!file) throw new Error('No file selected.')
  const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/avif']
  if (!allowed.includes(file.type)) {
    throw new Error('Use PNG, SVG, WebP, JPG, or AVIF for the app logo.')
  }
  if (file.size > MAX_LOGO_BYTES) {
    throw new Error('Logo file is too large. Maximum size is 2 MB.')
  }

  const extMap = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
    'image/svg+xml': 'svg',
    'image/avif': 'avif',
  }
  const ext = extMap[file.type] || 'png'
  const filePath = `branding/app-icon-${Date.now()}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from(BRANDING_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false,
    })

  if (uploadError) {
    if (String(uploadError.message || '').toLowerCase().includes('mime type')) {
      throw new Error(
        'Bucket "portfolio-media" rejected this file type. Upload PNG/WebP, or re-run docs/sql/cms-setup.sql to allow SVG.'
      )
    }
    throw new Error(formatSettingsError(uploadError, 'Failed to upload app logo.'))
  }

  const { data } = supabase.storage.from(BRANDING_BUCKET).getPublicUrl(filePath)
  return { publicUrl: data.publicUrl, path: filePath }
}

export async function uploadCvPdf(file) {
  if (!file) throw new Error('No file selected.')
  const isPdfMime = file.type === 'application/pdf'
  const isPdfExt = file.name?.toLowerCase().endsWith('.pdf')
  if (!isPdfMime && !isPdfExt) {
    throw new Error('Only PDF files (.pdf) are supported for CV uploads.')
  }
  if (file.size > MAX_CV_BYTES) {
    throw new Error('PDF file is too large. Maximum size is 10 MB.')
  }

  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
  const filePath = `cv/resume-${uniqueSuffix}.pdf`

  const { error: uploadError } = await supabase.storage
    .from(DOCUMENTS_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      contentType: 'application/pdf',
      upsert: false,
    })

  if (uploadError) {
    if (uploadError.message?.toLowerCase().includes('bucket not found')) {
      throw new Error(
        `Storage bucket "${DOCUMENTS_BUCKET}" not found. Run docs/sql/site-settings-cms-setup.sql in Supabase SQL Editor first.`
      )
    }
    throw new Error(formatSettingsError(uploadError, 'Failed to upload CV PDF.'))
  }

  const { data } = supabase.storage.from(DOCUMENTS_BUCKET).getPublicUrl(filePath)
  return {
    publicUrl: data.publicUrl,
    path: filePath,
  }
}

export async function deleteManagedDocumentByUrl(publicUrl) {
  const path = extractDocumentPathFromUrl(publicUrl)
  if (!path) return false
  const { error } = await supabase.storage.from(DOCUMENTS_BUCKET).remove([path])
  if (error) {
    console.warn('Could not remove previous CV object:', error.message)
    return false
  }
  return true
}
