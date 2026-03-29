import type { Metadata, Viewport } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Script from 'next/script'

const SITE_URL = 'https://balenta.com'
const SITE_NAME = 'Balenta'
const DEFAULT_TITLE = 'Balenta — AI-Enhanced Accounting for US Businesses'
const DEFAULT_DESC = 'Expert bookkeeping, tax-ready financials, payroll support, and virtual CFO services for US businesses. Powered by AI, reviewed by humans.'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0d1f3c',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: DEFAULT_DESC,
  keywords: [
    'ai accounting firm usa', 'monthly bookkeeping services', 'virtual CFO services usa',
    'tax-ready financials', 'payroll support usa', 'bookkeeping for startups',
    'saas accounting firm', 'ecommerce bookkeeping', 'catch-up bookkeeping service',
    'outsourced accounting usa', 'remote bookkeeping service', 'fractional cfo services',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Accounting & Finance',
  classification: 'Business Services',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      noimageindex: false,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Balenta – AI-Enhanced Accounting for US Businesses',
      type: 'image/png',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@balenta',
    creator: '@balenta',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
    images: [{ url: '/og-image.png', alt: 'Balenta – AI-Enhanced Accounting' }],
  },
  alternates: {
    canonical: SITE_URL,
    languages: { 'en-US': SITE_URL },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    other: [{ rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#00c9a7' }],
  },
  manifest: '/site.webmanifest',
  other: {
    'google-site-verification': 'YOUR_GOOGLE_VERIFICATION_CODE',
    'msvalidate.01': 'YOUR_BING_VERIFICATION_CODE',
  },
}

// ── Organization Schema ───────────────────────────────────────────
const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/logo.png`,
    width: 200,
    height: 60,
  },
  image: `${SITE_URL}/og-image.png`,
  description: DEFAULT_DESC,
  foundingDate: '2024',
  areaServed: {
    '@type': 'Country',
    name: 'United States',
    '@id': 'https://www.wikidata.org/wiki/Q30',
  },
  serviceType: [
    'Bookkeeping Services',
    'Tax-Ready Financials',
    'Payroll Support',
    'Virtual CFO Services',
    'Cash Flow Forecasting',
    'KPI Dashboards',
  ],
  knowsAbout: ['Accounting', 'Bookkeeping', 'Tax', 'Payroll', 'CFO Advisory', 'Financial Reporting'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@balenta.com',
    url: `${SITE_URL}/contact`,
    availableLanguage: 'English',
    areaServed: 'US',
  },
  sameAs: [
    'https://twitter.com/balenta',
    'https://linkedin.com/company/balenta',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Accounting Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Monthly Bookkeeping', url: `${SITE_URL}/services/bookkeeping` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Catch-Up Bookkeeping', url: `${SITE_URL}/services/bookkeeping/catch-up` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tax-Ready Financials', url: `${SITE_URL}/services/tax` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Payroll Support', url: `${SITE_URL}/services/payroll` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Virtual CFO', url: `${SITE_URL}/services/cfo` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'KPI Dashboards', url: `${SITE_URL}/services/cfo/kpi-dashboards` } },
    ],
  },
}

// ── WebSite Schema (enables Google Sitelinks Search Box) ─────────
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description: DEFAULT_DESC,
  publisher: { '@id': `${SITE_URL}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/resources?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
}

// ── BreadcrumbList (global sitewide) ─────────────────────────────
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
    { '@type': 'ListItem', position: 3, name: 'Pricing', item: `${SITE_URL}/pricing` },
    { '@type': 'ListItem', position: 4, name: 'Contact', item: `${SITE_URL}/contact` },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Preconnect to Google Fonts for faster LCP */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Script
          id="schema-org"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([orgSchema, websiteSchema, breadcrumbSchema]) }}
          strategy="beforeInteractive"
        />
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
