# Balenta — Next.js Website (SEO + Nodemailer Update)

AI-Enhanced Accounting website — Next.js 14, TypeScript, Tailwind CSS.
Full SEO optimization + Nodemailer contact form sending to mojito.suraj@gmail.com

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

---

## ✉️ Email Setup (Nodemailer)

### Step 1 — Create .env.local
```bash
cp .env.example .env.local
```

### Step 2 — Fill in SMTP credentials
Edit `.env.local`:
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx    ← Gmail App Password (16 chars)
```

### Step 3 — Get a Gmail App Password
1. Go to your Google Account → Security
2. Enable 2-Step Verification (required)
3. Go to https://myaccount.google.com/apppasswords
4. Create new App Password → select "Mail" + "Other (Custom)" → name it "Balenta"
5. Copy the 16-character password into SMTP_PASS (no spaces)

### How it works
When a visitor submits the contact form:
- ✅ You receive a styled HTML notification at **mojito.suraj@gmail.com**
- ✅ The visitor receives a branded auto-reply confirmation email
- ✅ Loading spinner while sending, error message if it fails

---

## 🔍 SEO Features Added

### Global (app/layout.tsx)
- Full `Metadata` with title template `%s | Balenta`
- OpenGraph tags (og:title, og:description, og:image, og:url)
- Twitter Card tags
- Canonical URLs
- robots meta (index, follow, max-snippet, max-image-preview)
- Organization schema (JSON-LD)
- WebSite schema with SearchAction (JSON-LD)
- viewport + themeColor

### Sitemap (app/sitemap.ts)
- Auto-generated `/sitemap.xml` with all 30+ pages
- Correct priority and changeFrequency per page type
- lastModified dates

### Robots (app/robots.ts)
- Auto-generated `/robots.txt`
- Blocks /api/ and /_next/
- Points to sitemap

### Per-Page SEO (all 30+ pages)
Every page has:
- `title` — keyword-optimized, unique per page
- `description` — 150-160 chars, includes primary keyword
- `keywords` — 3-5 targeted keywords
- `alternates.canonical` — canonical URL
- `openGraph` — title, description, url
- `twitter` — card, title, description

### Structured Data (JSON-LD) on key pages
- Home: ProfessionalService + FAQPage schema
- Bookkeeping: Service schema + FAQPage
- Catch-Up Bookkeeping: Service + FAQ
- Tax: Service + FAQ
- Virtual CFO: Service + FAQ
- Pricing: FAQPage schema
- Contact: ContactPage schema
- About: AboutPage + Organization
- Layout (global): Organization + WebSite

---

## 📁 Project Structure

```
app/
├── layout.tsx          ← Global SEO: OG, Twitter, schemas, sitemap
├── page.tsx            ← Home (server) → HomeClient.tsx (client)
├── HomeClient.tsx      ← Home animations & interactive sections
├── sitemap.ts          ← /sitemap.xml (auto-generated)
├── robots.ts           ← /robots.txt (auto-generated)
├── api/contact/
│   └── route.ts        ← POST handler: Nodemailer → mojito.suraj@gmail.com
├── contact/page.tsx    ← Form with API fetch + loading/error states
└── [all other pages]   ← Full metadata on every page

.env.example            ← Copy to .env.local and fill SMTP vars
```

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🔧 Deploy on Vercel

1. Push to GitHub
2. Import on vercel.com
3. Add Environment Variables in Vercel dashboard:
   - `SMTP_HOST` = smtp.gmail.com
   - `SMTP_PORT` = 587
   - `SMTP_USER` = your-gmail@gmail.com
   - `SMTP_PASS` = your-app-password
