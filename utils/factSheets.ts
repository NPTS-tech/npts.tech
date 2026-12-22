import { factSheets } from 'virtual:fact-sheets'

export interface FactSheet {
  slug: string
  title: string
  category: string
  draft: boolean
  summary: string[]
}

export interface FactSheetCategory {
  name: string
  description: string
}

export const factSheetCategories: FactSheetCategory[] = [
  {
    name: 'Info Sheets',
    description: 'Short overviews for nonprofits, funders, and students.',
  },
  {
    name: 'Program Sheets',
    description: 'One-page overviews of NPTS programs and products.',
  },
]

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch] as string)
}

export function renderFactSheetInline(value: string) {
  return escapeHtml(value)
    .replace(
      /\[([^\]]+)\]\(((?:https:\/\/|mailto:)[^)\s]+)\)/g,
      '<a href="$2" class="text-term-acc border-b border-term-acc/40">$1</a>',
    )
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}

export function factSheetPlainText(value: string) {
  return value
    .replace(/\[([^\]]+)\]\((?:https:\/\/|mailto:)[^)\s]+\)/g, '$1')
    .replace(/\*\*(.+?)\*\*/g, '$1')
}

export function getFactSheets(): FactSheet[] {
  return factSheets as FactSheet[]
}

export function getFactSheet(slug: string): FactSheet | undefined {
  return factSheets.find((sheet) => sheet.slug === slug) as FactSheet | undefined
}
