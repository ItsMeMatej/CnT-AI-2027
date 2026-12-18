/** Helpers that combine case-study data with the current language's copy. */
import { getCase, publishedCaseStudies, type CaseId } from '../content/case-studies';
import { getContent, localizePath, type Locale } from '../i18n';

/**
 * The testimonial (or one excerpt of it) in the page's language.
 * English pages: the owner's exact words. Other languages: the translation, plus the
 * original so it can be shown alongside and marked as translated.
 */
export function caseQuote(caseId: CaseId, locale: Locale, excerpt?: string) {
  const cs = getCase(caseId);
  const tr = getContent(locale).caseStudies.items[caseId].translation;
  const original = excerpt ? cs.testimonial.excerpts[excerpt] : cs.testimonial.original;
  const translatedText = tr ? (excerpt ? tr.excerpts[excerpt] : tr.full) : undefined;
  return {
    text: translatedText ?? original,
    original,
    translated: Boolean(translatedText),
    attribution: (translatedText && tr?.attribution) || cs.testimonial.attribution,
    originalAttribution: cs.testimonial.attribution,
  };
}

export const caseHref = (caseId: CaseId, locale: Locale) => localizePath(`/results/${getCase(caseId).slug}`, locale);

/** Previous / next case study, in the published order (wraps around). */
export function neighbours(caseId: CaseId) {
  const list = publishedCaseStudies();
  const i = list.findIndex((c) => c.id === caseId);
  return {
    prev: list[(i - 1 + list.length) % list.length],
    next: list[(i + 1) % list.length],
  };
}
