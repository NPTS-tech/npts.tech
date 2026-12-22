// The documents library groups published files into four categories. Fact sheets
// come from the fact-sheet generator and are grouped by sheet.category; the other
// generators map one category to one generator directory in manifest.json.
export interface DocumentCategory {
  slug: string
  label: string
  description: string
  source: 'fact-sheet' | 'generator'
}

export const documentCategories: DocumentCategory[] = [
  {
    slug: 'info-sheets',
    label: 'Info Sheets',
    description: 'Short overviews for nonprofits, funders, and students.',
    source: 'fact-sheet',
  },
  {
    slug: 'program-sheets',
    label: 'Program Sheets',
    description: 'One-page overviews of NPTS programs and products.',
    source: 'fact-sheet',
  },
  {
    slug: 'annual-report',
    label: 'Annual Reports',
    description: 'What we kept online, who we worked with, and where the money went. Published each year after the Form 990 is filed.',
    source: 'generator',
  },
  {
    slug: 'budget-request',
    label: 'Budget Requests',
    description: 'The work we plan for the coming year, what it costs, and what we are asking funders to cover.',
    source: 'generator',
  },
]

export function findDocumentCategory(slug: string): DocumentCategory | undefined {
  return documentCategories.find((category) => category.slug === slug)
}
