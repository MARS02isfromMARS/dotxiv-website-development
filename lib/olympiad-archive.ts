export type ArchiveCollection = {
  id: string
  name: string
  category: 'International' | 'Regional' | 'National' | 'Open'
  source: 'Hipparchus' | 'aoXiv'
  href: string
  years?: { year: string; count: number; href: string }[]
}

const hipparchus = 'https://hipparchus.eisatopon.gr'
const aoxiv = 'https://aoxiv.aoguide.app'

async function sourceText(url: string): Promise<string> {
  const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(10000) })
  if (!response.ok) throw new Error(`Archive source returned ${response.status}`)
  return response.text()
}

function cleanText(value: string) {
  return value.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim()
}

async function hipparchusCollections(): Promise<ArchiveCollection[]> {
  const [manifestText, homepage] = await Promise.all([
    sourceText(`${hipparchus}/metadata/runtime/manifest.json`),
    sourceText(`${hipparchus}/`),
  ])
  const manifest = JSON.parse(manifestText) as { files: Record<string, { years: Record<string, number> }> }
  const start = homepage.indexOf('const COUNTRIES = [')
  const end = homepage.indexOf('const CBY', start)
  if (start < 0 || end < 0 || !manifest.files) throw new Error('Hipparchus catalog format changed')
  const rows = homepage.slice(start, end)
  const rowPattern = /\{\s*key:\s*'([a-z0-9]+)'[^\n]*?name:\s*'([^']+)'[^\n]*?file:\s*'([^']+)'([^\n]*)\}/g
  const collections: ArchiveCollection[] = []
  for (const match of rows.matchAll(rowPattern)) {
    const [, key, name, file, rest] = match
    const data = manifest.files[file]
    if (!data || !data.years) continue
    const scope = /scope:\s*'(international|regional)'/.exec(rest)?.[1]
    const category = scope === 'international' ? 'International' : scope === 'regional' ? 'Regional' : 'National'
    const href = `${hipparchus}/?c=${encodeURIComponent(key)}`
    const years = Object.entries(data.years)
      .filter(([year, count]) => /^\d{4}$/.test(year) && typeof count === 'number' && count > 0)
      .sort(([a], [b]) => Number(b) - Number(a))
      .map(([year, count]) => ({ year, count, href: `${href}&y=${year}` }))
    collections.push({ id: `hip-${key}`, name, category, source: 'Hipparchus', href, years })
  }
  if (collections.length === 0 || collections.length !== Object.keys(manifest.files).length) throw new Error('Hipparchus catalog is incomplete')
  return collections
}

async function aoxivCollections(): Promise<ArchiveCollection[]> {
  const html = await sourceText(`${aoxiv}/olympiads`)
  const cards = html.matchAll(/<a\s+href="(?:\.\/|\/)olympiads\/([a-z0-9-]+)"[^>]*>([\s\S]*?)<\/a>/g)
  const collections: ArchiveCollection[] = []
  for (const [, slug, card] of cards) {
    const title = /<h3[^>]*>([\s\S]*?)<\/h3>/.exec(card)?.[1]
    const label = /<!---->\s*(International|Regional|National|Open)\s*<!---->/.exec(card)?.[1] ?? ''
    if (!title) continue
    const category = label === 'International' || label === 'Regional' || label === 'National' || label === 'Open' ? label : 'Open'
    collections.push({ id: `aoxiv-${slug}`, name: cleanText(title), category, source: 'aoXiv', href: `${aoxiv}/olympiads/${slug}` })
  }
  if (collections.length === 0) throw new Error('aoXiv catalog format changed')
  return collections
}

export async function getOlympiadArchive() {
  const [hip, ao] = await Promise.allSettled([hipparchusCollections(), aoxivCollections()])
  return {
    collections: [ ...(hip.status === 'fulfilled' ? hip.value : []), ...(ao.status === 'fulfilled' ? ao.value : []) ],
    unavailable: [ ...(hip.status === 'rejected' ? ['Hipparchus'] : []), ...(ao.status === 'rejected' ? ['aoXiv'] : []) ],
  }
}
