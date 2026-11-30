'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

type AuthFormProps = { mode: 'sign-in' | 'sign-up' }

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const isSignUp = mode === 'sign-up'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const result = isSignUp
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await authClient.signIn.email({ email: email.trim(), password })

      if (result.error) {
        setError(isSignUp
          ? 'We could not create your account. Check the details and try again.'
          : 'We could not sign you in. Check your email and password, then try again.')
        return
      }

      router.replace('/account')
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="auth-card" aria-labelledby="auth-title">
      <p className="account-eyebrow">DOTXIV · YOUR OBSERVING LOG</p>
      <h1 id="auth-title">{isSignUp ? 'Create your account.' : 'Welcome back.'}</h1>
      <p className="auth-card__lede">
        {isSignUp
          ? 'Keep your astronomy practice connected and challenge your friends.'
          : 'Sign in to manage your profile, friends, and field-test challenges.'}
      </p>

      <form className="account-form" onSubmit={handleSubmit}>
        {isSignUp && (
          <label className="account-field">
            <span>Name</span>
            <input
              autoComplete="name"
              required
              minLength={2}
              maxLength={60}
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
            />
          </label>
        )}
        <label className="account-field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
        </label>
        <label className="account-field">
          <span>Password</span>
          <input
            type="password"
            autoComplete={isSignUp ? 'new-password' : 'current-password'}
            required
            minLength={8}
            maxLength={128}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
          />
        </label>

        {error && <p className="account-form__message is-error" role="alert">{error}</p>}
        <button className="account-button account-button--primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Please wait…' : isSignUp ? 'Create account' : 'Log in'}
          <ArrowRight aria-hidden="true" />
        </button>
      </form>

      <p className="auth-card__switch">
        {isSignUp ? 'Already have an account?' : 'New to DotXiv?'}{' '}
        <Link href={isSignUp ? '/sign-in' : '/sign-up'}>{isSignUp ? 'Log in' : 'Create an account'}</Link>
      </p>
    </section>
  )
}
