/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SOCIAL PROOF — headline results
 * ─────────────────────────────────────────────────────────────────────────────
 *  Case studies and the owners' testimonials live in src/content/case-studies.ts.
 *  This file holds headline results and the shared Video type.
 *  Never add invented, paraphrased or placeholder quotes, names, logos or numbers.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { ServiceSlug } from '../i18n/routes';
import type { CaseId } from './case-studies';

export type Video =
  | { kind: 'youtube'; id: string; poster?: string }
  | { kind: 'vimeo'; id: string; poster?: string }
  | { kind: 'file'; src: string; poster?: string };

/**
 * Headline results: one verified figure shown as a large feature block. Only
 * results that really happened, exactly as measured, with no extra numbers
 * added, and with the client's agreement to reference them.
 */
export interface HighlightResult {
  id: string;
  /** The number itself (used for the one-time count-up animation). */
  value: number;
  /** Shown after the number, e.g. '+'. */
  suffix?: string;
  /* The wording (what it counts, the period, the anonymous client description)
     lives in each language's content: pages.proof.highlights[id]. */
  service: ServiceSlug;
  anonymized: boolean;
  /** The case study this result belongs to, so it is never shown as a separate client. */
  caseId?: CaseId;
  permission: boolean;
}

export const highlightResults: HighlightResult[] = [
  {
    // Powerhouse Gym, Detroit — the same client as the case study (confirmed by CnT AI, 2026-12-18).
    id: 'gym-reviews',
    value: 260,
    suffix: '+',
    service: 'review-automation',
    anonymized: false,
    caseId: 'powerhouse-gym',
    permission: true,
  },
];

export const publishedHighlights = () => highlightResults.filter((r) => r.permission);
