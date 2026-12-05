import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Terms and conditions',
  description: 'Read the DotXiv terms and conditions, including copyright, permitted use, accounts, and educational content.',
  alternates: { canonical: '/terms' },
}

const sections = [
  { id: 'agreement', title: 'Agreement and use' },
  { id: 'educational-content', title: 'Educational content' },
  { id: 'permitted-use', title: 'Permitted use' },
  { id: 'copyright', title: 'Copyright and ownership' },
  { id: 'third-party-material', title: 'Third-party material' },
  { id: 'accounts', title: 'Accounts and security' },
  { id: 'conduct', title: 'Community conduct' },
  { id: 'availability', title: 'Availability and changes' },
  { id: 'external-links', title: 'External links' },
  { id: 'disclaimer', title: 'Disclaimer' },
  { id: 'copyright-requests', title: 'Copyright requests' },
  { id: 'contact', title: 'Contact' },
]

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page page-pad">
        <Link className="legal-back" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to home</Link>
        <header className="legal-heading">
          <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" /> DotXiv / Site information</p>
          <h1>Terms and <em>conditions.</em></h1>
          <p>Please read these terms before using DotXiv. They explain how to use the site, respect its learning materials, and contact us about copyright.</p>
        </header>
        <div className="legal-contents">
          <h2>On this page</h2>
          <nav aria-label="Terms and conditions sections">
            {sections.map((section) => <a href={`#${section.id}`} key={section.id}>{section.title}</a>)}
          </nav>
        </div>
        <div className="legal-content">
          <section id="agreement"><h2>Agreement and use</h2><p>These terms apply to your use of the DotXiv website and its educational materials. By using the site, you agree to these terms. If you do not agree, please do not use the site.</p><p>You are responsible for using DotXiv lawfully and for complying with any additional terms that apply to a particular resource or service.</p></section>
          <section id="educational-content"><h2>Educational content</h2><p>DotXiv provides astronomy notes, explanations, study resources, and other material for learning and reference. We aim for accuracy, but the material may contain errors, omissions, or information that becomes outdated.</p><p>Check important information against original sources, current publications, and official competition rules. DotXiv is not responsible for the decisions you make based on educational content.</p></section>
          <section id="permitted-use"><h2>Permitted use</h2><p>You may access and use the site for personal learning. You may share a link to a DotXiv page, provided you do not misrepresent the source or suggest an endorsement that does not exist.</p><p>Unless a resource states otherwise or applicable law permits it, ask the relevant rights holder for permission before copying, distributing, adapting, republishing, or using material commercially. Attribution alone does not replace permission where permission is required.</p></section>
          <section id="copyright"><h2>Copyright and ownership</h2><p>Original DotXiv text, notes, designs, and other original materials are protected by applicable copyright law and remain the property of their respective creators or rights holders. Access to the site does not transfer ownership of these materials.</p><p>Copyright exceptions and limitations that apply under law are not removed by these terms. Where a resource includes a specific licence or permission, read and follow that licence for the relevant material.</p></section>
          <section id="third-party-material"><h2>Third-party material</h2><p>Images, books, diagrams, linked resources, and other materials may belong to third parties and may be subject to their own licences or restrictions. Their appearance on DotXiv does not transfer ownership or grant a licence from the rights holder.</p><p>Before reusing third-party material, check the original source and obtain any necessary permission. Credits and source links are provided where available.</p></section>
          <section id="accounts"><h2>Accounts and security</h2><p>If you create an account, provide accurate information and keep your sign-in details secure. You are responsible for activity under your account and should contact us if you believe it has been compromised.</p><p>Do not access another person&apos;s account without permission or attempt to bypass the site&apos;s security or access controls.</p></section>
          <section id="conduct"><h2>Community conduct</h2><p>Please treat other users and contributors with respect. Do not impersonate others, harass people, post unlawful or infringing material, send spam, or use the site to harm or disrupt its services.</p><p>Do not attempt to interfere with the site, introduce malicious code, or collect other users&apos; information without authorization.</p></section>
          <section id="availability"><h2>Availability and changes</h2><p>We may update, correct, suspend, or remove parts of the site or its content as the project evolves. We cannot guarantee that the site or every resource will always be available or free from interruption.</p><p>These terms may also change. The current version will appear on this page, so please revisit it periodically.</p></section>
          <section id="external-links"><h2>External links</h2><p>DotXiv may link to third-party sites and resources for further study. Those sites are operated independently and have their own terms, policies, and content. A link does not necessarily imply an endorsement, and we do not control their availability or practices.</p></section>
          <section id="disclaimer"><h2>Disclaimer</h2><p>To the extent permitted by applicable law, DotXiv and its materials are provided for educational use without a guarantee of accuracy, completeness, or uninterrupted availability. Nothing in these terms excludes rights or protections that cannot be excluded under applicable law.</p></section>
          <section id="copyright-requests"><h2>Copyright questions and concerns</h2><p>If you believe material on DotXiv infringes your copyright, please contact us with the location of the material, a description of the work and your rights, and a way to reach you. We will review the information provided.</p><p>If you would like permission to reuse original DotXiv material, describe the material and your intended use so we can consider your request. Do not send sensitive personal information unless it is needed to address the concern.</p></section>
          <section id="contact"><h2>Contact</h2><p>For questions about these terms, permission requests, or copyright concerns, email <a href="mailto:mohammadmarshadbinkhaled@gmail.com">mohammadmarshadbinkhaled@gmail.com</a>.</p></section>
        </div>
        <div className="legal-footer"><span>DotXiv · Astronomy for curious minds</span><Link href="/">Return home <span aria-hidden="true">↗</span></Link></div>
      </main>
    </>
  )
}
