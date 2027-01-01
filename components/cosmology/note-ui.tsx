import type { ReactNode } from 'react'
import { Compass, Lightbulb, ListChecks, PenLine, Sigma, TriangleAlert } from 'lucide-react'
import { P, Rich } from './note-rich-text'
import { anchorId } from './note-anchors'

export function NoteSection({
  id,
  kicker,
  title,
  children,
}: {
  id: string
  kicker: string
  title: string
  children: ReactNode
}) {
  const anchor = anchorId(id)

  return (
    <section className="chapter-section cos-section" id={anchor} aria-labelledby={`${anchor}-title`}>
      <header className="cos-section__head">
        <span className="chapter-kicker">{kicker}</span>
        <h2 id={`${anchor}-title`}>{title}</h2>
      </header>
      {children}
    </section>
  )
}

export function Sub({ id, title }: { id: string; title: string }) {
  return (
    <h3 className="cos-sub" id={anchorId(id)}>
      {title}
    </h3>
  )
}

export function SubHead({ children }: { children: ReactNode }) {
  return <h4 className="cos-subhead">{children}</h4>
}

function Callout({
  tone,
  icon: Icon,
  title,
  children,
  anchor,
}: {
  tone: 'idea' | 'coach' | 'trap' | 'problem' | 'check'
  icon: typeof Lightbulb
  title: ReactNode
  children: ReactNode
  anchor?: string
}) {
  return (
    <aside className={`cos-callout cos-callout--${tone}`} aria-label={typeof title === 'string' ? title : tone}>
      <p className="cos-callout__title">
        <Icon size={14} aria-hidden="true" />
        <span>{title}</span>
      </p>
      <div className="cos-callout__body">{children}</div>
      {anchor ? <span className="cos-callout__anchor" id={anchorId(anchor)} /> : null}
    </aside>
  )
}

export function KeyIdea({ title = 'Key idea', children }: { title?: string; children: ReactNode }) {
  return (
    <Callout tone="idea" icon={Lightbulb} title={title}>
      {children}
    </Callout>
  )
}

export function CoachNote({ title = 'Coach’s note', children }: { title?: string; children: ReactNode }) {
  return (
    <Callout tone="coach" icon={Compass} title={title}>
      {children}
    </Callout>
  )
}

export function CommonTrap({ title = 'Common trap', children }: { title?: string; children: ReactNode }) {
  return (
    <Callout tone="trap" icon={TriangleAlert} title={title}>
      {children}
    </Callout>
  )
}

export function Derivation({ title = 'Derivation', children }: { title?: string; children: ReactNode }) {
  return (
    <details className="cos-derivation">
      <summary>
        <span className="cos-callout__title">
          <Sigma size={14} aria-hidden="true" />
          <span>{title}</span>
        </span>
        <span className="cos-derivation__hint">Show working</span>
      </summary>
      <div className="cos-callout__body">{children}</div>
    </details>
  )
}

export function WorkedProblem({
  number,
  title,
  statement,
  solution,
}: {
  number: number
  title: string
  statement: ReactNode
  solution: ReactNode
}) {
  return (
    <aside className="cos-callout cos-callout--problem" aria-label={`Worked problem ${number}: ${title}`}>
      <p className="cos-callout__title">
        <PenLine size={14} aria-hidden="true" />
        <span>
          Worked problem {number} — {title}
        </span>
      </p>
      <div className="cos-callout__body">
        {statement}
        <details className="cos-solution">
          <summary>Show solution</summary>
          <div className="cos-solution__body">{solution}</div>
        </details>
      </div>
    </aside>
  )
}

export function SelfCheck({ title = 'Self-check', children }: { title?: string; children: ReactNode }) {
  return (
    <Callout tone="check" icon={ListChecks} title={title}>
      {children}
    </Callout>
  )
}

export function NoteList({
  items,
  ordered = false,
  labels,
  className,
}: {
  items: string[]
  ordered?: boolean
  labels?: string[]
  className?: string
}) {
  const ListTag = ordered ? 'ol' : 'ul'
  return (
    <ListTag className={`cos-list${className ? ` ${className}` : ''}`}>
      {items.map((item, index) => (
        <li key={`${index}-${item.slice(0, 20)}`}>
          {labels ? <span className="cos-list__marker">{labels[index]}</span> : null}
          <div>
            {item.split('\n\n').map((part, partIndex) => (
              <p className="cos-p" key={partIndex}>
                <Rich>{part.replace(/\s*\n\s*/g, ' ')}</Rich>
              </p>
            ))}
          </div>
        </li>
      ))}
    </ListTag>
  )
}

export function NoteTable({
  id,
  number,
  caption,
  head,
  rows,
  widths,
  alignment,
}: {
  id?: string
  number?: number
  caption?: ReactNode
  head?: string[]
  rows: string[][]
  widths?: string[]
  alignment?: Array<'left' | 'right' | 'center'>
}) {
  return (
    <figure className="cos-table" id={id ? anchorId(id) : undefined}>
      {number ? (
        <figcaption>
          <span className="cos-table__label">Table {number}</span>
          <div className="cos-table__caption">{caption}</div>
        </figcaption>
      ) : null}
      <div className="cos-table__scroll" tabIndex={0} role="region" aria-label={number ? `Table ${number}` : 'Table'}>
        <table>
          {widths ? (
            <colgroup>
              {widths.map((width, index) => (
                <col key={index} style={{ width }} />
              ))}
            </colgroup>
          ) : null}
          {head ? (
            <thead>
              <tr>
                {head.map((cell, index) => (
                  <th key={index} scope="col" data-align={alignment?.[index] ?? 'left'}>
                    <Rich>{cell}</Rich>
                  </th>
                ))}
              </tr>
            </thead>
          ) : null}
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => {
                  const Tag = cellIndex === 0 && !head ? 'th' : 'td'
                  return (
                    <Tag
                      key={cellIndex}
                      data-align={alignment?.[cellIndex] ?? 'left'}
                      {...(Tag === 'th' ? { scope: 'row' } : {})}
                    >
                      <Rich>{cell}</Rich>
                    </Tag>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export function NoteFigure({
  id,
  number,
  caption,
  badge,
  children,
}: {
  id?: string
  number: number
  caption: ReactNode
  badge?: string
  children: ReactNode
}) {
  return (
    <figure className="cos-figure" id={id ? anchorId(id) : undefined}>
      <div className="cos-figure__frame">
        {badge ? <span className="cos-figure__badge">{badge}</span> : null}
        {children}
      </div>
      <figcaption>
        <span className="cos-figure__label">Figure {number}</span>
        <div className="cos-figure__caption">{caption}</div>
      </figcaption>
    </figure>
  )
}

export function CaptionText({ text }: { text: string }) {
  return <P>{text}</P>
}
