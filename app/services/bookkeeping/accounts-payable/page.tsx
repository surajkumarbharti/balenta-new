import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'Accounts Payable Support for US Businesses | Balenta',
  description: 'Control bills, approvals, and payment cadence. Expert AP support for US businesses.',
  keywords: ['accounts payable support', 'ap outsourcing', 'bill management services'],
  alternates: { canonical: 'https://balenta.com/services/bookkeeping/accounts-payable' },
  openGraph: {
    title: 'Accounts Payable Support for US Businesses | Balenta',
    description: 'Control bills, approvals, and payment cadence. Expert AP support for US businesses.',
    url: 'https://balenta.com/services/bookkeeping/accounts-payable',
  },
  twitter: { card: 'summary_large_image', title: 'Accounts Payable Support for US Businesses | Balenta', description: 'Control bills, approvals, and payment cadence. Expert AP support for US businesses.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Accounts Payable" title="Accounts Payable Support"
    subtitle="Control bills, approvals, and payment cadence. Improve vendor hygiene and avoid late fees."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Accounts Payable', href: '/services/bookkeeping/accounts-payable' }]}
    intro="Balenta delivers accounts payable support designed for US businesses. Control bills, approvals, and payment cadence. Improve vendor hygiene and avoid late fees."
    stats={[{ n: 'Weekly', l: 'AP Cycles' }, { n: '100%', l: 'Vendor Hygiene' }, { n: 'Zero', l: 'Late Fees Goal' }]}
    included={['Bill intake and coding support', 'Approval workflow setup', 'Payment calendar aligned to cash', 'Vendor ledger hygiene']}
    who={['Businesses with vendor payment complexity.', 'Teams that want controlled AP without manual tracking.', 'Founders who want visibility into cash outflows.']}
    howItWorks={['Step 1: Set AP workflow and tools', 'Step 2: Capture and code bills', 'Step 3: Route approvals', 'Step 4: Execute pay runs', 'Step 5: Reconcile payments and vendor balances']}
    deliverables={['AP aging and payment calendar', 'Vendor ledger with clean balances', 'Monthly AP summary']}
    tools="Bill.com (if used) · QuickBooks Online bills · Email intake and shared drive workflows"
    timeline="Weekly or bi-weekly AP cycles, plus month-end reconciliation."
    faqs={[
      { q: 'Do you pay vendors on my behalf?', a: 'We support workflow and coordination. Actual payment execution happens in your banking tools with your approval.' },
      { q: 'How do approvals work?', a: 'We route bills for approval via email, Bill.com, or your preferred tool before any payment is made.' },
      { q: 'Can you track recurring bills?', a: 'Yes. We set up recurring bill tracking and payment calendar reminders.' },
      { q: 'Can you integrate with Bill.com?', a: 'Yes. Bill.com integration is fully supported for AP workflows.' },
      { q: 'What is included vs excluded?', a: 'Included: bill coding, approval routing, reconciliation. Excluded: actual bank transfers (client executes).' },
      { q: 'How do you prevent duplicate vendors?', a: 'We maintain a clean vendor master and flag duplicates during intake.' },
    ]}
  />
}
