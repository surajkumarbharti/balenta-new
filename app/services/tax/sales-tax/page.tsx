import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'Sales Tax Support for US Sellers | Balenta',
  description: 'Sales tax nexus visibility, reporting alignment, and filing coordination for US sellers and e-commerce businesses.',
  keywords: ['sales tax support services', 'nexus visibility', 'sales tax filing coordination'],
  alternates: { canonical: 'https://balenta.com/services/tax/sales-tax' },
  openGraph: {
    title: 'Sales Tax Support for US Sellers | Balenta',
    description: 'Sales tax nexus visibility, reporting alignment, and filing coordination for US sellers and e-commerce businesses.',
    url: 'https://balenta.com/services/tax/sales-tax',
  },
  twitter: { card: 'summary_large_image', title: 'Sales Tax Support for US Sellers | Balenta', description: 'Sales tax nexus visibility, reporting alignment, and filing coordination for US sellers and e-commerce businesses.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Sales Tax" title="Sales Tax Support"
    subtitle="Create visibility into sales tax obligations. Prepare clean data for filings."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Tax', href: '/services/tax' }, { label: 'Sales Tax', href: '/services/tax/sales-tax' }]}
    intro="Balenta delivers sales tax support designed for US sellers. We create visibility into sales tax obligations and prepare clean data for filings. We support visibility and data readiness; definitive tax advice depends on jurisdiction and licensed professionals."
    stats={[{ n: '1–3 wks', l: 'Setup Time' }, { n: 'Multi-State', l: 'Support' }, { n: 'Filing-Ready', l: 'Data Packs' }]}
    included={['Nexus visibility support (data-based)', 'Product tax setting readiness review', 'Reporting alignment across platforms', 'Filing coordination where required']}
    who={['E-commerce businesses selling across multiple states.', 'Shopify and Amazon sellers with multi-state nexus.', 'Businesses preparing for sales tax compliance.']}
    howItWorks={['Step 1: Map channels and states', 'Step 2: Align tax settings and reports', 'Step 3: Prepare filing-ready reports', 'Step 4: Coordinate filings and calendar']}
    deliverables={['Sales tax readiness report', 'Filing calendar and checklist', 'Data pack for filings']}
    tools="Shopify/Amazon reports · Tax platforms if used · QuickBooks Online mappings"
    timeline="Typical setup 1–3 weeks depending on channels and states; ongoing monthly/quarterly support optional."
    faqs={[
      { q: 'Do you determine nexus definitively?', a: 'We support data-based nexus visibility. Definitive nexus determination may require a licensed tax professional.' },
      { q: 'Do you file sales tax?', a: 'We support documentation and coordination. Actual filings may require licensed professionals depending on jurisdiction.' },
      { q: 'Can you coordinate with Avalara/TaxJar?', a: 'Yes. We can work alongside Avalara or TaxJar to ensure your books align with your sales tax platform.' },
      { q: 'What data do you need from Shopify/Amazon?', a: 'We need payout reports, sales by state, and product category data. We guide you through the export process.' },
      { q: 'How do you handle marketplace states?', a: 'We flag marketplace facilitator states and support documentation for marketplace-collected taxes.' },
      { q: 'How do you prevent surprises?', a: 'Monthly reporting alignment and quarterly filing calendar reviews keep you ahead of obligations.' },
    ]}
  />
}
