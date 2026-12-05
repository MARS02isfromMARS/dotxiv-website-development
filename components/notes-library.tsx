import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, BookOpen, ChartNoAxesColumn, ChevronDown, Layers3, Telescope } from 'lucide-react'
import { noteChapters } from '@/data/note-chapters'
import { ScientificDiagram } from '@/components/notes-diagram'
import { NotesSearch } from '@/components/notes-search'

type SyllabusArea = {
  title: string
  slug: string
  number: string
  description: string
  coverage: string
  principles: string
  books: string[]
  tools: string
  skills: string[]
}

const chapterImages: Record<string, { src: string; alt: string; caption: string; source: string }> = {
  'positional-astronomy': {
    src: 'https://images-assets.nasa.gov/image/54054828189_08b2de91bc_o/54054828189_08b2de91bc_o~medium.jpg',
    alt: 'Star trails above Earth’s atmosphere',
    caption: 'Star trails above Earth',
    source: '54054828189_08b2de91bc_o',
  },
  'observational-astronomy': {
    src: 'https://images-assets.nasa.gov/image/s31-10-019/s31-10-019~medium.jpg',
    alt: 'The Hubble Space Telescope held by the space shuttle’s robotic arm',
    caption: 'The Hubble Space Telescope',
    source: 's31-10-019',
  },
  'photometry-instrumentation': {
    src: 'https://images-assets.nasa.gov/image/s82e5317/s82e5317~medium.jpg',
    alt: 'Astronauts servicing the Hubble Space Telescope',
    caption: 'Servicing Hubble’s instruments',
    source: 's82e5317',
  },
  'celestial-mechanics': {
    src: 'https://images-assets.nasa.gov/image/S92-52043/S92-52043~medium.jpg',
    alt: 'Earth and the Moon seen from the Galileo spacecraft',
    caption: 'Earth and its orbiting Moon',
    source: 'S92-52043',
  },
  'solar-system-astronomy': {
    src: 'https://images-assets.nasa.gov/image/PIA10969/PIA10969~medium.jpg',
    alt: 'Illustrated montage of the eight planets in our Solar System',
    caption: 'The eight planets · illustration',
    source: 'PIA10969',
  },
  'stellar-astronomy': {
    src: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001916/GSFC_20171208_Archive_e001916~medium.jpg',
    alt: 'Hot structures on the surface of the Sun',
    caption: 'Our nearest star, the Sun',
    source: 'GSFC_20171208_Archive_e001916',
  },
  'galactic-astronomy': {
    src: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000158/GSFC_20171208_Archive_e000158~medium.jpg',
    alt: 'A spiral galaxy photographed by the Hubble Space Telescope',
    caption: 'A spiral galaxy · Hubble',
    source: 'GSFC_20171208_Archive_e000158',
  },
  cosmology: {
    src: 'https://images-assets.nasa.gov/image/PIA18916/PIA18916~small.jpg',
    alt: 'Map showing the polarization of the cosmic microwave background',
    caption: 'Cosmic microwave background',
    source: 'PIA18916',
  },
}

const preparationPillars = [
  {
    number: '01',
    title: 'Theory',
    icon: BookOpen,
    description: 'Build a physical model, draw a labeled diagram, choose the governing relationship, and show a clear chain of reasoning.',
    practice: 'Prepare algebra, geometry, trigonometry, logarithms, vectors, scientific notation, units, and the mechanics and optics used in high-school physics.',
  },
  {
    number: '02',
    title: 'Data analysis',
    icon: ChartNoAxesColumn,
    description: 'Read tables and graphs, transform variables, estimate gradients, compare measurements, and communicate uncertainty.',
    practice: 'Practise significant figures, error bars, averages and scatter, proportionality, plotting, simple line fits, and dimensional checks.',
  },
  {
    number: '03',
    title: 'Observation',
    icon: Telescope,
    description: 'Orient a sky chart, recognize coordinate systems, estimate angles, identify objects, and plan a repeatable observation.',
    practice: 'Use a planisphere or sky map and learn basic telescope handling. Try sky-simulation or planetarium-style orientation when it appears in the host year’s format.',
  },
]

