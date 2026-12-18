/** Every route on the site, in one place. Used by navigation, the sitemap and the link checker. */

/** Service pages, in priority order: the four primary offers first. */
export const serviceSlugs = [
  'review-automation',
  'ai-chatbots',
  'lead-reactivation',
  'custom-apps',
  'workflow-automation',
  'websites',
  'ai-video',
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/** The four primary offers, in the order they are presented. */
export const primarySlugs: ServiceSlug[] = ['review-automation', 'ai-chatbots', 'lead-reactivation', 'custom-apps'];

export const routes = {
  home: '/',
  services: '/services',
  service: (slug: ServiceSlug) => `/services/${slug}`,
  useCases: '/use-cases',
  whyUs: '/why-us',
  about: '/about',
  results: '/results',
  faq: '/faq',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
} as const;

export function contactWithInterest(interest: string) {
  return `${routes.contact}?interest=${encodeURIComponent(interest)}#enquiry`;
}

/** Contact link for a campaign: pre-selects the service and tags the enquiry with the campaign id. */
export function contactWithOffer(interest: string, offer: string) {
  return `${routes.contact}?interest=${encodeURIComponent(interest)}&offer=${encodeURIComponent(offer)}#enquiry`;
}

/** Static routes for the sitemap (case studies are added from the proof data). */
export const sitemapRoutes: string[] = [
  routes.home,
  routes.services,
  ...serviceSlugs.map((s) => routes.service(s)),
  routes.useCases,
  routes.whyUs,
  routes.about,
  routes.results,
  routes.faq,
  routes.contact,
  routes.privacy,
  routes.terms,
];
