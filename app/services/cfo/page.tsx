import ServiceTemplate from '@/components/sections/ServiceTemplate'
import Script from 'next/script'

const _serviceSchema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Virtual CFO', url: 'https://balenta.com/services/cfo',
  description: 'Virtual CFO services with cash flow forecasting and KPI dashboards for US businesses.',
  provider: { '@type': 'Organization', name: 'Balenta', url: 'https://balenta.com' },
  areaServed: { '@type': 'Country', name: 'United States' },
}
const _faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { "@type": "Question", "name": "What does a Virtual CFO do?", "acceptedAnswer": { "@type": "Answer", "text": "Monthly finance reviews, cash flow forecasting, KPI tracking, and budget variance reporting." } },
    { "@type": "Question", "name": "Does Virtual CFO replace a full-time CFO?", "acceptedAnswer": { "@type": "Answer", "text": "We provide CFO-level advisory without the full-time cost." } },
  ],
}

export const metadata = {
  title: 'Virtual CFO Services for US Businesses | Balenta',
  description: 'Virtual CFO services: cash flow forecasting, KPI dashboards, and financial strategy for growing US businesses.',
  keywords: ['virtual cfo services', 'outsourced cfo', 'fractional cfo usa'],
  alternates: { canonical: 'https://balenta.com/services/cfo' },
  openGraph: {
    title: 'Virtual CFO Services for US Businesses | Balenta',
    description: 'Virtual CFO services: cash flow forecasting, KPI dashboards, and financial strategy for growing US businesses.',
    url: 'https://balenta.com/services/cfo',
  },
  twitter: { card: 'summary_large_image', title: 'Virtual CFO Services for US Businesses | Balenta', description: 'Virtual CFO services: cash flow forecasting, KPI dashboards, and financial strategy for growing US businesses.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Virtual CFO" title="Virtual CFO Services"
    subtitle="Turn financials into decisions. Improve cash planning and reporting discipline."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Virtual CFO', href: '/services/cfo' }]}
    intro="Balenta delivers Virtual CFO services for growing US businesses. Turn your financials into actionable insights with monthly reviews, forecasting, and KPI tracking. We help founders make better decisions with clearer data."
    stats={[{ n: 'Monthly', l: 'CFO Reviews' }, { n: 'Quarterly', l: 'Forecasting' }, { n: 'Real-Time', l: 'KPI Dashboards' }]}
    included={['Monthly finance review call', 'Cash-flow forecasting and scenarios', 'KPI dashboard setup', 'Budgeting and variance review', 'Finance process design and improvement']}
    who={['Growing businesses that need CFO-level insights.', 'Startups preparing for fundraising or due diligence.', 'Founders making decisions with incomplete financial data.']}
    howItWorks={['Step 1: Ensure books are current', 'Step 2: Build model and KPIs', 'Step 3: Run monthly review cadence', 'Step 4: Iterate scenarios as needed']}
    deliverables={['Monthly CFO memo', 'Forecast model and assumptions log', 'KPI dashboard and variance notes', 'Budget vs actual report']}
    tools="QuickBooks Online · Xero · Spreadsheet/BI dashboard · Stripe/Shopify metrics inputs"
    timeline="Monthly cadence; forecasting refresh monthly or quarterly."
    faqs={[
      { q: 'What is included in a CFO memo?', a: 'Key financial highlights, variance vs budget, cash flow update, open issues, and recommended next actions.' },
      { q: 'Can you support fundraising reporting?', a: 'Yes. We prepare investor-ready financial packages and support due diligence data rooms.' },
      { q: 'How do you handle forecasting?', a: 'We build a 13-week cash flow model and update it monthly with actuals vs forecast.' },
      { q: 'Do you replace a full-time CFO?', a: 'We provide CFO-level advisory without the full-time cost. Best for businesses that don\'t need a full-time CFO yet.' },
      { q: 'Can you help with budget planning?', a: 'Yes. Annual budget build and monthly budget vs actual review are included in the Scale plan.' },
      { q: 'What KPIs do you track?', a: 'Common KPIs include MRR, gross margin, burn rate, CAC, LTV, and cash runway. We tailor to your model.' },
    ]}
  />
}
