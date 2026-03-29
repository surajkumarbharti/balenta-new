import ServiceTemplate from '@/components/sections/ServiceTemplate'
import Script from 'next/script'

const _serviceSchema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Catch-Up Bookkeeping', url: 'https://balenta.com/services/bookkeeping/catch-up',
  description: 'Catch-up bookkeeping for 6-24 months of backlog for US businesses.',
  provider: { '@type': 'Organization', name: 'Balenta', url: 'https://balenta.com' },
  areaServed: { '@type': 'Country', name: 'United States' },
}
const _faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { "@type": "Question", "name": "How long does 12 months of catch-up take?", "acceptedAnswer": { "@type": "Answer", "text": "Typically 4-8 weeks depending on transaction volume and data availability." } },
    { "@type": "Question", "name": "Will catch-up results be tax-ready?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Every catch-up includes a tax-ready documentation checklist and clean statements." } },
  ],
}

export const metadata = {
  title: 'Catch-Up Bookkeeping Services for US Businesses | Balenta',
  description: 'Get current on 6–24 months of bookkeeping backlog. Tax-ready statements and documentation for US businesses.',
  keywords: ['catch up bookkeeping services', 'backlog bookkeeping', 'tax ready books'],
  alternates: { canonical: 'https://balenta.com/services/bookkeeping/catch-up' },
  openGraph: {
    title: 'Catch-Up Bookkeeping Services for US Businesses | Balenta',
    description: 'Get current on 6–24 months of bookkeeping backlog. Tax-ready statements and documentation for US businesses.',
    url: 'https://balenta.com/services/bookkeeping/catch-up',
  },
  twitter: { card: 'summary_large_image', title: 'Catch-Up Bookkeeping Services for US Businesses | Balenta', description: 'Get current on 6–24 months of bookkeeping backlog. Tax-ready statements and documentation for US businesses.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Catch-Up Bookkeeping" title="Catch-Up Bookkeeping"
    subtitle="Get current across 6–24 months of backlog. Tax-ready statements and documentation."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Catch-Up Bookkeeping', href: '/services/bookkeeping/catch-up' }]}
    intro="Balenta delivers catch-up bookkeeping designed for US businesses. We use automation to reduce repetitive work, then apply structured human review to keep outputs accurate and consistent. Get current across 6–24 months of backlog. Create tax-ready statements and documentation."
    stats={[{ n: '4–10 wks', l: 'Typical Timeline' }, { n: '12 mo', l: 'Common Backlog' }, { n: '100%', l: 'Tax-Ready Output' }]}
    included={['Gap mapping and data intake', 'Historical reconciliation month-by-month', 'Cleanup and standardization of categories', 'Tax-ready reporting package']}
    who={['Businesses that want predictable delivery for catch-up bookkeeping.', 'Teams that value clear communication and documented processes.', 'Founders who want visibility without adding internal finance headcount.']}
    howItWorks={['Step 1: Collect statements and exports', 'Step 2: Sequence months and prioritize fixes', 'Step 3: Reconcile and close backlog months', 'Step 4: Run final review and produce reporting pack']}
    deliverables={['Closed-month statements for each period', 'Summary of adjustments and decisions', 'Documentation checklist for tax filing']}
    tools="QuickBooks Online or Xero (preferred) · CSV-based workflows when needed · Payment processor exports"
    timeline="Common timelines: 4–10 weeks depending on backlog size, transaction volume, and data availability."
    faqs={[
      { q: 'How long does 12 months of catch-up take?', a: 'Typically 4–8 weeks for 12 months of backlog, depending on transaction volume and data availability.' },
      { q: 'What if I am missing statements?', a: 'We work with available data and document gaps. We can request statements from banks and processors on your behalf.' },
      { q: 'Can you do catch-up without changing software?', a: 'Yes. We work with your existing accounting software or help you set up if you don\'t have one.' },
      { q: 'Will results be tax-ready?', a: 'Yes. Every catch-up engagement includes a tax-ready documentation checklist and clean statements.' },
      { q: 'Can you continue monthly after catch-up?', a: 'Yes. Most catch-up clients transition to monthly bookkeeping once we get them current.' },
      { q: 'How do you handle mixed personal/business spend?', a: 'We flag personal expenses and work with you to reclassify them correctly, with clear documentation.' },
    ]}
  />
}
