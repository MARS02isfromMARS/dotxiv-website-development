import type { Metadata } from 'next'
import Link from 'next/link'
import { headers } from 'next/headers'
import { SiteHeader } from '@/components/site-header'
import { ArchiveAdmin } from '@/components/archive-admin'
import { getArchiveDocuments, isArchiveAdmin } from '@/lib/olympiad-archive'
import '../archive.css'

export const metadata: Metadata = { title: 'Archive administration', robots: { index: false, follow: false } }
export default async function ManageArchivePage() {
  const permitted = await isArchiveAdmin(await headers())
  return <><SiteHeader/><main className="archive-page arc-admin page-pad"><Link href="/archive" className="arc-back">← Back to archive</Link><p className="arc-kicker">DOTXIV / ARCHIVE ADMINISTRATION</p><h1>Manage the archive.</h1>{permitted ? <ArchiveAdmin documents={(await getArchiveDocuments()).filter(document => ['ioaa', 'owao', 'iao'].includes(document.olympiad))} /> : <><p>Archive management is restricted to designated administrators. Sign in with an authorized account to continue.</p><Link className="arc-primary" href="/sign-in">Sign in</Link></>}</main></>
}
