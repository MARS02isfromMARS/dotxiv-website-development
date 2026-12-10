import { get } from '@vercel/blob'
import { and, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { archiveDocument } from '@/lib/db/schema'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const id = url.searchParams.get('id')
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return new Response('Not found', { status: 404 })
  const [document] = await db.select({ path: archiveDocument.blobPath }).from(archiveDocument).where(and(eq(archiveDocument.id, id), eq(archiveDocument.accessType, 'hosted'))).limit(1)
  if (!document?.path || !/^archive\/[0-9a-f-]{36}\.pdf$/i.test(document.path)) return new Response('Not found', { status: 404 })
  try {
    const blob = await get(document.path, { access: 'private' })
    if (!blob || blob.statusCode !== 200) return new Response('Not found', { status: 404 })
    return new Response(blob.stream, { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `${url.searchParams.get('download') === '1' ? 'attachment' : 'inline'}; filename="olympiad-document.pdf"`, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', 'Content-Security-Policy': "sandbox; default-src 'none'" } })
  } catch { return new Response('Document unavailable', { status: 503 }) }
}
