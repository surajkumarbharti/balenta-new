import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'Cash Flow Forecasting Services for US Businesses | Balenta',
  description: '13-week cash flow forecasting with scenario planning for US businesses. Plan ahead with confidence.',
  keywords: ['cash flow forecasting services', '13 week cash flow', 'financial forecasting usa'],
  alternates: { canonical: 'https://balenta.com/services/cfo/cash-flow-forecasting' },
  openGraph: {
    title: 'Cash Flow Forecasting Services for US Businesses | Balenta',
    description: '13-week cash flow forecasting with scenario planning for US businesses. Plan ahead with confidence.',
    url: 'https://balenta.com/services/cfo/cash-flow-forecasting',
  },
  twitter: { card: 'summary_large_image', title: 'Cash Flow Forecasting Services for US Businesses | Balenta', description: '13-week cash flow forecasting with scenario planning for US businesses. Plan ahead with confidence.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Cash Flow Forecasting" title="Cash Flow Forecasting"
    subtitle="Plan for what is coming, not just what happened. Build scenarios and maintain visibility."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Virtual CFO', href: '/services/cfo' }, { label: 'Cash Flow Forecasting', href: '/services/cfo/cash-flow-forecasting' }]}
    intro="Balenta delivers cash flow forecasting for US businesses. Build a 13-week cash flow model and scenario plan. Update monthly with actuals vs forecast. Make decisions with confidence."
    stats={[{ n: '13-Week', l: 'Forecast Horizon' }, { n: '3 Scenarios', l: 'Base/Up/Down' }, { n: 'Monthly', l: 'Model Refresh' }]}
    included={['13-week cash flow model', 'Revenue and expense forecasting', 'Scenario planning (base, upside, downside)', 'Monthly model refresh and variance review']}
    who={['Businesses that want cash flow visibility.', 'Startups managing burn and runway.', 'Founders making hiring or investment decisions.']}
    howItWorks={['Step 1: Build base cash flow model', 'Step 2: Define revenue and expense assumptions', 'Step 3: Run base, upside, and downside scenarios', 'Step 4: Refresh monthly with actuals']}
    deliverables={['Cash flow forecast model', 'Scenario analysis pack', 'Monthly variance and forecast update']}
    tools="Spreadsheet models · QuickBooks Online · Xero · Stripe/Shopify inputs"
    timeline="Initial model 1–2 weeks; monthly refresh included."
    faqs={[
      { q: 'Do you guarantee forecast accuracy?', a: 'Forecasts are estimates based on current data. We update them monthly and flag significant deviations.' },
      { q: 'Can you model fundraising scenarios?', a: 'Yes. We can model the impact of fundraising rounds and debt facilities on your runway.' },
      { q: 'How do you handle variable revenue?', a: 'We build range-based revenue inputs and run scenarios across growth assumptions.' },
      { q: 'What assumptions do you use?', a: 'All assumptions are documented in the model and reviewed with you at each monthly refresh.' },
      { q: 'Can you extend beyond 13 weeks?', a: 'Yes. We can extend to 12-month or 24-month annual forecasts for planning purposes.' },
      { q: 'How does this connect to KPI dashboards?', a: 'Cash flow inputs feed directly into KPI dashboards for an integrated view of performance and liquidity.' },
    ]}
  />
}
