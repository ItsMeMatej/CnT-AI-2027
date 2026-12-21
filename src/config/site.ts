/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CnT AI — central site configuration
 * ─────────────────────────────────────────────────────────────────────────────
 *  Business details, contact information, promises, campaigns and seasonal
 *  design switches live here. Change a value, rebuild, done.
 *
 *  Supabase credentials are NOT stored here: they come from environment
 *  variables (see .env.example and README → "Supabase").
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'CnT AI',
  /** Production URL, no trailing slash. Also set `site` in astro.config.mjs. */
  url: 'https://cnt-ai.com',
  defaultOgImage: '/og-image.png',
  themeColor: '#111C32',

  contact: {
    /** The ONLY public business phone number. Used everywhere on the site. */
    phoneDisplay: '+389 70 699 636',
    phoneHref: 'tel:+38970699636',
    email: 'info@cnt-ai.org',
    city: 'Skopje',
    country: 'North Macedonia',
    countryCode: 'MK',
    /** Optional promise shown on the contact page, e.g. 'within one business day'.
     *  Leave empty until it is a commitment you can keep every time. */
    responseTime: '',
  },

  /** Optional: a scheduling link (Calendly, Cal.com…). When set, the contact page offers it. */
  bookingUrl: '',

  /** Social profiles. Empty values are hidden. */
  social: {
    linkedin: '',
    instagram: '',
    facebook: '',
    youtube: '',
  },

  /**
   * Enquiry delivery.
   * Enquiries are saved to Supabase (table `website_enquiries`) when
   * PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_PUBLISHABLE_KEY are set at build time.
   * Without them, the form falls back to opening the visitor's email app with the
   * message prepared — and says so. It never shows a fake "sent" message.
   */
  enquiries: {
    table: 'website_enquiries',
  },

  /** Currency used in the "cost of repetitive work" calculator. */
  calculator: {
    currencySymbol: '€',
    workingWeeksPerYear: 48,
    defaults: { people: 2, hoursPerWeek: 5, hourlyCost: 10 },
  },

  /**
   * HOW WE WORK — the commitments CnT AI has confirmed.
   * Wording lives in src/content/en/pages.ts → promises.
   */
  promises: {
    /** Standard automations ready within this many hours, once scope, access and materials are provided. */
    fastImplementation: { enabled: true, hours: 48 },
    /** The client sees the working product before paying; no approval, no payment. */
    demoBeforePayment: { enabled: true },
    /**
     * Money-back guarantee after payment, tied to the functionality and performance
     * criteria agreed for each project. The general commitment is shown.
     * Specific terms (refund period, exclusions…) stay UNPUBLISHED until confirmed:
     * add them to `conditions` and set `termsPublished: true`.
     */
    moneyBack: {
      enabled: true,
      termsPublished: false,
      conditions: [] as string[],
      termsUrl: '',
    },
  },

  /**
   * LIMITED-TIME CAMPAIGN — New Year offer.
   * Shown in the announcement bar and promotional sections only between startsAt and endsAt.
   * It disappears automatically at endsAt: at build time AND in the visitor's browser,
   * so a page built earlier never shows an expired offer.
   * `details` is intentionally empty: do not publish discounts or conditions that
   * haven't been confirmed. Anything added there is listed under the offer.
   */
  campaign: {
    enabled: true,
    id: 'new-year-2026',
    startsAt: '2026-12-01T00:00:00+01:00',
    /** End of 31 December 2026, Skopje time. */
    endsAt: '2027-01-01T00:00:00+01:00',
    /* The deadline text shown on the site lives in content: pages.campaign.deadline */
    /** The service the offer is attached to (pre-selected in the contact form). */
    service: 'review-automation',
    details: [] as string[],
  },

  /**
   * Seasonal design touches (soft winter light particles, festive accent on the
   * announcement bar). Purely decorative. Turns itself off after `until`,
   * or set enabled: false to remove it immediately.
   */
  seasonal: {
    enabled: true,
    until: '2027-01-07T00:00:00+01:00',
  },

  /** Limited capacity notice. Only enable when it is genuinely true right now.
   *  Never add countdowns or invented "slots left" numbers. */
  capacity: {
    enabled: false,
    message: '',
    nextAvailability: '',
  },

  /**
   * COMPANY TRACK RECORD — figures supplied by CnT AI (homepage + About page).
   * Wording lives in src/content/<lang>/track-record.ts. An empty or null figure is hidden.
   */
  credibility: {
    /** CnT AI's own turnover for last year. NOT profit, NOT clients' revenue.
     *  Add the currency (e.g. '€' or 'MKD') once confirmed; it is shown after the figure. */
    annualTurnover: { value: '500K+', currency: '' },
    /** How many companies CnT AI has worked with. Hidden until the exact number is set. */
    companiesWorkedWith: null as number | null,
    /** Share of review-automation clients who doubled their five-star Google reviews. */
    reviewClientsDoubled: '60%+',
    /** Share of clients who saw an improvement in the area worked on (not a revenue claim). */
    clientsImproved: '100%',
  },

  /** Legal pages. Fill these in from your registration documents; empty fields are omitted. */
  legal: {
    legalEntityName: '',
    registrationNumber: '',
    taxNumber: '',
    registeredAddress: '',
    /** Set to true once a qualified person has reviewed the Privacy Policy and Terms. */
    reviewed: false,
    lastUpdated: '2026-12-17',
  },
} as const;

export type SiteConfig = typeof site;

/** Is the campaign live at this moment? (Used at build time; the browser re-checks.) */
export function isCampaignLive(now = new Date()) {
  const c = site.campaign;
  return c.enabled && now >= new Date(c.startsAt) && now < new Date(c.endsAt);
}

export function isSeasonalLive(now = new Date()) {
  return site.seasonal.enabled && now < new Date(site.seasonal.until);
}

/** Supabase connection details from the environment (publishable key only — never a secret key). */
export const supabaseEnv = {
  url: (import.meta.env.PUBLIC_SUPABASE_URL as string | undefined) ?? '',
  publishableKey: (import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY as string | undefined) ?? '',
};
export const isSupabaseConfigured = Boolean(supabaseEnv.url && supabaseEnv.publishableKey);
