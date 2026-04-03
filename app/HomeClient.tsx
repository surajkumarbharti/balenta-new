'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  CTABand, ServiceCard, SectionHeader, StatBox,
  TrustCard, IndustryCard, PricingCard, FAQAccordion
} from '@/components/ui'
import {
  HOME_SERVICES, STATS, HOME_FAQS, PRICING_PLANS,
  INDUSTRIES, INTEGRATIONS_TICKER, TRUST_ITEMS, WHY_ITEMS, STEPS
} from '@/lib/data'

export default function HomeClient() {
  const revealRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  // Bar fill animation
  useEffect(() => {
    setTimeout(() => {
      document.querySelectorAll<HTMLElement>('[data-fill]').forEach(el => {
        el.style.width = el.dataset.fill + '%'
      })
    }, 400)
  }, [])

  const ticker = [...INTEGRATIONS_TICKER, ...INTEGRATIONS_TICKER]

  return (
    <>
      {/* ── HERO ── */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 pb-16 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #f4f8ff 0%, #eaf4f1 50%, #f0f8ff 100%)' }}>
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -top-40 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle,rgba(0,184,150,0.12) 0%,transparent 65%)' }} />
        {/* Grid */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(0,184,150,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,184,150,0.05) 1px,transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%,#000 20%,transparent 75%)'
          }} />

        <div className="relative z-10 max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 text-[0.68rem] font-bold tracking-wide uppercase px-4 py-1.5 rounded-full mb-8 mt-4"
            style={{ color: '#00b896', background: 'rgba(0,184,150,0.10)', border: '1px solid rgba(0,184,150,0.24)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00b896] animate-pulse" />
            AI-Powered Accounting Platform
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter mb-5 leading-[1.0]"
            style={{ animation: 'fadeUp 0.7s ease both' }}>
            Accounting That<br />
            <span className="grad-text">Actually Works</span>
          </h1>

          <p className="text-base sm:text-lg text-[#3d5280] max-w-lg mx-auto mb-9 leading-relaxed"
            style={{ animation: 'fadeUp 0.7s ease 0.1s both' }}>
            Automation for speed, human review for accuracy, confidentiality-first handling.
            Intelligent accounting built for US businesses.
          </p>

          <div className="flex gap-3 justify-center flex-wrap" style={{ animation: 'fadeUp 0.7s ease 0.2s both' }}>
            <Link href="/contact" className="btn-primary text-sm">📞 Book a Free Consultation</Link>
            <Link href="/pricing" className="btn-outline text-sm">Get a Quick Quote →</Link>
          </div>
        </div>

        {/* Stats */}
        {/* <div className="relative z-10 mt-14 w-full max-w-2xl rounded-2xl overflow-hidden flex flex-wrap"
          style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)', border: '1px solid rgba(14,42,100,0.10)', animation: 'fadeUp 0.7s ease 0.3s both' }}>
          {STATS.map((s, i) => (
            <div key={i} className={`flex-1 min-w-[130px] ${i < STATS.length - 1 ? 'border-r border-[rgba(14,42,100,0.10)]' : ''}`}>
              <StatBox n={(s.prefix || '') + s.value + s.suffix} label={s.label} />
            </div>
          ))}
        </div> */}

        {/* Dashboard mockup */}
        <div className="relative z-10 mt-12 w-full max-w-3xl" style={{ animation: 'fadeUp 0.7s ease 0.4s both' }}>
          <div className="rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-3"
            style={{ background: 'rgba(255,255,255,0.97)', border: '1px solid rgba(14,42,100,0.10)', boxShadow: '0 20px 60px rgba(14,42,100,0.12)' }}>
            {[
              { lb: 'Monthly Close', vl: '7 days', sb: '↓ 3 days faster', w: 75 },
              { lb: 'Accuracy Rate', vl: '99.8%', sb: 'Human + AI verified', w: 98 },
              { lb: 'Avg Onboarding', vl: '5 days', sb: 'Fast-track available', w: 40 },
              { lb: 'Cost Reduction', vl: '40%', sb: 'vs in-house team', w: 40 },
            ].map(m => (
              <div key={m.lb} className="rounded-xl p-4" style={{ background: 'rgba(244,248,255,0.95)', border: '1px solid rgba(14,42,100,0.10)' }}>
                <div className="text-[0.6rem] text-[#6b82a8] uppercase tracking-wider mb-1">{m.lb}</div>
                <div className="font-['Syne'] text-xl font-black text-[#00b896]">{m.vl}</div>
                <div className="text-[0.63rem] text-[rgba(0,201,167,0.58)] mt-0.5">{m.sb}</div>
                <div className="h-0.5 rounded-full mt-2.5 overflow-hidden" style={{ background: 'rgba(14,42,100,0.08)' }}>
                  <div className="h-full rounded-full bar-fill" data-fill={m.w} style={{ width: '0%', background: 'linear-gradient(90deg,#00b896,#0ea5c9)', transition: 'width 2s ease' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-24">
        <div className="container-wide">
          <div className="text-center reveal">
            <SectionHeader
              tag="What We Do"
              title="Comprehensive Accounting Services"
              sub="Tailored financial management with automation for speed and human oversight for accuracy."
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {HOME_SERVICES.map((s, i) => (
              <div key={s.title} className="reveal" style={{ transitionDelay: `${i * 0.07}s` }}>
                <ServiceCard {...s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY BALENTA ── */}
      <section className="py-24" style={{ background: 'linear-gradient(180deg,transparent,rgba(0,184,150,0.04),transparent)' }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual */}
            <div className="reveal relative">
              <div className="rounded-2xl overflow-hidden relative" style={{ border: '1px solid rgba(14,42,100,0.10)', background: 'linear-gradient(135deg,#f0f8ff,#e8f4f1 50%,#f4f8ff)' }}>
                <div className="p-8 grid grid-cols-2 gap-4 min-h-[280px]">
                  {[{ l: 'MRR', v: '$48K', c: '#00b896' }, { l: 'Runway', v: '18mo', c: '#0ea5c9' }, { l: 'Accuracy', v: '99.8%', c: '#00b896' }, { l: 'Close Time', v: '7 days', c: '#0ea5c9' }].map(m => (
                    <div key={m.l} className="rounded-xl p-4 text-center" style={{ background: 'rgba(14,42,100,0.04)', border: '1px solid rgba(14,42,100,0.12)' }}>
                      <div className="text-xs text-[#3d5280] uppercase tracking-wider mb-1">{m.l}</div>
                      <div className="font-['Syne'] text-2xl font-black" style={{ color: m.c }}>{m.v}</div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Float badges */}
              <div className="absolute -bottom-4 -right-4 rounded-xl p-3 text-center" style={{ background: 'rgba(13,31,60,0.96)', border: '1px solid rgba(14,42,100,0.10)', animation: 'float 4s ease-in-out infinite' }}>
                <div className="font-['Syne'] text-xl font-black text-[#00b896]">99.8%</div>
                <div className="text-[0.62rem] text-[#3d5280]">Accuracy Rate</div>
              </div>
              <div className="absolute -top-3 -left-3 rounded-xl p-3 text-center" style={{ background: 'rgba(13,31,60,0.96)', border: '1px solid rgba(14,42,100,0.10)', animation: 'float 4s ease-in-out 2s infinite' }}>
                <div className="font-['Syne'] text-xl font-black text-[#0ea5c9]">5×</div>
                <div className="text-[0.62rem] text-[#3d5280]">Faster Close</div>
              </div>
            </div>

            {/* Content */}
            <div className="reveal" style={{ transitionDelay: '0.15s' }}>
              <span className="stag">Why Balenta</span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-6 mt-1">Four Advantages That Set Us Apart</h2>
              {WHY_ITEMS.map(f => (
                <div key={f.title} className="flex gap-3 py-4 border-b border-[rgba(14,42,100,0.08)]">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-black"
                    style={{ background: 'linear-gradient(135deg,#00b896,#0ea5c9)', color: '#ffffff' }}>
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold mb-1">{f.title}</h4>
                    <p className="text-xs text-[#3d5280] leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24">
        <div className="container-wide">
          <div className="text-center reveal">
            <SectionHeader tag="How It Works" title="Simple Three-Step Process"
              sub="Get started with AI-enhanced accounting in days, not months." />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-14">
            {STEPS.map((s, i) => (
              <div key={s.n} className="text-center relative reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
                {i < STEPS.length - 1 && (
                  <div className="hidden sm:block absolute top-6 left-[calc(50%+28px)] right-[calc(-50%+28px)] h-px"
                    style={{ background: 'linear-gradient(90deg,#00b896,transparent)' }} />
                )}
                <div className="w-14 h-14 rounded-full flex items-center justify-center font-['Syne'] text-2xl font-black mx-auto mb-4"
                  style={{ background: 'linear-gradient(135deg,#00b896,#0ea5c9)', color: '#ffffff', boxShadow: '0 0 0 12px rgba(0,184,150,0.07)' }}>
                  {s.n}
                </div>
                <h3 className="text-base font-bold mb-2">{s.title}</h3>
                <p className="text-xs text-[#3d5280] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="py-24" style={{ background: 'rgba(26,50,86,0.18)' }}>
        <div className="container-wide">
          <div className="text-center reveal">
            <SectionHeader tag="Industries" title="Built for Modern US Businesses"
              sub="From startups to scaling platforms — we know your financial landscape." />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4 mt-12">
            {INDUSTRIES.map((ind, i) => (
              <div key={ind.label} className="reveal" style={{ transitionDelay: `${i * 0.06}s` }}>
                <IndustryCard {...ind} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTEGRATIONS TICKER ── */}
      <section className="py-20">
        <div className="container-wide mb-10">
          <div className="text-center reveal">
            <SectionHeader tag="Integrations" title="Works With Your Tools" />
          </div>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(90deg,#f4f8ff,transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: 'linear-gradient(-90deg,#f4f8ff,transparent)' }} />
          <div className="ticker-track">
            {ticker.map((t, i) => (
              <div key={i} className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer transition-all duration-200 hover:border-[#00b896] hover:text-[#00b896]"
                style={{ background: 'rgba(26,50,86,0.65)', border: '1px solid rgba(14,42,100,0.10)', color: 'rgba(248,250,251,0.7)' }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="py-24">
        <div className="container-wide">
          <div className="text-center reveal">
            <SectionHeader tag="Pricing" title="Transparent, Scalable Packages"
              sub="Pricing depends on volume, complexity, and tools. Get a quote in minutes." />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
            {PRICING_PLANS.map((plan, i) => (
              <div key={plan.tier} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <PricingCard {...plan} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST ── */}
      <section className="py-24" style={{ background: 'rgba(26,50,86,0.15)' }}>
        <div className="container-wide">
          <div className="text-center reveal">
            <SectionHeader tag="Trust & Security" title="Your Data, Protected"
              sub="Confidentiality-first accounting with documented workflows and restricted access." />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {TRUST_ITEMS.map((t, i) => (
              <div key={t.title} className="reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                <TrustCard {...t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24">
        <div className="container-wide">
          <div className="text-center reveal mb-10">
            <SectionHeader tag="FAQ" title="Frequently Asked Questions" />
          </div>
          <FAQAccordion items={HOME_FAQS} />
        </div>
      </section>

      <CTABand />

      <style jsx global>{`
        @keyframes fadeUp {
          from { opacity:0; transform: translateY(22px); }
          to   { opacity:1; transform: none; }
        }
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-9px); }
        }
      `}</style>
    </>
  )
}
