import registryJson from './registry.json'
import { industryHubs } from './hubs'
import type { IndustryEntry } from './types'

export { industryHubs } from './hubs'
export * from './types'

export const industryRegistry = registryJson as IndustryEntry[]
export const industryEntries: readonly IndustryEntry[] = [
  ...industryHubs,
  ...industryRegistry,
]
export const industryEntriesBySlug: Record<string, IndustryEntry> =
  Object.fromEntries(industryRegistry.map((entry) => [entry.slug, entry]))
export const industryHubsBySlug: Record<string, IndustryEntry> =
  Object.fromEntries(industryHubs.map((entry) => [entry.slug, entry]))
