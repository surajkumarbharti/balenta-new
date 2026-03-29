import { PageHero, CTABand, PricingCard, FAQAccordion } from '@/components/ui'
import { PRICING_PLANS } from '@/lib/data'

import Script from 'next/script'

const _serviceSchema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Pricing', url: 'https://balenta.com/pricing',
  description: 'Transparent accounting pricing plans for US businesses.',
  provider: { '@type': 'Organization', name: 'Balenta', url: 'https://balenta.com' },
  areaServed: { '@type': 'Country', name: 'United States' },
}
const _faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { "@type": "Question", "name": "Do you publish exact prices?", "acceptedAnswer": { "@type": "Answer", "text": "Pricing depends on transaction volume, complexity, and tools. We provide a custom quote after a discovery call." } },
    { "@type": "Question", "name": "Can I change plans later?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, you can upgrade or adjust scope at any time." } },
    { "@type": "Question", "name": "Is there a setup fee?", "acceptedAnswer": { "@type": "Answer", "text": "No setup fee for standard monthly engagements." } },
  ],
}

export const metadata = {
  title: 'Pricing | Bookkeeping, Tax, Payroll & CFO | Balenta',
  description: 'Transparent packages for US clients. Pricing depends on volume, complexity, and tools. Get a quick quote in minutes.',
}

const PRICING_FAQS = [
  { q: 'Do you publish exact prices?', a: 'Pricing depends on transaction volume, complexity, tools, and number of entities. We provide a custom quote after a short discovery call.' },
  { q: 'What is typically included?', a: 'Starter includes monthly close and statements. Growth adds payroll and AR/AP. Scale adds CFO reviews, forecasting, and KPI dashboards.' },
  { q: 'What is excluded from scope?', a: 'Tax filing, legal advice, and licensed CPA services are outside scope unless specifically included in your engagement.' },
  { q: 'Can I change plans later?', a: 'Yes, you can upgrade or adjust scope at any time. We review scope at the start of each quarter.' },
  { q: 'Is there a setup fee?', a: 'No setup fee for standard monthly engagements. Catch-up and cleanup projects are quoted separately based on backlog size.' },
  { q: 'How do you handle urgent requests?', a: 'Priority support is included in Growth and Scale plans. Starter clients can request rush delivery as an add-on.' },
]

export default function PricingPage() {
  return (
    <>
      <Script id="svc-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_serviceSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema) }} />
      <PageHero
        tag="Pricing"
        title="Transparent, Scalable Packages"
        subtitle="Pricing depends on transaction volume, complexity, and tools. Get a quick quote in minutes."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Pricing', href: '/pricing' }]}
      />

      {/* Plans */}
      <section className="pb-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_PLANS.map(plan => (
              <PricingCard key={plan.tier} {...plan} />
            ))}
          </div>

          {/* How we price */}
          <div className="mt-14 card-dark p-8">
            <h3 className="font-['Syne'] text-xl font-black mb-4">How We Price</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                'Monthly transaction volume and number of accounts',
                'Payment processors (Stripe/PayPal/Shopify) and payout complexity',
                'Number of entities and reporting requirements',
                'Payroll complexity (employees/contractors, multi-state)',
                'Need for CFO reviews, dashboards, or forecasting',
                'Catch-up or cleanup backlog where applicable',
              ].map(item => (
                <div key={item} className="flex items-start gap-2 text-sm text-[#1e3a6e]">
                  <span className="text-[#00b896] flex-shrink-0 mt-0.5">→</span>{item}
                </div>
              ))}
            </div>
          </div>

          {/* Add-ons */}
          <div className="mt-8 card-dark p-8">
            <h3 className="font-['Syne'] text-xl font-black mb-4">Available Add-Ons</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                'Catch-up and cleanup projects',
                'Accounts payable support',
                'Accounts receivable support',
                'Multi-entity reporting',
                'E-commerce payout reconciliation',
                'Sales tax support',
              ].map(a => (
                <div key={a} className="flex items-center gap-2 text-sm text-[#1e3a6e] p-3 rounded-lg"
                  style={{ background: 'rgba(0,184,150,0.06)', border: '1px solid rgba(0,201,167,0.14)' }}>
                  <span className="text-[#00b896] font-bold">+</span>{a}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20" style={{ background: 'rgba(17,34,64,0.15)' }}>
        <div className="container-wide">
          <h2 className="font-['Syne'] text-3xl font-black tracking-tight text-center mb-10">Pricing Questions</h2>
          <FAQAccordion items={PRICING_FAQS} />
        </div>
      </section>

      <CTABand />
    </>
  )
}
