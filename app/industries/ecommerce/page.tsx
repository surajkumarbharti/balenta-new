import IndustryTemplate from '@/components/sections/IndustryTemplate'
export const metadata = {
  title: 'Accounting for E-Commerce Businesses | Balenta',
  description: 'Shopify/Amazon payout reconciliation, sales tax support, and COGS tracking for e-commerce businesses.',
  keywords: ['ecommerce accounting', 'shopify bookkeeping', 'amazon fba accounting', 'sales tax ecommerce'],
  alternates: { canonical: 'https://balenta.com/industries/ecommerce' },
  openGraph: {
    title: 'Accounting for E-Commerce Businesses | Balenta',
    description: 'Shopify/Amazon payout reconciliation, sales tax support, and COGS tracking for e-commerce businesses.',
    url: 'https://balenta.com/industries/ecommerce',
  },
  twitter: { card: 'summary_large_image', title: 'Accounting for E-Commerce Businesses | Balenta', description: 'Shopify/Amazon payout reconciliation, sales tax support, and COGS tracking for e-commerce businesses.' },
}
export default function Page() {
  return <IndustryTemplate
    tag="E-Commerce" title="Accounting for E-Commerce"
    subtitle="Payout reconciliation, sales tax support, and inventory-aware bookkeeping for online sellers."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Industries', href: '/industries' }, { label: 'E-Commerce', href: '/industries/ecommerce' }]}
    intro="E-commerce businesses benefit from accounting that matches how multi-channel revenue is earned and payout timing behaves. Balenta delivers Shopify/Amazon payout reconciliation, COGS tracking, and sales tax visibility."
    stats={[{ n: 'Shopify', l: 'Reconciliation' }, { n: 'Multi-Channel', l: 'Revenue Tracking' }, { n: 'Sales Tax', l: 'Readiness' }]}
    painPoints={['Shopify and Amazon payouts don\'t match books.', 'COGS is inconsistent or not tracked.', 'Returns and refunds are miscategorized.', 'Sales tax nexus is unknown or unmanaged.', 'Platform fees are not categorized.', 'Inventory costs create reporting gaps.']}
    whatWeDo={['Shopify/Amazon payout reconciliation', 'Sales tax nexus visibility', 'COGS tracking', 'Return and refund reconciliation', 'Multi-channel revenue reporting']}
    kpis={['Gross margin by channel', 'COGS as % of revenue', 'Refund rate', 'Average order value', 'Platform fee ratio', 'Inventory turnover proxy', 'Cash conversion cycle', 'Marketing spend ratio']}
    mistakes={['Not reconciling platform payouts', 'Ignoring sales tax nexus', 'Mixing COGS with operating expenses', 'Not tracking returns separately', 'Missing inventory cost adjustments']}
    tools={['Shopify', 'Stripe/PayPal', 'QuickBooks Online', 'Amazon Seller reports']}
    faqs={[
      { q: 'Can you reconcile Shopify payouts?', a: 'Yes. Full Shopify payout reconciliation including refunds, fees, and sales by channel.' },
      { q: 'Do you handle Amazon FBA accounting?', a: 'Yes. Amazon FBA reports, fees, and reimbursements are reconciled as part of e-commerce bookkeeping.' },
      { q: 'How do you handle sales tax?', a: 'We provide nexus visibility and data readiness. Filing coordination may require licensed professionals.' },
      { q: 'Can you track COGS?', a: 'Yes. COGS tracking by product category is available for e-commerce clients.' },
      { q: 'How do you handle returns?', a: 'Returns and refunds are reconciled separately and tracked against gross revenue.' },
      { q: 'Do you support multi-channel sellers?', a: 'Yes. We reconcile Shopify, Amazon, Etsy, and other platforms in a unified view.' },
    ]}
  />
}
