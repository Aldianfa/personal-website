import { getCountryInfo, normalizeCountryCode } from '../lib/countryPresets'

export function CountryFlag({ code, className = 'h-3.5 w-5' }) {
  const c = normalizeCountryCode(code)
  if (!c) return null

  const base = `inline-block shrink-0 rounded-[3px] shadow-[0_0_0_0.5px_rgba(0,0,0,0.14)] overflow-hidden ${className}`

  switch (c) {
    case 'ID':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="8" fill="#CE1126" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
        </svg>
      )
    case 'SG':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="8" fill="#EF3340" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
          <circle cx="6.2" cy="4" r="2.3" fill="#FFFFFF" />
          <circle cx="7.1" cy="4" r="2" fill="#EF3340" />
          <circle cx="8.6" cy="3.2" r="0.45" fill="#FFFFFF" />
          <circle cx="9.6" cy="4" r="0.45" fill="#FFFFFF" />
          <circle cx="8.6" cy="4.8" r="0.45" fill="#FFFFFF" />
        </svg>
      )
    case 'MY':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.2" fill="#CC0001" />
          <rect y="4.5" width="24" height="2.2" fill="#CC0001" />
          <rect y="9" width="24" height="2.2" fill="#CC0001" />
          <rect y="13.5" width="24" height="2.5" fill="#CC0001" />
          <rect width="12" height="9" fill="#010066" />
          <circle cx="5.2" cy="4.5" r="2.4" fill="#FFCC00" />
          <circle cx="6" cy="4.5" r="2" fill="#010066" />
          <circle cx="8.3" cy="4.5" r="1.1" fill="#FFCC00" />
        </svg>
      )
    case 'US':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.2" fill="#B22234" />
          <rect y="4.5" width="24" height="2.2" fill="#B22234" />
          <rect y="9" width="24" height="2.2" fill="#B22234" />
          <rect y="13.5" width="24" height="2.5" fill="#B22234" />
          <rect width="11" height="9" fill="#3C3B6E" />
          <circle cx="3" cy="2.6" r="0.65" fill="#FFFFFF" />
          <circle cx="5.5" cy="2.6" r="0.65" fill="#FFFFFF" />
          <circle cx="8" cy="2.6" r="0.65" fill="#FFFFFF" />
          <circle cx="4.2" cy="4.8" r="0.65" fill="#FFFFFF" />
          <circle cx="6.8" cy="4.8" r="0.65" fill="#FFFFFF" />
          <circle cx="3" cy="7" r="0.65" fill="#FFFFFF" />
          <circle cx="5.5" cy="7" r="0.65" fill="#FFFFFF" />
          <circle cx="8" cy="7" r="0.65" fill="#FFFFFF" />
        </svg>
      )
    case 'GB':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.6" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.6" />
        </svg>
      )
    case 'AU':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#00008B" />
          <path d="M0 0L11 8M11 0L0 8" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M5.5 0V8M0 4H11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M5.5 0V8M0 4H11" stroke="#FF0000" strokeWidth="1.2" />
          <circle cx="5.5" cy="12" r="1.4" fill="#FFFFFF" />
          <circle cx="17.5" cy="4.5" r="1" fill="#FFFFFF" />
          <circle cx="20" cy="7.5" r="0.85" fill="#FFFFFF" />
          <circle cx="16.5" cy="8.5" r="0.85" fill="#FFFFFF" />
          <circle cx="18" cy="12.5" r="1.1" fill="#FFFFFF" />
        </svg>
      )
    case 'JP':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.6" fill="#BC002D" />
        </svg>
      )
    case 'KR':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.2" fill="#0047A0" />
          <path d="M12 3.8A4.2 4.2 0 0 1 16.2 8A2.1 2.1 0 0 1 12 8A2.1 2.1 0 0 0 7.8 8A4.2 4.2 0 0 1 12 3.8Z" fill="#CD2E3A" />
        </svg>
      )
    case 'DE':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      )
    case 'NL':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="5.33" fill="#AE1C28" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#21468B" />
        </svg>
      )
    case 'FR':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      )
    case 'CA':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="6" height="16" fill="#FF0000" />
          <rect x="6" width="12" height="16" fill="#FFFFFF" />
          <rect x="18" width="6" height="16" fill="#FF0000" />
          <path d="M12 4L13.2 7.2L15.4 6.6L14.2 9.4L15.2 10.2L12.6 10.2V12.4H11.4V10.2L8.8 10.2L9.8 9.4L8.6 6.6L10.8 7.2L12 4Z" fill="#FF0000" />
        </svg>
      )
    case 'CH':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#FF0000" />
          <rect x="10.2" y="3.5" width="3.6" height="9" fill="#FFFFFF" />
          <rect x="7.5" y="6.2" width="9" height="3.6" fill="#FFFFFF" />
        </svg>
      )
    case 'AE':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect x="6" width="18" height="5.33" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
          <rect width="6.5" height="16" fill="#FF0000" />
        </svg>
      )
    case 'SA':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#006C35" />
          <path d="M5.5 7.5H18.5M7 10.5H17" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )
    case 'TH':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="2.6" fill="#A51931" />
          <rect y="2.6" width="24" height="2.6" fill="#FFFFFF" />
          <rect y="5.2" width="24" height="5.6" fill="#2D2A4A" />
          <rect y="10.8" width="24" height="2.6" fill="#FFFFFF" />
          <rect y="13.4" width="24" height="2.6" fill="#A51931" />
        </svg>
      )
    case 'VN':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="16" fill="#DA251D" />
          <polygon points="12,3.5 13.3,7.2 17.2,7.2 14,9.5 15.2,13.2 12,10.9 8.8,13.2 10,9.5 6.8,7.2 10.7,7.2" fill="#FFFF00" />
        </svg>
      )
    case 'PH':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="8" fill="#0038A8" />
          <rect y="8" width="24" height="8" fill="#CE1126" />
          <polygon points="0,0 10.5,8 0,16" fill="#FFFFFF" />
          <circle cx="3.8" cy="8" r="1.9" fill="#FCD116" />
        </svg>
      )
    case 'IN':
      return (
        <svg aria-hidden="true" viewBox="0 0 24 16" className={base}>
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="1.8" fill="none" stroke="#000080" strokeWidth="0.9" />
        </svg>
      )
    case 'GLOBAL':
    default:
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          className="inline-block h-3.5 w-3.5 shrink-0 text-accent"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19M12 2.5a14 14 0 0 1 3.8 9.5 14 14 0 0 1-3.8 9.5 14 14 0 0 1-3.8-9.5 14 14 0 0 1 3.8-9.5Z" />
        </svg>
      )
  }
}

export default function CountryBadge({ code, lang = 'en', className = '' }) {
  const info = getCountryInfo(code, lang)
  if (!info) return null

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <CountryFlag code={info.code} />
      <span>{info.name}</span>
    </span>
  )
}
