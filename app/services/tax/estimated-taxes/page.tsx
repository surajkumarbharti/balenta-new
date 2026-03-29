import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'Estimated Tax Support for US Businesses | Balenta',
  description: 'Quarterly estimated tax calculations and payment tracking for US businesses. Avoid IRS penalties.',
  keywords: ['estimated tax support', 'quarterly tax estimates', 'avoid underpayment penalty'],
  alternates: { canonical: 'https://balenta.com/services/tax/estimated-taxes' },
  openGraph: {
    title: 'Estimated Tax Support for US Businesses | Balenta',
    description: 'Quarterly estimated tax calculations and payment tracking for US businesses. Avoid IRS penalties.',
    url: 'https://balenta.com/services/tax/estimated-taxes',
  },
  twitter: { card: 'summary_large_image', title: 'Estimated Tax Support for US Businesses | Balenta', description: 'Quarterly estimated tax calculations and payment tracking for US businesses. Avoid IRS penalties.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Estimated Taxes" title="Estimated Taxes Support"
    subtitle="Estimate taxes based on current-year performance. Avoid penalty surprises."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Tax', href: '/services/tax' }, { label: 'Estimated Taxes', href: '/services/tax/estimated-taxes' }]}
    intro="Balenta delivers estimated taxes support for US businesses and individuals. Estimate taxes based on current-year performance. Avoid penalty surprises. Estimates depend on current data and assumptions; final responsibility rests with the taxpayer and licensed professionals as applicable."
    stats={[{ n: 'Quarterly', l: 'Cadence' }, { n: '3–5 days', l: 'Delivery Time' }, { n: '4x', l: 'Per Year' }]}
    included={['Quarterly estimate calculations (support)', 'Payment tracking and reminders', 'Cash planning guidance', 'Documentation checklist']}
    who={['Self-employed individuals and business owners.', 'Teams that want to avoid underpayment penalties.', 'Founders with variable income who need quarterly guidance.']}
    howItWorks={['Step 1: Ensure books are current', 'Step 2: Calculate estimate inputs', 'Step 3: Confirm payments and documentation', 'Step 4: Refresh each quarter']}
    deliverables={['Estimate support worksheet', 'Payment tracking log', 'Quarterly summary notes']}
    tools="QuickBooks Online / Xero · Spreadsheet model"
    timeline="Quarterly cadence; deliver estimate support within 3–5 business days once books are current."
    faqs={[
      { q: 'Do you guarantee accuracy of estimates?', a: 'Estimates depend on current data and assumptions. Final responsibility rests with the taxpayer and licensed professionals.' },
      { q: 'What if income is volatile?', a: 'We refresh estimates each quarter based on actual year-to-date performance to manage volatility.' },
      { q: 'Can you remind me of deadlines?', a: 'Yes. We track quarterly deadlines (April, June, September, January) and send reminders in advance.' },
      { q: 'Can you coordinate with my CPA?', a: 'Yes. We share estimate worksheets with your CPA for review and approval.' },
      { q: 'What do you need each quarter?', a: 'Current books, any new income sources, and any large deductions or changes to review.' },
      { q: 'Do you support multi-state estimates?', a: 'Yes. Multi-state estimate support is available for businesses with nexus in multiple states.' },
    ]}
  />
}
