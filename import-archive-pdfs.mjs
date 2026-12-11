import { createHash } from 'node:crypto'
import { del, put } from '@vercel/blob'
import { drizzle } from 'drizzle-orm/node-postgres'
import { pgTable, text, integer } from 'drizzle-orm/pg-core'
import pg from 'pg'

const catalogUrl = 'https://raw.githubusercontent.com/bunchofcellulose/aoxiv/main/src/lib/pregen/competitions-data.json'
const origin = 'https://aoxiv.aoguide.app'
const allowedHosts = new Set(['aoxiv.aoguide.app', 'astroedu.ru', 'ioaa2025.in', 'olympiads.hbcse.tifr.res.in', 'usaaao.org', 'caao.ca', 'www.bpho.org.uk'])
const competitionIds = new Set(['ioaa', 'owao', 'iao', 'inao', 'bdoaa', 'caao', 'usaao', 'baao', 'czech', 'arao', 'aoac', 'ioaajr', 'iran', 'jao', 'sao'])
const aliases = { czao: 'czech', usaaao: 'usaao' }
const maxBytes = 30 * 1024 * 1024
const table = pgTable('archive_hosted_document', {
  id: text('id').primaryKey(), olympiad: text('olympiad').notNull(), year: integer('year').notNull(),
  edition: text('edition').notNull(), round: text('round').notNull(), type: text('type').notNull(),
  title: text('title').notNull(), language: text('language').notNull(), sourceName: text('source_name').notNull(),
  sourceUrl: text('source_url'), rights: text('rights').notNull(), accessType: text('access_type').notNull(), blobPath: text('blob_path').notNull(),
})
function safeUrl(value, base = origin) {
  try {
    const url = new URL(value, base)
    return url.protocol === 'https:' && !url.username && !url.password && !url.port && allowedHosts.has(url.hostname) ? url.href : null
  } catch { return null }
}
function recordKey(row) { return `${row.olympiad}:${row.year}:${row.sourceUrl}` }
function stableId(key) {
  const hex = createHash('sha256').update(key).digest('hex').slice(0, 32)
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20)}`
}
async function download(source) {
  let url = safeUrl(source)
  if (!url) throw new Error('unsupported source host')
  const signal = AbortSignal.timeout(25000)
  for (let redirects = 0; redirects <= 4; redirects++) {
    const response = await fetch(url, { redirect: 'manual', signal, headers: { 'user-agent': 'DotXiv Archive Import/1.0' } })
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location')
      url = location && safeUrl(location, url)
      if (!url) throw new Error('redirect to unsupported host')
      continue
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    if (Number(response.headers.get('content-length')) > maxBytes) throw new Error('PDF exceeds 30 MiB')
    if (!response.body) throw new Error('empty response')
    const chunks = []
    let size = 0
    for await (const chunk of response.body) {
      size += chunk.length
      if (size > maxBytes) throw new Error('PDF exceeds 30 MiB')
      chunks.push(chunk)
    }
    const bytes = Buffer.concat(chunks)
    if (bytes.subarray(0, 5).toString() !== '%PDF-') throw new Error('not a PDF')
    return bytes
  }
  throw new Error('too many redirects')
}

const response = await fetch(catalogUrl, { signal: AbortSignal.timeout(25000) })
if (!response.ok) throw new Error(`Catalog HTTP ${response.status}`)
const catalog = await response.json()
if (!Array.isArray(catalog)) throw new Error('Invalid catalog')
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 8 })
const db = drizzle(pool)
const failures = []
let imported = 0, skipped = 0
try {
  const originals = await pool.query(`SELECT olympiad, year, edition, round, type, title, language, source_name AS "sourceName", source_url AS "sourceUrl", rights FROM archive_document WHERE source_url IS NOT NULL UNION ALL SELECT olympiad, year, edition, round, type, title, language, source_name AS "sourceName", source_url AS "sourceUrl", rights FROM archive_national_document`)
  const records = new Map()
  function add(row) {
    const sourceUrl = safeUrl(row.sourceUrl)
    if (!sourceUrl || !competitionIds.has(row.olympiad) || !Number.isInteger(row.year)) return
    const value = { ...row, sourceUrl }
    const key = recordKey(value)
    if (!records.has(key)) records.set(key, value)
  }
  for (const row of originals.rows) add(row)
  const fields = [['link', 'Question paper', 'paper'], ['solutionLink', 'Solutions', 'solution'], ['answerSheet', 'Answer sheet', 'other'], ['gradingScheme', 'Marking scheme', 'other'], ['results', 'Results', 'other'], ['instructions', 'Instructions', 'other']]
  for (const contest of catalog) {
    const olympiad = aliases[contest.id] ?? contest.id
    if (!competitionIds.has(olympiad)) continue
    for (const edition of contest.editions ?? []) {
      const addResources = (resource, label) => {
        for (const [key, title, type] of [...fields, ...(resource.additionalFiles ?? []).map((_, i) => [`extra:${i}`, 'Additional file', 'other'])]) {
          const sourceUrl = key.startsWith('extra:') ? resource.additionalFiles[Number(key.slice(6))] : resource[key]
          if (typeof sourceUrl !== 'string') continue
          add({ olympiad, year: edition.year, edition: edition.name || '', round: resource.category || '', type, title: `${label ? `${label} — ` : ''}${title}`, language: '', sourceName: 'Cataloged via aoXiv', sourceUrl, rights: 'Rights belong to the original creators.' })
        }
      }
      for (const paper of edition.papers ?? []) addResources(paper, paper.category || edition.name || String(edition.year))
      for (const problem of edition.problems ?? []) if (problem.name) addResources(problem, `Problem ${problem.number}: ${problem.name}`)
    }
  }
  const existing = await db.select({ olympiad: table.olympiad, year: table.year, sourceUrl: table.sourceUrl }).from(table)
  const existingKeys = new Set(existing.filter(row => row.sourceUrl).map(recordKey))
  const pending = [...records.entries()].filter(([key]) => !existingKeys.has(key))
  skipped = records.size - pending.length
  console.log(JSON.stringify({ candidates: records.size, alreadyHosted: skipped, pending: pending.length }))
  let next = 0
  async function worker() {
    while (next < pending.length) {
      const [key, row] = pending[next++]
      const id = stableId(key), path = `archive/${id}.pdf`
      let uploaded = false
      try {
        const bytes = await download(row.sourceUrl)
        await put(path, bytes, { access: 'private', contentType: 'application/pdf', addRandomSuffix: false, allowOverwrite: true })
        uploaded = true
        await db.insert(table).values({ id, ...row, accessType: 'hosted', blobPath: path }).onConflictDoNothing()
        imported++
      } catch (error) {
        if (uploaded) await del(path).catch(() => undefined)
        failures.push({ olympiad: row.olympiad, year: row.year, sourceUrl: row.sourceUrl, reason: error.message || String(error) })
      }
      if ((imported + failures.length) % 25 === 0) console.log(JSON.stringify({ processed: imported + failures.length, imported, failed: failures.length }))
    }
  }
  await Promise.all(Array.from({ length: 6 }, worker))
  const reasons = {}
  for (const failure of failures) reasons[failure.reason] = (reasons[failure.reason] || 0) + 1
  console.log(JSON.stringify({ done: true, candidates: records.size, alreadyHosted: skipped, imported, failed: failures.length, reasons, failures }))
} finally { await pool.end() }
