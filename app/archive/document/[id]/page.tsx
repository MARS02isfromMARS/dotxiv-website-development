import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { ArchiveDocumentViewer } from '@/components/archive-document-viewer'
import { competitions, typeLabels } from '@/lib/archive-types'
import { getHostedArchiveDocument } from '@/lib/olympiad-archive'
import '../../archive.css'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { title: 'Archive document' }
  const document = await getHostedArchiveDocument(id).catch(() => null)
  return {
    title: document ? `${document.title} | DotXiv Archive` : 'Archive document',
    description: document ? `${typeLabels[document.type]} · ${competitions[document.olympiad].name} ${document.year}` : undefined,
    robots: { index: false, follow: false },
  }
}

export default async function ArchiveDocumentPage({ params }: Props) {
  const { id } = await params
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound()

  const document = await getHostedArchiveDocument(id).catch(() => null)
  if (!document || document.accessType !== 'hosted') notFound()

  const competition = competitions[document.olympiad]

  return (
    <>
      <SiteHeader />
      <main className="archive-page arc-viewer-page page-pad">
        <Link href={`/archive/${document.olympiad}`} className="arc-back">
          <ArrowLeft size={16} aria-hidden="true" /> Back to {competition.short}
        </Link>
        <ArchiveDocumentViewer
          id={document.id}
          title={document.title}
          meta={[competition.short, String(document.year), document.round, typeLabels[document.type]].filter(Boolean).join(' · ')}
          sourceName={document.sourceName}
        />
      </main>
    </>
  )
}
