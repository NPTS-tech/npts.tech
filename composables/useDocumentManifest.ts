export interface PublishedDocument {
  generator: string
  path: string
  title: string
  year: number | null
  bytes: number
  url: string
}

interface DocumentManifest {
  version: number
  generatedAt: string
  commit: string | null
  documents: Omit<PublishedDocument, 'url'>[]
}

const SUPPORTED_MANIFEST_VERSION = 1

// Fetched in the browser, not at generate time, so a newly published PDF shows
// up without rebuilding this site.
export function useDocumentManifest() {
  const manifestUrl = useRuntimeConfig().public.documentsManifestUrl

  return useAsyncData(
    'documents-manifest',
    async () => {
      const base = import.meta.client ? window.location.origin : SITE
      const absoluteManifestUrl = new URL(manifestUrl, base).href
      const manifest = await $fetch<DocumentManifest>(absoluteManifestUrl)
      if (manifest.version !== SUPPORTED_MANIFEST_VERSION) {
        throw new Error(`Unsupported documents manifest version ${manifest.version}`)
      }
      return manifest.documents
        .map((doc) => ({ ...doc, url: new URL(doc.path, absoluteManifestUrl).href }))
        .sort((a, b) => (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title))
    },
    { server: false, default: () => [] as PublishedDocument[] },
  )
}
