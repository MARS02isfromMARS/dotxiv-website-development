import { del, put } from '@vercel/blob'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'
import { competitions, type Competition } from '@/lib/archive-types'
import { db } from '@/lib/db'
import { archiveDocument, archiveHostedDocument } from '@/lib/db/schema'
import { isArchiveAdmin } from '@/lib/olympiad-archive'

const maxSize = 4 * 1024 * 1024
const idPattern = /^[0-9a-f-]{36}$/i
async function authorized(request: Request) {
  const origin = request.headers.get('origin')
  const context = await auth.$context
  return Boolean(origin && context.trustedOrigins.includes(origin) && await isArchiveAdmin(request.headers))
}
function field(form: FormData, name: string, max: number, required = true) {
  const value = form.get(name)
  if (typeof value !== 'string') return required ? null : ''
  const clean = value.trim()
  return clean.length <= max && (!required || clean.length > 0) ? clean : null
}
function validSource(value: string) {
  if (!value) return true
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password
  } catch { return false }
}
export async function POST(request: Request) {
  if (!await authorized(request)) return Response.json({ error: 'Not authorized.' }, { status: 403 })
  if (Number(request.headers.get('content-length')) > maxSize + 128 * 1024) return Response.json({ error: 'PDF must be 4 MiB or smaller.' }, { status: 413 })
  let form: FormData
  try { form = await request.formData() } catch { return Response.json({ error: 'Could not read the form.' }, { status: 400 }) }
  const id = field(form, 'id', 36, false)
  const olympiad = field(form, 'olympiad', 10), yearText = field(form, 'year', 4), edition = field(form, 'edition', 120, false), round = field(form, 'round', 120, false)
  const type = field(form, 'type', 20), title = field(form, 'title', 200), language = field(form, 'language', 80), sourceName = field(form, 'sourceName', 160), sourceUrl = field(form, 'sourceUrl', 2000, false), rights = field(form, 'rights', 500), accessType = field(form, 'accessType', 20)
  const year = Number(yearText)
  if (id === null || (id && !idPattern.test(id)) || !olympiad || !Object.hasOwn(competitions, olympiad) || !yearText || !/^\d{4}$/.test(yearText) || year < 1900 || year > 2100 || edition === null || round === null || !['paper','solution','other'].includes(type ?? '') || !title || !language || !sourceName || sourceUrl === null || !validSource(sourceUrl) || !rights || !['hosted','external','metadata'].includes(accessType ?? '') || (accessType === 'external' && !sourceUrl)) return Response.json({ error: 'Please check the document details and source URL.' }, { status: 400 })
  const [hosted] = id ? await db.select().from(archiveHostedDocument).where(eq(archiveHostedDocument.id, id)).limit(1) : []
  const [legacy] = id && !hosted ? await db.select().from(archiveDocument).where(eq(archiveDocument.id, id)).limit(1) : []
  if (id && !hosted && !legacy) return Response.json({ error: 'Document not found.' }, { status: 404 })
  if ((!legacy && accessType !== 'hosted') || (legacy && !['ioaa', 'owao', 'iao'].includes(olympiad))) return Response.json({ error: 'New records must contain a hosted PDF; existing records must retain a supported competition.' }, { status: 400 })
  if (accessType === 'hosted' && form.get('rightsConfirmed') !== 'yes') return Response.json({ error: 'Confirm that you have permission to host and redistribute this PDF.' }, { status: 400 })
  const existing = hosted ?? legacy
  const fileEntry = form.get('file')
  const file = fileEntry instanceof File && fileEntry.size ? fileEntry : null
  if (file && accessType !== 'hosted') return Response.json({ error: 'A PDF can only be uploaded for hosted records.' }, { status: 400 })
  if (accessType === 'hosted' && !file && (!existing || existing.accessType !== 'hosted' || !existing.blobPath)) return Response.json({ error: 'Choose a PDF to host.' }, { status: 400 })
  if (file && (file.size > maxSize || file.type !== 'application/pdf' || new TextDecoder().decode(await file.slice(0,5).arrayBuffer()) !== '%PDF-')) return Response.json({ error: 'Choose a valid PDF of 4 MiB or less.' }, { status: 400 })
  let uploadedPath: string | null = null
  let saved = false
  try {
    if (file) uploadedPath = (await put(`archive/${crypto.randomUUID()}.pdf`, file, { access: 'private', contentType: 'application/pdf', addRandomSuffix: false })).pathname
    const blobPath = accessType === 'hosted' ? uploadedPath ?? existing?.blobPath ?? null : null
    const data = { year, edition, round, type: type as 'paper'|'solution'|'other', title, language, sourceName, sourceUrl: sourceUrl || null, rights, updatedAt: new Date() }
    if (legacy) {
      await db.update(archiveDocument).set({ ...data, olympiad: olympiad as 'ioaa'|'owao'|'iao', accessType: accessType as 'hosted'|'external'|'metadata', blobPath }).where(eq(archiveDocument.id, legacy.id))
    } else if (blobPath) {
      const entry = { ...data, olympiad: olympiad as Competition, accessType: 'hosted' as const, blobPath }
      if (hosted) await db.update(archiveHostedDocument).set(entry).where(eq(archiveHostedDocument.id, hosted.id))
      else await db.insert(archiveHostedDocument).values({ id: crypto.randomUUID(), ...entry })
    } else {
      throw new Error('Missing hosted PDF')
    }
    saved = true
    if (existing?.blobPath && existing.blobPath !== blobPath) await del(existing.blobPath).catch(() => undefined)
    revalidatePath('/archive', 'layout')
    return Response.json({ ok: true })
  } catch (error) {
    if (uploadedPath && !saved) await del(uploadedPath).catch(() => undefined)
    console.error('Archive document save failed', error)
    return Response.json({ error: 'Could not save the document.' }, { status: 500 })
  }
}
export async function DELETE(request: Request) {
  if (!await authorized(request)) return Response.json({ error: 'Not authorized.' }, { status: 403 })
  let data: unknown
  try { data = await request.json() } catch { return Response.json({ error: 'Invalid request.' }, { status: 400 }) }
  const id = typeof data === 'object' && data !== null && 'id' in data ? data.id : null
  if (typeof id !== 'string' || !idPattern.test(id)) return Response.json({ error: 'Invalid document.' }, { status: 400 })
  const [hosted] = await db.delete(archiveHostedDocument).where(eq(archiveHostedDocument.id, id)).returning({ blobPath: archiveHostedDocument.blobPath })
  const [legacy] = hosted ? [] : await db.delete(archiveDocument).where(eq(archiveDocument.id, id)).returning({ blobPath: archiveDocument.blobPath })
  const removed = hosted ?? legacy
  if (!removed) return Response.json({ error: 'Document not found.' }, { status: 404 })
  if (removed.blobPath) await del(removed.blobPath).catch(() => undefined)
  revalidatePath('/archive', 'layout')
  return Response.json({ ok: true })
}
