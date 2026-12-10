import 'server-only'
import { desc, asc, eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { archiveAdmin, archiveDocument, archiveNationalDocument } from '@/lib/db/schema'
import type { ArchiveItem } from '@/lib/archive-types'

export async function getArchiveDocuments(): Promise<ArchiveItem[]> {
  const rows = await db.select({
    id: archiveDocument.id, olympiad: archiveDocument.olympiad, year: archiveDocument.year,
    edition: archiveDocument.edition, round: archiveDocument.round, type: archiveDocument.type,
    title: archiveDocument.title, language: archiveDocument.language, sourceName: archiveDocument.sourceName,
    sourceUrl: archiveDocument.sourceUrl, rights: archiveDocument.rights, accessType: archiveDocument.accessType,
  }).from(archiveDocument).orderBy(desc(archiveDocument.year), asc(archiveDocument.title))
  const national = await db.select({
    id: archiveNationalDocument.id, olympiad: archiveNationalDocument.olympiad, year: archiveNationalDocument.year,
    edition: archiveNationalDocument.edition, round: archiveNationalDocument.round, type: archiveNationalDocument.type,
    title: archiveNationalDocument.title, language: archiveNationalDocument.language, sourceName: archiveNationalDocument.sourceName,
    sourceUrl: archiveNationalDocument.sourceUrl, rights: archiveNationalDocument.rights, accessType: archiveNationalDocument.accessType,
  }).from(archiveNationalDocument)
  return [...rows, ...national].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
}

export async function isArchiveAdmin(headers: Headers): Promise<boolean> {
  const session = await auth.api.getSession({ headers })
  if (!session?.user) return false
  const [admin] = await db.select({ userId: archiveAdmin.userId }).from(archiveAdmin).where(eq(archiveAdmin.userId, session.user.id)).limit(1)
  return Boolean(admin)
}
