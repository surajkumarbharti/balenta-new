import { PageHero, CTABand, FAQAccordion } from '@/components/ui'

export const metadata = {
  title: 'How We Use AI in Accounting (Safely) | Balenta',
  description: 'Balenta uses AI to reduce manual work and detect anomalies, while maintaining human review and documented controls.',
}

export default function AIPage() {
  return (
    <>
      <PageHero
        tag="AI Technology"
        title="How We Use AI (Safely)"
        subtitle="Balenta uses AI to reduce manual work and detect anomalies, while maintaining human review and documented controls."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'AI', href: '/ai' }]}
      />

      <section className="py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            {[{ n: '40%', l: 'Less Manual Work' }, { n: '3×', l: 'Faster Categorization' }, { n: '100%', l: 'Human Review' }].map(m => (
              <div key={m.l} className="card-dark p-6 text-center">
                <div className="font-['Syne'] text-2xl font-black text-[#00b896] mb-1">{m.n}</div>
                <div className="text-xs text-[#3d5280] uppercase tracking-wider">{m.l}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { t: '🤖 Where AI Helps', items: ['Categorization suggestions and rule creation', 'Document extraction for receipts and invoices', 'Anomaly detection: duplicates, unusual spikes, missing payouts', 'Faster reconciliation and exception surfacing', 'Preliminary variance analysis and flagging'] },
              { t: '👤 Where Humans Stay in Control', items: ['Review checkpoints before closing each month', 'Approval of exceptions and ambiguous classifications', 'Final reporting sign-off', 'Tax-sensitive classification decisions', 'Client communication and advisory decisions'] },
              { t: '🛡️ AI Safety Guardrails', items: ['No AI output is final without human review', 'Exception thresholds trigger mandatory human escalation', 'Full audit trail: AI-suggested vs human-approved', 'Clients can opt out of specific AI features', 'Regular accuracy review vs human corrections'] },
              { t: '🔐 Data Privacy in AI', items: ['No training on client data without explicit consent', 'Minimal data exposure — AI sees only what it needs', 'All AI tooling subject to same access controls', 'Confidentiality agreements extend to AI partners', 'Retention and deletion policies apply to AI logs'] },
            ].map(c => (
              <div key={c.t} className="card-dark p-7 hover:-translate-y-1 hover:border-[rgba(0,201,167,0.35)] transition-all duration-200">
                <h3 className="text-base font-bold mb-4">{c.t}</h3>
                <ul className="space-y-2">
                  {c.items.map(i => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#3d5280]">
                      <span className="text-[#00b896] flex-shrink-0 mt-0.5">▹</span>{i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 p-8 rounded-2xl text-center"
            style={{ background: 'rgba(0,184,150,0.06)', border: '1px solid rgba(0,184,150,0.18)' }}>
            <h3 className="font-['Syne'] text-xl font-black mb-3 text-[#00b896]">Our Practical Promise</h3>
            <p className="text-sm text-[#3d5280] max-w-xl mx-auto leading-relaxed">
              We do not rely on blind automation. AI helps reduce repetitive steps and improve consistency;
              humans remain accountable for outcomes. Every deliverable you receive has been reviewed by a qualified team member.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: 'rgba(17,34,64,0.15)' }}>
        <div className="container-wide">
          <h2 className="font-['Syne'] text-3xl font-black tracking-tight text-center mb-8">AI Questions</h2>
          <FAQAccordion items={[
            { q: 'Do you use AI to file taxes automatically?', a: 'No. Tax filing requires human review and licensed professionals where applicable. AI helps with data readiness, not filing.' },
            { q: 'How do you prevent AI mistakes?', a: 'Every AI output goes through a structured human review checkpoint before it reaches your financials or reports.' },
            { q: 'What data do you store?', a: 'Only what is needed to deliver services. Data handling follows confidentiality-first principles and documented retention policies.' },
            { q: 'Can I opt out of AI features?', a: 'Yes. Clients can opt out of specific AI-assisted steps. We document which steps use AI and which are fully manual.' },
            { q: 'How do you handle exceptions?', a: 'Exception thresholds trigger mandatory human escalation. Ambiguous items are never auto-approved.' },
            { q: 'How do you protect confidentiality?', a: 'AI tools are subject to the same access controls and confidentiality requirements as human team members.' },
          ]} />
        </div>
      </section>

      <CTABand />
    </>
  )
}
