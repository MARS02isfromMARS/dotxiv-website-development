'use client'

import { useEffect, useState } from 'react'
import { Download, Share, X } from 'lucide-react'

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: window-controls-overlay)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}

function isIosDevice() {
  const ua = window.navigator.userAgent
  if (/iPhone|iPad|iPod/i.test(ua)) return true
  return /Macintosh/i.test(ua) && window.navigator.maxTouchPoints > 1
}

export function PwaInstall() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null)
  const [iosHint, setIosHint] = useState(false)
  const [installed, setInstalled] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {})
    }

    if (isStandalone()) setInstalled(true)
    else if (isIosDevice()) setIosHint(true)

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setPromptEvent(event as BeforeInstallPromptEvent)
    }
    const handleInstalled = () => {
      setInstalled(true)
      setPromptEvent(null)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  async function handleInstall() {
    if (!promptEvent) return
    await promptEvent.prompt()
    const choice = await promptEvent.userChoice
    setPromptEvent(null)
    if (choice.outcome === 'accepted') setInstalled(true)
  }

  const visible = !installed && !dismissed && (promptEvent !== null || iosHint)
  if (!visible) return null

  return (
    <aside className="pwa-install" aria-label="Install the DotXiv app">
      <img className="pwa-install__icon" src="/icons/icon-192.png" alt="" width={40} height={40} />
      <div className="pwa-install__copy">
        <p className="pwa-install__title">Install DotXiv app</p>
        {promptEvent ? (
          <p className="pwa-install__hint">Study notes and the archive, one tap from your home screen.</p>
        ) : (
          <p className="pwa-install__hint">
            <Share size={12} aria-hidden="true" className="pwa-install__inline-icon" /> Tap Share, then &ldquo;Add to Home Screen&rdquo;.
          </p>
        )}
      </div>
      {promptEvent && (
        <button type="button" className="pwa-install__action" onClick={handleInstall}>
          <Download size={13} aria-hidden="true" />
          Install
        </button>
      )}
      <button type="button" className="pwa-install__close" aria-label="Dismiss install prompt" onClick={() => setDismissed(true)}>
        <X size={15} aria-hidden="true" />
      </button>
    </aside>
  )
}