export function NotesLibrary({ syllabus }: { syllabus: SyllabusArea[] }) {
  const interactiveCount = syllabus.filter((area) => noteChapters[area.slug]?.interactive).length

  return (
    <main className="notes-page notes-library page-pad">
      <Link href="/" className="back-link"><ArrowLeft size={14} aria-hidden="true" /> DotXiv home</Link>
      <header className="notes-library__hero">
        <div className="notes-library__intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> The DotXiv Olympiad field guide</p>
          <h1>Learn the sky.<br /><em>Train for the problems.</em></h1>
          <p>Eight connected study paths for Astronomy Olympiads and IOAA preparation. Build the science, then practise the three core task modes: theory, data analysis, and observation. Always compare your preparation with the current host year’s official syllabus and rules.</p>
          <div className="notes-library__stats"><span><strong>{String(syllabus.length).padStart(2, '0')}</strong> subject chapters</span><span><strong>{String(interactiveCount).padStart(2, '0')}</strong> interactive labs</span><span><strong>03</strong> preparation strands</span></div>
        </div>
        <div className="notes-library__plate">
          <ScientificDiagram kind="orbit" title="One orbit, several conserved quantities" caption="The same ellipse can be read through shape, speed, energy, and angular momentum." index="FIELD PLATE 01" size="hero" />
        </div>
      </header>

      <NotesSearch />

      <section className="notes-library__prep" aria-labelledby="ioaa-prep-title">
        <div className="notes-library__section-heading">
          <div><span className="chapter-kicker">How Olympiad exams test astronomy</span><h2 id="ioaa-prep-title">Prepare across three strands</h2></div>
          <p>Knowing a topic is only part of preparation: practise explaining it, working with evidence, and applying it to the sky.</p>
        </div>
        <div className="notes-library__prep-grid">
          {preparationPillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article className="notes-prep-card" key={pillar.number}>
                <div className="notes-prep-card__top"><span>{pillar.number} / IOAA skill</span><Icon size={17} aria-hidden="true" /></div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <div className="notes-prep-card__practice"><strong>What to practise</strong><p>{pillar.practice}</p></div>
              </article>
            )
          })}
        </div>
        <div className="notes-library__study-rule"><strong>A useful study test</strong><p>For every topic, practise three things: explain a diagram, solve a quantitative problem with units, and interpret a graph, table, or observation. State assumptions and uncertainty rather than hiding them.</p></div>
      </section>

      <section className="notes-library__curriculum" aria-labelledby="notes-curriculum-title">
        <div className="notes-library__section-heading">
          <div><span className="chapter-kicker">Eight connected topic paths</span><h2 id="notes-curriculum-title">Choose a chapter</h2></div>
          <p>Follow the sequence from sky geometry and observing skills through mechanics and the Solar System to stars, galaxies, and cosmology. Each path includes an Olympiad-focused explanation, equations, a worked example, and reading suggestions.</p>
        </div>
        <div className="notes-library__grid">
          {syllabus.map((area) => {
            const chapter = noteChapters[area.slug]
            return (
              <article className="notes-path-card" id={area.slug} key={area.slug}>
                <div className="notes-path-card__top"><span>{chapter?.number ?? area.number}</span><span><Layers3 size={14} aria-hidden="true" /> Study chapter</span></div>
                {chapterImages[area.slug] && <figure className="notes-path-card__image">
                  <img src={chapterImages[area.slug].src} alt={chapterImages[area.slug].alt} loading="lazy" />
                  <figcaption><span>{chapterImages[area.slug].caption}</span><a href={`https://images.nasa.gov/details/${chapterImages[area.slug].source}`} target="_blank" rel="noopener noreferrer">NASA image library <span className="sr-only">(opens in a new tab)</span><ArrowUpRight size={12} aria-hidden="true" /></a></figcaption>
                </figure>}
                <h3><Link href={`/notes/${area.slug}`}>{area.title}<ArrowUpRight size={17} aria-hidden="true" /></Link></h3>
                <p className="notes-path-card__lede">{chapter?.subtitle ?? area.description}</p>
                <p className="notes-path-card__description">{area.description}</p>
                <div className="notes-path-card__skills" aria-label={`${area.title} practice strands`}>
                  {area.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
                <Link href={`/notes/${area.slug}`} className="notes-path-card__open">Open chapter <span>{chapter?.sections.length ?? 0} study sections</span><ArrowUpRight size={15} aria-hidden="true" /></Link>
                <details className="notes-path-card__details">
                  <summary><BookOpen size={14} aria-hidden="true" /> Syllabus, books & tools <ChevronDown size={14} aria-hidden="true" /></summary>
                  <div className="notes-path-card__detail-body">
                    <section><h4>Topic coverage</h4><p>{area.coverage}</p><p>{area.principles}</p></section>
                    {chapter && <section><h4>Chapter roadmap</h4><ol className="notes-path-card__roadmap">{chapter.sections.map((section) => <li key={section.id}>{section.title}</li>)}</ol></section>}
                    <section><h4>Suggested reading</h4><ul>{area.books.map((book) => <li key={book}>{book}</li>)}</ul></section>
                    <section><h4>Tools & practice</h4><p>{area.tools}</p></section>
                  </div>
                </details>
              </article>
            )
          })}
        </div>
      </section>

      <section className="notes-library__method" aria-label="How to use the field guide">
        <div><Telescope size={18} aria-hidden="true" /><span>Observe</span><p>Orient the sky, read the chart, and record what was actually measured.</p></div>
        <div><BookOpen size={18} aria-hidden="true" /><span>Explain</span><p>Draw the model, connect it to physics, and name assumptions and units.</p></div>
        <div><Layers3 size={18} aria-hidden="true" /><span>Apply</span><p>Solve a problem, interpret the evidence, and check the uncertainty.</p></div>
      </section>
    </main>
  )
}
