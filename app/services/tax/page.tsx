import ServiceTemplate from '@/components/sections/ServiceTemplate'
import Script from 'next/script'

const _serviceSchema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Tax-Ready Financials', url: 'https://balenta.com/services/tax',
  description: 'Tax-ready bookkeeping and planning support for US clients.',
  provider: { '@type': 'Organization', name: 'Balenta', url: 'https://balenta.com' },
  areaServed: { '@type': 'Country', name: 'United States' },
}
const _faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { "@type": "Question", "name": "Does Balenta file taxes?", "acceptedAnswer": { "@type": "Answer", "text": "Depending on jurisdiction, filings may require licensed professionals. We support documentation and coordination." } },
    { "@type": "Question", "name": "How do you help with estimated taxes?", "acceptedAnswer": { "@type": "Answer", "text": "We provide quarterly estimate support with calculations and payment tracking." } },
  ],
}

export const metadata = {
  title: 'Tax-Ready Financials & Tax Support for US Clients | Balenta',
  description: 'Tax-ready bookkeeping, planning support, and filing coordination for US clients. Reduce tax season chaos.',
  keywords: ['tax ready financials', 'tax support services usa', 'bookkeeping for tax filing'],
  alternates: { canonical: 'https://balenta.com/services/tax' },
  openGraph: {
    title: 'Tax-Ready Financials & Tax Support for US Clients | Balenta',
    description: 'Tax-ready bookkeeping, planning support, and filing coordination for US clients. Reduce tax season chaos.',
    url: 'https://balenta.com/services/tax',
  },
  twitter: { card: 'summary_large_image', title: 'Tax-Ready Financials & Tax Support for US Clients | Balenta', description: 'Tax-ready bookkeeping, planning support, and filing coordination for US clients. Reduce tax season chaos.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Tax Support" title="Tax-Ready Financials"
    subtitle="Reduce tax season chaos with tax-ready books. Support planning and documentation year-round."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Tax-Ready Financials', href: '/services/tax' }]}
    intro="Balenta delivers tax support designed for US clients. We use automation to reduce repetitive work, then apply structured human review. We prioritize clean documentation and predictable workflows so tax season is calmer and filings are better supported. Note: Depending on jurisdiction and engagement structure, filings may require appropriately licensed professionals."
    stats={[{ n: 'Year-Round', l: 'Tax Readiness' }, { n: 'Quarterly', l: 'Estimate Support' }, { n: '100%', l: 'Documentation' }]}
    included={['Tax-ready bookkeeping standards', 'Documentation checklist and readiness', 'Estimated tax support and planning discussions', 'Filing coordination where required']}
    who={['Businesses that want predictable tax-ready delivery.', 'Teams preparing for year-end filing.', 'Founders who want visibility without tax season chaos.']}
    howItWorks={['Step 1: Make books tax-ready', 'Step 2: Maintain documentation monthly', 'Step 3: Plan estimates quarterly', 'Step 4: Coordinate filings as needed']}
    deliverables={['Tax-ready statements', 'Documentation package and notes', 'Estimated tax planning support summary']}
    tools="QuickBooks Online / Xero · Secure document workflows · Payment processor reports"
    timeline="Ongoing monthly readiness; planning support typically quarterly or as needed."
    faqs={[
      { q: 'Do you file taxes directly?', a: 'Depending on jurisdiction, filings may require appropriately licensed professionals. We support documentation and coordination.' },
      { q: 'Do you replace a CPA?', a: 'We complement CPAs by maintaining tax-ready books year-round and coordinating with your CPA for filing.' },
      { q: 'What is included in tax support?', a: 'Tax-ready bookkeeping standards, documentation checklist, estimated tax support, and filing coordination where required.' },
      { q: 'Can you help with estimated taxes?', a: 'Yes. We provide quarterly estimate support with calculations and payment tracking.' },
      { q: 'How do you handle multi-state complexity?', a: 'We support multi-state reporting and coordinate with licensed professionals for state-specific filings.' },
      { q: 'How do you support IRS notices?', a: 'We organize documentation and reconcile discrepancies. Response support packs are available as an add-on.' },
    ]}
  />
}
