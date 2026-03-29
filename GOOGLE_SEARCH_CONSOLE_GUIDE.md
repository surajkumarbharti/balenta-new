# 🔍 Google Search Console & SEO Setup Guide — Balenta

---

## STEP 1 — Google Search Console Setup

### 1.1 Property Add Karo
1. https://search.google.com/search-console pe jao
2. **"Add Property"** click karo
3. **"URL prefix"** select karo → `https://balenta.com` daalo
4. **"Continue"** click karo

### 1.2 Website Verify Karo (HTML tag method — easiest)
1. "HTML tag" option select karo
2. Yeh code milega:
   ```
   <meta name="google-site-verification" content="XXXXXXXXXXXXXXX" />
   ```
3. Woh `XXXXXXXXXXXXXXX` value copy karo
4. `app/layout.tsx` open karo, line dhundo:
   ```
   'google-site-verification': 'YOUR_GOOGLE_VERIFICATION_CODE',
   ```
5. Replace karo apni actual value se:
   ```
   'google-site-verification': 'XXXXXXXXXXXXXXX',
   ```
6. Website deploy karo → Search Console mein **"Verify"** click karo ✅

---

## STEP 2 — Sitemap Submit Karo

1. Search Console → Left menu → **"Sitemaps"**
2. Textbox mein type karo: `sitemap.xml`
3. **"Submit"** click karo
4. Status `"Success"` aana chahiye ✅

> Tumhara sitemap automatically generate hota hai: `https://balenta.com/sitemap.xml`
> Isme 30+ pages listed hain with correct priority aur changeFrequency.

---

## STEP 3 — Bing Webmaster Tools (bonus traffic)

1. https://www.bing.com/webmasters pe jao
2. **"Import from Google Search Console"** click karo — sab automatically import hoga
3. Bing verification code copy karo
4. `app/layout.tsx` mein update karo:
   ```
   'msvalidate.01': 'YOUR_BING_CODE',
   ```

---

## STEP 4 — Google Analytics 4 Setup

### 4.1 GA4 Property Banao
1. https://analytics.google.com → **"Create Property"**
2. Property name: `Balenta` → Currency: `USD` → Timezone: apna select karo
3. **"Web"** data stream banao → URL: `https://balenta.com`
4. Measurement ID milega: `G-XXXXXXXXXX`

### 4.2 Next.js mein Add Karo
`app/layout.tsx` mein yeh add karo (body ke andar, `</body>` se pehle):

```tsx
{/* Google Analytics */}
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

> `G-XXXXXXXXXX` replace karo apne actual Measurement ID se.

---

## STEP 5 — Core Web Vitals Check Karo

### Free Tools:
| Tool | URL | Kya check karta hai |
|---|---|---|
| PageSpeed Insights | https://pagespeed.web.dev | LCP, FID, CLS scores |
| GTmetrix | https://gtmetrix.com | Full performance report |
| Search Console | Core Web Vitals report | Real user data |

### Target Scores:
- **LCP** (Largest Contentful Paint): < 2.5s ✅
- **FID** (First Input Delay): < 100ms ✅
- **CLS** (Cumulative Layout Shift): < 0.1 ✅

### Already Implemented (next.config.js mein):
- ✅ Image compression (AVIF/WebP)
- ✅ Static asset caching (1 year)
- ✅ Google Fonts preconnect
- ✅ HTTP security headers
- ✅ Trailing slash redirects (duplicate content prevent)

---

## STEP 6 — OG Image Banao (Social Sharing)

`/public/og-image.png` file banao — **1200×630 pixels**:
- Background: `#0d1f3c` (naya navy color)
- Logo: "Balenta" white text
- Tagline: "AI-Enhanced Accounting for US Businesses"
- Teal accent bar at bottom

> Canva ya Figma se easily bana sakte ho.
> Yeh image Facebook, LinkedIn, Twitter par share hone pe dikhti hai.

---

## STEP 7 — Local SEO (Optional but powerful)

### Google Business Profile:
1. https://business.google.com → Profile banao
2. Business name: `Balenta`
3. Category: `Accounting firm` / `Bookkeeping service`
4. Website: `https://balenta.com`
5. Service area: `United States`

---

## STEP 8 — Monthly SEO Checklist

### Har mahine karo:
- [ ] Search Console → Coverage report check karo (koi errors?)
- [ ] Search Console → Performance → Top queries dekho
- [ ] PageSpeed Insights run karo
- [ ] New blog post ya guide publish karo (fresh content = better ranking)
- [ ] Internal links check karo

### Target Keywords jo already optimized hain:
| Keyword | Page |
|---|---|
| `ai accounting firm usa` | Home |
| `monthly bookkeeping services` | /services/bookkeeping |
| `catch up bookkeeping services` | /services/bookkeeping/catch-up |
| `virtual cfo services usa` | /services/cfo |
| `tax ready financials` | /services/tax |
| `bookkeeping for startups` | /industries/startups |
| `saas accounting firm` | /industries/saas |
| `ecommerce bookkeeping` | /industries/ecommerce |
| `accounting for agencies` | /industries/agencies |
| `outsourced bookkeeping usa` | /services/bookkeeping |

---

## Structured Data Already Implemented ✅

| Schema Type | Page | Benefit |
|---|---|---|
| `AccountingService` | Global | Google rich result — service listing |
| `WebSite` + `SearchAction` | Global | Sitelinks search box in Google |
| `BreadcrumbList` | Global | Breadcrumbs in search results |
| `ProfessionalService` | Home | Local/service rich results |
| `FAQPage` | Home, Services | FAQ rich results (extra space in SERP) |
| `Service` | Each service page | Individual service rich results |
| `AboutPage` | /about | Brand knowledge panel |
| `CollectionPage` | /services | Service hub structured data |

---

## Quick Summary — Priority Order

| Priority | Action | Time |
|---|---|---|
| 🔴 HIGH | Google Search Console verify + sitemap submit | 10 min |
| 🔴 HIGH | OG image banao (1200×630px) | 20 min |
| 🟡 MED | Google Analytics 4 add karo | 15 min |
| 🟡 MED | Bing Webmaster Tools | 5 min |
| 🟢 LOW | Google Business Profile | 30 min |
| 🟢 LOW | Monthly content (blog/guides) | Ongoing |
