'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search } from 'lucide-react'
import { noteChapters } from '@/data/note-chapters'
import { noteCollections } from '@/data/notes'
import { studyExercises } from '@/data/notes-practice'

type SearchEntry = { chapter: string; label: string; kind: string; text: string; href: string }

const entries: SearchEntry[] = Object.values(noteChapters).flatMap((chapter) => {
  const base = `/notes/${chapter.slug}`
  const entry = (label: string, kind: string, text: string, anchor = ''): SearchEntry => ({ chapter: chapter.title, label, kind, text, href: `${base}${anchor}` })
  return [
    entry(chapter.title, 'Chapter', `${chapter.subtitle} ${chapter.description} ${chapter.objectives.join(' ')}`),
    ...chapter.sections.map((section) => entry(section.title, 'Section', `${section.label} ${section.paragraphs.join(' ')} ${section.takeaway}`, `#${section.id}`)),
    ...chapter.equations.map((equation) => entry(equation.title, 'Equation', `${equation.latex} ${equation.variables.map((v) => `${v.symbol} ${v.meaning}`).join(' ')} ${equation.note ?? ''}`, '#equations')),
    entry(chapter.example.title, 'Example', `${chapter.example.body} ${chapter.example.result}`, '#real-example'),
    ...(studyExercises[chapter.slug]?.problems ?? []).map((problem) => entry(problem.title, `${problem.level} example`, `${problem.question} ${problem.steps.map((step) => `${step.text} ${step.latex}`).join(' ')}`, '#worked-examples')),
    ...(noteCollections[chapter.slug]?.resources ?? []).map((resource) => entry(resource.title, 'Handout', `${resource.description} ${resource.versions.map((version) => version.label).join(' ')} বাংলা bangla`, '#original-handouts')),
  ]
})

export function NotesSearch() {
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return []
    return entries.filter((item) => {
      const haystack = `${item.chapter} ${item.label} ${item.kind} ${item.text}`.toLocaleLowerCase()
      return words.every((word) => haystack.includes(word))
    }).slice(0, 20)
  }, [query])

  return (
    <section className="notes-search" aria-labelledby="notes-search-title">
      <div className="notes-search__heading"><span className="chapter-kicker">Find your way</span><h2 id="notes-search-title">Search the field guide</h2><p>Search chapter text, equations, worked examples and handout titles. PDF contents are not indexed.</p></div>
      <label className="notes-search__input"><Search size={20} aria-hidden="true" /><span className="sr-only">Search astronomy notes</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try parallax, magnitude, or orbital energy" /></label>
      {query.trim() && <div className="notes-search__results" aria-live="polite"><p>{results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'}${results.length === 20 ? ' (first 20 shown)' : ''}` : 'No matches. Try another term.'}</p><ul>{results.map((result, index) => <li key={`${result.href}-${result.label}-${index}`}><Link href={result.href}><span>{result.kind} · {result.chapter}</span><strong>{result.label}</strong></Link></li>)}</ul></div>}
    </section>
  )
}
