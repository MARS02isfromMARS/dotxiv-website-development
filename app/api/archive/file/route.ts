import { get, head } from '@vercel/blob'
import { and, eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { archiveDocument, archiveHostedDocument } from '@/lib/db/schema'

type ArchiveDocumentRow = { title: string; blobPath: string | null }

async function findDocument(id: string): Promise<ArchiveDocumentRow | null> {
  const [hosted] = await db
    .select({ title: archiveHostedDocument.title, blobPath: archiveHostedDocument.blobPath })
    .from(archiveHostedDocument)
    .where(eq(archiveHostedDocument.id, id))
    .limit(1)
  if (hosted) return hosted
  const [legacy] = await db
    .select({ title: archiveDocument.title, blobPath: archiveDocument.blobPath })
    .from(archiveDocument)
    .where(and(eq(archiveDocument.id, id), eq(archiveDocument.accessType, 'hosted')))
    .limit(1)
  return legacy ?? null
}

function downloadFilename(title: string) {
  const slug = title.replace(/[^a-zA-Z0-9-_ ]+/g, '').trim().replace(/\s+/g, '-').slice(0, 80)
  return slug ? `${slug}.pdf` : 'olympiad-document.pdf'
}

function baseHeaders(document: ArchiveDocumentRow, filename: string, disposition: 'inline' | 'attachment', size: number | null) {
  // No CSP sandbox here: Chrome and Safari refuse to render the PDF viewer inside a sandboxed document.
  const headers: Record<string, string> = {
    'Content-Type': 'application/pdf',
    'Content-Disposition': `${disposition}; filename="${filename}"`,
    'Accept-Ranges': 'bytes',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'public, max-age=3600, must-revalidate',
  }
  if (size !== null) headers['Content-Length'] = String(size)
  return headers
}

/** Only simple single-range requests are accepted; anything else falls back to a full response. */
function parseRange(value: string | null): string | null {
  if (!value) return null
  const match = value.match(/^bytes=(\d*)-(\d*)$/)
  if (!match) return null
  const [, start, end] = match
  if (!start && !end) return null
  if (start && end && Number(start) > Number(end)) return null
  if (!start) return `bytes=-${end}`
  return `bytes=${start}-${end}`
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const id = url.searchParams.get('id')
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return new Response('Not found', { status: 404 })

  const document = await findDocument(id)
  if (!document?.blobPath || !/^archive\/[0-9a-f-]{36}\.pdf$/i.test(document.blobPath)) {
    return new Response('Not found', { status: 404 })
  }

  const disposition = url.searchParams.get('download') === '1' ? 'attachment' : 'inline'
  const filename = downloadFilename(document.title)
  const range = parseRange(request.headers.get('range'))

  try {
    const blob = await get(document.blobPath, {
      access: 'private',
      ...(range ? { headers: { Range: range } } : {}),
    })
    if (!blob || blob.statusCode !== 200) return new Response('Not found', { status: 404 })

    const contentRange = blob.headers.get('content-range')
    const lengthHeader = blob.headers.get('content-length')
    const size = lengthHeader !== null ? Number(lengthHeader) : blob.blob.size
    const headers = baseHeaders(document, filename, disposition, Number.isFinite(size) ? size : null)
    if (contentRange) headers['Content-Range'] = contentRange

    return new Response(blob.stream, { status: contentRange ? 206 : 200, headers })
  } catch {
    return new Response('Document unavailable', { status: 503 })
  }
}

export async function HEAD(request: Request) {
  const url = new URL(request.url)
  const id = url.searchParams.get('id')
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return new Response(null, { status: 404 })

  const document = await findDocument(id)
  if (!document?.blobPath || !/^archive\/[0-9a-f-]{36}\.pdf$/i.test(document.blobPath)) {
    return new Response(null, { status: 404 })
  }

  try {
    const blob = await head(document.blobPath)
    if (!blob) return new Response(null, { status: 404 })
    return new Response(null, {
      status: 200,
      headers: baseHeaders(document, downloadFilename(document.title), 'inline', blob.size),
    })
  } catch {
    return new Response(null, { status: 503 })
  }
}
