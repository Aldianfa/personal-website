export const CMS_APPEARANCE_STORAGE_KEY = 'izzul-cms-appearance'

export const DEFAULT_CMS_APPEARANCE = {
  app_name: 'Studio CMS',
  app_subtitle: 'izzul-story-site',
  app_icon_type: 'terminal', // 'terminal' | 'spark' | 'prism' | 'layers' | 'orbit' | 'monogram' | 'custom'
  app_icon_style: 'ink', // 'ink' | 'accent' | 'indigo' | 'glass'
  app_icon_url: '',
  sidebar_icon_style: 'duotone', // 'duotone' | 'outline' | 'badge' | 'minimal'
}

export const SIDEBAR_ICON_STYLES = [
  {
    id: 'duotone',
    label: 'Duotone',
    description: 'Modern soft-filled icons with crisp strokes',
  },
  {
    id: 'badge',
    label: 'macOS Badge',
    description: 'Colored rounded tiles inspired by Apple Settings',
  },
  {
    id: 'outline',
    label: 'Crisp Outline',
    description: 'Clean uniform geometric line icons',
  },
  {
    id: 'minimal',
    label: 'Minimal',
    description: 'Subtle indicator dots when expanded, clean icons when collapsed',
  },
]

export const APP_ICON_PRESETS = [
  { id: 'terminal', label: 'Terminal' },
  { id: 'spark', label: 'Spark' },
  { id: 'prism', label: 'Prism' },
  { id: 'layers', label: 'Layers' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'monogram', label: 'Monogram (iz)' },
  { id: 'custom', label: 'Custom Logo' },
]

export const APP_ICON_BG_STYLES = [
  { id: 'ink', label: 'Obsidian', className: 'bg-ink text-white shadow-xs' },
  { id: 'accent', label: 'Apple Blue', className: 'bg-accent text-white shadow-xs' },
  {
    id: 'indigo',
    label: 'Studio Gradient',
    className: 'bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-xs',
  },
  {
    id: 'glass',
    label: 'Soft Surface',
    className: 'border border-black/10 bg-surface text-ink shadow-xs',
  },
]

export const SIDEBAR_BADGE_COLORS = {
  projects: 'bg-blue-500/12 text-blue-600',
  technologies: 'bg-violet-500/12 text-violet-600',
  experience: 'bg-emerald-500/12 text-emerald-600',
  education: 'bg-amber-500/12 text-amber-600',
  organizations: 'bg-sky-500/12 text-sky-600',
  awards: 'bg-rose-500/12 text-rose-600',
  techStack: 'bg-cyan-500/12 text-cyan-600',
  settings: 'bg-slate-500/12 text-slate-700',
  liveWork: 'bg-indigo-500/12 text-indigo-600',
  liveAbout: 'bg-teal-500/12 text-teal-600',
  liveHome: 'bg-zinc-500/12 text-zinc-700',
}

export function normalizeCmsAppearance(raw) {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_CMS_APPEARANCE }
  const validStyles = new Set(SIDEBAR_ICON_STYLES.map((s) => s.id))
  const validAppIcons = new Set(APP_ICON_PRESETS.map((p) => p.id))
  const validBgs = new Set(APP_ICON_BG_STYLES.map((b) => b.id))

  return {
    app_name: String(raw.app_name || '').trim() || DEFAULT_CMS_APPEARANCE.app_name,
    app_subtitle: String(raw.app_subtitle || '').trim() || DEFAULT_CMS_APPEARANCE.app_subtitle,
    app_icon_type: validAppIcons.has(raw.app_icon_type)
      ? raw.app_icon_type
      : DEFAULT_CMS_APPEARANCE.app_icon_type,
    app_icon_style: validBgs.has(raw.app_icon_style)
      ? raw.app_icon_style
      : DEFAULT_CMS_APPEARANCE.app_icon_style,
    app_icon_url: String(raw.app_icon_url || '').trim(),
    sidebar_icon_style: validStyles.has(raw.sidebar_icon_style)
      ? raw.sidebar_icon_style
      : DEFAULT_CMS_APPEARANCE.sidebar_icon_style,
  }
}

