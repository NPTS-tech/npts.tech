import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DATA_DIR = path.join(ROOT, 'generators', 'fact-sheet', 'data')
const FACTS_PATH = path.join(ROOT, 'generators', 'facts.yml')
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

export function readFactSheets({ includeDrafts = false } = {}) {
  const facts = parse(fs.readFileSync(FACTS_PATH, 'utf8')) ?? {}
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((name) => /\.ya?ml$/.test(name))
    .sort()

  return files
    .map((file) => {
      const slug = file.replace(/\.ya?ml$/, '')
      const data = applyFacts(parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8')), facts)
      const sheet = data?.sheet ?? {}
      const summary = Array.isArray(sheet.summary) ? sheet.summary.map((item) => String(item)) : []
      return {
        slug,
        title: String(sheet.title ?? slug),
        category: String(sheet.category ?? ''),
        draft: sheet.draft === true,
        summary,
      }
    })
    .filter((sheet) => includeDrafts || !sheet.draft)
    .sort((a, b) => a.title.localeCompare(b.title))
}
