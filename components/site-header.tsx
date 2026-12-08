'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChevronDown, Menu, Search, UserRound, X } from 'lucide-react'
import { noteSections } from '@/data/notes'
import { ProfileAvatar } from '@/components/profile-avatar'
import { authClient } from '@/lib/auth-client'

export function SiteHeader() {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const { data: session } = authClient.useSession()
  const closeMenu = () => setMenuOpen(false)

  async function handleSignOut() {
    await authClient.signOut()
    closeMenu()
    router.refresh()
  }

  return (
    <header className="site-header">
      <a
        href="/"
        className="brand"
        aria-label="DotXiv home"
        onClick={(event) => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          window.location.assign('/')
        }}
      >
        <span className="brand-logo-wrap" aria-hidden="true">
          <span className="brand-logo" />
        </span>
        <span>DotXiv</span>
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        <details className="nav-dropdown">
          <summary>Notes <ChevronDown size={13} aria-hidden="true" /></summary>
          <div className="nav-dropdown-panel">
            <Link className="nav-dropdown-overview" href="/notes">All study paths</Link>
            {noteSections.map((section) => (
              <Link href={`/notes/${section.slug}`} key={section.slug}>{section.title}</Link>
            ))}
          </div>
        </details>
        <Link href="/constellations">Constellations</Link>
        <Link href="/messier">Messier objects</Link>
        <Link href="/archive">Archive</Link>
        <Link href="/#about">About</Link>
        <Link href="/#community">Community</Link>
        <Link href="/#contact">Contact</Link>
        <Link href="/resources">More resources</Link>
        <Link href="/terms">Terms</Link>
        <Link className="nav-search" href="/notes" aria-label="Search notes"><Search size={18} /></Link>
      </nav>

      <div className="site-header__actions">
        <details className="account-menu">
          <summary aria-label={session?.user ? `Open account menu for ${session.user.name}` : 'Log in or create an account'}>
            <span className="account-menu__avatar" aria-hidden="true">
              {session?.user ? (
                <ProfileAvatar name={session.user.name} image={session.user.image ?? null} decorative />
              ) : (
                <UserRound aria-hidden="true" />
              )}
            </span>
            <span className="account-menu__label">{session?.user ? 'Account' : 'Sign in'}</span>
            <ChevronDown className="account-menu__chevron" aria-hidden="true" />
          </summary>
          <div className="account-menu__panel">
            {session?.user ? (
              <>
                <p className="account-menu__identity">{session.user.name}</p>
                <Link href="/account" onClick={closeMenu}>Profile &amp; friends</Link>
                <button type="button" onClick={handleSignOut}>Sign out</button>
              </>
            ) : (
              <>
                <Link href="/sign-in" onClick={closeMenu}>Log in</Link>
                <Link href="/sign-up" onClick={closeMenu}>Create account</Link>
              </>
            )}
          </div>
        </details>

        <button
          type="button"
          className="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <Link href="/notes" onClick={closeMenu}>All notes</Link>
          <Link href="/constellations" onClick={closeMenu}>Learn constellations</Link>
          <Link href="/messier" onClick={closeMenu}>Learn Messier objects</Link>
          <Link href="/archive" onClick={closeMenu}>Olympiad archive</Link>
          <div className="mobile-nav-group">
            <span className="mobile-nav-label">Study sections</span>
            {noteSections.map((section) => (
              <Link className="mobile-nav-subject" href={`/notes/${section.slug}`} key={section.slug} onClick={closeMenu}>
                {section.title}
              </Link>
            ))}
          </div>
          <Link href="/#about" onClick={closeMenu}>About</Link>
          <Link href="/#community" onClick={closeMenu}>Community</Link>
          <Link href="/#contact" onClick={closeMenu}>Contact</Link>
          <Link href="/resources" onClick={closeMenu}>More resources</Link>
          <Link href="/terms" onClick={closeMenu}>Terms and conditions</Link>
          {session?.user ? (
            <Link href="/account" onClick={closeMenu}>Your profile &amp; friends</Link>
          ) : (
            <div className="mobile-nav__auth">
              <Link href="/sign-in" onClick={closeMenu}>Log in</Link>
              <Link href="/sign-up" onClick={closeMenu}>Create account</Link>
            </div>
          )}
        </nav>
      )}
    </header>
  )
}
