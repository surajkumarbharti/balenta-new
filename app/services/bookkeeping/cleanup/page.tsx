import ServiceTemplate from '@/components/sections/ServiceTemplate'
export const metadata = {
  title: 'Bookkeeping Cleanup Services for US Businesses | Balenta',
  description: 'Fix messy books, remove duplicates, normalize payouts. Expert bookkeeping cleanup for US businesses.',
  keywords: ['bookkeeping cleanup services', 'fix messy books', 'accounting cleanup'],
  alternates: { canonical: 'https://balenta.com/services/bookkeeping/cleanup' },
  openGraph: {
    title: 'Bookkeeping Cleanup Services for US Businesses | Balenta',
    description: 'Fix messy books, remove duplicates, normalize payouts. Expert bookkeeping cleanup for US businesses.',
    url: 'https://balenta.com/services/bookkeeping/cleanup',
  },
  twitter: { card: 'summary_large_image', title: 'Bookkeeping Cleanup Services for US Businesses | Balenta', description: 'Fix messy books, remove duplicates, normalize payouts. Expert bookkeeping cleanup for US businesses.' },
}
export default function Page() {
  return <ServiceTemplate
    tag="Bookkeeping Cleanup" title="Bookkeeping Cleanup"
    subtitle="Fix messy books and stabilize your close process. Make reports usable again."
    breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }, { label: 'Bookkeeping Cleanup', href: '/services/bookkeeping/cleanup' }]}
    intro="Balenta delivers bookkeeping cleanup designed for US businesses. We use automation to reduce repetitive work, then apply structured human review. Fix messy books and stabilize your close process."
    stats={[{ n: '2–6 wks', l: 'Typical Cleanup' }, { n: '100%', l: 'Root Cause Fix' }, { n: 'Zero', l: 'Recurring Issues' }]}
    included={['Find root causes: feeds, mappings, duplicates', 'Remove duplicates and uncategorized drift', 'Normalize payouts and fees', 'Simplify chart of accounts where needed']}
    who={['Businesses with messy or outdated books.', 'Teams whose reports no longer make sense.', 'Founders preparing for tax season, fundraising, or audit.']}
    howItWorks={['Step 1: Diagnose issues and define plan', 'Step 2: Fix feed/mapping problems', 'Step 3: Clean and reconcile key periods', 'Step 4: Deliver clean statements and prevention plan']}
    deliverables={['Before/after cleanup summary', 'Clean financial statements', 'Process recommendations to prevent recurrence']}
    tools="QuickBooks Online · Xero · Stripe/PayPal/Shopify payout mapping"
    timeline="Typical cleanup: 2–6 weeks depending on severity and how many periods are affected."
    faqs={[
      { q: 'What are the most common causes of messy books?', a: 'Uncategorized bank transactions, duplicate imports from payment processors, and incorrect chart of accounts mappings.' },
      { q: 'Will cleanup change prior reports?', a: 'Adjustments are documented clearly. We review all changes with you before finalizing.' },
      { q: 'How do you prevent issues from returning?', a: 'We document root causes and provide process recommendations to prevent recurrence.' },
      { q: 'Do you fix the chart of accounts?', a: 'Yes. We simplify and standardize the chart of accounts as part of every cleanup engagement.' },
      { q: 'Can you take over ongoing bookkeeping after cleanup?', a: 'Yes. Most cleanup clients transition to monthly bookkeeping once the books are stable.' },
      { q: 'Can you clean up e-commerce payouts?', a: 'Yes. We reconcile Shopify, Amazon, Stripe, and PayPal payouts as part of cleanup.' },
    ]}
  />
}
