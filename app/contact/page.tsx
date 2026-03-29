import type { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Book a Free Consultation | Balenta',
  description: 'Book a free accounting consultation with Balenta. Get a quick assessment and clear next-step plan for bookkeeping, payroll, or CFO support.',
  keywords: ['book accounting consultation', 'free bookkeeping consultation', 'accounting quote usa'],
  alternates: { canonical: 'https://balenta.com/contact' },
  openGraph: {
    title: 'Book a Free Consultation | Balenta',
    description: 'Book a free accounting consultation. Get a quick assessment and clear next-step plan.',
    url: 'https://balenta.com/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Free Consultation | Balenta',
    description: 'Free accounting consultation for US businesses.',
  },
}

export default function ContactPage() {
  return <ContactClient />
}
