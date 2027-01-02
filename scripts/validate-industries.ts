import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { industryHubs } from '../data/industries/hubs.ts'

type RegistryEntry = {
  slug: string
  name: string
  hubSlug: string
  wave: number
  indexed: boolean
  targetKeyword: string
  metaTitle: string
  metaDescription: string
  h1: string
  risks: string[]
  fixes: string[]
  quoteFields: Array<{ name: string; label: string; placeholder: string; type: string }>
  saContext: string
  saContextSource: string
  relatedSlugs: string[]
  faqs: Array<{ question: string; answer: string }>
  clientProject?: { name: string; internal: boolean }
  lastModified: string
}

const root = process.cwd()
const registryPath = join(root, 'data/industries/registry.json')
const registry = JSON.parse(readFileSync(registryPath, 'utf8')) as RegistryEntry[]
const allEntries: RegistryEntry[] = [...industryHubs, ...registry]
const errors: string[] = []
const validHubs = new Set([
  'solar-energy',
  'travel-tourism',
  'manufacturing',
  'mining-services',
  'beauty-wellness',
  'technology-ict',
])
const verifiedProjects = new Set([
  'Spot Inverter Repairs',
  'Eclipse Power Energy',
  'Travel Class SA',
  'Armstrong SVT',
  'Siko Mining Services',
  'Lolly Beauty Bar',
  'NMAS Innovations',
])

function uniqueValues(values: string[]) {
  return new Set(values.map((value) => value.trim().toLowerCase())).size === values.length
}

function checkUnique(property: 'slug' | 'metaTitle' | 'h1' | 'targetKeyword') {
  const seen = new Map<string, string>()
  for (const entry of allEntries) {
    const value = entry[property].trim().toLowerCase()
    const previous = seen.get(value)
    if (previous) {
      errors.push(`Duplicate ${property} "${entry[property]}" on "${previous}" and "${entry.slug}".`)
    } else {
      seen.set(value, entry.slug)
    }
  }
}

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((item) => {
    const path = join(directory, item.name)
    if (item.isDirectory()) return sourceFiles(path)
    return /\.(?:ts|tsx|js|jsx|mjs|cjs|json)$/.test(item.name) ? [path] : []
  })
}

for (const property of ['slug', 'metaTitle', 'h1', 'targetKeyword'] as const) {
  checkUnique(property)
}

if (registry.length > 300) errors.push('Industry registry exceeds the 300-entry limit.')

const allSlugs = new Set(allEntries.map((entry) => entry.slug))
const registryBySlug = new Map(registry.map((entry) => [entry.slug, entry]))

for (const entry of allEntries) {
  if (!validHubs.has(entry.hubSlug)) {
    errors.push(`Unknown hub "${entry.hubSlug}" on "${entry.slug}".`)
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug)) {
    errors.push(`Invalid URL slug "${entry.slug}".`)
  }
  if (!Number.isInteger(entry.wave) || entry.wave < 1 || entry.wave > 5) {
    errors.push(`Invalid wave on "${entry.slug}".`)
  }
  if (entry.wave === 1 && !entry.indexed) {
    errors.push(`Wave 1 entry "${entry.slug}" must be indexed.`)
  }
  if (!entry.metaTitle.trim() || !entry.metaDescription.trim() || !entry.h1.trim()) {
    errors.push(`Missing search metadata on "${entry.slug}".`)
  }
  if (entry.risks.length !== 3 || entry.fixes.length !== 3) {
    errors.push(`"${entry.slug}" must have three risks and three matching fixes.`)
  }
  if (
    entry.quoteFields.length !== 4
    || !uniqueValues(entry.quoteFields.map((field) => field.name))
    || !uniqueValues(entry.quoteFields.map((field) => field.label))
    || entry.quoteFields.some((field) => !field.name || !field.label || !field.placeholder)
  ) {
    errors.push(`"${entry.slug}" must have four uniquely named quote fields.`)
  }
  if (
    entry.faqs.length !== 4
    || !uniqueValues(entry.faqs.map((faq) => faq.question))
    || entry.faqs.some((faq) => !faq.question.trim() || !faq.answer.trim())
  ) {
    errors.push(`"${entry.slug}" must have four unique buyer FAQs.`)
  }
  if (entry.relatedSlugs.length !== 4 || !uniqueValues(entry.relatedSlugs)) {
    errors.push(`"${entry.slug}" must have four unique related slugs.`)
  }
  for (const relatedSlug of entry.relatedSlugs) {
    if (!allSlugs.has(relatedSlug)) {
      errors.push(`"${entry.slug}" links to missing related industry "${relatedSlug}".`)
      continue
    }
    if (entry.slug !== entry.hubSlug && registryBySlug.get(relatedSlug)?.hubSlug !== entry.hubSlug) {
      errors.push(`"${entry.slug}" related link "${relatedSlug}" is outside its sibling hub.`)
    }
  }
  if (
    !entry.saContext.trim()
    || new URL(entry.saContextSource).hostname !== 'www.itu.int'
  ) {
    errors.push(`"${entry.slug}" needs a sourced South African operating note.`)
  }
  if (Number.isNaN(Date.parse(entry.lastModified))) {
    errors.push(`Invalid lastModified date on "${entry.slug}".`)
  }
  if (entry.clientProject) {
    if (!verifiedProjects.has(entry.clientProject.name)) {
      errors.push(`Unverified project "${entry.clientProject.name}" on "${entry.slug}".`)
    }
    if (entry.clientProject.internal !== (entry.clientProject.name === 'NMAS Innovations')) {
      errors.push(`Project type is incorrectly flagged on "${entry.slug}".`)
    }
  }
}

