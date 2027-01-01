import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { OlympiadArchive } from '@/components/olympiad-archive'
import { competitions, mergeArchiveDocuments, type Competition } from '@/lib/archive-types'
import { getArchiveDocuments } from '@/lib/olympiad-archive'
import { getAoxivArchive } from '@/lib/aoxiv-archive'
import '../archive.css'

type Props = { params: Promise<{ id: string }> }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const competition = Object.hasOwn(competitions, id) ? competitions[id as Competition] : null
  return { title: competition ? `${competition.short} Archive` : 'Olympiad Archive' }
}
export default async function CompetitionPage({ params }: Props) {
  const { id } = await params
  if (id === 'aoxiv-ioaa') redirect('/archive/ioaa')
  if (!Object.hasOwn(competitions, id)) notFound()
  const [database, catalog] = await Promise.allSettled([getArchiveDocuments(), getAoxivArchive()])
  const documents = database.status === 'fulfilled' || catalog.status === 'fulfilled'
    ? mergeArchiveDocuments([...(database.status === 'fulfilled' ? database.value : []), ...(catalog.status === 'fulfilled' ? catalog.value.documents : [])]).map(document => ({ ...document, sourceUrl: null }))
    : null
  const problems = catalog.status === 'fulfilled' ? catalog.value.problems.map(problem => ({ ...problem, sourceUrl: '' })) : []
  return <><SiteHeader /><main className="archive-page page-pad"><OlympiadArchive documents={documents} problems={problems} catalogUnavailable={catalog.status === 'rejected'} databaseUnavailable={database.status === 'rejected'} competition={id as Competition} /></main></>
}
