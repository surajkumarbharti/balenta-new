import { MetadataRoute } from 'next'

const SITE_URL = 'https://balenta.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL,                                          lastModified: now, changeFrequency: 'weekly',  priority: 1.0  },
    { url: `${SITE_URL}/about`,                               lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/pricing`,                             lastModified: now, changeFrequency: 'weekly',  priority: 0.9  },
    { url: `${SITE_URL}/contact`,                             lastModified: now, changeFrequency: 'monthly', priority: 0.9  },
    { url: `${SITE_URL}/ai`,                                  lastModified: now, changeFrequency: 'monthly', priority: 0.7  },
    { url: `${SITE_URL}/trust`,                               lastModified: now, changeFrequency: 'monthly', priority: 0.7  },
    { url: `${SITE_URL}/integrations`,                        lastModified: now, changeFrequency: 'monthly', priority: 0.7  },
    { url: `${SITE_URL}/resources`,                           lastModified: now, changeFrequency: 'weekly',  priority: 0.7  },

    // Services hub
    { url: `${SITE_URL}/services`,                            lastModified: now, changeFrequency: 'weekly',  priority: 0.9  },

    // Bookkeeping services
    { url: `${SITE_URL}/services/bookkeeping`,                lastModified: now, changeFrequency: 'weekly',  priority: 0.9  },
    { url: `${SITE_URL}/services/bookkeeping/catch-up`,       lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/services/bookkeeping/cleanup`,        lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/services/bookkeeping/month-end-close`,lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/services/bookkeeping/accounts-payable`,  lastModified: now, changeFrequency: 'monthly', priority: 0.7  },
    { url: `${SITE_URL}/services/bookkeeping/accounts-receivable`,lastModified: now, changeFrequency: 'monthly', priority: 0.7 },

    // Tax services
    { url: `${SITE_URL}/services/tax`,                        lastModified: now, changeFrequency: 'monthly', priority: 0.9  },
    { url: `${SITE_URL}/services/tax/sales-tax`,              lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/services/tax/estimated-taxes`,        lastModified: now, changeFrequency: 'monthly', priority: 0.7  },
    { url: `${SITE_URL}/services/tax/irs-notice-help`,        lastModified: now, changeFrequency: 'monthly', priority: 0.7  },

    // Payroll & CFO
    { url: `${SITE_URL}/services/payroll`,                    lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/services/cfo`,                        lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/services/cfo/kpi-dashboards`,         lastModified: now, changeFrequency: 'monthly', priority: 0.7  },
    { url: `${SITE_URL}/services/cfo/cash-flow-forecasting`,  lastModified: now, changeFrequency: 'monthly', priority: 0.7  },

    // Industries
    { url: `${SITE_URL}/industries`,                          lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/industries/agencies`,                 lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/industries/startups`,                 lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/industries/saas`,                     lastModified: now, changeFrequency: 'monthly', priority: 0.8  },
    { url: `${SITE_URL}/industries/ecommerce`,                lastModified: now, changeFrequency: 'monthly', priority: 0.8  },

    // Legal
    { url: `${SITE_URL}/legal/privacy-policy`,                lastModified: now, changeFrequency: 'yearly',  priority: 0.3  },
    { url: `${SITE_URL}/legal/terms-of-service`,              lastModified: now, changeFrequency: 'yearly',  priority: 0.3  },
    { url: `${SITE_URL}/legal/disclaimer`,                    lastModified: now, changeFrequency: 'yearly',  priority: 0.3  },
  ]

  return staticPages
}
