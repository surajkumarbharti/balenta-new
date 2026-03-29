import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'Accounts Receivable Support for US Businesses | Balenta',
  description: 'Track invoices, payments, and outstanding balances. AR support for US businesses.',
  keywords: ['accounts receivable support', 'ar management', 'invoice tracking services'],
  alternates: { canonical: 'https://balenta.com/services/bookkeeping/accounts-receivable' },
  openGraph: {
    title: 'Accounts Receivable Support for US Businesses | Balenta',
    description: 'Track invoices, payments, and outstanding balances. AR support for US businesses.',
    url: 'https://balenta.com/services/bookkeeping/accounts-receivable',
  },
  twitter: { card: 'summary_large_image', title: 'Accounts Receivable Support for US Businesses | Balenta', description: 'Track invoices, payments, and outstanding balances. AR support for US businesses.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Accounts Receivable" title="Accounts Receivable Support"
    subtitle="Track invoices, payments, and outstanding balances. Improve cash flow visibility."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Accounts Receivable', href: '/services/bookkeeping/accounts-receivable' }]}
    intro="Balenta delivers accounts receivable support designed for US businesses. Track invoices, payments, and outstanding balances. Improve cash flow visibility with clean AR reporting."
    stats={[{ n: 'Weekly', l: 'AR Tracking' }, { n: 'Monthly', l: 'Reconciliation' }, { n: '100%', l: 'Invoice Visibility' }]}
    included={['Invoice recording and tracking', 'Payment matching and reconciliation', 'AR aging report maintenance', 'Collections follow-up coordination']}
    who={['Businesses with multiple outstanding invoices.', 'Teams that want clean AR without manual tracking.', 'Founders who want cash flow visibility.']}
    howItWorks={['Step 1: Set up AR tracking in accounting software', 'Step 2: Record invoices and payments', 'Step 3: Reconcile payments against invoices', 'Step 4: Maintain AR aging report', 'Step 5: Flag overdue items for collections']}
    deliverables={['AR aging report', 'Outstanding invoice summary', 'Monthly collections status notes']}
    tools="QuickBooks Online · Xero · Stripe billing · Email workflows"
    timeline="Weekly AR tracking; monthly reconciliation included with close."
    faqs={[
      { q: 'Do you send invoices on my behalf?', a: 'We support invoice recording and tracking. Actual invoice sending can be coordinated through your billing tool.' },
      { q: 'How do you handle partial payments?', a: 'We record partial payments against the original invoice and track the outstanding balance in AR aging.' },
      { q: 'Can you improve AR visibility?', a: 'Yes. We build and maintain a weekly AR aging report to give you clear visibility into outstanding balances.' },
      { q: 'Do you handle collections?', a: 'We coordinate collections follow-up by flagging overdue items and supporting communications.' },
      { q: 'What is included in monthly AR reporting?', a: 'Outstanding invoice summary, AR aging by client, payment status, and collections notes.' },
      { q: 'Can you reconcile Stripe billing?', a: 'Yes. Stripe billing is reconciled as part of the AR and close process.' },
    ]}
  />
}
