import { PageHero } from '@/components/ui'
import Link from 'next/link'

export const metadata = {
  title: 'Terms of Service | Balenta',
  description: 'Balenta terms of service covering scope, payments, limitations, and service process.',
  keywords: ['accounting terms of service'],
  alternates: { canonical: 'https://balenta.com/legal/terms-of-service' },
  openGraph: {
    title: 'Terms of Service | Balenta',
    description: 'Balenta terms of service covering scope, payments, limitations, and service process.',
    url: 'https://balenta.com/legal/terms-of-service',
  },
  twitter: { card: 'summary_large_image', title: 'Terms of Service | Balenta', description: 'Balenta terms of service covering scope, payments, limitations, and service process.' },
}

export default function TermsPage() {
  return (
    <>
      <PageHero tag="Legal" title="Terms of Service"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Legal', href: '/legal/terms-of-service' }, { label: 'Terms of Service', href: '/legal/terms-of-service' }]} />
      <section className="py-16">
        <div className="container-wide max-w-3xl">
          {[
            { h: 'Scope of Services', p: 'Services are defined by the written statement of work, package scope, or proposal accepted by the client.' },
            { h: 'Client Responsibilities', p: 'Provide accurate information. Respond to clarification requests. Maintain tool access and permissions. Approve deliverables on time when required.' },
            { h: 'Payments and Billing', p: 'Fees, billing frequency, and any setup charges are defined in the proposal or package agreement.' },
            { h: 'Limitations', p: 'Balenta provides accounting support and operational finance services. Where professional licensing is required, filings may be coordinated through appropriately licensed professionals.' },
            { h: 'Scope Changes', p: 'Scope changes require written agreement. We review scope at the start of each quarter and document any changes.' },
            { h: 'Termination', p: 'Either party may terminate with written notice. All access is revoked and data handled per offboarding policy.' },
          ].map(s => (
            <div key={s.h} className="mb-8">
              <h3 className="font-['Syne'] text-lg font-black mb-3 text-[#00c9a7]">{s.h}</h3>
              <p className="text-sm text-[#3d5280] leading-relaxed">{s.p}</p>
            </div>
          ))}
          <div className="flex gap-3 mt-10 flex-wrap">
            <Link href="/legal/privacy-policy" className="text-xs text-[#00c9a7] hover:underline">Privacy Policy →</Link>
            <Link href="/legal/disclaimer" className="text-xs text-[#00c9a7] hover:underline">Disclaimer →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