export function readCachedCmsAppearance() {
  try {
    const raw = window.localStorage.getItem(CMS_APPEARANCE_STORAGE_KEY)
    if (!raw) return { ...DEFAULT_CMS_APPEARANCE }
    return normalizeCmsAppearance(JSON.parse(raw))
  } catch {
    return { ...DEFAULT_CMS_APPEARANCE }
  }
}

export function writeCachedCmsAppearance(appearance) {
  try {
    window.localStorage.setItem(
      CMS_APPEARANCE_STORAGE_KEY,
      JSON.stringify(normalizeCmsAppearance(appearance))
    )
  } catch {
    // Ignore storage write errors
  }
}

/**
 * Generates an inline SVG data URI (or returns custom URL) so the browser tab
 * favicon stays 100% synced with the chosen app icon & background style.
 */
export function buildFaviconHref(appearance) {
  const safe = normalizeCmsAppearance(appearance)
  if (safe.app_icon_type === 'custom' && safe.app_icon_url) {
    return safe.app_icon_url
  }

  let defs = ''
  let bgFill = '#1D1D1F'
  let fg = '#FFFFFF'
  let accent = '#0071E3'
  let borderRect = ''

  if (safe.app_icon_style === 'accent') {
    bgFill = '#0071E3'
    fg = '#FFFFFF'
    accent = '#BAE6FD'
  } else if (safe.app_icon_style === 'indigo') {
    defs =
      '<defs><linearGradient id="g" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop stop-color="#4F46E5"/><stop offset="0.55" stop-color="#2563EB"/><stop offset="1" stop-color="#06B6D4"/></linearGradient></defs>'
    bgFill = 'url(#g)'
    fg = '#FFFFFF'
    accent = '#E0F2FE'
  } else if (safe.app_icon_style === 'glass') {
    bgFill = '#F5F5F7'
    fg = '#1D1D1F'
    accent = '#0071E3'
    borderRect =
      '<rect x="1.5" y="1.5" width="61" height="61" rx="16.5" stroke="#1D1D1F" stroke-opacity="0.12" stroke-width="3"/>'
  }

  let glyph
  switch (safe.app_icon_type) {
    case 'spark':
      glyph = `<path d="M32 13L36.5 27.5L51 32L36.5 36.5L32 51L27.5 36.5L13 32L27.5 27.5L32 13Z" fill="${fg}"/><circle cx="46" cy="18" r="3.5" fill="${accent}"/>`
      break
    case 'prism':
      glyph = `<path d="M32 14L50 47H14L32 14Z" fill="${fg}" fill-opacity="0.2" stroke="${fg}" stroke-width="4.5" stroke-linejoin="round"/><path d="M32 14V47M32 32L42.5 47" stroke="${accent}" stroke-width="3.5" stroke-linecap="round"/>`
      break
    case 'layers':
      glyph = `<path d="M32 14L50 24L32 34L14 24L32 14Z" fill="${fg}" fill-opacity="0.28" stroke="${fg}" stroke-width="4" stroke-linejoin="round"/><path d="M14 33L32 43L50 33" stroke="${fg}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 42L32 52L50 42" stroke="${accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
      break
    case 'orbit':
      glyph = `<circle cx="32" cy="32" r="6.5" fill="${accent}"/><ellipse cx="32" cy="32" rx="20" ry="9.5" transform="rotate(-30 32 32)" stroke="${fg}" stroke-width="4"/><ellipse cx="32" cy="32" rx="20" ry="9.5" transform="rotate(30 32 32)" stroke="${fg}" stroke-opacity="0.55" stroke-width="4"/>`
      break
    case 'monogram':
      glyph = `<text x="32" y="42" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="28" font-weight="800" letter-spacing="-1.5" fill="${fg}">iz</text><circle cx="48" cy="19" r="3.5" fill="${accent}"/>`
      break
    case 'terminal':
    default:
      glyph = `<path d="M18 22L31 32L18 42" stroke="${fg}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 42H47" stroke="${accent}" stroke-width="5.5" stroke-linecap="round"/>`
      break
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">${defs}<rect width="64" height="64" rx="18" fill="${bgFill}"/>${borderRect}${glyph}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
