import { PageHero } from '@/components/ui'
import Link from 'next/link'
export const metadata = {
  title: 'Disclaimer | Balenta',
  description: 'Important disclaimers regarding informational content and professional advice boundaries.',
  keywords: ['accounting firm disclaimer'],
  alternates: { canonical: 'https://balenta.com/legal/disclaimer' },
  openGraph: {
    title: 'Disclaimer | Balenta',
    description: 'Important disclaimers regarding informational content and professional advice boundaries.',
    url: 'https://balenta.com/legal/disclaimer',
  },
  twitter: { card: 'summary_large_image', title: 'Disclaimer | Balenta', description: 'Important disclaimers regarding informational content and professional advice boundaries.' },
}
export default function DisclaimerPage() {
  return (
    <>
      <PageHero tag="Legal" title="Disclaimer"
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Legal', href: '/legal/disclaimer' }, { label: 'Disclaimer', href: '/legal/disclaimer' }]} />
      <section className="py-16">
        <div className="container-wide max-w-3xl">
          {[
            { h: 'No Legal Advice', p: 'Website content is for informational purposes and does not constitute legal advice.' },
            { h: 'Tax and Filing Boundaries', p: 'Depending on jurisdiction and engagement structure, tax filing may require appropriately licensed professionals. Balenta can support documentation and coordination as needed.' },
            { h: 'No Guarantees', p: 'We aim for accuracy and consistency through documented workflows, but outcomes depend on data quality, responsiveness, and third-party tool behavior.' },
            { h: 'Professional Advice', p: 'For legal, tax filing, or investment advice, consult a licensed professional. Balenta provides operational accounting support, not licensed professional services.' },
          ].map(s => (
            <div key={s.h} className="mb-8">
              <h3 className="font-['Syne'] text-lg font-black mb-3 text-[#00c9a7]">{s.h}</h3>
              <p className="text-sm text-[#3d5280] leading-relaxed">{s.p}</p>
            </div>
          ))}
          <div className="flex gap-3 mt-10 flex-wrap">
            <Link href="/legal/privacy-policy" className="text-xs text-[#00c9a7] hover:underline">Privacy Policy →</Link>
            <Link href="/legal/terms-of-service" className="text-xs text-[#00c9a7] hover:underline">Terms of Service →</Link>
          </div>
        </div>
      </section>
    </>
  )
}
