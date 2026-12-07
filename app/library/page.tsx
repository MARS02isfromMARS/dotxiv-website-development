import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { noteCollections } from '@/data/notes'

const textbooks = [
  { title: 'Fundamental Astronomy', authors: 'H. Karttunen, P. Kröger, H. Oja, M. Poutanen & K. J. Donner', cover: '/textbook-covers/FundamentalAstronomycover.jpg', pdf: 'https://drive.google.com/file/d/1jAAtkF0YCrT3Fm9B4I2kxez393olF_iy/view?usp=drivesdk' },
  { title: 'Fundamentals of Astronomy: A Guide for Olympiads', authors: 'Flavio Salvati', cover: '/textbook-covers/salvati-olympiads.jpg', pdf: 'https://drive.google.com/file/d/15bDhuOIYbaz2CmQemkBOSsJuuQPXRJdL/view?usp=drivesdk' },
  { title: "A Student's Guide to the Mathematics of Astronomy", authors: 'Daniel Fleisch & Julia Kregenow', cover: '/textbook-covers/fleisch-kregenow.jpg', pdf: 'https://drive.google.com/file/d/1stxvjdeDodxtcAIGUbKBZDJEnxftPZKs/view?usp=drivesdk' },
  { title: 'An Introduction to Modern Astrophysics', authors: 'Bradley W. Carroll & Dale A. Ostlie', cover: '/textbook-covers/carroll-ostlie.jpg', pdf: 'https://drive.google.com/file/d/1V12rbls_OdmsxS4HSG2sudghqPZ54Wfz/view?usp=drivesdk' },
  { title: 'IOAA Problem Book: Problems and Official Solutions (2007–2026)', authors: 'Ioana A. Zelko', cover: '/textbook-covers/ioaaProblemBook.jpg', pdf: 'https://drive.google.com/file/d/1ZSgixP39FoXzPfO8dlCTZEPnhJ4GlZPs/view?usp=drivesdk' },
  { title: 'Foundations of Astrophysics', authors: 'Barbara Ryden & Bradley M. Peterson', cover: '/textbook-covers/ryden-peterson.jpg', pdf: 'https://drive.google.com/file/d/1b9CeCRhjxnMlDF_tboXlKxn0tvOUspux/view?usp=drivesdk'},
  { title: 'Astronomy: Principles and Practice', authors: 'A. E. Roy & D. Clarke', cover: '/textbook-covers/roy-clarke.jpg', pdf: 'https://drive.google.com/file/d/1LBJJhPa87_UqNKCdONRnhYcKN_B12iz5/view?usp=drivesdk' },
  { title: 'A Problem Book in Astronomy and Astrophysics', authors: 'Aniket Sule', cover: '/textbook-covers/sule-problem-book.webp', pdf: 'https://drive.google.com/file/d/1gFn2rYAE5QMrge7B0cz1x4K12mr2Ca1s/view?usp=drivesdk' },
  { title: 'Introduction to Cosmology', authors: 'Barbara Ryden', cover: '/textbook-covers/ryden-cosmology.jpg', pdf:'https://drive.google.com/file/d/1EU9BMWuDMEkYaPJGurBBH4JUUrz4RIOD/view?usp=drivesdk' },
  { title: 'Astronomy: A Physical Perspective', authors: 'Marc L. Kutner', cover: '/textbook-covers/kutner.jpg', pdf:'https://drive.google.com/file/d/1syG_f03CiVO-YZK9A4sltQJYQ7A9MKm4/view?usp=drivesdk' },
  { title: 'Star Maps 101 and Practices', authors: 'Fahim Rajit Hossain' , cover: '/textbook-covers/starmaps101Cover.jpg', pdf:'https://drive.google.com/file/d/17LJaTztX3J5AJ0gnOrNrDfHlMBQ6yWPG/view?usp=drivesdk' },
  { title: 'The Physical Universe: An Introduction to Astronomy', authors: 'Frank H. Shu', cover: '/textbook-covers/shu-physical-universe.jpg', pdf: 'https://drive.google.com/file/d/1zdN3pwRzSjEIq2ox3ZKyEjppTa9GsNrV/view?usp=drivesdk' },
]

export default function LibraryPage() {
  return (
    <>
      <SiteHeader />
      <main className="notes-page page-pad">
      <Link className="back-link" href="/"><ArrowLeft size={14} /> Back home</Link>
      <header className="notes-page-heading">
        <p className="eyebrow"><span className="eyebrow-dot" />The DotXiv library</p>
        <h1>The reading <em>room.</em></h1>
        <p>Explore the library&apos;s collection of astronomy and astrophysics PDF resources.</p>
      </header>

      <section className="library-handouts" aria-labelledby="handouts-heading">
        <div className="textbook-heading">
          <p className="eyebrow"><span className="eyebrow-dot" />From DotXiv</p>
          <h2 id="handouts-heading">Original <em>handouts.</em></h2>
          <p>Explore our original astronomy handouts in English and Bangla.</p>
        </div>
        <div className="library-handouts__grid">
          {Object.entries(noteCollections).flatMap(([slug, collection]) =>
            collection.resources.map((resource) => (
              <article className="library-handout" key={`${slug}-${resource.title}`}>
                <BookOpen size={22} aria-hidden="true" />
                <p className="library-handout__subject">{collection.title}</p>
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
            )),
          )}
        </div>
      </section>

      <section className="textbook-section library-pdf-section" aria-labelledby="textbooks-heading">
        <div className="textbook-heading">
          <p className="eyebrow"><span className="eyebrow-dot" />Reading room</p>
          <h2 id="textbooks-heading">Core <em>textbooks.</em></h2>
          <p>A focused shelf for building the mathematical and physical foundations behind the DotXiv study paths.</p>
        </div>
        <div className="textbook-grid">
          {textbooks.map((book, index) => (
            <article className="book-card" key={book.title}>
              {/* VO: Leave the PDF link empty like this for me to fill in */}
              <a href={book.pdf ?? 'PASTE_PDF_LINK_HERE'} target="_blank" rel="noopener noreferrer">
                <div className="book-cover-frame">
                  <img src={book.cover} alt={`${book.title} cover`} className="book-cover" loading="lazy" />
                  <span className="book-number">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="book-copy">
                  <h3>{book.title}</h3>
                  <p>{book.authors}</p>
                  <span className="book-link">Open PDF <ArrowUpRight size={13} /></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
      </main>
    </>
  )
}
