import { PageHero, CTABand, FAQAccordion, ContentList } from '@/components/ui'

interface IndustryTemplateProps {
  tag: string
  title: string
  subtitle: string
  breadcrumb: { label: string; href: string }[]
  intro: string
  painPoints: string[]
  whatWeDo: string[]
  kpis: string[]
  mistakes: string[]
  tools: string[]
  stats: { n: string; l: string }[]
  faqs: { q: string; a: string }[]
}

export default function IndustryTemplate({
  tag, title, subtitle, breadcrumb, intro,
  painPoints, whatWeDo, kpis, mistakes, tools, stats, faqs,
}: IndustryTemplateProps) {
  return (
    <>
      <PageHero tag={tag} title={title} subtitle={subtitle} crumbs={breadcrumb} />

      <section className="py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {stats.map(m => (
              <div key={m.l} className="card-dark p-6 text-center">
                <div className="font-['Syne'] text-2xl font-black text-[#00b896] mb-1">{m.n}</div>
                <div className="text-xs text-[#3d5280] uppercase tracking-wider">{m.l}</div>
              </div>
            ))}
          </div>

          <p className="text-sm text-[#0f1f3d]/85 leading-relaxed max-w-2xl mb-10">{intro}</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <ContentList title="Common Pain Points We Solve" items={painPoints} />
              <ContentList title="What We Do for This Industry" items={whatWeDo} />
            </div>
            <div>
              <ContentList title="KPIs Worth Tracking" items={kpis} />
              <ContentList title="Common Mistakes to Avoid" items={mistakes} />
              <div className="mt-6 p-5 rounded-xl"
                style={{ background: 'rgba(0,184,150,0.06)', border: '1px solid rgba(0,184,150,0.2)' }}>
                <h4 className="text-sm font-bold mb-3 text-[#00b896]">Recommended Tools</h4>
                <div className="flex flex-wrap gap-2">
                  {tools.map(t => (
                    <span key={t} className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{ background: 'rgba(17,34,64,0.8)', border: '1px solid rgba(100,223,223,0.18)', color: 'rgba(248,250,251,0.7)' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: 'rgba(17,34,64,0.15)' }}>
        <div className="container-wide">
          <h2 className="font-['Syne'] text-3xl font-black tracking-tight text-center mb-8">{tag} — Common Questions</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABand />
    </>
  )
}
