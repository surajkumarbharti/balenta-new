import { PageHero, CTABand, IndustryCard } from '@/components/ui'
import { INDUSTRIES } from '@/lib/data'
export const metadata = {
  title: 'Industries We Serve | Balenta',
  description: 'Accounting for SaaS, startups, agencies, e-commerce and more. Tailored financial workflows for US businesses.',
  keywords: ['accounting for small business', 'industry accounting services', 'us business bookkeeping'],
  alternates: { canonical: 'https://balenta.com/industries' },
  openGraph: {
    title: 'Industries We Serve | Balenta',
    description: 'Accounting for SaaS, startups, agencies, e-commerce and more. Tailored financial workflows for US businesses.',
    url: 'https://balenta.com/industries',
  },
  twitter: { card: 'summary_large_image', title: 'Industries We Serve | Balenta', description: 'Accounting for SaaS, startups, agencies, e-commerce and more. Tailored financial workflows for US businesses.' },
}
export default function IndustriesPage() {
  return (
    <>
      <PageHero tag="Industries" title="Built for Modern US Businesses"
        subtitle="From startups to scaling platforms — we know your financial landscape and the tools you use."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Industries', href: '/industries' }]} />
      <section className="py-16">
        <div className="container-wide">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {INDUSTRIES.map(ind => <IndustryCard key={ind.label} {...ind} />)}
          </div>
        </div>
      </section>
      <CTABand />
    </>
  )
}
