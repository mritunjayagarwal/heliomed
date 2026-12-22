import { services } from './services'

export interface RangeItem {
  label: string
  href: string
}

const items: RangeItem[] = [
  { label: 'Single-use flexible ureteroscopes', href: '/products/endourology' },
  { label: 'Intermittent catheter variants', href: '/products/continence-care' },
  { label: 'Cystoscopes & nephroscopes', href: '/products/endourology' },
  { label: 'OT imaging & navigation', href: '/products/ot-imaging' },
]

const blockedHrefs = services.filter((s) => s.comingSoon).map((s) => s.href)

export const rangeItems = items.filter((item) => !blockedHrefs.includes(item.href))
