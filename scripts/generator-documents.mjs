import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parse } from 'yaml'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const GENERATORS_DIR = path.join(ROOT, 'generators')
const FACTS_PATH = path.join(GENERATORS_DIR, 'facts.yml')
const RESERVED_DIRS = new Set(['node_modules', 'packages', 'scripts', 'site'])
const PLACEHOLDER = /\{\{\s*(\w+)\s*\}\}/g

function applyFacts(value, facts) {
  if (typeof value === 'string') {
    return value.replace(PLACEHOLDER, (match, key) =>
      Object.hasOwn(facts, key) ? String(facts[key]) : match,
    )
  }
  if (Array.isArray(value)) return value.map((item) => applyFacts(item, facts))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, applyFacts(item, facts)]))
  }
  return value
}

function discoverGenerators() {
  const generators = []
  for (const entry of fs.readdirSync(GENERATORS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || RESERVED_DIRS.has(entry.name)) continue
    if (entry.name === 'fact-sheet') continue
    const dir = path.join(GENERATORS_DIR, entry.name)
    const configPath = path.join(dir, 'src', 'config.mjs')
    if (!fs.existsSync(path.join(dir, 'package.json')) || !fs.existsSync(configPath)) continue
    generators.push({ id: entry.name, dir, configPath })
  }
  return generators.sort((a, b) => a.id.localeCompare(b.id))
}

function publishableDataFiles(dir) {
  const dataDir = path.join(dir, 'data')
  if (!fs.existsSync(dataDir)) return []
  return fs
    .readdirSync(dataDir)
    .filter((name) => /\.ya?ml$/.test(name) && !/\.example\.ya?ml$/.test(name))
    .sort()
}

// Builds the document list used by the static site from generator data, so the
// listing does not depend on a runtime manifest fetch. Fact sheets use their own
// virtual module because they also power landing pages.
export async function readGeneratorDocuments() {
  const facts = parse(fs.readFileSync(FACTS_PATH, 'utf8')) ?? {}
  const documents = []

  for (const generator of discoverGenerators()) {
    const { default: config } = await import(pathToFileURL(generator.configPath).href)
    for (const dataFile of publishableDataFiles(generator.dir)) {
      const dataPath = path.join(generator.dir, 'data', dataFile)
      const data = applyFacts(parse(fs.readFileSync(dataPath, 'utf8')), facts)
      const errors = config.validate(data)
      if (errors.length) {
        throw new Error(`Invalid data (${path.relative(ROOT, dataPath)}):\n  - ${errors.join('\n  - ')}`)
      }

      const results = await config.documents(data)
      const published = results.filter((result) => result.publish)
      if (published.length > 1) {
        throw new Error(
          `${generator.id}/data/${dataFile} produced ${published.length} published documents; the site maps one data file to one PDF.`,
        )
      }
      if (!published.length) continue

      const [result] = published
      if (!result.title) throw new Error(`${generator.id}/data/${dataFile}: published documents need a title.`)
      documents.push({
        generator: generator.id,
        path: `${generator.id}/${dataFile.replace(/\.ya?ml$/, '')}.pdf`,
        title: result.title,
        year: result.year ?? null,
      })
    }
  }

  return documents.sort(
    (a, b) => a.generator.localeCompare(b.generator) || a.path.localeCompare(b.path),
  )
}
