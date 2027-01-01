import 'server-only'
import { competitions, type ArchiveItem, type ArchiveProblem, type Competition, type DocumentType } from '@/lib/archive-types'

const catalogUrl = 'https://raw.githubusercontent.com/bunchofcellulose/aoxiv/main/src/lib/pregen/competitions-data.json'
const origin = 'https://aoxiv.aoguide.app'
const aliases: Record<string, Competition> = { czao: 'czech', usaaao: 'usaao' }

type Resource = { category?: string; link?: string; solutionLink?: string; answerSheet?: string; gradingScheme?: string; results?: string; instructions?: string; additionalFiles?: string[] }
type Problem = Resource & { id: string; number: string; name: string; maxScore?: number }
type Edition = { year: number; name: string; papers?: Resource[]; problems?: Problem[] }
type CatalogCompetition = { id: string; editions?: Edition[] }

function sourceUrl(value: unknown): string | null {
  if (typeof value !== 'string') return null
  try {
    const url = new URL(value, origin)
    return url.protocol === 'https:' ? url.href : null
  } catch { return null }
}

export async function getAoxivArchive(): Promise<{ documents: ArchiveItem[]; problems: ArchiveProblem[] }> {
  const response = await fetch(catalogUrl, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(12000) })
  if (!response.ok) throw new Error('Catalog unavailable')
  const catalog = await response.json() as CatalogCompetition[]
  if (!Array.isArray(catalog)) throw new Error('Invalid catalog')
  const documents: ArchiveItem[] = []
  const problems: ArchiveProblem[] = []
  const seen = new Set<string>()
  const fields: [keyof Resource, string, DocumentType][] = [
    ['link', 'Question paper', 'paper'], ['solutionLink', 'Solutions', 'solution'],
    ['answerSheet', 'Answer sheet', 'other'], ['gradingScheme', 'Marking scheme', 'other'],
    ['results', 'Results', 'other'], ['instructions', 'Instructions', 'other'],
  ]
  for (const contest of catalog) {
    const id = aliases[contest.id] ?? contest.id
    if (!Object.hasOwn(competitions, id) || !Array.isArray(contest.editions)) continue
    const olympiad = id as Competition
    for (const edition of contest.editions) {
      if (!Number.isInteger(edition.year)) continue
      const addResources = (resource: Resource, label: string) => {
        const entries: [string, string, DocumentType][] = fields.flatMap(([key, title, type]) => {
          const url = sourceUrl(resource[key])
          return url ? [[title, url, type]] : []
        })
        for (const extra of Array.isArray(resource.additionalFiles) ? resource.additionalFiles : []) {
          const url = sourceUrl(extra)
          if (url) entries.push(['Additional file', url, 'other'])
        }
        for (const [title, url, type] of entries) {
          const key = `${olympiad}:${edition.year}:${label}:${title}:${url}`
          if (seen.has(key)) continue
          seen.add(key)
          documents.push({ id: `catalog:${olympiad}:${edition.year}:${seen.size}`, olympiad, year: edition.year, edition: edition.name || '', round: resource.category || '', type, title: `${label ? `${label} — ` : ''}${title}`, language: '', sourceName: 'Olympiad organizers', sourceUrl: url, rights: 'Rights belong to the original creators.', accessType: 'external' })
        }
      }
      for (const paper of edition.papers ?? []) addResources(paper, paper.category || edition.name || String(edition.year))
      for (const problem of edition.problems ?? []) {
        if (!problem.name) continue
        const page = `${origin}/olympiads/${encodeURIComponent(contest.id)}`
        problems.push({ id: `${contest.id}:${edition.year}:${problem.id}`, olympiad, year: edition.year, number: String(problem.number || ''), name: problem.name, round: problem.category || '', maxScore: typeof problem.maxScore === 'number' ? problem.maxScore : undefined, sourceUrl: sourceUrl(problem.link) || page })
        addResources(problem, `Problem ${problem.number}: ${problem.name}`)
      }
    }
  }
  return { documents, problems }
}
