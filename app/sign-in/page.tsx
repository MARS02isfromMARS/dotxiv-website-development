import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth-form'
import { SiteHeader } from '@/components/site-header'
import { auth } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Log in',
  description: 'Log in to your DotXiv account to manage your profile, friends, and astronomy test challenges.',
  robots: { index: false, follow: false },
}

export default async function SignInPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user) redirect('/account')

  return (
    <>
      <SiteHeader />
      <main className="auth-page">
        <AuthForm mode="sign-in" />
      </main>
    </>
  )
}
