// One entry per generator in npts-tech/generators. `generator` is the generator's
// directory name, which is also its folder on the documents site and the
// `generator` field in manifest.json.
export interface DocumentCategory {
  generator: string
  label: string
  description: string
}

export const documentCategories: DocumentCategory[] = [
  {
    generator: 'annual-report',
    label: 'Annual reports',
    description: 'What we kept online, who we worked with, and where the money went. Published each year after the Form 990 is filed.',
  },
  {
    generator: 'budget-request',
    label: 'Budget requests',
    description: 'The work we plan for the coming year, what it costs, and what we are asking funders to cover.',
  },
  {
    generator: 'fact-sheet',
    label: 'Fact sheets',
    description: 'Short overviews of our services and programs, for nonprofits and funders.',
  },
]

export function findDocumentCategory(generator: string): DocumentCategory | undefined {
  return documentCategories.find((category) => category.generator === generator)
}
