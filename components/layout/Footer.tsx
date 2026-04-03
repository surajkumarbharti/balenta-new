import Link from 'next/link'

const FOOTER_LINKS = {
  Services: [
    ['Monthly Bookkeeping', '/services/bookkeeping'],
    ['Catch-Up Bookkeeping', '/services/bookkeeping/catch-up'],
    ['Tax-Ready Financials', '/services/tax'],
    ['Payroll Support', '/services/payroll'],
    ['Virtual CFO', '/services/cfo'],
    ['KPI Dashboards', '/services/cfo/kpi-dashboards'],
  ],
  Industries: [
    ['SaaS Companies', '/industries/saas'],
    ['Startups', '/industries/startups'],
    ['Agencies', '/industries/agencies'],
    ['E-Commerce', '/industries/ecommerce'],
    ['Shopify Brands', '/industries/ecommerce'],
    ['Law Firms', '/industries/agencies'],
  ],
  Resources: [
    ['Guides', '/resources#guides'],
    ['Glossary', '/resources#glossary'],
    ['Blog', '/resources#blog'],
    ['Templates', '/resources#templates'],
    ['Trust & Security', '/trust'],
    ['Integrations', '/integrations'],
  ],
  Company: [
    ['About Us', '/about'],
    ['Pricing', '/pricing'],
    ['Book a Call', '/contact'],
    ['Privacy Policy', '/legal/privacy-policy'],
    ['Terms of Service', '/legal/terms-of-service'],
    ['Disclaimer', '/legal/disclaimer'],
    ['Sitemap', '/sitemap.xml'],
  ],
}

export default function Footer() {
  return (
    <footer style={{ background: 'rgba(4,10,20,0.97)', borderTop: '1px solid rgba(14,42,100,0.10)' }} className="pt-16 pb-8">
      <div className="container-wide">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="font-['Syne'] text-2xl font-black grad-text">Balenta</Link>
            <p className="text-sm text-[#6b82a8] mt-3 leading-7 max-w-[200px]">
              AI-enhanced accounting for US businesses. Automation for speed, human review for accuracy.
            </p>
            <div className="flex gap-2 mt-5">
              {['𝕏', 'in', 'f', '✉'].map((s) => (
                <div key={s} className="w-8 h-8 border border-[rgba(14,42,100,0.10)] rounded-lg flex items-center justify-center text-sm text-[#6b82a8] hover:border-[#00b896] hover:text-[#00b896] cursor-pointer transition-all duration-200">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h5 className="text-[0.6rem] font-bold tracking-[2px] uppercase text-[#00b896] mb-4">{heading}</h5>
              <ul className="space-y-2">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="text-[0.78rem] text-[#6b82a8] hover:text-[#00b896] transition-colors duration-200">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center border-t border-[rgba(14,42,100,0.10)] pt-6 gap-3">
          <p className="text-xs text-[#6b82a8]">© 2026 Balenta. AI-Enhanced Accounting for US Businesses. All rights reserved.</p>
          <p className="text-xs text-[#6b82a8]">Automation for speed, human review for accuracy, confidentiality-first handling.</p>
        </div>
      </div>
    </footer>
  )
}
