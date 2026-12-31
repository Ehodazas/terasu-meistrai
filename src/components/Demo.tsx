import { site } from '../data/site'

/** Trumpa žyma prie pavyzdinių duomenų. Dingsta, kai site.isPlaceholder = false. */
export function Demo({ children = 'pavyzdinis', className = '' }: { children?: string; className?: string }) {
  if (!site.isPlaceholder) return null
  return <span className={`text-sm font-normal whitespace-nowrap opacity-80 ${className}`}>({children})</span>
}
