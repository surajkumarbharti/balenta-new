import { PageHero, CTABand } from '@/components/ui'
export const metadata = {
  title: 'Integrations | QuickBooks, Stripe, Shopify & More | Balenta',
  description: 'Balenta integrates with QuickBooks Online, Xero, Stripe, Shopify, Gusto, Plaid, and more US business tools.',
  keywords: ['quickbooks bookkeeping service', 'xero accounting', 'stripe reconciliation service'],
  alternates: { canonical: 'https://balenta.com/integrations' },
  openGraph: {
    title: 'Integrations | QuickBooks, Stripe, Shopify & More | Balenta',
    description: 'Balenta integrates with QuickBooks Online, Xero, Stripe, Shopify, Gusto, Plaid, and more US business tools.',
    url: 'https://balenta.com/integrations',
  },
  twitter: { card: 'summary_large_image', title: 'Integrations | QuickBooks, Stripe, Shopify & More | Balenta', description: 'Balenta integrates with QuickBooks Online, Xero, Stripe, Shopify, Gusto, Plaid, and more US business tools.' },
}

const INTEGRATIONS = [
  { cat: 'Accounting Software', tools: [
    { i: '🟦', n: 'QuickBooks Online', d: 'Full two-way sync. Categorization rules, reconciliation, and reporting.', id: 'qbo' },
    { i: '🟢', n: 'Xero', d: 'Native Xero support including bank feeds, rules, and financial statement export.', id: 'xero' },
    { i: '🟡', n: 'FreshBooks', d: 'Invoice and expense sync for service-based businesses.', id: 'freshbooks' },
    { i: '🔵', n: 'Wave', d: 'Wave accounting integration for early-stage businesses.', id: 'wave' },
  ]},
  { cat: 'Payment Processors', tools: [
    { i: '💜', n: 'Stripe', d: 'Full payout reconciliation, fee categorization, and monthly Stripe summaries.', id: 'stripe' },
    { i: '🔵', n: 'PayPal', d: 'PayPal transaction import, payout matching, and currency reconciliation.', id: 'paypal' },
    { i: '🟢', n: 'Shopify', d: 'Shopify payout reconciliation including refunds, fees, and sales by channel.', id: 'shopify' },
  ]},
  { cat: 'Payroll & HR', tools: [
    { i: '🟠', n: 'Gusto', d: 'Gusto payroll import, journal entry creation, and reconciliation to books.', id: 'gusto' },
    { i: '🟠', n: 'Rippling', d: 'Rippling payroll sync including benefits, deductions, and contractor payments.', id: 'rippling' },
  ]},
  { cat: 'Banking & Finance', tools: [
    { i: '🔷', n: 'Plaid', d: 'Secure bank feed connections for automatic transaction import.', id: 'plaid' },
    { i: '🔵', n: 'Bill.com', d: 'AP workflow integration for bill coding, approval routing, and payments.', id: 'billcom' },
  ]},
]

export default function IntegrationsPage() {
  return (
    <>
      <PageHero tag="Integrations" title="Works With Your Tools"
        subtitle="Balenta integrates with the most popular accounting, payment, payroll, and banking tools used by US businesses."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Integrations', href: '/integrations' }]} />
      <section className="py-16">
        <div className="container-wide">
          {INTEGRATIONS.map(cat => (
            <div key={cat.cat} className="mb-14">
              <span className="stag">{cat.cat}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
                {cat.tools.map(t => (
                  <div key={t.n} id={t.id} className="card-dark p-6 hover:-translate-y-1 hover:border-[rgba(0,201,167,0.35)] transition-all duration-200">
                    <div className="text-2xl mb-3">{t.i}</div>
                    <h3 className="text-sm font-bold mb-2">{t.n}</h3>
                    <p className="text-xs text-[#3d5280] leading-relaxed">{t.d}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CTABand />
    </>
  )
}
