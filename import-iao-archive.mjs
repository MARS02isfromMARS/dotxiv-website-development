import { createHash } from 'node:crypto'
import { put } from '@vercel/blob'
import { load } from 'cheerio'
import { drizzle } from 'drizzle-orm/node-postgres'
import { pgTable, text, integer } from 'drizzle-orm/pg-core'
import pg from 'pg'

const source = 'https://astrofil.ro/internationale/iao/'
const maxBytes = 30 * 1024 * 1024
const table = pgTable('archive_hosted_document', {
  id: text('id').primaryKey(), olympiad: text('olympiad').notNull(), year: integer('year').notNull(),
  edition: text('edition').notNull(), round: text('round').notNull(), type: text('type').notNull(),
  title: text('title').notNull(), language: text('language').notNull(), sourceName: text('source_name').notNull(),
  sourceUrl: text('source_url'), rights: text('rights').notNull(), accessType: text('access_type').notNull(), blobPath: text('blob_path').notNull(),
})
const response = await fetch(source, { signal: AbortSignal.timeout(30000) })
if (!response.ok) throw new Error(`IAO index returned HTTP ${response.status}`)
const $ = load(await response.text())
const records = new Map()
for (const element of $('a[href]').toArray()) {
  const url = new URL($(element).attr('href'), source)
  if (url.origin !== 'https://astrofil.ro' || url.search || url.hash) continue
  const match = url.pathname.match(/^\/wp-content\/uploads\/astro\/International\/IAO\/(\d{4})\/(?:([A-Za-z]+)\/)?(problems?|solutions?)(?:_(eng|rus))?\.pdf$/i)
  if (!match) continue
  const [, year, roundCode = '', kind, language = ''] = match
  const round = ({ T: 'Theory', DA: 'Data analysis', OBS: 'Observation' })[roundCode.toUpperCase()] || ''
  const type = kind.toLowerCase().startsWith('solution') ? 'solution' : 'paper'
  const title = `${round ? `${round} — ` : ''}${type === 'solution' ? 'Solutions' : 'Question paper'}`
  const key = `iao:${year}:${url.href}`
  const hash = createHash('sha256').update(key).digest('hex')
  const id = `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`
  records.set(id, { id, olympiad: 'iao', year: Number(year), edition: '', round, type, title, language: ({ eng: 'English', rus: 'Russian' })[language.toLowerCase()] || '', sourceName: 'Astronomia sau viața', sourceUrl: url.href, rights: 'Rights belong to the original creators.', accessType: 'hosted', blobPath: `archive/${id}.pdf` })
}
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 })
const db = drizzle(pool)
let imported = 0, skipped = 0, next = 0
const failures = []
try {
  const existing = new Set((await db.select({ id: table.id }).from(table)).map(row => row.id))
  const pending = [...records.values()].filter(row => !existing.has(row.id))
  skipped = records.size - pending.length
  console.log(JSON.stringify({ candidates: records.size, alreadyHosted: skipped, pending: pending.length }))
  async function worker() {
    while (next < pending.length) {
      const row = pending[next++]
      try {
        const pdf = await fetch(row.sourceUrl, { redirect: 'error', signal: AbortSignal.timeout(45000), headers: { 'user-agent': 'DotXiv Archive Import/1.0' } })
        if (!pdf.ok) throw new Error(`HTTP ${pdf.status}`)
        if (Number(pdf.headers.get('content-length')) > maxBytes || !pdf.body) throw new Error('PDF exceeds size limit or is empty')
        const chunks = []
        let size = 0
        for await (const chunk of pdf.body) {
          size += chunk.length
          if (size > maxBytes) throw new Error('PDF exceeds size limit')
          chunks.push(chunk)
        }
        const bytes = Buffer.concat(chunks)
        if (bytes.subarray(0, 5).toString() !== '%PDF-') throw new Error('Not a PDF')
        await put(row.blobPath, bytes, { access: 'private', contentType: 'application/pdf', addRandomSuffix: false, allowOverwrite: true })
        await db.insert(table).values(row).onConflictDoNothing()
        imported++
      } catch (error) {
        failures.push({ url: row.sourceUrl, reason: error.message || String(error) })
      }
      if ((imported + failures.length) % 25 === 0) console.log(JSON.stringify({ processed: imported + failures.length, imported, failed: failures.length }))
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker))
  console.log(JSON.stringify({ done: true, candidates: records.size, skipped, imported, failed: failures.length, failures }))
} finally {
  await pool.end()
}
