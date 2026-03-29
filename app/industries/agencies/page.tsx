import IndustryTemplate from '@/components/sections/IndustryTemplate'
export const metadata = {
  title: 'Accounting for Agencies and Consultants | Balenta',
  description: 'Bookkeeping, reporting, and finance workflows for agencies and consultants. Client profitability tracking and clean close.',
  keywords: ['accounting for agencies', 'bookkeeping for consultants', 'agency financial reporting'],
  alternates: { canonical: 'https://balenta.com/industries/agencies' },
  openGraph: {
    title: 'Accounting for Agencies and Consultants | Balenta',
    description: 'Bookkeeping, reporting, and finance workflows for agencies and consultants. Client profitability tracking and clean close.',
    url: 'https://balenta.com/industries/agencies',
  },
  twitter: { card: 'summary_large_image', title: 'Accounting for Agencies and Consultants | Balenta', description: 'Bookkeeping, reporting, and finance workflows for agencies and consultants. Client profitability tracking and clean close.' },
}
export default function Page() {
  return <IndustryTemplate
    tag="Agencies & Consultants" title="Accounting for Agencies and Consultants"
    subtitle="Bookkeeping, reporting, and finance workflows tailored for Agencies and Consultants. Automation + expert review for clean close and clearer decisions."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Industries', href: '/industries' }, { label: 'Agencies', href: '/industries/agencies' }]}
    intro="Agencies and Consultants businesses benefit from accounting that matches how revenue is earned and expenses behave. Balenta delivers clean monthly close, reporting clarity, and workflows that reduce repetitive work while keeping accountability through review checkpoints."
    stats={[{ n: 'Client P&L', l: 'Tracking' }, { n: '1099', l: 'Contractor Ready' }, { n: 'Monthly', l: 'Close Discipline' }]}
    painPoints={['Profitability by client or project is unclear.', 'Contractor-heavy cost structure shifts monthly.', 'Cash flow gaps between invoicing and collections.', 'Tool sprawl causes uncategorized spend.', 'Owner draws and reimbursements are mixed.', 'Month-end close drifts due to missing inputs.']}
    whatWeDo={['Client/project profitability tracking structure', 'Consistent invoicing and AR rhythm support', 'Contractor payment tracking and reporting alignment', 'Monthly close discipline and reporting pack']}
    kpis={['Gross margin by client', 'AR aging', 'Revenue mix (retainer vs project)', 'Contractor ratio', 'Overhead ratio', 'Cash conversion cycle proxy', 'Utilization proxy', 'Owner compensation tracking']}
    mistakes={['Not tracking costs by client', 'Letting uncategorized spend accumulate', 'Not reconciling processor payouts', 'No AR follow-up rhythm', 'Mixing personal and business expenses']}
    tools={['QuickBooks Online', 'Stripe/PayPal', 'Gusto', 'Project tracking exports']}
    faqs={[
      { q: 'Can you track profitability by client?', a: 'Yes. We set up client/project tracking in your accounting software to give you gross margin by client.' },
      { q: 'Do you support contractor-heavy teams?', a: 'Yes. Contractor payment tracking and 1099 readiness are included in our payroll support.' },
      { q: 'How do you handle retainers?', a: 'We set up recurring revenue recognition for retainer contracts and track against actuals monthly.' },
      { q: 'Can you improve AR visibility?', a: 'Yes. We maintain a weekly AR aging report and flag overdue invoices for follow-up.' },
      { q: 'What is included in monthly reporting?', a: 'P&L by client (where set up), AR aging, expense summary, and key variance notes.' },
      { q: 'Do you work remotely with US time zones?', a: 'Yes. All services are delivered remotely across US time zones.' },
    ]}
  />
}
