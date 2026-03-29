import { PageHero, CTABand, TrustCard, FAQAccordion } from '@/components/ui'
import { TRUST_ITEMS } from '@/lib/data'

export const metadata = {
  title: 'Data Security | Balenta',
  description: 'Confidentiality-first accounting operations with restricted access, documented workflows, and secure handling of client financial data.',
}

export default function TrustPage() {
  return (
    <>
      <PageHero
        tag="Trust & Security"
        title="Security-First Accounting Operations"
        subtitle="Confidentiality-first operations with restricted access, documented workflows, and secure handling of client financial data."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Trust', href: '/trust' }]}
      />

      <section className="py-16">
        <div className="container-wide">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TRUST_ITEMS.map(t => <TrustCard key={t.title} {...t} />)}
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="font-['Syne'] text-xl font-black mb-4" id="confidentiality">Confidentiality Commitments</h3>
              <ul className="space-y-3">
                {['Purpose-limited access and handling', 'Clear internal processes for storing and sharing documents', 'No unnecessary sharing outside the delivery team', 'Documentation-first approach to reduce back-and-forth exposure', 'Your data is handled only for the purpose of delivering agreed services'].map(c => (
                  <li key={c} className="flex items-start gap-2 text-sm text-[#1e3a6e] pb-3 border-b border-[rgba(14,42,100,0.08)]">
                    <span className="text-[#00b896] font-bold flex-shrink-0 mt-0.5">✓</span>{c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-['Syne'] text-xl font-black mb-4" id="access">Access Control</h3>
              <ul className="space-y-3">
                {['Least-privilege access to accounts and documents', 'Role-based permissions where tools support it', 'Documented handoffs and review gates', 'Controlled document storage and sharing', 'Separation of duties for sensitive steps where practical', 'Standardized close checklists to reduce errors'].map(c => (
                  <li key={c} className="flex items-start gap-2 text-sm text-[#1e3a6e] pb-3 border-b border-[rgba(14,42,100,0.08)]">
                    <span className="text-[#00b896] font-bold flex-shrink-0 mt-0.5">→</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 p-7 rounded-2xl" id="nda"
            style={{ background: 'rgba(0,184,150,0.06)', border: '1px solid rgba(0,184,150,0.18)' }}>
            <h3 className="font-['Syne'] text-lg font-black mb-3 text-[#00b896]">✍️ NDA Policy</h3>
            <p className="text-sm text-[#3d5280] leading-relaxed">
              We sign NDAs on request. Client data is never shared with third parties outside of required service providers.
              We support secure offboarding and data deletion requests. All access is revoked upon engagement termination.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ background: 'rgba(17,34,64,0.15)' }}>
        <div className="container-wide">
          <h2 className="font-['Syne'] text-3xl font-black tracking-tight text-center mb-8">Security Questions</h2>
          <FAQAccordion items={[
            { q: 'How is access managed?', a: 'Least-privilege access. We access only what is required to deliver the work. Role-based permissions where tools support it.' },
            { q: 'How do you store documents?', a: 'Documents are stored in controlled environments with restricted access. Sharing is purpose-limited.' },
            { q: 'Who can see my data?', a: 'Only team members required to deliver your specific services. Access is documented and reviewed.' },
            { q: 'What happens when we offboard?', a: 'All access is revoked immediately. We support data deletion requests where practical and lawful.' },
            { q: 'Do you sign NDAs?', a: 'Yes. We sign NDAs on request at the start of the engagement.' },
            { q: 'How do you communicate securely?', a: 'Sensitive documents are shared via controlled channels, not open email. We follow your preferred secure communication method.' },
          ]} />
        </div>
      </section>

      <CTABand />
    </>
  )
}
