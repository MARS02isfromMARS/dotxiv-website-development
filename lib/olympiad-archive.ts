import 'server-only'
import { and, desc, asc, eq } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { archiveAdmin, archiveDocument, archiveHostedDocument, archiveNationalDocument } from '@/lib/db/schema'
import type { ArchiveItem } from '@/lib/archive-types'

export async function getManagedArchiveDocuments(): Promise<ArchiveItem[]> {
  const rows = await db.select({
    id: archiveDocument.id, olympiad: archiveDocument.olympiad, year: archiveDocument.year,
    edition: archiveDocument.edition, round: archiveDocument.round, type: archiveDocument.type,
    title: archiveDocument.title, language: archiveDocument.language, sourceName: archiveDocument.sourceName,
    sourceUrl: archiveDocument.sourceUrl, rights: archiveDocument.rights, accessType: archiveDocument.accessType,
  }).from(archiveDocument).orderBy(desc(archiveDocument.year), asc(archiveDocument.title))
  const hosted = await db.select({
    id: archiveHostedDocument.id, olympiad: archiveHostedDocument.olympiad, year: archiveHostedDocument.year,
    edition: archiveHostedDocument.edition, round: archiveHostedDocument.round, type: archiveHostedDocument.type,
    title: archiveHostedDocument.title, language: archiveHostedDocument.language, sourceName: archiveHostedDocument.sourceName,
    sourceUrl: archiveHostedDocument.sourceUrl, rights: archiveHostedDocument.rights, accessType: archiveHostedDocument.accessType,
  }).from(archiveHostedDocument)
  return [...rows, ...hosted].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
}

export async function getArchiveDocuments(): Promise<ArchiveItem[]> {
  const rows = await getManagedArchiveDocuments()
  const national = await db.select({
    id: archiveNationalDocument.id, olympiad: archiveNationalDocument.olympiad, year: archiveNationalDocument.year,
    edition: archiveNationalDocument.edition, round: archiveNationalDocument.round, type: archiveNationalDocument.type,
    title: archiveNationalDocument.title, language: archiveNationalDocument.language, sourceName: archiveNationalDocument.sourceName,
    sourceUrl: archiveNationalDocument.sourceUrl, rights: archiveNationalDocument.rights, accessType: archiveNationalDocument.accessType,
  }).from(archiveNationalDocument)
  return [...rows, ...national].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
}

export async function getHostedArchiveDocument(id: string): Promise<ArchiveItem | null> {
  const fields = {
    id: archiveHostedDocument.id, olympiad: archiveHostedDocument.olympiad, year: archiveHostedDocument.year,
    edition: archiveHostedDocument.edition, round: archiveHostedDocument.round, type: archiveHostedDocument.type,
    title: archiveHostedDocument.title, language: archiveHostedDocument.language, sourceName: archiveHostedDocument.sourceName,
    sourceUrl: archiveHostedDocument.sourceUrl, rights: archiveHostedDocument.rights, accessType: archiveHostedDocument.accessType,
  }
  const [hosted] = await db.select(fields).from(archiveHostedDocument).where(eq(archiveHostedDocument.id, id)).limit(1)
  if (hosted) return hosted as ArchiveItem
  const [legacy] = await db.select({
    id: archiveDocument.id, olympiad: archiveDocument.olympiad, year: archiveDocument.year,
    edition: archiveDocument.edition, round: archiveDocument.round, type: archiveDocument.type,
    title: archiveDocument.title, language: archiveDocument.language, sourceName: archiveDocument.sourceName,
    sourceUrl: archiveDocument.sourceUrl, rights: archiveDocument.rights, accessType: archiveDocument.accessType,
  }).from(archiveDocument)
    .where(and(eq(archiveDocument.id, id), eq(archiveDocument.accessType, 'hosted')))
    .limit(1)
  return (legacy as ArchiveItem | undefined) ?? null
}

export async function isArchiveAdmin(headers: Headers): Promise<boolean> {
  const session = await auth.api.getSession({ headers })
  if (!session?.user) return false
  const [admin] = await db.select({ userId: archiveAdmin.userId }).from(archiveAdmin).where(eq(archiveAdmin.userId, session.user.id)).limit(1)
  return Boolean(admin)
}
