import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'Payroll Support Services for US Businesses | Balenta',
  description: 'Payroll workflow support, contractor 1099 tracking, and reconciliation for US businesses.',
  keywords: ['payroll support services', '1099 contractor tracking', 'payroll reconciliation'],
  alternates: { canonical: 'https://balenta.com/services/payroll' },
  openGraph: {
    title: 'Payroll Support Services for US Businesses | Balenta',
    description: 'Payroll workflow support, contractor 1099 tracking, and reconciliation for US businesses.',
    url: 'https://balenta.com/services/payroll',
  },
  twitter: { card: 'summary_large_image', title: 'Payroll Support Services for US Businesses | Balenta', description: 'Payroll workflow support, contractor 1099 tracking, and reconciliation for US businesses.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Payroll" title="Payroll Support"
    subtitle="Reduce payroll errors with structured workflows. Keep payroll reporting aligned to books."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Payroll', href: '/services/payroll' }]}
    intro="Balenta delivers payroll support designed for US businesses. We use automation to reduce repetitive work, then apply structured human review. Reduce payroll errors with structured workflows. Keep payroll reporting aligned to books."
    stats={[{ n: '1099', l: 'Contractor Ready' }, { n: 'Monthly', l: 'Reconciliation' }, { n: 'Multi-State', l: 'Support Available' }]}
    included={['Payroll schedule and approvals support', 'Contractor (1099) tracking', 'Payroll reporting and reconciliation support', 'Deadline reminders and filing coordination']}
    who={['Businesses with employees or contractors.', 'Teams that want payroll aligned to books.', 'Founders with multi-state payroll complexity.']}
    howItWorks={['Step 1: Review payroll tool and cadence', 'Step 2: Set approval workflow', 'Step 3: Run payroll support cycle', 'Step 4: Reconcile payroll to books monthly']}
    deliverables={['Payroll summary and reconciliation notes', 'Contractor payment tracking log', 'Month-end close alignment notes']}
    tools="Gusto · Rippling · Payroll exports into QBO/Xero · Spreadsheet tracking"
    timeline="Ongoing, aligned to your payroll cadence; monthly reconciliation included with close."
    faqs={[
      { q: 'Do you run payroll directly?', a: 'Payroll processing is executed in your payroll tool. We support the workflow, reporting, and reconciliation.' },
      { q: 'Do you support contractors?', a: 'Yes. 1099 contractor tracking and year-end readiness are included in our payroll support.' },
      { q: 'How do you reconcile payroll to books?', a: 'We match payroll journal entries to the general ledger monthly and flag discrepancies.' },
      { q: 'Do you support multi-state payroll?', a: 'Yes. Multi-state payroll support is available for businesses with employees in multiple states.' },
      { q: 'Can you coordinate with Gusto or Rippling?', a: 'Yes. We integrate with Gusto and Rippling for payroll reporting and reconciliation.' },
      { q: 'What happens at year-end?', a: 'We prepare year-end payroll reconciliation and 1099 readiness documentation.' },
    ]}
  />
}
