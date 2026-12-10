import { APP_ICON_BG_STYLES, SIDEBAR_BADGE_COLORS } from './cmsAppearancePresets'

function AppEmblemGlyph({ type = 'terminal', className = 'h-4 w-4' }) {
  switch (type) {
    case 'spark':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5L3.5 12 10 10l2-6.5Z"
            fill="currentColor"
          />
          <circle cx="18" cy="6" r="1.6" fill="currentColor" fillOpacity="0.65" />
        </svg>
      )
    case 'prism':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 3 21 19H3L12 3Z"
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M12 3v16M12 12l5.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'layers':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="m3 12.6 9 4.8 9-4.8M3 16.8l9 4.8 9-4.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'orbit':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="12" r="3" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="4.2"
            transform="rotate(-30 12 12)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="4.2"
            transform="rotate(30 12 12)"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeOpacity="0.55"
          />
        </svg>
      )
    case 'monogram':
      return <span className="text-[11px] font-bold tracking-tight leading-none">IZ</span>
    case 'terminal':
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="m6 8 5 4-5 4"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M13 16h5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
  }
}

export function CmsAppIcon({ appearance, size = 'md' }) {
  const type = appearance?.app_icon_type || 'terminal'
  const styleId = appearance?.app_icon_style || 'ink'
  const customUrl = appearance?.app_icon_url || ''
  const bgStyle =
    APP_ICON_BG_STYLES.find((item) => item.id === styleId)?.className ||
    APP_ICON_BG_STYLES[0].className

  const boxSize =
    size === 'lg' ? 'h-11 w-11 rounded-2xl' : size === 'sm' ? 'h-7 w-7 rounded-lg' : 'h-8 w-8 rounded-xl'
  const glyphSize = size === 'lg' ? 'h-5 w-5' : size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'

  if (type === 'custom' && customUrl) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden border border-black/[0.08] bg-paper shadow-xs ${boxSize}`}
      >
        <img src={customUrl} alt={appearance?.app_name || 'CMS'} className="h-full w-full object-cover" />
      </span>
    )
  }

  return (
    <span className={`flex shrink-0 items-center justify-center ${boxSize} ${bgStyle}`}>
      <AppEmblemGlyph type={type} className={glyphSize} />
    </span>
  )
}

function NavGlyph({ name, duotone = true, className = 'h-[18px] w-[18px]' }) {
  const fillOpacity = duotone ? '0.18' : '0'
  const strokeWidth = duotone ? '1.85' : '1.75'

  switch (name) {
    case 'projects':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="3"
            y="4"
            width="8"
            height="7"
            rx="2"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <rect
            x="13"
            y="4"
            width="8"
            height="10"
            rx="2"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <rect
            x="3"
            y="13"
            width="8"
            height="7"
            rx="2"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <rect
            x="13"
            y="16"
            width="8"
            height="4"
            rx="1.5"
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
        </svg>
      )
    case 'technologies':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 3 4 7.5 12 12l8-4.5L12 3Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'experience':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="3"
            y="7"
            width="18"
            height="13"
            rx="2.5"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <path
            d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        </svg>
      )
    case 'education':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 4 2 9l10 5 10-5-10-5Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          <path
            d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v6"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'organizations':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle
            cx="9"
            cy="8"
            r="3.25"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <path
            d="M3.5 19a5.5 5.5 0 0 1 11 0"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <circle
            cx="16.5"
            cy="9.25"
            r="2.4"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <path
            d="M16.5 14.5c2.2 0 4 1.6 4 4"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        </svg>
      )
    case 'awards':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle
            cx="12"
            cy="9"
            r="5.5"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <path
            d="M8.8 13.7 7.5 21l4.5-2.4 4.5 2.4-1.3-7.3"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'techStack':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="6"
            y="6"
            width="12"
            height="12"
            rx="2.5"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <path
            d="M9.5 2.5v3.5M14.5 2.5v3.5M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        </svg>
      )
    case 'settings':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <circle
            cx="16"
            cy="7"
            r="2"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <circle
            cx="10"
            cy="12"
            r="2"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <circle
            cx="18"
            cy="17"
            r="2"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
        </svg>
      )
    case 'liveWork':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect
            x="3"
            y="4"
            width="18"
            height="14"
            rx="2.5"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <path d="M8 21h8M12 18v3" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
      )
    case 'liveAbout':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle
            cx="12"
            cy="8"
            r="4"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
          />
          <path
            d="M5 20a7 7 0 0 1 14 0"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
        </svg>
      )
    case 'liveHome':
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M4 10.5 12 4l8 6.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8.5Z"
            fill="currentColor"
            fillOpacity={fillOpacity}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}

export function SidebarNavIcon({ name, style = 'duotone', active = false, collapsed = false }) {
  if (style === 'minimal' && !collapsed) {
    return (
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
          active ? 'bg-white' : 'bg-ink/30'
        }`}
      />
    )
  }

  if (style === 'badge') {
    const colorClass = active
      ? 'bg-white/15 text-white'
      : SIDEBAR_BADGE_COLORS[name] || 'bg-surface text-ink/75'
    return (
      <span
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${colorClass}`}
      >
        <NavGlyph name={name} duotone className="h-4 w-4" />
      </span>
    )
  }

  return (
    <NavGlyph
      name={name}
      duotone={style === 'duotone' || (style === 'minimal' && collapsed)}
      className="h-[18px] w-[18px] shrink-0"
    />
  )
}
