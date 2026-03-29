import { PageHero, CTABand, FAQAccordion, ContentList, InfoBox } from '@/components/ui'

interface ServiceTemplateProps {
  tag: string
  title: string
  subtitle: string
  breadcrumb: { label: string; href: string }[]
  intro: string
  stats?: { n: string; l: string }[]
  included: string[]
  who: string[]
  howItWorks: string[]
  deliverables: string[]
  tools: string
  timeline: string
  faqs: { q: string; a: string }[]
}

export default function ServiceTemplate({
  tag, title, subtitle, breadcrumb, intro,
  stats, included, who, howItWorks, deliverables,
  tools, timeline, faqs,
}: ServiceTemplateProps) {
  return (
    <>
      <PageHero tag={tag} title={title} subtitle={subtitle} crumbs={breadcrumb} />

      <section className="py-16">
        <div className="container-wide">
          {stats && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
              {stats.map(m => (
                <div key={m.l} className="card-dark p-6 text-center">
                  <div className="font-['Syne'] text-2xl font-black text-[#00b896] mb-1">{m.n}</div>
                  <div className="text-xs text-[#3d5280] uppercase tracking-wider">{m.l}</div>
                </div>
              ))}
            </div>
          )}

          <p className="text-sm text-[#0f1f3d]/85 leading-relaxed max-w-2xl mb-10">{intro}</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <ContentList title="What's Included" items={included} />
              <ContentList title="How It Works" items={howItWorks} />
            </div>
            <div>
              <ContentList title="Who This Is For" items={who} />
              <ContentList title="Deliverables" items={deliverables} />
              <InfoBox title="Tools Supported" content={tools} />
              <InfoBox title="Timelines" content={timeline} variant="sky" />
              <InfoBox
                title="Controls & Confidentiality"
                content="Confidentiality-first handling is built into our workflow. Access is restricted to what is required to deliver the work, and review checkpoints reduce preventable errors."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: 'rgba(17,34,64,0.15)' }}>
        <div className="container-wide">
          <h2 className="font-['Syne'] text-3xl font-black tracking-tight text-center mb-8">{title} — Common Questions</h2>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTABand />
    </>
  )
}
