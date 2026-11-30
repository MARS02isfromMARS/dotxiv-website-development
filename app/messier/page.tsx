import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { MessierCatalog } from '@/components/messier-catalog'
import { getQuizSocialContext } from '@/lib/quiz-context'

export const metadata: Metadata = {
  title: 'Learn the Messier objects',
  description: 'Browse all 110 Messier objects by name, catalogue number, type, constellation, and magnitude, then take a randomized identification test.',
  alternates: { canonical: '/messier' },
  openGraph: {
    title: 'Learn the Messier objects | DotXiv',
    description: 'A deep-sky field guide to the 110 Messier objects with a timed identification test.',
    url: 'https://dotxiv.vercel.app/messier',
    siteName: 'DotXiv',
    type: 'website',
  },
}

type MessierPageProps = {
  searchParams: Promise<{ challenge?: string | string[] }>
}

export default async function MessierPage({ searchParams }: MessierPageProps) {
  const [{ challenge }, socialContext] = await Promise.all([searchParams, getQuizSocialContext()])
  const challengeId = Array.isArray(challenge) ? challenge[0] : challenge

  return (
    <>
      <SiteHeader />
      <main className="constellation-page messier-page">
        <MessierCatalog
          signedIn={socialContext.signedIn}
          friends={socialContext.friends}
          challengeId={challengeId}
        />
      </main>
    </>
  )
}
