import type { Metadata } from 'next'
import Script from 'next/script'
import { PageHero, CTABand, ServiceCard, SectionHeader } from '@/components/ui'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Accounting Services | Bookkeeping, Tax, Payroll & CFO',
  description: 'Explore Balenta services: bookkeeping, tax-ready financials, payroll workflows, and virtual CFO advisory for US clients. Automation + expert review.',
  keywords: ['accounting services us businesses', 'bookkeeping services', 'tax ready financials', 'payroll support', 'virtual cfo'],
  alternates: { canonical: 'https://balenta.com/services' },
  openGraph: { title: 'Accounting Services | Bookkeeping, Tax, Payroll & CFO | Balenta', description: 'Bookkeeping, tax-ready financials, payroll workflows, and virtual CFO advisory for US clients.', url: 'https://balenta.com/services' },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'CollectionPage',
  name: 'Balenta Accounting Services', url: 'https://balenta.com/services',
  description: 'Bookkeeping, tax-ready financials, payroll workflows, and virtual CFO advisory for US clients.',
  hasPart: [
    { '@type': 'Service', name: 'Monthly Bookkeeping', url: 'https://balenta.com/services/bookkeeping' },
    { '@type': 'Service', name: 'Tax-Ready Financials', url: 'https://balenta.com/services/tax' },
    { '@type': 'Service', name: 'Payroll Support', url: 'https://balenta.com/services/payroll' },
    { '@type': 'Service', name: 'Virtual CFO', url: 'https://balenta.com/services/cfo' },
  ],
}

const SERVICES_FULL = [
  { category: 'Bookkeeping', services: [
    { icon: '📒', title: 'Monthly Bookkeeping', desc: 'Reconciliation, month-end close, and financial statements on a predictable cadence.', href: '/services/bookkeeping' },
    { icon: '🔄', title: 'Catch-Up Bookkeeping', desc: 'Get current across 6–24 months of backlog with tax-ready statements.', href: '/services/bookkeeping/catch-up' },
    { icon: '🧹', title: 'Bookkeeping Cleanup', desc: 'Fix messy books, remove duplicates, normalize payouts.', href: '/services/bookkeeping/cleanup' },
    { icon: '📅', title: 'Month-End Close', desc: 'Predictable cadence. Reconcile, review, finalize, report.', href: '/services/bookkeeping/month-end-close' },
    { icon: '💳', title: 'Accounts Payable', desc: 'Control bills, approvals, and payment cadence.', href: '/services/bookkeeping/accounts-payable' },
    { icon: '📥', title: 'Accounts Receivable', desc: 'Track invoices, payments, and outstanding balances.', href: '/services/bookkeeping/accounts-receivable' },
  ]},
  { category: 'Tax Support', services: [
    { icon: '📋', title: 'Tax-Ready Financials', desc: 'Clean documentation and consistent categorization so tax season is calmer.', href: '/services/tax' },
    { icon: '🏪', title: 'Sales Tax Support', desc: 'Nexus visibility, reporting alignment, filing coordination.', href: '/services/tax/sales-tax' },
    { icon: '📊', title: 'Estimated Taxes', desc: 'Quarterly estimates, payment tracking, and reminders.', href: '/services/tax/estimated-taxes' },
    { icon: '📬', title: 'IRS Notice Help', desc: 'Organize documentation and prepare a clear response package.', href: '/services/tax/irs-notice-help' },
  ]},
  { category: 'Payroll', services: [
    { icon: '💰', title: 'Payroll Support', desc: 'Workflow support, contractor tracking, and reporting coordination.', href: '/services/payroll' },
  ]},
  { category: 'CFO & Advisory', services: [
    { icon: '🏦', title: 'Virtual CFO', desc: 'Forecasting, KPIs, and cash-flow planning for growing teams.', href: '/services/cfo' },
    { icon: '📈', title: 'KPI Dashboards', desc: 'Track the metrics that matter. Monthly refresh with insights.', href: '/services/cfo/kpi-dashboards' },
    { icon: '🔮', title: 'Cash Flow Forecasting', desc: 'Plan for what is coming, not just what happened.', href: '/services/cfo/cash-flow-forecasting' },
  ]},
]

export default function ServicesPage() {
  return (
    <>
      <Script id="services-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero tag="Services" title="Everything Your Business Needs"
        subtitle="Core services: bookkeeping, tax-ready financials, payroll workflows, and virtual CFO advisory for US clients."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }]} />
      <section className="py-12" style={{ background: 'rgba(244,248,255,0.85)' }}>
        <div className="container-wide">
          <h2 className="font-['Syne'] text-lg font-black mb-6 text-center">Quick Selector — Where Do You Need Help?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { t: 'Books are behind', d: 'Start with catch-up bookkeeping.', href: '/services/bookkeeping/catch-up' },
              { t: 'Need monthly reporting', d: 'Start with monthly bookkeeping.', href: '/services/bookkeeping' },
              { t: 'Growing headcount', d: 'Add payroll workflows.', href: '/services/payroll' },
              { t: 'Decisions feel like guessing', d: 'Add forecasting and KPI dashboards.', href: '/services/cfo' },
            ].map(qs => (
              <Link key={qs.t} href={qs.href} className="p-5 rounded-xl transition-all duration-200 hover:-translate-y-1 hover:border-[rgba(0,201,167,0.35)] block"
                style={{ background: 'rgba(0,184,150,0.06)', border: '1px solid rgba(0,201,167,0.18)' }}>
                <h3 className="text-sm font-bold text-[#00b896] mb-1">If your {qs.t.toLowerCase()}</h3>
                <p className="text-xs text-[#3d5280]">{qs.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {SERVICES_FULL.map(cat => (
        <section key={cat.category} className="py-16">
          <div className="container-wide">
            <span className="stag">{cat.category}</span>
            <h2 className="font-['Syne'] text-2xl font-black tracking-tight mb-8 mt-2">{cat.category} Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {cat.services.map(s => <ServiceCard key={s.title} {...s} />)}
            </div>
          </div>
        </section>
      ))}
      <CTABand />
    </>
  )
}
