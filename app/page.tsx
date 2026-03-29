import type { Metadata } from 'next'
import Script from 'next/script'
import HomeClient from './HomeClient'

export const metadata: Metadata = {
  title: 'Balenta | AI-Enhanced Accounting for US Businesses',
  description: 'Bookkeeping, payroll support, and tax-ready financials for US clients. Automation + expert review. Fast onboarding and clear reporting.',
  keywords: ['ai accounting firm usa', 'bookkeeping services usa', 'virtual cfo services', 'tax ready financials', 'monthly bookkeeping small business'],
  alternates: { canonical: 'https://balenta.com' },
  openGraph: {
    title: 'Balenta | AI-Enhanced Accounting for US Businesses',
    description: 'Bookkeeping, payroll support, and tax-ready financials for US clients. Automation + expert review.',
    url: 'https://balenta.com',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Balenta AI Accounting' }],
  },
  twitter: { card: 'summary_large_image', title: 'Balenta | AI Accounting for US Businesses', description: 'Bookkeeping, payroll, tax-ready financials.' },
}

const homeSchema = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService',
  name: 'Balenta', url: 'https://balenta.com',
  description: 'AI-Enhanced Accounting for US Businesses',
  areaServed: { '@type': 'Country', name: 'United States' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Accounting Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Monthly Bookkeeping', url: 'https://balenta.com/services/bookkeeping' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tax-Ready Financials', url: 'https://balenta.com/services/tax' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Payroll Support', url: 'https://balenta.com/services/payroll' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Virtual CFO', url: 'https://balenta.com/services/cfo' } },
    ],
  },
}

const faqSchema = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How fast can we onboard with Balenta?', acceptedAnswer: { '@type': 'Answer', text: 'Most clients complete onboarding within 3–7 business days.' } },
    { '@type': 'Question', name: 'What accounting tools does Balenta support?', acceptedAnswer: { '@type': 'Answer', text: 'QuickBooks Online, Xero, Stripe, PayPal, Shopify, Gusto, Rippling, Bill.com, Plaid, and more.' } },
    { '@type': 'Question', name: 'Does Balenta work with US clients remotely?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. All services are delivered remotely to US-based clients across all time zones.' } },
    { '@type': 'Question', name: 'What is the month-end close timeline?', acceptedAnswer: { '@type': 'Answer', text: '7–12 business days after month end.' } },
    { '@type': 'Question', name: 'Does Balenta replace a CPA?', acceptedAnswer: { '@type': 'Answer', text: 'We complement CPAs by maintaining tax-ready books year-round.' } },
  ],
}

export default function HomePage() {
  return (
    <>
      <Script id="home-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <HomeClient />
    </>
  )
}
