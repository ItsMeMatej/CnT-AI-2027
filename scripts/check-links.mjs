// Post-build checks on dist/: broken internal links and anchors, one <h1> per page,
// unique titles and meta descriptions. Exits with code 1 on any problem.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = 'dist';
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) pages.push(p);
  }
};
walk(DIST);

const routeOf = (file) => {
  const rel = relative(DIST, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/\/index\.html$/, '').replace(/\.html$/, '');
};
const idsByRoute = new Map();
const htmlByRoute = new Map();
for (const f of pages) {
  const html = readFileSync(f, 'utf8');
  const route = routeOf(f);
  htmlByRoute.set(route, html);
  idsByRoute.set(route, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

const exists = (path) => {
  const clean = decodeURIComponent(path.split('?')[0]);
  if (clean === '/' || clean === '') return true;
  const p = join(DIST, clean);
  return (existsSync(p) && statSync(p).isFile()) || existsSync(join(p, 'index.html')) || existsSync(p + '.html');
};

const problems = [];
const titles = new Map();
const descs = new Map();
for (const [route, html] of htmlByRoute) {
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1 && route !== '/404') problems.push(`${route}: ${h1} <h1> elements`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) problems.push(`${route}: missing <title>`);
  if (!desc) problems.push(`${route}: missing meta description`);
  if (title) titles.set(title, [...(titles.get(title) || []), route]);
  if (desc) descs.set(desc, [...(descs.get(desc) || []), route]);

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1].replaceAll('&amp;', '&');
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url)) continue;
    if (url.startsWith('#')) {
      const id = url.slice(1);
      if (id && !idsByRoute.get(route)?.has(id)) problems.push(`${route}: missing anchor ${url}`);
      continue;
    }
    if (!url.startsWith('/')) continue;
    const [pathPart, hash] = url.split('#');
    const path = pathPart.split('?')[0];
    if (!exists(path)) {
      problems.push(`${route}: broken link ${url}`);
      continue;
    }
    if (hash) {
      const target = path.replace(/\/$/, '') || '/';
      if (!idsByRoute.get(target)?.has(hash)) problems.push(`${route}: missing anchor ${url}`);
    }
  }
}
for (const [t, r] of titles) if (r.length > 1) problems.push(`duplicate title "${t}" on ${r.join(', ')}`);
for (const [d, r] of descs) if (r.length > 1) problems.push(`duplicate description on ${r.join(', ')}`);

if (problems.length) {
  console.error(`\n✗ ${problems.length} problem(s) found:\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`✓ ${pages.length} pages checked: all internal links and anchors resolve, one <h1> each, unique titles and descriptions.`);
