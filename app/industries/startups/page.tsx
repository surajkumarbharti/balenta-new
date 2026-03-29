import IndustryTemplate from '@/components/sections/IndustryTemplate'
export const metadata = {
  title: 'Accounting for Startups | Balenta',
  description: 'Investor-ready bookkeeping, burn/runway reporting, and financial workflows tailored for startups.',
  keywords: ['accounting for startups', 'startup bookkeeping', 'burn rate tracking', 'investor reporting'],
  alternates: { canonical: 'https://balenta.com/industries/startups' },
  openGraph: {
    title: 'Accounting for Startups | Balenta',
    description: 'Investor-ready bookkeeping, burn/runway reporting, and financial workflows tailored for startups.',
    url: 'https://balenta.com/industries/startups',
  },
  twitter: { card: 'summary_large_image', title: 'Accounting for Startups | Balenta', description: 'Investor-ready bookkeeping, burn/runway reporting, and financial workflows tailored for startups.' },
}
export default function Page() {
  return <IndustryTemplate
    tag="Startups" title="Accounting for Startups"
    subtitle="Investor-ready books from day one. Clean financials for fundraising and rapid growth."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Industries', href: '/industries' }, { label: 'Startups', href: '/industries/startups' }]}
    intro="Startups benefit from accounting that matches how revenue is earned and expenses behave. Balenta delivers clean monthly close, reporting clarity, and workflows that reduce repetitive work while keeping accountability through review checkpoints."
    stats={[{ n: 'GAAP-Ready', l: 'Books' }, { n: 'Burn + Runway', l: 'Reporting' }, { n: 'Investor-Ready', l: 'Packs' }]}
    painPoints={['Burn and runway are not visible monthly.', 'Spending categories are inconsistent.', 'Founders use multiple cards and tools.', 'Investor reporting takes too long.', 'Payroll and contractor costs drift.', 'Books are behind due to speed of operations.']}
    whatWeDo={['Month-end close discipline', 'Burn/runway reporting', 'Budget and variance cadence', 'Investor-ready reporting packs (ops)']}
    kpis={['Monthly burn', 'Runway (months)', 'Operating margin proxy', 'Headcount cost ratio', 'Marketing spend ratio', 'Net cash change', 'AR/AP visibility', 'Cash reserve target']}
    mistakes={['Not closing books monthly', 'No assumptions log for reports', 'Mixing personal and business spend', 'Not reconciling cards and tools', 'Ignoring documentation until due diligence']}
    tools={['QuickBooks Online', 'Ramp/Brex', 'Gusto', 'Stripe']}
    faqs={[
      { q: 'Do you build investor reporting packs?', a: 'Yes. We prepare investor-ready financial packages including P&L, balance sheet, and key metrics.' },
      { q: 'Can you track burn and runway?', a: 'Yes. Burn and runway tracking is included in our monthly reporting for startup clients.' },
      { q: 'How fast can you close monthly?', a: 'Typically 7–12 business days after month end. Fast-track available.' },
      { q: 'Do you support multiple cards?', a: 'Yes. We reconcile all corporate cards — Ramp, Brex, Amex, Visa — as part of the close process.' },
      { q: 'Can you help with forecasting?', a: 'Yes. Cash flow forecasting and scenario planning are available as part of the CFO tier.' },
      { q: 'Do you support US startups remotely?', a: 'Yes. All services are delivered remotely to US-based startups across all time zones.' },
    ]}
  />
}
