import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'You are offline',
  description: 'DotXiv is offline. Reconnect to continue studying.',
}

export default function OfflinePage() {
  return (
    <main className="offline-page">
      <style>{`.offline-page{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:48px 24px;text-align:center;background:#09090b;color:#f3f0ea;font-family:Arial,Helvetica,sans-serif}.offline-page img{width:72px;height:72px;border-radius:16px}.offline-page h1{margin:0;font-family:Georgia,serif;font-weight:400;font-size:clamp(34px,5vw,54px);letter-spacing:-.05em}.offline-page p{max-width:380px;margin:0;color:#a8a3ae;font-size:14px;line-height:1.7}.offline-page a{display:inline-flex;align-items:center;justify-content:center;padding:13px 17px;border-radius:2px;background:#f3f0ea;color:#09090b;font-size:12px;font-weight:700;text-decoration:none}`}</style>
      <img src="/icons/icon-192.png" alt="" width={72} height={72} />
      <h1>You&apos;re offline</h1>
      <p>DotXiv will pick up right where you left off once you&apos;re back online. Pages you opened recently are still available.</p>
      <a href="/">Try again</a>
    </main>
  )
}
