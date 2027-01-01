import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookMarked, Telescope } from 'lucide-react'
import { noteSections } from '@/data/notes'
import { cosmologyToc } from './note-structure'
import { anchorId } from './note-anchors'
import { CosmologyPartOne } from './part-one'
import { CosmologyPartTwo } from './part-two'
import { CosmologyPartThree, CosmologyReferences } from './part-three'

export function CosmologyNote() {
  const previous = noteSections.find((section) => section.slug === 'galactic-astronomy')

  return (
    <main className="notes-page notes-chapter page-pad cos-note">
      <Link href="/notes" className="back-link">
        <ArrowLeft size={15} aria-hidden="true" /> All study paths
      </Link>

      <header className="cos-hero">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> DotXiv field guide
          <span className="chapter-hero__number">COSMOLOGY</span>
        </p>
        <h1>Cosmology for Astronomy Olympiads</h1>
        <p className="cos-hero__subtitle">
          A coach&apos;s complete note for IOAA, IAO and national selection rounds
        </p>
        <div className="cos-hero__meta">
          <span>
            <BookMarked size={14} aria-hidden="true" /> dotxiv notes | Astronomy Olympiad Series
          </span>
          <span>
            <Telescope size={14} aria-hidden="true" /> Reference cosmology: Planck 2018 base-ΛCDM (see Table 1)
          </span>
        </div>
      </header>

      <div className="chapter-layout cos-layout">
        <aside className="chapter-rail cos-rail">
          <nav aria-label="Table of contents">
            <span className="chapter-kicker">Contents</span>
            {cosmologyToc.map((section) => (
              <div className="cos-rail__group" key={section.id}>
                <a href={`#${anchorId(section.id)}`}>
                  <span className="cos-rail__num">{section.number}</span>
                  <span>{section.title}</span>
                </a>
                {section.subs.map((sub) => (
                  <a className="cos-rail__sub" href={`#${anchorId(sub.id)}`} key={sub.id}>
                    {sub.title}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </aside>

        <article className="chapter-content cos-content">
          <CosmologyPartOne />
          <CosmologyPartTwo />
          <CosmologyPartThree />
          <CosmologyReferences />
        </article>
      </div>

      <nav className="chapter-pagination" aria-label="Adjacent chapters">
        {previous ? (
          <Link href={`/notes/${previous.slug}`} className="chapter-pagination__link">
            <span>
              <ArrowLeft size={14} aria-hidden="true" /> Previous chapter
            </span>
            <strong>{previous.title}</strong>
          </Link>
        ) : (
          <span />
        )}
        <Link href="/notes" className="chapter-pagination__all">
          All study paths
        </Link>
        <Link href="/notes#notes-library" className="chapter-pagination__link chapter-pagination__link--next">
          <span>
            Back to the library <ArrowRight size={14} aria-hidden="true" />
          </span>
          <strong>Astronomy Olympiad notes</strong>
        </Link>
      </nav>
    </main>
  )
}
