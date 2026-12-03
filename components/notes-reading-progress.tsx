'use client'

import { useEffect, useState } from 'react'

export function NotesReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const article = document.querySelector('.chapter-content')
      if (!article) return
      const rect = article.getBoundingClientRect()
      const distance = Math.max(1, rect.height - window.innerHeight)
      setProgress(Math.round(Math.max(0, Math.min(1, -rect.top / distance)) * 100))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])

  return <div className="notes-progress"><div><span>Reading progress</span><span>{progress}%</span></div><progress value={progress} max={100} aria-label="Chapter reading progress" /></div>
}
