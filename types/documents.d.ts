declare module 'virtual:documents' {
  export interface GeneratorDocumentRecord {
    generator: string
    path: string
    title: string
    year: number | null
  }

  export const generatorDocuments: GeneratorDocumentRecord[]
}
