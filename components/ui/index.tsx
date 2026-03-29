'use client'
import { useState } from 'react'
import Link from 'next/link'

/* ── CTA Band ── */
export function CTABand() {
  return (
    <section className="py-24 text-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #f0fdf9 0%, #e8f4ff 50%, #f4f8ff 100%)', borderTop: '1px solid rgba(0,184,150,0.15)', borderBottom: '1px solid rgba(0,184,150,0.15)' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%,rgba(0,184,150,0.08),transparent 65%)' }} />
      <div className="container-wide relative z-10">
        <span className="stag">Ready to Start?</span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 mt-1">
          Simplify Your Financial<br className="hidden sm:block" /> Management Today
        </h2>
        <p className="text-[#3d5280] max-w-md mx-auto mb-8 leading-relaxed">
          Automation for speed, human review for accuracy, and confidentiality-first handling of your financial data.
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/contact" className="btn-primary">📞 Book a Free Consultation</Link>
          <Link href="/pricing" className="btn-outline">Get a Quick Quote →</Link>
        </div>
        <div className="flex gap-5 justify-center flex-wrap mt-7">
          {['No long-term contract', 'Onboard in days', 'US-based support', 'Confidentiality-first'].map(t => (
            <div key={t} className="flex items-center gap-1.5 text-xs text-[#6b82a8]">
              <span className="text-[#00b896] font-bold">✓</span>{t}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Page Hero ── */
export function PageHero({ tag, title, subtitle, crumbs }: {
  tag: string; title: string; subtitle?: string; crumbs?: { label: string; href: string }[]
}) {
  return (
    <section className="py-24 text-center relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #f4f8ff 0%, #eaf4f1 50%, #f0f8ff 100%)' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 0%,rgba(0,184,150,0.10),transparent 60%)' }} />
      <div className="container-wide relative z-10">
        {crumbs && (
          <div className="flex items-center justify-center gap-1.5 text-xs text-[#6b82a8] mb-4 flex-wrap">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-[#6b82a8]">›</span>}
                <Link href={c.href} className="hover:text-[#00b896] transition-colors">{c.label}</Link>
              </span>
            ))}
          </div>
        )}
        <span className="stag">{tag}</span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-2 mb-4">{title}</h1>
        {subtitle && <p className="text-[#3d5280] max-w-xl mx-auto leading-relaxed text-base sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  )
}

/* ── FAQ Accordion ── */
export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {items.map((item, i) => (
        <div key={i} className={`faq-item ${open === i ? 'open' : ''}`}>
          <button
            className="w-full flex items-center justify-between p-4 text-left text-sm font-semibold gap-3 cursor-pointer text-[#0f1f3d]"
            onClick={() => setOpen(open === i ? null : i)}>
            <span>{item.q}</span>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[0.55rem] flex-shrink-0 text-[#00b896] transition-transform duration-200 ${open === i ? 'rotate-180 bg-[rgba(0,184,150,0.15)]' : 'bg-[rgba(0,184,150,0.08)]'}`}>▾</span>
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-40' : 'max-h-0'}`}>
            <p className="px-4 pb-4 text-xs text-[#3d5280] leading-relaxed">{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── Service Card ── */
export function ServiceCard({ icon, title, desc, href }: {
  icon: string; title: string; desc: string; href: string
}) {
  return (
    <Link href={href} className="group card-dark p-7 block hover:-translate-y-1.5 transition-all duration-200 relative overflow-hidden">
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: 'linear-gradient(135deg,rgba(0,184,150,0.05),transparent)' }} />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4 transition-all duration-200 group-hover:scale-110 group-hover:rotate-[-4deg]"
          style={{ background: 'linear-gradient(135deg,rgba(0,184,150,0.12),rgba(14,165,201,0.08))', border: '1px solid rgba(0,184,150,0.20)' }}>
          {icon}
        </div>
        <h3 className="text-base font-bold mb-2 text-[#0f1f3d]">{title}</h3>
        <p className="text-sm text-[#3d5280] leading-relaxed">{desc}</p>
        <div className="flex items-center gap-1.5 mt-3 text-xs font-semibold text-[#00b896]">
          Learn More <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">→</span>
        </div>
      </div>
    </Link>
  )
}

/* ── Stat Box ── */
export function StatBox({ n, label }: { n: string; label: string }) {
  return (
    <div className="text-center py-6 px-4">
      <div className="font-['Syne'] text-3xl font-black grad-text mb-1">{n}</div>
      <div className="text-[0.68rem] text-[#6b82a8] uppercase tracking-wider">{label}</div>
    </div>
  )
}

/* ── Trust Card ── */
export function TrustCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="card-dark p-7 text-center hover:-translate-y-1 transition-all duration-200">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-sm font-bold mb-2 text-[#0f1f3d]">{title}</h3>
      <p className="text-xs text-[#3d5280] leading-relaxed">{desc}</p>
    </div>
  )
}

/* ── Industry Card ── */
export function IndustryCard({ icon, label, desc, href }: {
  icon: string; label: string; desc: string; href: string
}) {
  return (
    <Link href={href}
      className="card-dark p-5 text-center hover:-translate-y-1 hover:border-[rgba(0,184,150,0.35)] transition-all duration-200 block">
      <div className="text-3xl mb-2">{icon}</div>
      <h4 className="text-sm font-bold mb-1 text-[#0f1f3d]">{label}</h4>
      <p className="text-xs text-[#6b82a8]">{desc}</p>
    </Link>
  )
}

/* ── Pricing Card ── */
export function PricingCard({ tier, tagline, features, featured, cta }: {
  tier: string; tagline: string; features: string[]; featured: boolean; cta: string
}) {
  return (
    <div className={`relative rounded-2xl p-8 transition-all duration-200 hover:-translate-y-1 ${
      featured
        ? 'border-2 border-[#00b896] shadow-[0_18px_60px_rgba(0,184,150,0.18)]'
        : 'card-dark'
    }`}
    style={featured ? { background: 'linear-gradient(135deg,rgba(0,184,150,0.06),rgba(14,165,201,0.04))' } : {}}>
      {featured && (
        <div className="absolute top-4 right-4 text-[0.6rem] font-black uppercase tracking-wide rounded-full px-3 py-1"
          style={{ background: 'linear-gradient(135deg,#00b896,#0ea5c9)', color: '#ffffff' }}>
          Most Popular
        </div>
      )}
      <div className="text-[0.64rem] uppercase tracking-[2px] text-[#00b896] mb-2 font-bold">{tier}</div>
      <h3 className="text-xl font-black mb-2 text-[#0f1f3d]">{tier} Plan</h3>
      <p className="text-sm text-[#3d5280] mb-6 leading-relaxed">{tagline}</p>
      <ul className="space-y-2 mb-7">
        {features.map(f => (
          <li key={f} className="flex items-start gap-2 text-sm text-[#3d5280]">
            <span className="text-[#00b896] font-bold flex-shrink-0 mt-0.5">✓</span>
            {f}
          </li>
        ))}
      </ul>
      <Link href="/contact"
        className={`${featured ? 'btn-primary' : 'btn-outline'} w-full justify-center`}>
        {cta}
      </Link>
    </div>
  )
}

/* ── Section Header ── */
export function SectionHeader({ tag, title, sub, center = true }: {
  tag: string; title: string; sub?: string; center?: boolean
}) {
  return (
    <div className={center ? 'text-center' : ''}>
      <span className="stag">{tag}</span>
      <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3 mt-1 text-[#0f1f3d]">{title}</h2>
      {sub && <p className={`text-[#3d5280] leading-relaxed ${center ? 'max-w-lg mx-auto' : 'max-w-lg'}`}>{sub}</p>}
    </div>
  )
}

/* ── Content List ── */
export function ContentList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mb-6">
      <h3 className="font-['Syne'] text-base font-black mb-3 text-[#0f1f3d]">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-[#3d5280] pb-2 border-b border-[rgba(14,42,100,0.08)]">
            <span className="text-[#00b896] font-bold flex-shrink-0 mt-0.5">→</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ── Info Box ── */
export function InfoBox({ title, content, variant = 'teal' }: { title: string; content: string; variant?: 'teal' | 'sky' }) {
  const isTeal = variant === 'teal'
  return (
    <div className="rounded-xl p-5 mt-4"
      style={{
        background: isTeal ? 'rgba(0,184,150,0.06)' : 'rgba(14,165,201,0.06)',
        border: `1px solid ${isTeal ? 'rgba(0,184,150,0.22)' : 'rgba(14,165,201,0.22)'}`,
      }}>
      <h4 className="text-sm font-bold mb-1.5" style={{ color: isTeal ? '#00b896' : '#0ea5c9' }}>{title}</h4>
      <p className="text-xs text-[#3d5280] leading-relaxed">{content}</p>
    </div>
  )
}
