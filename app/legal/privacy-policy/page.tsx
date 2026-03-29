import { PageHero } from '@/components/ui'
import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy | Balenta',
  description: 'How Balenta handles personal and business data used for accounting service delivery.',
  keywords: ['accounting firm privacy policy'],
  alternates: { canonical: 'https://balenta.com/legal/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy | Balenta',
    description: 'How Balenta handles personal and business data used for accounting service delivery.',
    url: 'https://balenta.com/legal/privacy-policy',
  },
  twitter: { card: 'summary_large_image', title: 'Privacy Policy | Balenta', description: 'How Balenta handles personal and business data used for accounting service delivery.' },
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero tag="Legal" title="Privacy Policy"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Legal', href: '/legal/privacy-policy' }, { label: 'Privacy Policy', href: '/legal/privacy-policy' }]} />
      <section className="py-16">
        <div className="container-wide max-w-3xl">
          {[
            { h: 'What We Collect', p: 'Contact information you submit. Business information needed for service delivery. Accounting data you connect via tools. Website analytics and cookie data (if enabled).' },
            { h: 'How We Use Data', p: 'To deliver services and respond to requests. To improve workflows and support. To comply with legal obligations. To secure access and prevent fraud.' },
            { h: 'Data Sharing', p: 'We share data only with service providers required to operate tools (e.g., accounting and communication platforms), and only to the extent needed. We do not sell personal data.' },
            { h: 'Retention and Deletion', p: 'We retain data for as long as needed for service delivery and legal obligations. We support offboarding and deletion requests where practical and lawful.' },
            { h: 'Cookies', p: 'We use minimal analytics cookies where enabled. You can opt out of non-essential cookies at any time.' },
            { h: 'Contact', p: 'To exercise your privacy rights or ask questions, contact us via the form on our Contact page.' },
          ].map(s => (
            <div key={s.h} className="mb-8">
              <h3 className="font-['Syne'] text-lg font-black mb-3 text-[#00c9a7]">{s.h}</h3>
              <p className="text-sm text-[#3d5280] leading-relaxed">{s.p}</p>
            </div>
          ))}
          <div className="flex gap-3 mt-10 flex-wrap">
            <Link href="/legal/terms-of-service" className="text-xs text-[#00c9a7] hover:underline">Terms of Service →</Link>
            <Link href="/legal/disclaimer" className="text-xs text-[#00c9a7] hover:underline">Disclaimer →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
