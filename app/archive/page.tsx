import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { OlympiadArchive } from '@/components/olympiad-archive'
import { getArchiveDocuments } from '@/lib/olympiad-archive'
import { getAoxivArchive } from '@/lib/aoxiv-archive'
import { mergeArchiveDocuments } from '@/lib/archive-types'
import './archive.css'

export const metadata: Metadata = {
  title: 'Astronomy Olympiad Archive',
  description: 'Explore international and national astronomy olympiad examination papers and solutions, organized by competition and year.',
  alternates: { canonical: '/archive' },
}

export default async function ArchivePage() {
  const [database, catalog] = await Promise.allSettled([getArchiveDocuments(), getAoxivArchive()])
  const documents = database.status === 'fulfilled' || catalog.status === 'fulfilled'
    ? mergeArchiveDocuments([...(database.status === 'fulfilled' ? database.value : []), ...(catalog.status === 'fulfilled' ? catalog.value.documents : [])])
    : null
  return <><SiteHeader /><main className="archive-page page-pad"><OlympiadArchive documents={documents} problems={catalog.status === 'fulfilled' ? catalog.value.problems : []} catalogUnavailable={catalog.status === 'rejected'} databaseUnavailable={database.status === 'rejected'} /></main></>
}
