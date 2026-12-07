import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { noteCollections, noteSections } from '@/data/notes'

type SubjectPageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return noteSections.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: SubjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const section = noteSections.find((item) => item.slug === slug)
  return section ? { title: `${section.title} Handouts`, description: `Original DotXiv handouts for ${section.title}.` } : {}
}

export default async function LibrarySubjectPage({ params }: SubjectPageProps) {
  const { slug } = await params
  const section = noteSections.find((item) => item.slug === slug)
  const collection = noteCollections[slug]
  if (!section || !collection) notFound()

  return (
    <>
      <SiteHeader />
      <main className="notes-page page-pad">
        <Link className="back-link" href="/library"><ArrowLeft size={14} aria-hidden="true" /> Back to library</Link>
        <header className="notes-page-heading">
          <p className="eyebrow"><span className="eyebrow-dot" /> Original handouts</p>
          <h1>{section.title}</h1>
          <p>Original DotXiv resources for this subject, available in English and Bangla.</p>
        </header>
        <section className="library-handouts" aria-labelledby="subject-handouts-heading">
          <div className="textbook-heading">
            <h2 id="subject-handouts-heading">The <em>handouts.</em></h2>
          </div>
          {collection.resources.length ? (
            <div className="library-handouts__grid">
              {collection.resources.map((resource) => (
                <article className="library-handout" key={resource.title}>
                  <BookOpen size={22} aria-hidden="true" />
                  <h3>{resource.title}</h3>
                  <p className="library-handout__description">{resource.description}</p>
                  <div className="library-handout__links">
                    {resource.versions.map((version) => (
                      <a href={version.href} key={version.language} target="_blank" rel="noopener noreferrer" aria-label={`${resource.title}: ${version.label} (opens in a new tab)`}>
                        {version.label} <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : <p className="library-handouts__empty">No original handouts have been added to this subject yet.</p>}
        </section>
      </main>
    </>
  )
}