const keywordEntries = allEntries.map((entry) => ({
  slug: entry.slug,
  keyword: entry.targetKeyword.toLowerCase().replace(/\s+/g, ' ').trim(),
}))
for (let left = 0; left < keywordEntries.length; left += 1) {
  for (let right = left + 1; right < keywordEntries.length; right += 1) {
    const a = keywordEntries[left]
    const b = keywordEntries[right]
    if (a.keyword.includes(b.keyword) || b.keyword.includes(a.keyword)) {
      errors.push(`Overlapping target keywords on "${a.slug}" and "${b.slug}".`)
    }
  }
}

function contentPhrases(entry: RegistryEntry) {
  const content = [
    entry.metaDescription,
    ...entry.risks,
    ...entry.fixes,
    ...entry.quoteFields.flatMap((field) => [field.label, field.placeholder]),
    ...entry.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ].join(' ').toLowerCase()
  const words = content.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)
  return new Set(
    words.slice(0, -4).map((_, index) => words.slice(index, index + 5).join(' ')),
  )
}

const indexedEntries = allEntries.filter((entry) => entry.indexed)
const phraseSets = indexedEntries.map((entry) => ({ slug: entry.slug, phrases: contentPhrases(entry) }))
for (let left = 0; left < phraseSets.length; left += 1) {
  for (let right = left + 1; right < phraseSets.length; right += 1) {
    const a = phraseSets[left]
    const b = phraseSets[right]
    const smaller = a.phrases.size < b.phrases.size ? a.phrases : b.phrases
    const larger = smaller === a.phrases ? b.phrases : a.phrases
    const overlap = [...smaller].filter((word) => larger.has(word)).length / smaller.size
    if (overlap > 0.4) {
      errors.push(`Indexed content overlap exceeds 40% between "${a.slug}" and "${b.slug}".`)
    }
  }
}

const hardcodedPricePattern = /\bR\s?\d[\d,]*(?:\.\d{2})?\+?(?:\s*(?:\/month|per\s+month))?/g
for (const directory of ['app', 'components', 'data', 'lib', 'scripts']) {
  for (const file of sourceFiles(join(root, directory))) {
    if (/\.test\.[^.]+$/.test(file) || /\.spec\.[^.]+$/.test(file)) continue
    if (relative(root, file) === 'data/pricing.ts') continue
    const matches = readFileSync(file, 'utf8').match(hardcodedPricePattern)
    if (matches?.length) {
      errors.push(
        `Hardcoded price string outside data/pricing.ts in "${relative(root, file)}": ${[...new Set(matches)].join(', ')}.`,
      )
    }
  }
}

if (errors.length > 0) {
  console.error(`Industry validation failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exitCode = 1
} else {
  console.log(
    `Industry validation passed: ${industryHubs.length} hubs, ${registry.length} registry entries, ${indexedEntries.length} indexed pages.`,
  )
}
