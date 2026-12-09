import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { getAoxivDocuments, getOlympiadArchive } from '@/lib/olympiad-archive'
import '../archive.css'

type PageProps = { params: Promise<{ id: string }> }

export const metadata: Metadata = {
  title: 'Olympiad papers and solutions',
  description: 'Browse olympiad papers and solutions by year, with links to their original sources.',
  robots: { index: false, follow: true },
}

export default async function ArchiveCollectionPage({ params }: PageProps) {
  const { id } = await params
  if (!/^aoxiv-[a-z0-9-]+$/.test(id)) notFound()

  const { collections, unavailable } = await getOlympiadArchive()
  const collection = collections.find((item) => item.id === id && item.source === 'aoXiv')
  if (!collection && !unavailable.includes('aoXiv')) notFound()

  const years = collection ? await getAoxivDocuments(id.slice('aoxiv-'.length)).catch(() => null) : null
  return <>
    <SiteHeader />
    <main className="archive-page archive-collection page-pad">
      <Link className="archive-back" href="/archive#directory-title"><ArrowLeft size={16} aria-hidden="true" /> Back to the archive</Link>
      <header className="archive-collection-header">
        <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />aoXiv source collection</p>
        <h1>{collection?.name ?? 'Collection temporarily unavailable'}</h1>
        <p>Browse available rounds and documents by year. Papers and solutions open at their original source and remain the property of their respective authors.</p>
        {collection && <a className="archive-original-link" href={collection.href} target="_blank" rel="noopener noreferrer">View the original collection <ArrowUpRight size={15} aria-hidden="true" /></a>}
      </header>
      {years === null ? <p className="archive-notice" role="status">The aoXiv catalog could not be loaded right now. Please try again later{collection ? ' or visit the original collection above' : ''}.</p> : years.length === 0 ? <p className="archive-notice">No document links could be found in this collection. Please visit the original collection above.</p> : <div className="archive-collection-years">
        {years.map(({ year, rounds }) => <section className="archive-collection-year" key={year} aria-labelledby={`year-${year}`}>
          <h2 id={`year-${year}`}>{year}</h2>
          <div className="archive-collection-rounds">{rounds.map((round, index) => <div className="archive-collection-round" key={`${round.name}-${index}`}>
            <h3>{round.name}</h3>
            <div className="archive-document-links">{round.documents.map((document, documentIndex) => <a key={`${document.href}-${documentIndex}`} href={document.href} target="_blank" rel="noopener noreferrer" aria-label={`${year} ${round.name}: ${document.label} (opens original source in a new tab)`}>{document.label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>
          </div>)}</div>
        </section>)}
      </div>}
    </main>
  </>
}
