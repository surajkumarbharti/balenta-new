import { PageHero, CTABand, FAQAccordion, ContentList, InfoBox } from '@/components/ui'

import Script from 'next/script'

const _serviceSchema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Monthly Bookkeeping', url: 'https://balenta.com/services/bookkeeping',
  description: 'Monthly bookkeeping with automation and expert review for US businesses.',
  provider: { '@type': 'Organization', name: 'Balenta', url: 'https://balenta.com' },
  areaServed: { '@type': 'Country', name: 'United States' },
}
const _faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { "@type": "Question", "name": "How is monthly bookkeeping priced?", "acceptedAnswer": { "@type": "Answer", "text": "Pricing depends on transaction volume and accounts. We provide a custom quote after a quick call." } },
    { "@type": "Question", "name": "What is included in month-end close?", "acceptedAnswer": { "@type": "Answer", "text": "Reconciliation of all cash accounts, revenue validation, payroll review, and finalized statements." } },
    { "@type": "Question", "name": "How long does onboarding take?", "acceptedAnswer": { "@type": "Answer", "text": "3-7 business days for most clients." } },
  ],
}

export const metadata = {
  title: 'Monthly Bookkeeping for US Businesses | Balenta',
  description: 'Monthly Bookkeeping with automation + expert review for US businesses. Clear scope, predictable delivery, and tax-ready documentation.',
}

export default function BookkeepingPage() {
  return (
    <>
      <Script id="svc-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_serviceSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(_faqSchema) }} />
      <PageHero
        tag="Bookkeeping"
        title="Monthly Bookkeeping"
        subtitle="Reconciliation, month-end close, and financial statements delivered on a predictable cadence."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Monthly Bookkeeping', href: '/services/bookkeeping' }]}
      />

      {/* Stats */}
      <section className="py-12">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {[{ n: '7–12 days', l: 'Month-End Close' }, { n: '99.8%', l: 'Accuracy Rate' }, { n: '5 days', l: 'Avg Onboarding' }].map(m => (
              <div key={m.l} className="card-dark p-6 text-center">
                <div className="font-['Syne'] text-2xl font-black text-[#00b896] mb-1">{m.n}</div>
                <div className="text-xs text-[#3d5280] uppercase tracking-wider">{m.l}</div>
              </div>
            ))}
          </div>

          <p className="text-sm text-[#0f1f3d]/85 leading-relaxed max-w-2xl mb-10">
            Balenta delivers monthly bookkeeping designed for US businesses. We use automation to reduce repetitive work,
            then apply structured human review to keep outputs accurate and consistent. Get predictable month-end close and
            statements. Reduce recurring errors through better rules and review.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <ContentList title="What's Included" items={[
                'Transaction categorization and rules',
                'Bank and credit card reconciliation',
                'Month-end close checklist and review',
                'Monthly financial statements and summary notes',
              ]} />
              <ContentList title="How It Works" items={[
                'Step 1: Connect accounts and tools',
                'Step 2: Define chart of accounts and rules',
                'Step 3: Reconcile and close each month',
                'Step 4: Review and deliver statements',
                'Step 5: Refine rules to reduce exceptions',
              ]} />
            </div>
            <div>
              <ContentList title="Who This Is For" items={[
                'Businesses that want predictable delivery for monthly bookkeeping.',
                'Teams that value clear communication and documented processes.',
                'Founders who want visibility without adding internal finance headcount.',
              ]} />
              <ContentList title="Deliverables" items={[
                'Profit and loss statement',
                'Balance sheet',
                'Cash summary and key notes',
                'Exception list for clarifications',
              ]} />
              <InfoBox title="Tools Supported" content="QuickBooks Online · Xero · Stripe and PayPal exports · Shopify reports (where applicable)" />
              <InfoBox title="Timelines" content="Typical close: 7–12 business days after month end, depending on bank feed timing and client response speed." variant="sky" />
              <InfoBox title="Controls & Confidentiality" content="Confidentiality-first handling is built into our workflow. Access is restricted to what is required to deliver the work, and review checkpoints reduce preventable errors." />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16" style={{ background: 'rgba(17,34,64,0.15)' }}>
        <div className="container-wide">
          <h2 className="font-['Syne'] text-3xl font-black tracking-tight text-center mb-8">Monthly Bookkeeping — Common Questions</h2>
          <FAQAccordion items={[
            { q: 'How do you price bookkeeping?', a: 'Pricing depends on transaction volume, number of accounts, and payment processors. We provide a custom quote after a quick call.' },
            { q: 'What is included in month-end close?', a: 'Reconciliation of all cash accounts, validation of revenue vs payouts, payroll review, and finalized statements with variance notes.' },
            { q: 'Do you support multiple entities?', a: 'Yes. Multi-entity reporting is available as an add-on for businesses with multiple legal entities.' },
            { q: 'Can you handle Stripe/PayPal payouts?', a: 'Yes. Payment processor reconciliation is included for Stripe, PayPal, Shopify, and other major processors.' },
            { q: 'How do you handle missing receipts?', a: 'We flag missing receipts in the exception list and work with you to resolve them before closing the month.' },
            { q: 'How do we communicate monthly?', a: 'We share a reporting pack via your preferred channel (email, shared drive, or project tool) with a summary and open items.' },
          ]} />
        </div>
      </section>

      <CTABand />
    </>
  )
}
