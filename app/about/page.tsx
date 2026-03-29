import type { Metadata } from 'next'
import Script from 'next/script'
import { PageHero, CTABand, SectionHeader } from '@/components/ui'
import { WHY_ITEMS } from '@/lib/data'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Balenta | Accounting with Automation + Human Review',
  description: 'Balenta combines automation with expert review to deliver accurate bookkeeping, predictable close, and clear reporting for US clients.',
  keywords: ['about balenta accounting', 'ai accounting firm story', 'remote bookkeeping team usa'],
  alternates: { canonical: 'https://balenta.com/about' },
  openGraph: { title: 'About Balenta | Accounting with Automation + Human Review', description: 'Balenta combines automation with expert review for accurate bookkeeping and clear reporting.', url: 'https://balenta.com/about' },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'AboutPage',
  name: 'About Balenta', url: 'https://balenta.com/about',
  description: 'Balenta combines automation with expert review to deliver accurate bookkeeping, predictable close, and clear reporting for US clients.',
  mainEntity: { '@type': 'Organization', name: 'Balenta', url: 'https://balenta.com', description: 'AI-Enhanced Accounting for US Businesses' },
}

export default function AboutPage() {
  return (
    <>
      <Script id="about-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero
        tag="About Balenta"
        title="Accounting Built for Modern Businesses"
        subtitle="We built Balenta to remove repetitive busywork from accounting while keeping accountability, controls, and clear documentation in place."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }]}
      />
      <section className="py-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-2xl p-8 min-h-[320px] flex items-center justify-center flex-col gap-5"
              style={{ background: 'linear-gradient(135deg,#f0f8ff,#e8f4f1 50%,#f4f8ff)', border: '1px solid rgba(14,42,100,0.10)' }}>
              <div className="text-5xl">🏢</div>
              <h2 className="font-['Syne'] text-xl font-black text-[#00b896]">Balenta Team</h2>
              <p className="text-sm text-[#3d5280] text-center max-w-[240px] leading-relaxed">
                Accounting experts & AI specialists working for your business growth
              </p>
              <div className="flex gap-3 flex-wrap justify-center">
                {['Bookkeeping', 'Tax Ready', 'Virtual CFO', 'AI-Powered'].map(t => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full font-semibold"
                    style={{ background: 'rgba(0,184,150,0.10)', border: '1px solid rgba(0,201,167,0.22)', color: '#00b896' }}>{t}</span>
                ))}
              </div>
            </div>
            <div>
              <span className="stag">Our Story</span>
              <h2 className="text-3xl font-black tracking-tight mt-1 mb-4">Why Balenta Exists</h2>
              <p className="text-[#3d5280] text-sm leading-relaxed mb-6">
                We built Balenta to remove repetitive busywork from accounting while keeping accountability, controls, and clear documentation in place. Automation for speed, review checkpoints for accuracy, documentation-first approach for compliance, and clear communication for founders.
              </p>
              {WHY_ITEMS.map(f => (
                <div key={f.title} className="flex gap-3 py-4 border-b border-[rgba(14,42,100,0.08)]">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#00b896,#0ea5c9)', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700 }}>
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold mb-1">{f.title}</h3>
                    <p className="text-xs text-[#3d5280] leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-20" style={{ background: 'rgba(26,50,86,0.18)' }}>
        <div className="container-wide">
          <div className="text-center mb-12"><SectionHeader tag="Philosophy" title="Our Delivery Philosophy" /></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { i: '⚡', t: 'Automation First', d: 'We automate repetitive tasks so your team focuses on decisions, not data entry.' },
              { i: '👁️', t: 'Human Review Always', d: 'Every automated output goes through structured review before it reaches you.' },
              { i: '📊', t: 'Founder-Friendly', d: 'Clear summaries and predictable timelines — not accounting jargon.' },
              { i: '🔒', t: 'Confidentiality-First', d: 'Your financial data handled with least-privilege access and documented workflows.' },
            ].map(p => (
              <div key={p.t} className="card-dark p-6 text-center hover:-translate-y-1 transition-all duration-200">
                <div className="text-3xl mb-3">{p.i}</div>
                <h3 className="text-sm font-bold mb-2">{p.t}</h3>
                <p className="text-xs text-[#3d5280] leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20" id="how">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <span className="stag">Onboarding</span>
              <h2 className="text-3xl font-black tracking-tight mt-1 mb-6">What You Can Expect</h2>
              <ul className="space-y-4">
                {['Fast onboarding and a predictable monthly cadence.','Clean financial statements with notes and exceptions clearly listed.','A path to reduce recurring issues through better rules and mapping.','Responsive communication within agreed SLAs.','Documentation-first approach for compliance readiness.'].map(e => (
                  <li key={e} className="flex items-start gap-3 text-sm text-[#1e3a6e] pb-3 border-b border-[rgba(14,42,100,0.08)]">
                    <span className="text-[#00b896] font-bold flex-shrink-0 mt-0.5">→</span>{e}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="stag">FAQ</span>
              <h2 className="text-3xl font-black tracking-tight mt-1 mb-6">About Questions</h2>
              {[
                { q: 'What makes Balenta different?', a: 'We combine automation with structured human review. Every deliverable has a review checkpoint before it reaches you.' },
                { q: 'Who is Balenta best for?', a: 'US-based businesses — startups, SaaS, agencies, and e-commerce — that want clean books without adding internal headcount.' },
                { q: 'Do you replace a CPA?', a: 'No. We complement CPAs by maintaining tax-ready books year-round. Tax filing is coordinated through appropriately licensed professionals.' },
                { q: 'How do you price services?', a: 'Pricing depends on transaction volume, tools, entities, and scope. We provide a custom quote after a short discovery call.' },
              ].map((faq, i) => (
                <div key={i} className="mb-3 p-4 rounded-xl" style={{ background: 'rgba(234,241,251,0.80)', border: '1px solid rgba(14,42,100,0.10)' }}>
                  <h3 className="text-sm font-semibold mb-1">{faq.q}</h3>
                  <p className="text-xs text-[#3d5280] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CTABand />
    </>
  )
}
