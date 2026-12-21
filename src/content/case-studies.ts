/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CASE STUDIES — real client work (language-neutral data)
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything here really happened and was supplied by CnT AI. Do not add
 *  invented clients, numbers, quotes or images.
 *
 *  • Wording (problem, solution, results, alt text, translations) lives in
 *    src/content/{en,mk}/case-studies.ts.
 *  • The owners' testimonials below are stored EXACTLY as the owners wrote them.
 *    Never edit, shorten or "tidy" them. The English site shows them verbatim;
 *    the Macedonian site shows a translation, marked as such, with the original.
 *
 *  PRIVACY
 *  • anonymized: true → the business is shown ONLY by industry + city and the
 *    owner's first name. Never add its company name, logo, domain or anything
 *    identifying — not in copy, headings, captions, alt text, metadata,
 *    structured data or file names.
 *  • businessName is set only for clients who agreed to be identified.
 *
 *  IMAGES  → see src/assets/case-studies/README.md
 *  Drop a file named after a slot (e.g. real-estate-dashboard.webp — .png/.jpg/
 *  .jpeg/.avif also work) into src/assets/case-studies/. It is picked up,
 *  optimised and given responsive sizes automatically.
 *  Each slot has `reviewed`. While false, the image shows in development with a
 *  "privacy review" badge but is NOT published in production builds. Set it to
 *  true only after checking the image for company names, logos, domains, number
 *  plates, and customers' personal details (names, phone numbers, faces).
 *
 *  VIDEOS → public/videos/case-studies/<file>.mp4 (same review rule), or a
 *  YouTube / Vimeo id.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { ServiceSlug } from '../i18n/routes';

export const caseIds = [
  'real-estate-operations',
  'car-dealership-video',
  'powerhouse-gym',
  'renasanz-salon',
  'real-estate-website',
] as const;
export type CaseId = (typeof caseIds)[number];

export interface MediaSlot {
  /** File name WITHOUT extension, in src/assets/case-studies/. */
  file: string;
  /** Aspect ratio used for the placeholder, and for cropping when `crop` is true. */
  ratio: string;
  /** Crop to `ratio` (thumbnails, stills). Otherwise the image keeps its own shape — best for screenshots. */
  crop?: boolean;
  /** Draw a device frame around the screenshot. */
  device?: 'browser' | 'phone';
  /** Optional slots are only shown when an image is supplied (never as a placeholder on the live site). */
  optional?: boolean;
  /** Checked for identifying details and customers' personal data. Required before it is published. */
  reviewed: boolean;
}

export interface VideoSlot {
  id: string;
  /** Self-hosted file in public/videos/case-studies/ (e.g. 'car-dealership-video-1.mp4'). */
  file?: string;
  youtube?: string;
  vimeo?: string;
  /** Media slot id of the poster frame. */
  poster?: string;
  ratio: string;
  reviewed: boolean;
}

export interface CaseStudyData {
  id: CaseId;
  /** URL: /results/<slug>. Neutral for anonymised clients — never a company name. */
  slug: string;
  anonymized: boolean;
  /** Public business name — ONLY for clients who agreed to be identified. */
  businessName?: string;
  /** Owner's first name. */
  owner: string;
  services: ServiceSlug[];
  /** The owner's testimonial, exactly as written. */
  testimonial: {
    original: string;
    /** Exact excerpts of `original`, shown next to the work they describe. */
    excerpts: Record<string, string>;
    /** Attribution exactly as supplied. */
    attribution: string;
  };
  media: Record<string, MediaSlot>;
  /** Figures read off the 'before' and 'after' Google listing screenshots. When set, the pair is shown as an animated transition. */
  listing?: Record<'before' | 'after', { reviews: number; rating: number }>;
  videos?: VideoSlot[];
  /** Must be true for the case study to appear anywhere. */
  permission: boolean;
}

/** CnT AI's own n8n workflow (workflow automation page + homepage). Text: track-record.ts → workflowShot. */
export const workflowShot: MediaSlot = { file: 'workflow-n8n', ratio: '18/5', device: 'browser', reviewed: true };

