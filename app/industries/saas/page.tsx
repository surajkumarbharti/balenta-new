import IndustryTemplate from '@/components/sections/IndustryTemplate'
export const metadata = {
  title: 'Accounting for SaaS Companies | Balenta',
  description: 'MRR/ARR tracking, Stripe reconciliation, and SaaS KPI dashboards. Expert bookkeeping for SaaS businesses.',
  keywords: ['accounting for saas', 'saas bookkeeping', 'mrr arr tracking', 'stripe reconciliation'],
  alternates: { canonical: 'https://balenta.com/industries/saas' },
  openGraph: {
    title: 'Accounting for SaaS Companies | Balenta',
    description: 'MRR/ARR tracking, Stripe reconciliation, and SaaS KPI dashboards. Expert bookkeeping for SaaS businesses.',
    url: 'https://balenta.com/industries/saas',
  },
  twitter: { card: 'summary_large_image', title: 'Accounting for SaaS Companies | Balenta', description: 'MRR/ARR tracking, Stripe reconciliation, and SaaS KPI dashboards. Expert bookkeeping for SaaS businesses.' },
}
export default function Page() {
  return <IndustryTemplate
    tag="SaaS Companies" title="Accounting for SaaS"
    subtitle="MRR, ARR, and subscription metrics with clean books and investor-ready financials."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Industries', href: '/industries' }, { label: 'SaaS', href: '/industries/saas' }]}
    intro="SaaS businesses benefit from accounting that matches how subscription revenue is earned and expenses behave. Balenta delivers clean monthly close, MRR/ARR tracking, and Stripe reconciliation tailored to SaaS metrics."
    stats={[{ n: 'MRR/ARR', l: 'Tracking' }, { n: 'Stripe', l: 'Reconciliation' }, { n: 'SaaS KPIs', l: 'Dashboard' }]}
    painPoints={['MRR and ARR are not reconciled to books.', 'Stripe payouts create categorization confusion.', 'Subscription cohort data is not tracked.', 'Churn and expansion revenue are not visible.', 'Multi-currency creates reconciliation gaps.', 'Investor reporting is delayed every quarter.']}
    whatWeDo={['Monthly recurring revenue tracking', 'Subscription cohort reconciliation', 'Stripe payout reconciliation', 'Churn and expansion revenue reporting', 'KPI dashboards aligned to SaaS model']}
    kpis={['MRR and ARR', 'Churn rate', 'Net Revenue Retention', 'CAC and LTV', 'Gross margin', 'Cash runway', 'Headcount cost ratio', 'R&D spend ratio']}
    mistakes={['Not reconciling Stripe payouts monthly', 'Mixing MRR and one-time revenue', 'Not tracking churn in books', 'Ignoring deferred revenue', 'No monthly close discipline']}
    tools={['QuickBooks Online', 'Stripe', 'Xero', 'Baremetrics or ChartMogul (optional)']}
    faqs={[
      { q: 'Do you track SaaS KPIs?', a: 'Yes. MRR, ARR, churn, NRR, CAC, and LTV are tracked as part of our SaaS KPI dashboard.' },
      { q: 'Can you reconcile Stripe billing?', a: 'Yes. Full Stripe payout reconciliation including fees, refunds, and disputes.' },
      { q: 'Do you handle deferred revenue?', a: 'Yes. We track deferred revenue for annual subscription prepayments under accrual accounting.' },
      { q: 'Can you support multi-currency?', a: 'Yes. Multi-currency reconciliation is available for SaaS businesses with international customers.' },
      { q: 'How do you handle churn in books?', a: 'We flag churned subscriptions and track contraction MRR separately from expansion.' },
      { q: 'Do you support remote-first SaaS teams?', a: 'Yes. All services are delivered remotely across US time zones.' },
    ]}
  />
}
