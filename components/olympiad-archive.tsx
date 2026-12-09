'use client'

import { useMemo, useState } from 'react'
import { ArrowUpRight, Search } from 'lucide-react'
import Link from 'next/link'
import type { ArchiveCollection } from '@/lib/olympiad-archive'

type Filter = 'All' | ArchiveCollection['category']
const filters: Filter[] = ['All', 'International', 'Regional', 'National', 'Open']

export function OlympiadArchive({ collections, unavailable }: { collections: ArchiveCollection[]; unavailable: string[] }) {
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return collections.filter((item) => (filter === 'All' || item.category === filter) && (!needle || `${item.id} ${item.name} ${item.source} ${item.category} ${item.years?.map((year) => year.year).join(' ') ?? ''}`.toLowerCase().includes(needle)))
  }, [collections, filter, query])
  const groups = ['aoXiv', 'Hipparchus'] as const

  return (
    <section className="archive-directory" aria-labelledby="directory-title">
      <div className="archive-directory-heading">
        <div><p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />Explore the collections</p><h2 id="directory-title">Find your next paper.</h2></div>
        <p>Browse by competition or country. Explore aoXiv documents by year here, or choose a Hipparchus year to visit its problem collection. Original papers and solutions remain with their publishers.</p>
      </div>
      <div className="archive-controls">
        <label className="archive-search"><Search size={18} aria-hidden="true" /><span className="sr-only">Search competitions, countries, sources or years</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search competition, country or year" /></label>
        <div className="archive-filters" aria-label="Filter by competition type">
          {filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
      </div>
      {unavailable.length > 0 && <p className="archive-notice" role="status">The {unavailable.join(' and ')} catalog could not be loaded right now. You can still visit the original {unavailable.length > 1 ? 'sites' : 'site'} using the source links below.</p>}
      <p className="archive-result-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'collection' : 'collections'} shown</p>
      {filtered.length === 0 && <div className="archive-empty"><h3>No collections found.</h3><p>Try another competition, country, or year.</p><button type="button" onClick={() => { setFilter('All'); setQuery('') }}>Clear filters</button></div>}
      {groups.map((source) => {
        const entries = filtered.filter((item) => item.source === source)
        if (!entries.length) return null
        return <div className="archive-source-group" key={source}>
          <div className="archive-source-title"><div><span>Source collection</span><h3>{source}</h3></div><p>{source === 'aoXiv' ? 'Original papers, solutions and more where available' : 'English problem statements, organized by year'}</p></div>
          <div className="archive-cards">{entries.map((item) => <article className="archive-card" key={item.id}>
            <div className="archive-card-top"><span>{item.category}</span><span>{item.source}</span></div>
            <h4>{item.name}</h4>
            {item.years && item.years.length > 0 && <details className="archive-years"><summary>{item.years.length} {item.years.length === 1 ? 'year' : 'years'} available <span aria-hidden="true">+</span></summary><div className="archive-year-list">{item.years.map((year) => <a key={year.year} href={year.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.name} ${year.year}: ${year.count} problems on Hipparchus`}>{year.year}<span>{year.count} problems</span><ArrowUpRight size={14} aria-hidden="true" /></a>)}</div></details>}
            {source === 'aoXiv' ? <Link className="archive-card-link" href={`/archive/${item.id}`}>Browse papers &amp; solutions <span aria-hidden="true">→</span></Link> : <a className="archive-card-link" href={item.href} target="_blank" rel="noopener noreferrer">Open problem collection <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </article>)}</div>
        </div>
      })}
    </section>
  )
}