export const caseStudies: CaseStudyData[] = [
  // 1 ── Real estate agency, Skopje — Aleksandar (ANONYMISED)
  {
    id: 'real-estate-operations',
    slug: 'real-estate-team-dashboard-ai-chatbot',
    anonymized: true,
    owner: 'Aleksandar',
    services: ['custom-apps', 'ai-chatbots'],
    testimonial: {
      original:
        'Working with him was honestly one of the best decisions we’ve made for our agency. He truly understood our bottlenecks and built a custom solution that exceeded every expectation. In real estate, things move fast and managing daily tasks across a busy team was becoming chaotic, with things getting lost in messages and no clear way to track who was doing what. Having a custom dashboard tailored specifically for our team changed everything. Now I assign tasks directly, each agent logs in to see only their own workload, updates whether a job is in progress or finished, and leaves notes in one place. On top of that, the AI chatbot he built for our website handles endless client questions 24/7 and has brought us a ton of qualified leads we would have otherwise missed. Couldn\'t recommend his work enough.',
      excerpts: {
        dashboard:
          'Having a custom dashboard tailored specifically for our team changed everything. Now I assign tasks directly, each agent logs in to see only their own workload, updates whether a job is in progress or finished, and leaves notes in one place.',
        chatbot:
          'The AI chatbot he built for our website handles endless client questions 24/7 and has brought us a ton of qualified leads we would have otherwise missed.',
      },
      attribution: 'Aleksandar (Skopje)',
    },
    media: {
      // Reviewed 2026-12-22: owner's name blurred in the file.
      dashboard: { file: 'real-estate-dashboard', ratio: '16/10', device: 'browser', reviewed: true },
      // Reviewed 2026-12-22: staff name blurred in the file.
      intake: { file: 'real-estate-client-form', ratio: '16/10', device: 'browser', reviewed: true },
      employee: { file: 'real-estate-employee-view', ratio: '16/10', device: 'browser', optional: true, reviewed: false },
      chatbot: { file: 'real-estate-chatbot', ratio: '4/5', reviewed: false },
    },
    permission: true,
  },

  // 2 ── Car dealership, Skopje — Svetlana (ANONYMISED)
  {
    id: 'car-dealership-video',
    slug: 'car-dealership-ai-video-production',
    anonymized: true,
    owner: 'Svetlana',
    services: ['ai-video'],
    testimonial: {
      original:
        'Working with him completely elevated our video content—the creativity and visual quality of the AI videos are on a whole different level compared to what we had before. He took editing completely off our plate, saving us at least 20 hours every month while helping us reach a much larger audience. Truly impressed by the results and couldn\'t recommend him enough.',
      excerpts: {},
      attribution: 'Svetlana, Skopje',
    },
    media: {
      // Reviewed 2026-12-22: building sign cropped out, shirt logo removed in the file.
      still: { file: 'car-dealership-ai-video', ratio: '3/4', reviewed: true },
      frame1: { file: 'car-dealership-frame-1', ratio: '4/5', crop: true, optional: true, reviewed: false },
      frame2: { file: 'car-dealership-frame-2', ratio: '4/5', crop: true, optional: true, reviewed: false },
      frame3: { file: 'car-dealership-frame-3', ratio: '4/5', crop: true, optional: true, reviewed: false },
    },
    videos: [
      { id: 'video1', file: 'car-dealership-video-1.mp4', poster: 'frame1', ratio: '9/16', reviewed: false },
      { id: 'video2', file: 'car-dealership-video-2.mp4', poster: 'frame2', ratio: '9/16', reviewed: false },
      { id: 'video3', file: 'car-dealership-video-3.mp4', poster: 'frame3', ratio: '9/16', reviewed: false },
    ],
    permission: true,
  },

  // 3 ── Powerhouse Gym, Detroit — Norman (identified with permission)
  {
    id: 'powerhouse-gym',
    slug: 'powerhouse-gym-detroit',
    anonymized: false,
    businessName: 'Powerhouse Gym',
    owner: 'Norman',
    services: ['review-automation'],
    testimonial: {
      original:
        'We went from forty something Google reviews to over 300 5 stars without me or my staff lifting a finger. Best hands off investment we\'ve made for Powerhouse ever — our local ranking shot up and new members mention our reviews every week.',
      excerpts: {},
      attribution: 'Norman, Powerhouse Gym Detroit',
    },
    media: {
      // Same listing in both, cropped to line up exactly (other gyms cropped out).
      before: { file: 'powerhouse-before-reviews', ratio: '814/217', reviewed: true },
      after: { file: 'powerhouse-after-reviews', ratio: '814/217', reviewed: true },
      photo: { file: 'powerhouse-gym-photo', ratio: '16/9', crop: true, optional: true, reviewed: false },
    },
    listing: { before: { reviews: 47, rating: 3.2 }, after: { reviews: 302, rating: 4.0 } },
    permission: true,
  },

  // 4 ── Renasanz Salon, Berlin — Andreas (identified with permission)
  {
    id: 'renasanz-salon',
    slug: 'renasanz-salon-berlin',
    anonymized: false,
    businessName: 'Renasanz Salon',
    owner: 'Andreas',
    services: ['ai-chatbots', 'review-automation'],
    testimonial: {
      original:
        'Working with him has been a massive help for our salon. When you’re busy working with clients all day, it’s impossible to reply to every message right away, and we were losing potential bookings because of it. Now, the AI responds within seconds, answers all client questions, and books appointments automatically while we focus on our work. On top of that, his review strategy took us from 400 to over 600 five-star reviews in about 3 months. Truly reliable, effective work. I can’t recommend him enough.',
      excerpts: {
        chatbot:
          'Now, the AI responds within seconds, answers all client questions, and books appointments automatically while we focus on our work.',
        reviews: 'His review strategy took us from 400 to over 600 five-star reviews in about 3 months.',
      },
      attribution: 'Andreas, Salon Owner (Berlin)',
    },
    media: {
      chatbot: { file: 'renasanz-chatbot', ratio: '9/16', device: 'phone', reviewed: false },
      booking: { file: 'renasanz-booking', ratio: '9/16', device: 'phone', reviewed: false },
      before: { file: 'renasanz-before-reviews', ratio: '3/4', reviewed: false },
      after: { file: 'renasanz-after-reviews', ratio: '3/4', reviewed: false },
      photo: { file: 'renasanz-salon-photo', ratio: '16/9', crop: true, optional: true, reviewed: false },
    },
    permission: true,
  },

  // 5 ── Real estate agency, Skopje — Dejan (ANONYMISED)
  {
    id: 'real-estate-website',
    slug: 'real-estate-website-ai-chatbot',
    anonymized: true,
    owner: 'Dejan',
    services: ['websites', 'ai-chatbots'],
    testimonial: {
      original:
        'Working with him completely transformed how our business shows up online. Our old website felt outdated, and the new modern design he built immediately elevated our brand and gave us much stronger online recognition in Skopje. Even better, the built in AI chatbot answers client questions instantly, books consultations automatically, and brings in a steady flow of new leads every week. Couldn’t be happier with the result and the professionalism from start to finish.',
      excerpts: {
        website:
          'Our old website felt outdated, and the new modern design he built immediately elevated our brand and gave us much stronger online recognition in Skopje.',
        chatbot:
          'The built in AI chatbot answers client questions instantly, books consultations automatically, and brings in a steady flow of new leads every week.',
      },
      attribution: 'Dejan (Skopje)',
    },
    media: {
      desktop: { file: 'real-estate-website-desktop', ratio: '16/10', device: 'browser', reviewed: false },
      mobile: { file: 'real-estate-website-mobile', ratio: '9/19', device: 'phone', reviewed: false },
      old: { file: 'real-estate-website-old', ratio: '16/10', device: 'browser', optional: true, reviewed: false },
      chatbot: { file: 'real-estate-booking-chatbot', ratio: '4/5', reviewed: false },
      booking: { file: 'real-estate-booking-flow', ratio: '16/10', optional: true, reviewed: false },
    },
    permission: true,
  },
];

export const publishedCaseStudies = () => caseStudies.filter((c) => c.permission);
export const getCase = (id: CaseId) => caseStudies.find((c) => c.id === id)!;
export const caseUrl = (c: CaseStudyData) => `/results/${c.slug}`;
/** Case studies that used a given service (for "client work" on service pages). */
export const casesForService = (slug: ServiceSlug) => publishedCaseStudies().filter((c) => c.services.includes(slug));
