import { createHash } from 'node:crypto'
import { load } from 'cheerio'
import { drizzle } from 'drizzle-orm/node-postgres'
import { pgTable, text, integer } from 'drizzle-orm/pg-core'
import pg from 'pg'

const table = pgTable('archive_national_document', {
  id: text('id').primaryKey(), olympiad: text('olympiad').notNull(), year: integer('year').notNull(),
  edition: text('edition').notNull(), round: text('round').notNull(), type: text('type').notNull(),
  title: text('title').notNull(), language: text('language').notNull(), sourceName: text('source_name').notNull(),
  sourceUrl: text('source_url').notNull(), rights: text('rights').notNull(), accessType: text('access_type').notNull(),
})
const rows = []
function add(olympiad, year, round, label, url, sourceName, language = 'English') {
  if (!year || !url || !/^https:\/\//.test(url)) return
  const type = /solution|marking/i.test(label) ? 'solution' : /answer.*(sheet|booklet)/i.test(label) ? 'other' : 'paper'
  rows.push({ id: createHash('sha256').update(`${olympiad}:${year}:${round}:${url}`).digest('hex').slice(0, 32), olympiad, year: Number(year), edition: '', round, type, title: `${year} ${round} — ${label}`, language, sourceName, sourceUrl: url, rights: 'Copyright belongs to the organizer; linked to the original source.', accessType: 'external' })
}
async function page(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(25000) })
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  return load(await response.text())
}

const india = 'https://olympiads.hbcse.tifr.res.in/past-papers-sample-questions/'
const i = await page(india)
i('tr').each((_, row) => {
  const text = i(row).text()
  const match = text.match(/INAO\s*(Sr|Jr)?\s*(20\d{2})/i)
  if (!match) return
  const round = match[1] ? (match[1].toLowerCase() === 'sr' ? 'Senior' : 'Junior') : 'National'
  i(row).find('a').each((_, a) => {
    const label = i(a).text().trim().replace(/\s*,\s*$/, '')
    const href = i(a).attr('href')
    if (href) add('inao', match[2], round, label, new URL(href, india).href, 'HBCSE', /hindi/i.test(label) ? 'Hindi' : 'English')
  })
})

const usa = 'https://usaaao.org/resources/past-exams/'
const u = await page(usa)
let currentYear = '', currentRound = ''
u('table tr').each((_, row) => {
  const cells = u(row).find('td').map((_, cell) => u(cell).text().trim()).get()
  if (!cells.length) return
  if (/^20\d{2}$/.test(cells[0])) currentYear = cells.shift()
  if (!currentYear) return
  const first = cells[0] || ''
  if (/^(First Round|NAC|Practice Round|Third Exam)$/i.test(first)) currentRound = first
  u(row).find('a').each((_, a) => {
    const label = u(a).text().trim().replace(/\s+/g, ' ')
    const href = u(a).attr('href')
    if (href) add('usaao', currentYear, currentRound, label, new URL(href, usa).href, 'USAAAO')
  })
})

const canada = 'https://caao.ca/past-contests/'
const c = await page(canada)
c('section').each((_, section) => {
  const heading = c(section).find('h2').first().text().trim()
  if (!/^(Junior|Senior) papers$/i.test(heading)) return
  const round = heading.split(' ')[0]
  c(section).find('a').each((_, a) => {
    const year = c(a).text().trim()
    const href = c(a).attr('href')
    if (/^20\d{2}$/.test(year) && href) add('caao', year, round, 'Question paper', new URL(href, canada).href, 'CAAO')
  })
})

const uk = 'https://www.bpho.org.uk/baao/Papers/R2/'
const b = await page(uk)
b('h2').each((_, heading) => {
  const year = b(heading).text().trim()
  if (!/^20\d{2}$/.test(year)) return
  b(heading).next('ul').find('a').each((_, a) => {
    const label = b(a).text().trim().replace(/\s+/g, ' ')
    const href = b(a).attr('href')
    if (href) add('baao', year, 'Round 2', label, new URL(href, uk).href, 'British Physics Olympiad')
  })
})

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
try {
  const db = drizzle(pool)
  if (!rows.length) throw new Error('No source records found')
  await db.insert(table).values(rows).onConflictDoNothing()
  console.log('Source records processed:', rows.length, Object.fromEntries(['inao', 'usaao', 'caao', 'baao'].map(id => [id, rows.filter(row => row.olympiad === id).length])))
} finally { await pool.end() }
