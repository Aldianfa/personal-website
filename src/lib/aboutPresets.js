export const ACCENT_COLORS = {
  red: { label: 'Red', bg: 'bg-[#FF2D20]/10 text-[#FF2D20]', dot: 'bg-[#FF2D20]' },
  indigo: { label: 'Indigo', bg: 'bg-[#777BB4]/10 text-[#777BB4]', dot: 'bg-[#777BB4]' },
  amber: { label: 'Amber', bg: 'bg-amber-500/10 text-amber-600', dot: 'bg-amber-500' },
  emerald: { label: 'Emerald', bg: 'bg-emerald-500/10 text-emerald-600', dot: 'bg-emerald-500' },
  cyan: { label: 'Cyan', bg: 'bg-[#00D8FF]/10 text-[#00A3C4]', dot: 'bg-[#00A3C4]' },
  sky: { label: 'Sky', bg: 'bg-[#38BDF8]/10 text-[#0284C7]', dot: 'bg-[#0284C7]' },
  blue: { label: 'Blue', bg: 'bg-blue-500/10 text-blue-600', dot: 'bg-blue-500' },
  slate: { label: 'Slate', bg: 'bg-[#336791]/10 text-[#336791]', dot: 'bg-[#336791]' },
  purple: { label: 'Purple', bg: 'bg-[#8B5CF6]/10 text-[#8B5CF6]', dot: 'bg-[#8B5CF6]' },
  rose: { label: 'Rose', bg: 'bg-rose-500/10 text-rose-600', dot: 'bg-rose-500' },
}

export function getAccentClasses(colorKey, fallback = 'blue') {
  return (ACCENT_COLORS[colorKey] || ACCENT_COLORS[fallback] || ACCENT_COLORS.blue).bg
}

export const AWARD_ICON_OPTIONS = [
  { key: 'medal', label: 'Medal' },
  { key: 'trophy', label: 'Trophy' },
  { key: 'star', label: 'Star' },
  { key: 'spark', label: 'Spark' },
  { key: 'certificate', label: 'Certificate' },
]

export const TECH_ICON_OPTIONS = [
  { key: 'laravel', label: 'Laravel' },
  { key: 'php', label: 'PHP' },
  { key: 'filament', label: 'Filament' },
  { key: 'react', label: 'React' },
  { key: 'tailwind', label: 'Tailwind' },
  { key: 'postgres', label: 'PostgreSQL / DB' },
  { key: 'docker', label: 'Docker' },
  { key: 'ai', label: 'AI / Spark' },
  { key: 'supabase', label: 'Supabase / Bolt' },
  { key: 'cloud', label: 'Cloud / Server' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'code', label: 'Code (Generic)' },
]
