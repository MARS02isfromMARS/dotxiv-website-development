import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { OlympiadArchive } from '@/components/olympiad-archive'
import { competitions, type Competition } from '@/lib/archive-types'
import { getArchiveDocuments } from '@/lib/olympiad-archive'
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
  let documents = null
  try { documents = await getArchiveDocuments() } catch { /* Preserve a clear unavailable state. */ }
  return <><SiteHeader /><main className="archive-page page-pad"><OlympiadArchive documents={documents} competition={id as Competition} /></main></>
}
