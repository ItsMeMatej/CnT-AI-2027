/**
 * Localisation entry point.
 *
 * All visible copy lives in src/content/<locale>/, one dictionary per language,
 * each with exactly the same shape (TypeScript enforces it via `Content`).
 * English is the default and lives at the root URLs; Macedonian lives under /mk.
 *
 * To add a language: create src/content/<code>/, add the code to `locales`,
 * register it in `dictionaries`, `htmlLang`, `ogLocale` and `localeLabels`,
 * and add route wrappers under src/pages/<code>/.
 */
import en from '../content/en';
import mk from '../content/mk';

export const defaultLocale = 'en' as const;
export const locales = ['en', 'mk'] as const;
export type Locale = (typeof locales)[number];

export type Content = typeof en;

const dictionaries: Record<Locale, Content> = { en, mk };

export function getContent(locale: Locale = defaultLocale): Content {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

/** HTML lang attribute per locale. */
export const htmlLang: Record<Locale, string> = { en: 'en', mk: 'mk' };
/** Open Graph locale per locale. */
export const ogLocale: Record<Locale, string> = { en: 'en_GB', mk: 'mk_MK' };
/** Labels for the language switcher. */
export const localeLabels: Record<Locale, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  mk: { short: 'МК', name: 'Македонски' },
};

/** Prefix a site path with the locale (default locale has no prefix). Query strings and hashes are kept. */
export function localizePath(path: string, locale: Locale = defaultLocale): string {
  if (locale === defaultLocale) return path;
  if (path === '/' || path.startsWith('/?') || path.startsWith('/#')) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** Split a URL path into its locale and the locale-free route path. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  for (const l of locales) {
    if (l === defaultLocale) continue;
    if (pathname === `/${l}` || pathname === `/${l}/`) return { locale: l, path: '/' };
    if (pathname.startsWith(`/${l}/`)) return { locale: l, path: pathname.slice(l.length + 1) };
  }
  return { locale: defaultLocale, path: pathname };
}
