import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'IRS Notice Help & Support for US Clients | Balenta',
  description: 'Organize IRS notice documentation and prepare a clear response package. Fast turnaround for US clients.',
  keywords: ['irs notice help', 'irs notice support', 'irs letter response'],
  alternates: { canonical: 'https://balenta.com/services/tax/irs-notice-help' },
  openGraph: {
    title: 'IRS Notice Help & Support for US Clients | Balenta',
    description: 'Organize IRS notice documentation and prepare a clear response package. Fast turnaround for US clients.',
    url: 'https://balenta.com/services/tax/irs-notice-help',
  },
  twitter: { card: 'summary_large_image', title: 'IRS Notice Help & Support for US Clients | Balenta', description: 'Organize IRS notice documentation and prepare a clear response package. Fast turnaround for US clients.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="IRS Notice Help" title="IRS Notice Support"
    subtitle="Organize documentation and reconcile discrepancies. Prepare a clear response package."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Tax', href: '/services/tax' }, { label: 'IRS Notice Help', href: '/services/tax/irs-notice-help' }]}
    intro="Balenta delivers IRS notice support designed for US clients. Organize documentation and reconcile discrepancies. Prepare a clear response package. We prioritize clean documentation and predictable workflows."
    stats={[{ n: '3–7 days', l: 'Typical Turnaround' }, { n: 'Fast-Track', l: 'For Urgent Notices' }, { n: '100%', l: 'Documented Response' }]}
    included={['Notice review and classification', 'Document collection checklist', 'Reconciliation of books vs filings', 'Response support pack preparation']}
    who={['Businesses that received an IRS notice.', 'Teams that need organized documentation quickly.', 'Founders who want a clear response plan.']}
    howItWorks={['Step 1: Review notice and classify type', 'Step 2: Collect documents per checklist', 'Step 3: Reconcile discrepancies', 'Step 4: Prepare response support pack']}
    deliverables={['Notice response support pack', 'Reconciliation summaries', 'Open questions and next actions']}
    tools="Secure document workflow · Accounting exports as needed"
    timeline="Fast-track available for urgent deadlines; typical turnaround 3–7 business days after intake."
    faqs={[
      { q: 'Can you respond to the IRS on my behalf?', a: 'We support documentation and readiness. Representation and filing may require licensed professionals.' },
      { q: 'How fast can you help?', a: 'We offer fast-track options for urgent IRS deadlines. Contact us immediately with your notice date.' },
      { q: 'What types of notices do you support?', a: 'CP2000, CP2501, CP501, CP503, and similar matching and balance due notices.' },
      { q: 'Do you work with my CPA?', a: 'Yes. We coordinate with your CPA or tax professional to provide the documentation they need.' },
      { q: 'What if my books don\'t match the notice?', a: 'We reconcile discrepancies and document the explanation as part of the response support pack.' },
      { q: 'Is this a one-time engagement?', a: 'Yes, typically. We quote per notice. Ongoing clients receive priority response support.' },
    ]}
  />
}
