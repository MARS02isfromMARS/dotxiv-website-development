import type { Metadata } from 'next'
import { ArrowUpRight, BookOpen, FileText, Globe2 } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { OlympiadArchive } from '@/components/olympiad-archive'
import { OwaoArchive } from '@/components/owao-archive'
import { getOlympiadArchive } from '@/lib/olympiad-archive'
import './archive.css'

export const metadata: Metadata = {
  title: 'Astronomy Olympiad Archive',
  description: 'Browse astronomy olympiad past papers and problem collections from IOAA, IAO, OWAO and national competitions.',
  alternates: { canonical: '/archive' },
}

export default async function ArchivePage() {
  const { collections, unavailable } = await getOlympiadArchive()
  return <>
    <SiteHeader />
    <main className="archive-page page-pad">
      <header className="archive-hero">
        <div className="archive-hero-copy"><p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />The DotXiv archive</p><h1>Questions from<br /><em>across the world.</em></h1><p>A home for astronomy Olympiad papers and problems. Explore international competitions and national selections, all in one place.</p><a className="archive-hero-link" href="#directory-title">Explore the archive <span aria-hidden="true">↓</span></a></div>
        <div className="archive-hero-aside"><span className="archive-aside-label">A note on the archive</span><p>Great ideas begin<br /><em>with a question.</em></p><span>Collected from aoXiv &amp; Hipparchus</span></div>
      </header>
      <section className="archive-featured" aria-labelledby="featured-title"><div className="archive-featured-heading"><div><p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />International Olympiads</p><h2 id="featured-title">Different competitions.<br /><em>One shared sky.</em></h2></div><p>Each Olympiad has its own history, format, and papers. Explore them separately.</p></div><div className="archive-featured-grid">
        <article><div className="archive-feature-icon"><Globe2 size={20} aria-hidden="true" /></div><span>International</span><h3>IOAA</h3><p>International Olympiad on Astronomy and Astrophysics</p><div className="archive-feature-links"><a href="/archive/aoxiv-ioaa">Browse aoXiv papers <span aria-hidden="true">→</span></a><a href="https://hipparchus.eisatopon.gr/?c=ioaa" target="_blank" rel="noopener noreferrer">Hipparchus problems <ArrowUpRight size={14} /></a></div></article>
        <article><div className="archive-feature-icon"><BookOpen size={20} aria-hidden="true" /></div><span>International</span><h3>IAO</h3><p>International Astronomy Olympiad</p><div className="archive-feature-links"><a href="https://hipparchus.eisatopon.gr/?c=iao" target="_blank" rel="noopener noreferrer">Hipparchus problems <ArrowUpRight size={14} /></a></div></article>
        <article><div className="archive-feature-icon"><FileText size={20} aria-hidden="true" /></div><span>International</span><h3>OWAO</h3><p>Open World Astronomy Olympiad</p><div className="archive-feature-links"><a href="#owao">Explore papers &amp; solutions <span aria-hidden="true">↓</span></a></div></article>
      </div></section>
      <OwaoArchive />
      <OlympiadArchive collections={collections} unavailable={unavailable} />
      <section className="archive-credit"><div><p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />Made possible by</p><h2>Go to the source.</h2><p>This directory uses source catalog information and links to materials maintained by aoXiv, Hipparchus and the OWAO organizers. Availability and rights remain with the respective publishers and authors.</p></div><div className="archive-credit-links"><a href="https://aoxiv.aoguide.app/olympiads" target="_blank" rel="noopener noreferrer"><span>aoXiv<small>Papers, solutions &amp; marking schemes</small></span><ArrowUpRight size={19} aria-hidden="true" /></a><a href="https://hipparchus.eisatopon.gr/" target="_blank" rel="noopener noreferrer"><span>Hipparchus<small>World astronomy Olympiads problem bank</small></span><ArrowUpRight size={19} aria-hidden="true" /></a></div></section>
    </main>
  </>
}
