declare module 'virtual:fact-sheets' {
  export interface FactSheetRecord {
    slug: string
    title: string
    category: string
    draft: boolean
    summary: string[]
  }

  export const factSheets: FactSheetRecord[]
}
