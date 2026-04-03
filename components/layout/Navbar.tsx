'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { NAV_ITEMS } from '@/lib/data'

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMobile, setOpenMobile] = useState<string | null>(null)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false); setOpenMobile(null) }, [])

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveMenu(label)
  }
  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 120)
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-4 sm:px-6 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-[0_2px_20px_rgba(14,42,100,0.10)]'
          : 'bg-white/95 backdrop-blur-lg shadow-[0_1px_0_rgba(14,42,100,0.08)]'
      }`}>
        <div className="flex items-center justify-between w-full max-w-[1360px] mx-auto">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 select-none flex items-center gap-3">
  {/* Icon mark */}
  <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="42" height="42" rx="13" fill="url(#blt-grad)"/>
    <rect x="9" y="30" width="6" height="9" rx="1.5" fill="white" opacity="0.55"/>
    <rect x="19" y="22" width="6" height="17" rx="1.5" fill="white" opacity="0.75"/>
    <rect x="29" y="12" width="6" height="27" rx="1.5" fill="white"/>
    <path d="M9 26 L19 18 L29 10 L38 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3" opacity="0.45" fill="none"/>
    <defs>
      <linearGradient id="blt-grad" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00b896"/>
        <stop offset="1" stopColor="#0ea5c9"/>
      </linearGradient>
    </defs>
  </svg>
  {/* Wordmark */}
  <div className="flex flex-col leading-none">
    <span style={{
      fontFamily: "'Trebuchet MS', 'Century Gothic', sans-serif",
      fontWeight: 700,
      fontSize: '18px',
      letterSpacing: '2px',
      color: '#0f1f3d',
    }}>
      BALENTA
    </span>
    <span style={{
      fontFamily: 'sans-serif',
      fontWeight: 400,
      fontSize: '7.5px',
      letterSpacing: '2.5px',
      color: '#00b896',
      marginTop: '2px',
    }}>
      AI-POWERED ACCOUNTING
    </span>
  </div>
</Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-0">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => !item.single && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <Link href={item.href} className="nav-link">
                  {item.label}
                  {!item.single && (
                    <span className="text-[0.55rem] transition-transform duration-200"
                      style={{ transform: activeMenu === item.label ? 'rotate(180deg)' : 'none' }}>▾</span>
                  )}
                </Link>

                {/* Mega Menu */}
                {!item.single && item.cols && activeMenu === item.label && (
                  <div
                    className={`absolute top-16 left-1/2 -translate-x-1/2 bg-white backdrop-blur-xl border border-[rgba(14,42,100,0.10)] rounded-2xl shadow-[0_12px_48px_rgba(14,42,100,0.14)] p-6 flex gap-0 z-50 ${
                      item.wide ? 'min-w-[860px]' : 'min-w-[420px]'
                    }`}
                    style={{ animation: 'mmin 0.16s ease' }}
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    {item.cols.map((col, ci) => (
                      <div key={col.title}
                        className={`flex-1 px-3 ${ci < item.cols!.length - 1 ? 'border-r border-[rgba(14,42,100,0.08)]' : ''}`}>
                        <h5 className="text-[0.6rem] font-bold tracking-[2px] uppercase text-[#00b896] mb-2 pb-1 border-b border-[rgba(0,184,150,0.18)]">
                          {col.title}
                        </h5>
                        {col.links.map((link) => (
                          <Link key={link.label} href={link.href} className="mega-item" onClick={() => setActiveMenu(null)}>
                            <span className="w-4 text-center flex-shrink-0 text-sm">{link.icon}</span>
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-2">
            <Link href="/pricing" className="hidden sm:inline-flex btn-outline text-xs px-4 py-2">
              Get a Quote
            </Link>
            <Link href="/contact" className="hidden sm:inline-flex btn-primary text-xs px-4 py-2">
              Book a Call
            </Link>
            {/* Hamburger */}
            <button
              className="lg:hidden flex flex-col gap-[5px] p-2 ml-1 cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-0.5 bg-[#0f1f3d] transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#0f1f3d] transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-[#0f1f3d] transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed top-16 left-0 right-0 bottom-0 bg-white z-40 overflow-y-auto lg:hidden border-t border-[rgba(14,42,100,0.08)]">
          <div className="p-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                {item.single ? (
                  <Link href={item.href}
                    className="flex items-center px-3 py-3 rounded-xl text-sm font-semibold text-[#3d5280] hover:text-[#00b896] hover:bg-[rgba(0,184,150,0.07)] transition-all"
                    onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </Link>
                ) : (
                  <div>
                    <button
                      className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-[#3d5280] hover:text-[#00b896] hover:bg-[rgba(0,184,150,0.07)] transition-all"
                      onClick={() => setOpenMobile(openMobile === item.label ? null : item.label)}>
                      {item.label}
                      <span className={`text-xs transition-transform duration-200 ${openMobile === item.label ? 'rotate-180' : ''}`}>▾</span>
                    </button>
                    {openMobile === item.label && item.cols && (
                      <div className="ml-2 pl-3 border-l border-[rgba(0,184,150,0.20)] mb-2">
                        {item.cols.map((col) => (
                          <div key={col.title} className="mb-3">
                            <p className="text-[0.6rem] font-bold tracking-[2px] uppercase text-[#00b896] px-2 py-1">{col.title}</p>
                            {col.links.map((link) => (
                              <Link key={link.label} href={link.href}
                                className="flex items-center gap-2 px-2 py-2 rounded-lg text-[0.82rem] text-[#3d5280] hover:text-[#00b896] hover:bg-[rgba(0,184,150,0.07)] transition-all"
                                onClick={() => setMobileOpen(false)}>
                                <span className="text-sm">{link.icon}</span>
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
            {/* Mobile CTAs */}
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-[rgba(14,42,100,0.08)]">
              <Link href="/contact" className="btn-primary justify-center" onClick={() => setMobileOpen(false)}>
                📞 Book a Free Consultation
              </Link>
              <Link href="/pricing" className="btn-outline justify-center" onClick={() => setMobileOpen(false)}>
                Get a Quick Quote →
              </Link>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes mmin {
          from { opacity: 0; transform: translateX(-50%) translateY(-8px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </>
  )
}
