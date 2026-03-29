import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'KPI Dashboard Services for US Businesses | Balenta',
  description: 'Custom KPI dashboards with monthly refresh and insights for US businesses. Track metrics that matter.',
  keywords: ['kpi dashboard services', 'financial kpi tracking', 'business metrics dashboard'],
  alternates: { canonical: 'https://balenta.com/services/cfo/kpi-dashboards' },
  openGraph: {
    title: 'KPI Dashboard Services for US Businesses | Balenta',
    description: 'Custom KPI dashboards with monthly refresh and insights for US businesses. Track metrics that matter.',
    url: 'https://balenta.com/services/cfo/kpi-dashboards',
  },
  twitter: { card: 'summary_large_image', title: 'KPI Dashboard Services for US Businesses | Balenta', description: 'Custom KPI dashboards with monthly refresh and insights for US businesses. Track metrics that matter.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="KPI Dashboards" title="KPI Dashboards"
    subtitle="Track the drivers that matter to your model. Make performance visible monthly."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Virtual CFO', href: '/services/cfo' }, { label: 'KPI Dashboards', href: '/services/cfo/kpi-dashboards' }]}
    intro="Balenta delivers KPI dashboards for US businesses. Define the metrics that matter, build a dashboard, and refresh monthly with insights and next actions."
    stats={[{ n: '1–2 wks', l: 'Initial Build' }, { n: 'Monthly', l: 'Refresh Cadence' }, { n: 'Custom', l: 'KPI Selection' }]}
    included={['KPI definition workshop', 'Dashboard build', 'Monthly refresh cadence', 'Insights notes and next actions']}
    who={['Businesses that want operational visibility.', 'Teams that track performance by model or channel.', 'Founders making data-driven decisions.']}
    howItWorks={['Step 1: Define business model and KPIs', 'Step 2: Build dashboard and data inputs', 'Step 3: Validate accuracy', 'Step 4: Set refresh ownership and cadence']}
    deliverables={['KPI dashboard', 'Monthly insights notes', 'Definitions and calculation notes']}
    tools="Spreadsheet dashboard or BI tool · QBO/Xero exports · Stripe/Shopify metrics (optional)"
    timeline="Initial dashboard 1–2 weeks; refresh monthly."
    faqs={[
      { q: 'Which KPIs should we track?', a: 'Common KPIs: MRR, gross margin, burn rate, CAC, LTV, cash runway. We help define the right set for your model.' },
      { q: 'Can you track by client/product?', a: 'Yes. We can segment KPIs by client, product, channel, or geography depending on data availability.' },
      { q: 'Can you automate refresh?', a: 'Yes. We set up automated data pulls where tools support it.' },
      { q: 'Do you include targets?', a: 'Yes. We can add budget or target lines to each KPI for variance tracking.' },
      { q: 'What if tools change?', a: 'We update data inputs when tools change and maintain dashboard accuracy.' },
      { q: 'How do you ensure data accuracy?', a: 'KPI inputs are reconciled against the general ledger monthly as part of the close process.' },
    ]}
  />
}
