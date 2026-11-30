import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { AuthForm } from '@/components/auth-form'
import { SiteHeader } from '@/components/site-header'
import { auth } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Create an account',
  description: 'Create a DotXiv account to keep your astronomy practice connected and challenge friends.',
  robots: { index: false, follow: false },
}

export default async function SignUpPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user) redirect('/account')

  return (
    <>
      <SiteHeader />
      <main className="auth-page">
        <AuthForm mode="sign-up" />
      </main>
    </>
  )
}
