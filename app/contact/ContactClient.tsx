'use client'
import { useState } from 'react'
import { PageHero } from '@/components/ui'

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', company: '', email: '', service: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
      } else {
        setError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please try again or email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHero
        tag="Contact"
        title="Book a Free Consultation"
        subtitle="Get a quick assessment and a clear next-step plan for bookkeeping, payroll, or CFO support."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }]}
      />

      <section className="py-20">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* ── Form ── */}
            <div className="card-dark p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="font-['Syne'] text-2xl font-black mb-3">We&apos;ll be in touch!</h3>
                  <p className="text-sm text-[#3d5280] mb-2">Thanks for reaching out. Our team will contact you within 1 business day.</p>
                  <p className="text-xs text-[#6b82a8]">A confirmation has been sent to <span className="text-[#00b896]">{form.email}</span></p>
                </div>
              ) : (
                <>
                  <h3 className="font-['Syne'] text-xl font-black mb-6">Send Us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[0.72rem] font-semibold uppercase tracking-wider text-[#3d5280] mb-1.5">Full Name *</label>
                        <input
                          required
                          className="w-full rounded-lg px-3 py-2.5 text-sm text-[#0f1f3d] placeholder-[#9baec8] outline-none focus:border-[#00b896] transition-colors"
                          style={{ background: 'rgba(244,248,255,0.95)', border: '1px solid rgba(14,42,100,0.15)' }}
                          placeholder="Jane Smith"
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[0.72rem] font-semibold uppercase tracking-wider text-[#3d5280] mb-1.5">Company</label>
                        <input
                          className="w-full rounded-lg px-3 py-2.5 text-sm text-[#0f1f3d] placeholder-[#9baec8] outline-none focus:border-[#00b896] transition-colors"
                          style={{ background: 'rgba(244,248,255,0.95)', border: '1px solid rgba(14,42,100,0.15)' }}
                          placeholder="Acme Inc."
                          value={form.company}
                          onChange={e => setForm({ ...form, company: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[0.72rem] font-semibold uppercase tracking-wider text-[#3d5280] mb-1.5">Email Address *</label>
                      <input
                        required
                        type="email"
                        className="w-full rounded-lg px-3 py-2.5 text-sm text-[#0f1f3d] placeholder-[#9baec8] outline-none focus:border-[#00b896] transition-colors"
                        style={{ background: 'rgba(244,248,255,0.95)', border: '1px solid rgba(14,42,100,0.15)' }}
                        placeholder="jane@acme.com"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <label className="block text-[0.72rem] font-semibold uppercase tracking-wider text-[#3d5280] mb-1.5">Service Interest</label>
                      <select
                        className="w-full rounded-lg px-3 py-2.5 text-sm text-[#0f1f3d] outline-none focus:border-[#00b896] transition-colors"
                        style={{ background: 'rgba(244,248,255,0.95)', border: '1px solid rgba(14,42,100,0.15)' }}
                        value={form.service}
                        onChange={e => setForm({ ...form, service: e.target.value })}
                      >
                        <option value="">Select a service...</option>
                        {['Monthly Bookkeeping', 'Catch-Up Bookkeeping', 'Bookkeeping Cleanup', 'Tax-Ready Financials', 'Sales Tax Support', 'Payroll Support', 'Virtual CFO', 'KPI Dashboards', 'Cash Flow Forecasting'].map(s => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[0.72rem] font-semibold uppercase tracking-wider text-[#3d5280] mb-1.5">Message *</label>
                      <textarea
                        required
                        rows={4}
                        className="w-full rounded-lg px-3 py-2.5 text-sm text-[#0f1f3d] placeholder-[#9baec8] outline-none focus:border-[#00b896] transition-colors resize-none"
                        style={{ background: 'rgba(244,248,255,0.95)', border: '1px solid rgba(14,42,100,0.15)' }}
                        placeholder="Tell us about your accounting needs..."
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                      />
                    </div>

                    {error && (
                      <div
                        className="text-xs text-red-400 py-2 px-3 rounded-lg"
                        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}
                      >
                        ⚠️ {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </span>
                      ) : 'Send Message →'}
                    </button>

                    <p className="text-[0.65rem] text-[#6b82a8] text-center">
                      🔒 Your data is confidential and used only to respond to your inquiry.
                    </p>
                  </form>
                </>
              )}
            </div>

            {/* ── Info Panel ── */}
            <div>
              <span className="stag">What We Cover</span>
              <h2 className="text-2xl font-black tracking-tight mt-1 mb-6">In the Consultation Call</h2>
              {[
                'Your business model and current tools',
                'Where bookkeeping and reporting friction exists today',
                'What a clean monthly close could look like',
                'Scope recommendations and an estimated price range',
              ].map(i => (
                <div key={i} className="flex gap-3 py-3 border-b border-[rgba(14,42,100,0.08)]">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold"
                    style={{ background: 'linear-gradient(135deg,#00b896,#0ea5c9)', color: '#ffffff' }}
                  >✓</div>
                  <p className="text-sm text-[#1e3a6e]">{i}</p>
                </div>
              ))}

              <div className="mt-8 p-5 rounded-xl" style={{ background: 'rgba(0,184,150,0.06)', border: '1px solid rgba(0,184,150,0.18)' }}>
                <h4 className="text-sm font-bold mb-3 text-[#00b896]">What to Bring</h4>
                <ul className="space-y-2">
                  {[
                    'Accounting software details (if any)',
                    'Bank and payment processor list',
                    'Payroll tool details (if applicable)',
                    'Any specific deadlines: tax filing, funding, audit',
                  ].map(b => (
                    <li key={b} className="flex items-start gap-2 text-xs text-[#3d5280]">
                      <span className="text-[#00b896] flex-shrink-0">→</span>{b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-5 flex-wrap mt-6">
                {[{ i: '⏱️', l: '30-Minute Call' }, { i: '💰', l: 'Free Assessment' }, { i: '🕐', l: 'US Time Zones' }, { i: '✉️', l: '1-Day Response' }].map(m => (
                  <div key={m.l} className="flex items-center gap-2 text-xs text-[#3d5280]">
                    <span>{m.i}</span>{m.l}
                  </div>
                ))}
              </div>

              <div className="mt-8 p-5 rounded-xl" style={{ background: 'rgba(100,223,223,0.05)', border: '1px solid rgba(100,223,223,0.15)' }}>
                <p className="text-[0.72rem] text-[#6b82a8] leading-relaxed">
                  📧 When you submit, you&apos;ll receive a confirmation email and our team will follow up within <strong className="text-[#0f1f3d]/60">1 business day</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
