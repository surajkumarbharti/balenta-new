// All content sourced from Balenta Full Website Blueprint PDF

export const NAV_ITEMS = [
  {
    label: 'About',
    href: '/about',
    cols: [
      {
        title: 'Company',
        links: [
          { label: 'Our Story', href: '/about', icon: '🏢' },
          { label: 'How It Works', href: '/about', icon: '⚙️' },
          { label: 'Our Philosophy', href: '/about', icon: '💡' },
          { label: 'Contact Us', href: '/contact', icon: '📞' },
        ],
      },
      {
        title: 'Why Balenta',
        links: [
          { label: 'AI Approach', href: '/ai', icon: '🤖' },
          { label: 'Data Security', href: '/trust', icon: '🔒' },
          { label: 'Confidentiality', href: '/trust', icon: '🤫' },
          { label: 'Onboarding', href: '/about', icon: '🚀' },
        ],
      },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    wide: true,
    cols: [
      {
        title: 'Bookkeeping',
        links: [
          { label: 'Monthly Bookkeeping', href: '/services/bookkeeping', icon: '📒' },
          { label: 'Catch-Up Bookkeeping', href: '/services/bookkeeping/catch-up', icon: '🔄' },
          { label: 'Bookkeeping Cleanup', href: '/services/bookkeeping/cleanup', icon: '🧹' },
          { label: 'Month-End Close', href: '/services/bookkeeping/month-end-close', icon: '📅' },
          { label: 'Accounts Payable', href: '/services/bookkeeping/accounts-payable', icon: '💳' },
          { label: 'Accounts Receivable', href: '/services/bookkeeping/accounts-receivable', icon: '📥' },
        ],
      },
      {
        title: 'Tax Support',
        links: [
          { label: 'Tax-Ready Financials', href: '/services/tax', icon: '📋' },
          { label: 'Sales Tax Support', href: '/services/tax/sales-tax', icon: '🏪' },
          { label: 'Estimated Taxes', href: '/services/tax/estimated-taxes', icon: '📊' },
          { label: 'IRS Notice Help', href: '/services/tax/irs-notice-help', icon: '📬' },
        ],
      },
      {
        title: 'Payroll',
        links: [
          { label: 'Payroll Support', href: '/services/payroll', icon: '💰' },
          { label: '1099 Contractors', href: '/services/payroll', icon: '🤝' },
          { label: 'Payroll Reconciliation', href: '/services/payroll', icon: '🗃️' },
          { label: 'Multi-State Payroll', href: '/services/payroll', icon: '🌐' },
        ],
      },
      {
        title: 'CFO & Advisory',
        links: [
          { label: 'Virtual CFO', href: '/services/cfo', icon: '🏦' },
          { label: 'KPI Dashboards', href: '/services/cfo/kpi-dashboards', icon: '📈' },
          { label: 'Cash Flow Forecasting', href: '/services/cfo/cash-flow-forecasting', icon: '🔮' },
          { label: 'Budget & Variance', href: '/services/cfo', icon: '📉' },
          { label: 'Finance Process Design', href: '/services/cfo', icon: '⚙️' },
        ],
      },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    cols: [
      {
        title: 'Digital Business',
        links: [
          { label: 'SaaS Companies', href: '/industries/saas', icon: '💻' },
          { label: 'Startups', href: '/industries/startups', icon: '🚀' },
          { label: 'E-Commerce', href: '/industries/ecommerce', icon: '🛒' },
          { label: 'Shopify Brands', href: '/industries/ecommerce', icon: '🟢' },
        ],
      },
      {
        title: 'Professional Services',
        links: [
          { label: 'Agencies & Consultants', href: '/industries/agencies', icon: '🎯' },
          { label: 'Law Firms', href: '/industries/agencies', icon: '⚖️' },
          { label: 'Healthcare', href: '/industries/agencies', icon: '🩺' },
          { label: 'Real Estate', href: '/industries/agencies', icon: '🏠' },
        ],
      },
    ],
  },
  {
    label: 'Integrations',
    href: '/integrations',
    cols: [
      {
        title: 'Accounting',
        links: [
          { label: 'QuickBooks Online', href: '/integrations', icon: '🟦' },
          { label: 'Xero', href: '/integrations', icon: '🟢' },
          { label: 'FreshBooks', href: '/integrations', icon: '🟡' },
          { label: 'Wave', href: '/integrations', icon: '🔵' },
        ],
      },
      {
        title: 'Payments & Ops',
        links: [
          { label: 'Stripe', href: '/integrations', icon: '💜' },
          { label: 'Shopify', href: '/integrations', icon: '🟢' },
          { label: 'PayPal', href: '/integrations', icon: '🔵' },
          { label: 'Gusto / Rippling', href: '/integrations', icon: '🟠' },
          { label: 'Plaid', href: '/integrations', icon: '🔷' },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    href: '/resources',
    cols: [
      {
        title: 'Learn',
        links: [
          { label: 'Guides', href: '/resources', icon: '📖' },
          { label: 'Glossary', href: '/resources', icon: '📚' },
          { label: 'Blog', href: '/resources', icon: '✍️' },
          { label: 'Webinars', href: '/resources', icon: '🎓' },
        ],
      },
      {
        title: 'Tools',
        links: [
          { label: 'Close Checklist', href: '/resources', icon: '✅' },
          { label: 'Templates', href: '/resources', icon: '📄' },
          { label: 'Pricing Calculator', href: '/pricing', icon: '🧮' },
        ],
      },
    ],
  },
  {
    label: 'Trust',
    href: '/trust',
    cols: [
      {
        title: 'Security',
        links: [
          { label: 'Data Security', href: '/trust', icon: '🔐' },
          { label: 'Confidentiality', href: '/trust', icon: '🤫' },
          { label: 'Access Control', href: '/trust', icon: '🛡️' },
          { label: 'AI Safety', href: '/ai', icon: '🤖' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy Policy', href: '/legal/privacy-policy', icon: '📋' },
          { label: 'Terms of Service', href: '/legal/terms-of-service', icon: '📄' },
          { label: 'Disclaimer', href: '/legal/disclaimer', icon: '⚠️' },
          { label: 'NDA Policy', href: '/trust', icon: '✍️' },
        ],
      },
    ],
  },
  {
    label: 'Pricing',
    href: '/pricing',
    single: true,
  },
  {
    label: 'Contact',
    href: '/contact',
    single: true,
  },
]

export const HOME_SERVICES = [
  { icon: '📒', title: 'Monthly Bookkeeping', desc: 'Reconciliation, month-end close, and financial statements on a predictable cadence.', href: '/services/bookkeeping' },
  { icon: '💰', title: 'Payroll Support', desc: 'Workflow support, contractor tracking, and reporting coordination to reduce payroll errors.', href: '/services/payroll' },
  { icon: '📋', title: 'Tax-Ready Financials', desc: 'Clean documentation and consistent categorization so tax season is calmer.', href: '/services/tax' },
  { icon: '🏦', title: 'Virtual CFO', desc: 'Forecasting, KPIs, and cash-flow planning for growing teams.', href: '/services/cfo' },
  { icon: '🧹', title: 'Bookkeeping Cleanup', desc: 'Fix messy books, remove duplicates, normalize payouts, simplify chart of accounts.', href: '/services/bookkeeping/cleanup' },
  { icon: '📈', title: 'KPI Dashboards', desc: 'Track the metrics that matter. Monthly refresh with insights and next actions.', href: '/services/cfo/kpi-dashboards' },
  { icon: '🔄', title: 'Catch-Up Bookkeeping', desc: 'Get current across 6–24 months of backlog with tax-ready statements.', href: '/services/bookkeeping/catch-up' },
  { icon: '⚙️', title: 'Finance Process Design', desc: 'Standardize manual workflows. Documented steps, review gates, clear ownership.', href: '/services/cfo' },
]

export const STATS = [
  { value: 500, suffix: '+', label: 'Active Clients' },
  { value: 2, prefix: '$', suffix: 'B+', label: 'Processed Annually' },
  { value: 99.8, suffix: '%', label: 'Accuracy Rate', decimal: true },
  { value: 24, suffix: '/7', label: 'Expert Support' },
]

export const HOME_FAQS = [
  { q: 'How fast can we onboard?', a: 'Most clients complete onboarding within 3–7 business days. We handle account connections, chart of accounts setup, and run your first close cycle within the same month.' },
  { q: 'What tools do you support?', a: 'We work with QuickBooks Online, Xero, Stripe, PayPal, Shopify, Gusto, Rippling, Bill.com, Plaid, and more. If you use a different tool, just ask — we likely support it.' },
  { q: 'Do you work with US clients remotely?', a: 'Yes. All services are delivered remotely to US-based clients across all time zones. We support US time zones for communications and calls.' },
  { q: 'How do you handle sensitive financial data?', a: 'Confidentiality-first: least-privilege access, documented workflows, secure document storage, and separation of duties. We sign NDAs on request.' },
  { q: 'What is the month-end close timeline?', a: '7–12 business days after month end, with a clear exception list if any items are pending client response.' },
  { q: 'Can you clean up past months?', a: 'Yes — catch-up bookkeeping for 6–24 months of backlog. Timelines: 4–10 weeks depending on backlog size and data availability.' },
  { q: 'Do you replace a CPA?', a: 'We complement CPAs by maintaining tax-ready books year-round. Tax filing can be coordinated through appropriately licensed professionals.' },
  { q: 'How do you use AI in accounting?', a: 'AI helps with categorization, anomaly detection, and reconciliation. Humans review all AI outputs at structured checkpoints before anything is finalized.' },
]

export const PRICING_PLANS = [
  {
    tier: 'Starter',
    tagline: 'Predictable monthly close for stable businesses.',
    features: [
      'Monthly bookkeeping & reconciliation',
      'Month-end close checklist',
      'P&L + Balance Sheet delivery',
      'QuickBooks or Xero support',
      'Up to 200 transactions/mo',
      'Email support & monthly summary',
    ],
    cta: 'Get a Quote',
    featured: false,
  },
  {
    tier: 'Growth',
    tagline: 'Richer reporting plus payroll and contractor workflows.',
    features: [
      'Everything in Starter',
      'Payroll & 1099 contractor tracking',
      'Stripe/Shopify payout reconciliation',
      'Tax-ready financials year-round',
      'Accounts payable support',
      'Up to 600 transactions/mo',
      'Priority support & dedicated advisor',
    ],
    cta: 'Get a Quote',
    featured: true,
  },
  {
    tier: 'Scale',
    tagline: 'CFO-level reviews, forecasting, and KPI dashboards.',
    features: [
      'Everything in Growth',
      'Virtual CFO monthly review',
      'Cash-flow forecasting & scenarios',
      'KPI dashboard & budget variance',
      'Multi-entity reporting',
      'Unlimited transactions',
      'Dedicated CFO advisor',
    ],
    cta: 'Get a Quote',
    featured: false,
  },
]

export const INDUSTRIES = [
  { icon: '🚀', label: 'Startups', desc: 'Investor-ready books', href: '/industries/startups' },
  { icon: '💻', label: 'SaaS', desc: 'MRR, ARR & metrics', href: '/industries/saas' },
  { icon: '🎯', label: 'Agencies', desc: 'Project profitability', href: '/industries/agencies' },
  { icon: '🛒', label: 'E-Commerce', desc: 'Payout reconciliation', href: '/industries/ecommerce' },
  { icon: '🏗️', label: 'Platforms', desc: 'Multi-entity reporting', href: '/industries/startups' },
  { icon: '⚖️', label: 'Law Firms', desc: 'Trust accounting', href: '/industries/agencies' },
  { icon: '🏠', label: 'Real Estate', desc: 'Property financials', href: '/industries/startups' },
  { icon: '🎨', label: 'Creative Studios', desc: 'Clean creative books', href: '/industries/agencies' },
]

export const INTEGRATIONS_TICKER = [
  '🟦 QuickBooks Online', '🟢 Xero', '💜 Stripe', '🔵 PayPal',
  '🟢 Shopify', '🟠 Gusto', '🔷 Plaid', '🔵 Bill.com',
  '🟡 FreshBooks', '🟠 Rippling', '🟡 Wave', '📦 Amazon',
]

export const TRUST_ITEMS = [
  { icon: '🔐', title: 'Least-Privilege Access', desc: 'We access only what is required. Role-based permissions and documented handoffs at every step.' },
  { icon: '📜', title: 'Documented Workflows', desc: 'Standardized close checklists and review gates reduce errors month over month.' },
  { icon: '🤫', title: 'Purpose-Limited Handling', desc: 'Your data is used only to deliver agreed services — never shared unnecessarily.' },
  { icon: '✍️', title: 'NDA on Request', desc: 'We sign NDAs and support data deletion requests where practical and lawful.' },
  { icon: '🔍', title: 'Separation of Duties', desc: 'Sensitive steps handled with separation of duties to reduce internal risk.' },
  { icon: '🛡️', title: 'AI with Human Control', desc: 'Every AI output has a human review checkpoint before reaching your financials.' },
]

export const WHY_ITEMS = [
  { icon: '⚡', title: 'Automation to Reduce Repetitive Work', desc: 'Speed up close tasks and eliminate manual errors with intelligent categorization and rules-based processing.' },
  { icon: '✓', title: 'Structured Human Review Checkpoints', desc: 'Catch errors early with built-in review processes — AI suggests, humans approve.' },
  { icon: '💬', title: 'Founder-Friendly Communication', desc: 'Clear summaries, predictable timelines, and transparent reporting you can trust.' },
  { icon: '🔒', title: 'Confidentiality-First Handling', desc: 'Least-privilege access, documented workflows, and secure handling of your data.' },
]

export const STEPS = [
  { n: 1, title: 'Onboard in Days', desc: 'Connect accounts, confirm scope, set rules. Link your bank and payment accounts — we handle the rest.' },
  { n: 2, title: 'We Run Monthly Close', desc: 'Reconcile, review, finalize, and report. Automation plus structured human review every cycle.' },
  { n: 3, title: 'Receive & Improve', desc: 'Get your reporting pack plus a prioritized improvement list for continuous optimization.' },
]
