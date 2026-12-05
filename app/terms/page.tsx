import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Terms & copyright',
  description: 'Terms of use and copyright information for DotXiv.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page page-pad">
        <Link className="legal-back" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to home</Link>
        <header className="legal-heading">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> DotXiv / Site information</p>
          <h1>Terms of use <em>&amp; copyright.</em></h1>
          <p>These terms explain how to use DotXiv and respect the work shared here. By using the site, you agree to these terms.</p>
        </header>
        <div className="legal-content">
          <section><h2>Using DotXiv</h2><p>DotXiv provides educational astronomy materials for study and reference. You may access and use the site for personal learning. Please use it lawfully and do not interfere with its operation, security, or other users.</p></section>
          <section id="copyright"><h2>Copyright &amp; ownership</h2><p>Original DotXiv materials are protected by applicable copyright law and remain the property of their respective creators or rights holders. Unless a resource states otherwise or applicable law permits it, please ask for permission before reproducing, distributing, modifying, publishing, or using it commercially.</p><p>Images, books, linked resources, and other third-party material may belong to their respective owners and may have their own licences or terms. A link or appearance on DotXiv does not transfer those rights. Please check the original source before reusing such material.</p></section>
          <section><h2>Accounts &amp; conduct</h2><p>If you create an account, you are responsible for keeping your sign-in details secure and for activity under your account. Do not impersonate others, upload unlawful material, or use the site to harass, disrupt, or misuse its services.</p></section>
          <section><h2>Educational information</h2><p>We aim to make the materials useful and accurate, but they are provided for educational purposes without a guarantee of accuracy, completeness, or availability. Check important information against original sources and current references.</p></section>
          <section><h2>External links</h2><p>Third-party sites and resources are operated independently. Their content, availability, privacy practices, and terms are outside DotXiv&apos;s control.</p></section>
          <section><h2>Copyright questions or concerns</h2><p>If you believe material on DotXiv infringes your rights, or would like permission to reuse original material, please email <a href="mailto:mohammadmarshadbinkhaled@gmail.com">mohammadmarshadbinkhaled@gmail.com</a>. Include the material&apos;s location and enough detail for us to understand your request.</p></section>
          <section><h2>Changes to these terms</h2><p>These terms may be updated as the site evolves. Please revisit this page to see the current version.</p></section>
        </div>
        <div className="legal-footer"><span>DotXiv · Astronomy for curious minds</span><Link href="/">Return home <span aria-hidden="true">↗</span></Link></div>
      </main>
    </>
  )
}
