import Link from 'next/link'
import { ArrowUpRight, Mail, Orbit, Telescope, Sun, Sparkles, Globe2 } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'

const newRelease = {
  title: 'The Dot — Cosmology, now available in English & Bangla',
  linkLabel: 'Explore',
  href: '#notes',
};

const categories = [
  {
    label: '01',
    title: 'Celestial mechanics',
    slug: 'celestial-mechanics',
    text: 'From Keplerian motion to perturbation theory.',
    tone: 'violet',
    icon: Orbit,
    image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1200&auto=format&fit=crop',
  },
  {
    label: '02',
    title: 'Observational astronomy',
    slug: 'observational-astronomy',
    text: 'Read the sky through photons, spectra, and surveys.',
    tone: 'blue',
    icon: Telescope,
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1200&auto=format&fit=crop',
  },
  {
    label: '03',
    title: 'Stellar astronomy',
    slug: 'stellar-astronomy',
    text: 'The physics of stars, from birth to remnants.',
    tone: 'amber',
    icon: Sun,
    image: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=1200&auto=format&fit=crop',
  },
  {
    label: '04',
    title: 'Galactic astronomy',
    slug: 'galactic-astronomy',
    text: 'Structure, dynamics, and the cosmic web.',
    tone: 'pink',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop',
  },
  {
    label: '05',
    title: 'Cosmology notes',
    slug: 'cosmology',
    text: 'The origin, evolution, and ultimate fate of the universe.',
    tone: 'emerald',
    icon: Globe2,
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200&auto=format&fit=crop',
  },
];
  


