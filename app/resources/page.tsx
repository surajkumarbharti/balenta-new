import { PageHero, CTABand } from '@/components/ui'
export const metadata = {
  title: 'Resources | Guides, Glossary & Accounting Tools | Balenta',
  description: 'Free accounting guides, glossary terms, templates, and tools for US business owners.',
  keywords: ['accounting guides small business', 'bookkeeping glossary', 'free accounting templates'],
  alternates: { canonical: 'https://balenta.com/resources' },
  openGraph: {
    title: 'Resources | Guides, Glossary & Accounting Tools | Balenta',
    description: 'Free accounting guides, glossary terms, templates, and tools for US business owners.',
    url: 'https://balenta.com/resources',
  },
  twitter: { card: 'summary_large_image', title: 'Resources | Guides, Glossary & Accounting Tools | Balenta', description: 'Free accounting guides, glossary terms, templates, and tools for US business owners.' },
}
export default function ResourcesPage() {
  return (
    <>
      <PageHero tag="Resources" title="Guides, Tools & Glossary"
        subtitle="Everything you need to understand accounting better and work more effectively with your Balenta team."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Resources', href: '/resources' }]} />
      <section className="py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { i: '📖', t: 'Guides', d: 'In-depth guides on bookkeeping, tax readiness, payroll, and cash flow management for US business owners.', id: 'guides' },
              { i: '📚', t: 'Glossary', d: 'Plain-English definitions of accounting and finance terms — no jargon required.', id: 'glossary' },
              { i: '🎓', t: 'Webinars', d: 'Live and recorded sessions on accounting best practices, AI in finance, and tax preparation.', id: 'webinars' },
              { i: '✍️', t: 'Blog', d: 'Practical articles and insights for founders, operators, and finance teams.', id: 'blog' },
              { i: '✅', t: 'Close Checklist', d: 'A free month-end close checklist to help you prepare for a smooth accounting close.', id: 'checklist' },
              { i: '📄', t: 'Templates', d: 'Free financial templates for cash flow tracking, budget planning, and KPI dashboards.', id: 'templates' },
            ].map(r => (
              <div key={r.t} id={r.id} className="card-dark p-7 hover:-translate-y-1 hover:border-[rgba(0,201,167,0.35)] transition-all duration-200">
                <div className="text-3xl mb-3">{r.i}</div>
                <h3 className="text-base font-bold mb-2">{r.t}</h3>
                <p className="text-sm text-[#3d5280] leading-relaxed">{r.d}</p>
                <div className="mt-4 text-xs font-semibold text-[#00b896] flex items-center gap-1">
                  Coming Soon <span>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABand />
    </>
  )
}
