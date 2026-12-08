export const COUNTRY_OPTIONS = [
  { code: 'ID', en: 'Indonesia', id: 'Indonesia' },
  { code: 'SG', en: 'Singapore', id: 'Singapura' },
  { code: 'MY', en: 'Malaysia', id: 'Malaysia' },
  { code: 'US', en: 'United States', id: 'Amerika Serikat' },
  { code: 'GB', en: 'United Kingdom', id: 'Inggris' },
  { code: 'AU', en: 'Australia', id: 'Australia' },
  { code: 'JP', en: 'Japan', id: 'Jepang' },
  { code: 'KR', en: 'South Korea', id: 'Korea Selatan' },
  { code: 'DE', en: 'Germany', id: 'Jerman' },
  { code: 'NL', en: 'Netherlands', id: 'Belanda' },
  { code: 'FR', en: 'France', id: 'Prancis' },
  { code: 'CA', en: 'Canada', id: 'Kanada' },
  { code: 'CH', en: 'Switzerland', id: 'Swiss' },
  { code: 'AE', en: 'United Arab Emirates', id: 'Uni Emirat Arab' },
  { code: 'SA', en: 'Saudi Arabia', id: 'Arab Saudi' },
  { code: 'TH', en: 'Thailand', id: 'Thailand' },
  { code: 'VN', en: 'Vietnam', id: 'Vietnam' },
  { code: 'PH', en: 'Philippines', id: 'Filipina' },
  { code: 'IN', en: 'India', id: 'India' },
  { code: 'GLOBAL', en: 'Global', id: 'Global' },
]

const COUNTRY_MAP = new Map(COUNTRY_OPTIONS.map((item) => [item.code, item]))

export function normalizeCountryCode(value) {
  const clean = String(value || '').trim().toUpperCase()
  return clean || ''
}

export function getCountryInfo(code, lang = 'en') {
  const normalized = normalizeCountryCode(code)
  if (!normalized) return null
  const found = COUNTRY_MAP.get(normalized)
  if (!found) {
    return { code: normalized, name: normalized }
  }
  return {
    code: found.code,
    name: lang === 'id' ? found.id : found.en,
  }
}
