import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { OlympiadArchive } from '@/components/olympiad-archive'
import { getArchiveDocuments } from '@/lib/olympiad-archive'
import './archive.css'

export const metadata: Metadata = {
  title: 'Astronomy Olympiad Archive',
  description: 'Explore independently organized IOAA, OWAO and IAO examination papers and solutions.',
  alternates: { canonical: '/archive' },
}

export default async function ArchivePage() {
  let documents = null
  try { documents = await getArchiveDocuments() } catch { /* Keep the rest of the site available if the database is unreachable. */ }
  return <><SiteHeader /><main className="archive-page page-pad"><OlympiadArchive documents={documents} /></main></>
}
