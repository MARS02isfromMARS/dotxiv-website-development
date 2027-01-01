'use client'

import { useState } from 'react'
import { ArrowDownToLine, ArrowUpRight, ExternalLink } from 'lucide-react'

type ArchiveDocumentViewerProps = {
  id: string
  title: string
  meta: string
  sourceName: string
}

export function ArchiveDocumentViewer({ id, title, meta, sourceName }: ArchiveDocumentViewerProps) {
  const [loaded, setLoaded] = useState(false)
  const fileUrl = `/api/archive/file?id=${encodeURIComponent(id)}`

  return (
    <section className="arc-viewer" aria-labelledby="arc-viewer-title">
      <header className="arc-viewer__bar">
        <div className="arc-viewer__meta">
          <p className="arc-kicker">DOTXIV / ARCHIVE DOCUMENT</p>
          <h1 id="arc-viewer-title">{title}</h1>
          <p>{meta} · Source: {sourceName}</p>
        </div>
        <div className="arc-viewer__actions">
          <a className="arc-button" href={`${fileUrl}&download=1`} download rel="noopener">
            <ArrowDownToLine size={15} aria-hidden="true" /> Download PDF
          </a>
          <a className="arc-button secondary" href={fileUrl} target="_blank" rel="noopener noreferrer">
            Open in new tab <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="arc-viewer__frame">
        {!loaded && (
          <p className="arc-viewer__loading" role="status">
            Loading document…
          </p>
        )}
        <iframe
          key={id}
          className="arc-viewer__pdf"
          src={`${fileUrl}#view=FitH`}
          title={`${title} (PDF)`}
          onLoad={() => setLoaded(true)}
        />
      </div>

      <p className="arc-viewer__hint">
        Having trouble viewing the PDF?{' '}
        <a href={fileUrl} target="_blank" rel="noopener noreferrer">
          Open it in a new tab <ExternalLink size={13} aria-hidden="true" />
        </a>{' '}
        or download it.
      </p>
    </section>
  )
}
