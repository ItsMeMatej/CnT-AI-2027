import type { APIRoute } from 'astro';
import { sitemapRoutes } from '../i18n/routes';
import { locales, localizePath, htmlLang, defaultLocale } from '../i18n';
import { publishedCaseStudies } from '../content/case-studies';
import { site } from '../config/site';

export const GET: APIRoute = () => {
  const paths = [...sitemapRoutes, ...publishedCaseStudies().map((c) => `/results/${c.slug}`)];
  const urls = paths
    .flatMap((p) =>
      locales.map((l) => {
        const links = locales
          .map((a) => `    <xhtml:link rel="alternate" hreflang="${htmlLang[a]}" href="${site.url}${localizePath(p, a)}"/>`)
          .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${site.url}${localizePath(p, defaultLocale)}"/>`)
          .join('\n');
        return `  <url>\n    <loc>${site.url}${localizePath(p, l)}</loc>\n${links}\n  </url>`;
      }),
    )
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
