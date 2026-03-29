import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'Month-End Close Services for US Businesses | Balenta',
  description: 'Predictable month-end close with automation + expert review. 7–12 business day close for US businesses.',
  keywords: ['month end close services', 'outsourced month end close', 'monthly close accounting'],
  alternates: { canonical: 'https://balenta.com/services/bookkeeping/month-end-close' },
  openGraph: {
    title: 'Month-End Close Services for US Businesses | Balenta',
    description: 'Predictable month-end close with automation + expert review. 7–12 business day close for US businesses.',
    url: 'https://balenta.com/services/bookkeeping/month-end-close',
  },
  twitter: { card: 'summary_large_image', title: 'Month-End Close Services for US Businesses | Balenta', description: 'Predictable month-end close with automation + expert review. 7–12 business day close for US businesses.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Month-End Close" title="Month-End Close"
    subtitle="Close books on a predictable cadence. Reduce month-to-month surprises."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Month-End Close', href: '/services/bookkeeping/month-end-close' }]}
    intro="Balenta delivers month-end close designed for US businesses. We use automation to reduce repetitive work, then apply structured human review to keep outputs accurate and consistent."
    stats={[{ n: '7–12 days', l: 'Close Timeline' }, { n: '100%', l: 'Checklist Driven' }, { n: '99.8%', l: 'Accuracy Rate' }]}
    included={['Reconcile all cash and payment accounts', 'Validate revenue vs payouts', 'Review payroll and major expenses', 'Finalize statements and notes']}
    who={['Businesses that want predictable month-end delivery.', 'Teams that value documented close processes.', 'Founders who want visibility without internal finance headcount.']}
    howItWorks={['Step 1: Reconcile accounts', 'Step 2: Run close checklist', 'Step 3: Resolve exceptions and approvals', 'Step 4: Finalize statements', 'Step 5: Share variance notes and next actions']}
    deliverables={['Final P&L and Balance Sheet', 'Close checklist completion notes', 'Variance explanations and exception list']}
    tools="QuickBooks Online / Xero · Stripe/PayPal/Shopify reports · Payroll exports"
    timeline="Typical cadence: 7–12 business days after month end, with a clear exception list if any items are pending."
    faqs={[
      { q: 'What does a close checklist include?', a: 'Bank reconciliation, payment processor reconciliation, payroll review, expense review, and statement finalization with variance notes.' },
      { q: 'Do you reconcile payment processors?', a: 'Yes. Stripe, PayPal, Shopify, and other processors are reconciled as part of the close checklist.' },
      { q: 'Can you close faster?', a: 'Yes. Fast-track close (5–7 days) is available for Growth and Scale plan clients with clean data.' },
      { q: 'Do you support accrual accounting?', a: 'Yes. We support both cash and accrual basis depending on your business needs.' },
      { q: 'How do you handle approvals?', a: 'We send a close summary for your review. Approvals are tracked in the close checklist.' },
      { q: 'What if we do not have all documents?', a: 'We document missing items in the exception list and hold the close open until resolved.' },
    ]}
  />
}
