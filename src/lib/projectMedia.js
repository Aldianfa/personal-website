/**
 * Normalizes project gallery_images + cover_image into a deduplicated ordered array:
 * [{ url: string, caption: string }]
 */
export function getProjectImages(project) {
  if (!project) return []

  const seen = new Set()
  const result = []

  const pushImage = (url, caption = '', captionId = '') => {
    const cleanUrl = typeof url === 'string' ? url.trim() : ''
    if (!cleanUrl || seen.has(cleanUrl)) return
    seen.add(cleanUrl)
    result.push({
      url: cleanUrl,
      caption: typeof caption === 'string' ? caption.trim() : '',
      caption_id: typeof captionId === 'string' ? captionId.trim() : '',
    })
  }

  if (Array.isArray(project.gallery_images) && project.gallery_images.length > 0) {
    for (const item of project.gallery_images) {
      if (typeof item === 'string') {
        pushImage(item, '', '')
      } else if (item && typeof item === 'object') {
        pushImage(item.url, item.caption || '', item.caption_id || '')
      }
    }
  }

  // Fallback for legacy rows that only have cover_image populated
  if (result.length === 0 && project.cover_image) {
    pushImage(project.cover_image, '')
  }

  return result
}
