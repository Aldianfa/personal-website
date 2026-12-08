export const CMS_APPEARANCE_STORAGE_KEY = 'izzul-cms-appearance'

export const DEFAULT_CMS_APPEARANCE = {
  app_name: 'Studio CMS',
  app_subtitle: 'izzul-story-site',
  app_icon_type: 'terminal', // 'monogram' | 'terminal' | 'prism' | 'layers' | 'orbit' | 'custom'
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
  { id: 'prism', label: 'Prism' },
  { id: 'layers', label: 'Layers' },
  { id: 'orbit', label: 'Orbit' },
  { id: 'monogram', label: 'Monogram (IZ)' },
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