const contributors = [
  {
    id: 'mohammad-marshad-bin-khaled',
    name: 'Mohammad Marshad Bin Khaled',
    role: 'Astrophotographer, Olympiad Competitor, and Founder of The Dot and DotXiv',
    image: '/mohammad-marshad-bin-khaled.jpg',
    imageAlt: 'Mohammad Marshad Bin Khaled at an event',
    linkedinUrl: 'https://www.linkedin.com/in/mohammad-marshad-bin-khaled-a6863139b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    githubUrl: 'https://github.com/MARS02isfromMARS',
    email: 'mohammadmarshadbinkhaled@gmail.com',
    bio: 'Mohammad Marshad Bin Khaled is a Bangladeshi astronomy enthusiast, olympiad competitor, and founder of The Dot, an initiative promoting accessible astronomy education. He received an IAAC International Bronze Honour Award (Top 10% worldwide), ranked 67th in the Online Physics Olympiad 2026, and placed 8th in the IOAA Junior Team Selection Test. Through DotXiv, he aims to make astronomy olympiad preparation more accessible through quality learning resources and challenging practice problems for aspiring young astronomers.',
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-dot" />{children}</p>
}

export default function Page() {
  return (
    <>
      <div className="announcement">
        <span>New release</span>
        <span>{newRelease.title}</span>
        <Link href={newRelease.href}>{newRelease.linkLabel} <ArrowUpRight size={13} /></Link>
      </div>
      
      <SiteHeader />
      <main className="home-page">

      <section className="hero page-pad">
        <div className="hero-copy">
          <SectionLabel>Astrophysics · Cosmology · Olympiad</SectionLabel>
          <h1>Understand the universe.<br /><em>From first principles.</em></h1>
          <p className="hero-lede">Rigorous, beautifully explained notes and problem sets for curious minds — from your first orbit to the edge of the observable universe.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/notes">Browse notes <ArrowUpRight size={16} /></Link>
              <Link className="button button-quiet" href="/library">Explore the library <ArrowUpRight size={16} /></Link>
              <Link className="button button-quiet" href="/constellations">Learn constellations <ArrowUpRight size={16} /></Link>
              <Link className="button button-quiet" href="/messier">Learn Messier objects <ArrowUpRight size={16} /></Link>
            </div>
          <a href="#contributors" className="hero-proof" aria-label="Meet the contributors behind DotXiv">
            <span className="proof-avatars" aria-hidden="true">
              {contributors.slice(0, 3).map((contributor) => (
                <img key={contributor.id} className="proof-avatar" src={contributor.image} alt="" />
              ))}
              {contributors.length > 3 && <span className="proof-avatar-more">+{contributors.length - 3}</span>}
            </span>
            <span>Written by olympiad alumni and Astro Olympiad Campers<br /><strong>Built for deep understanding</strong></span>
            <ArrowUpRight className="hero-proof-arrow" size={14} aria-hidden="true" />
          </a>
        </div>
        <figure className="hero-media">
          <img
            src="/images/saturn-cassini.jpg"
            alt="Saturn and its rings in natural color, mosaicked from Cassini images"
            width={1280}
            height={654}
          />
        </figure>
      </section>

      <section className="stats-strip page-pad">
        <div><strong>500<span>+</span></strong><p>pages of rigorous<br />notes & problems</p></div>
        <div><strong>02</strong><p>languages.<br />One shared sky.</p></div>
        <div><strong>∞</strong><p>questions worth<br />asking next</p></div>
        <div className="stats-note">Every derivation has a reason.<br /><span>Every problem has a path.</span></div>
      </section>

      <section id="notes" className="notes-section page-pad">
        <div className="section-heading">
          <div>
            <SectionLabel>Explore the library</SectionLabel>
            <h2>Start anywhere.<br /><em>Go everywhere.</em></h2>
          </div>
          <Link href="/notes" className="text-link">View all notes <ArrowUpRight size={15} /></Link>
        </div>
        
                    <div className="category-grid">
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <Link href={`/notes/${category.slug}`} key={category.label} className="category-card">
              <div className="category-bg-image" style={{ backgroundImage: `url(${category.image})` }} />
              <div className="category-bg-overlay" />

              <div className="category-card__top"><span>{category.label} / STUDY PATH</span><IconComponent size={18} aria-hidden="true" /></div>
              <h3>{category.title}</h3>
              <p>{category.text}</p>
              <span className="category-link">Explore topic <ArrowUpRight size={14} aria-hidden="true" /></span>
            </Link>
          );
        })}
      </div>
        </section>

      <section id="about" className="why-section page-pad">
        <div className="why-header">
          <SectionLabel>Why DotXiv</SectionLabel>
          <h2>Less memorising.<br /><em>More seeing.</em></h2>
        </div>
        <div className="why-grid">
          <div><span>01</span><h3>Bilingual by design</h3><p>Learn in English or Bangla without losing the nuance of the idea.</p></div>
          <div><span>02</span><h3>Derivations, not declarations</h3><p>We show the path between the question and the equation.</p></div>
          <div><span>03</span><h3>Olympiad tested</h3><p>Problems that reward intuition, persistence, and a little beautiful stubbornness.</p></div>
          <div><span>04</span><h3>Free & open access</h3><p>Knowledge should move freely. So should a curious mind.</p></div>
        </div>
      </section>

      <section id="community" className="community-section page-pad">
        <div className="community-card">
          <div className="community-spark">✦</div>
          <div>
            <SectionLabel>A place to ask better questions</SectionLabel>
            <h2>The best discoveries<br />are <em>shared.</em></h2>
            <p>Join students, educators, and fellow sky-watchers in the DotXiv community.</p>
            <Link href="https://discord.gg/qYVz3MyUVk" target="_blank" rel="noopener noreferrer" className="button button-primary">
            Join the community ↗
            </Link>
            
          </div>
          <div className="community-orbit" aria-hidden="true" />
        </div>
      </section>

      <section id="contributors" className="contributors-section page-pad" aria-labelledby="contributors-title">
        <div className="contributors-heading">
          <div>
            <SectionLabel>The people behind DotXiv</SectionLabel>
            <h2 id="contributors-title">Contributors</h2>
          </div>
          <p>Built by curious people who want astronomy learning to be open, rigorous, and welcoming. This list will grow with DotXiv.</p>
        </div>
        <div className="contributors-grid">
          {contributors.map((contributor, index) => (
            <article className="contributor-card" key={contributor.id}>
              <div className="contributor-image-wrap">
                <img className="contributor-photo" src={contributor.image} alt={contributor.imageAlt} loading="lazy" />
                <span className="contributor-image-caption">Contributor {String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="contributor-details">
                <span className="contributor-kicker">Founder &amp; contributor</span>
                <h3>{contributor.name}</h3>
                <p className="contributor-role">{contributor.role}</p>
                <p className="contributor-bio">{contributor.bio}</p>
                <div className="contributor-socials" role="group" aria-label={`${contributor.name} links`}>
                  <Link href={contributor.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn profile for ${contributor.name}`}>
                    <ArrowUpRight size={16} aria-hidden="true" /><span>LinkedIn</span>
                  </Link>
                  <Link href={contributor.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub profile for ${contributor.name}`}>
                    <ArrowUpRight size={16} aria-hidden="true" /><span>GitHub</span>
                  </Link>
                  <Link href={`mailto:${contributor.email}`} aria-label={`Email ${contributor.name}`}>
                    <Mail size={16} aria-hidden="true" /><span>Email</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className="footer page-pad">
        <div className="footer-top">
          <div>
            <a href="/" className="brand footer-brand">
              <span className="brand-logo-wrap" aria-hidden="true">
                <span className="brand-logo" />
              </span>
              <span>DotXiv</span>
            </a>
            <p className="footer-blurb">A home for first-principles astrophysics<br />and the people who love it.</p>
          </div>
          <div className="footer-links">
            <div>
              <span>Explore</span>
              <Link href="/notes">Notes</Link>
              <Link href="/library">Library</Link>
              <Link href="/constellations">Constellations</Link>
              <Link href="#about">About us</Link>
              <a href="#contributors">Contributors</a>
            </div>
            <div>
              <span>Connect</span>
              <Link href="#community">Community</Link>
              <Link href="#contact">Contact</Link>
              <Link href="/terms">Terms and conditions</Link>
            </div>
          </div>
        </div>
        <Link href="/terms" className="footer-terms">
          <span><span className="footer-terms__label">Site information</span><strong>Terms and conditions</strong><span className="footer-terms__description">Read our terms of use and copyright information.</span></span>
          <ArrowUpRight size={25} aria-hidden="true" />
        </Link>
        <div className="footer-bottom">
          <span>© 2027 DotXiv</span>
          <span>Written and maintained by <Link href="https://thedotastro.netlify.app" className="hover:underline"><strong>The Dot</strong></Link></span>
    
          <span className="social">
  <Link 
    href="https://discord.gg/qYVz3MyUVk" 
    target="_blank" 
    rel="noopener noreferrer" 
    aria-label="Join the DotXiv Discord community"
    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#B9BBBE' }}
  >
    {/* Official Discord SVG Logo */}
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 127.14 96.36" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a74.37,74.37,0,0,0,6.72-10.93,68.6,68.6,0,0,1-10.64-5.12c.91-.67,1.81-1.37,2.67-2.1a75.22,75.22,0,0,0,72.78,0c.86.73,1.76,1.43,2.67,2.1a68.86,68.86,0,0,1-10.64,5.12,74.74,74.74,0,0,0,6.72,10.93,105.73,105.73,0,0,0,31.05-18.83C129.66,48.22,123.39,25.41,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z"/>
    </svg>
  </Link>
  <a
    href="https://github.com/MARS02isfromMARS/dotxiv-website-development"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="View the DotXiv GitHub repository"
    style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#B9BBBE' }}
  >
    <img
      src="https://thesvg.org/icons/github/light.svg"
      width="20"
      height="20"
      alt=""
      style={{ filter: 'brightness(0) invert(0.74)' }}
    />
  </a>
</span>
        </div>
      </footer>
      </main>
    </>
  )
}
