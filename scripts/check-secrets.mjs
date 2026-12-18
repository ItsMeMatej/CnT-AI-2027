/**
 * Fails the build if a Supabase SECRET key ever ends up in the built website.
 * Only the publishable key (sb_publishable_…, or a legacy "anon" JWT) may be public.
 * Checks: sb_secret_ keys, and any JWT whose payload has role "service_role".
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const dist = join(process.cwd(), 'dist');
const textExt = new Set(['.html', '.js', '.mjs', '.css', '.json', '.xml', '.txt', '.map']);
const problems = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (textExt.has(extname(name))) scan(p);
  }
}

function scan(file) {
  const text = readFileSync(file, 'utf8');
  if (/sb_secret_[A-Za-z0-9_-]{8,}/.test(text)) problems.push(`${file}: contains an sb_secret_ key`);
  for (const jwt of text.match(/eyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g) ?? []) {
    try {
      const payload = JSON.parse(Buffer.from(jwt.split('.')[1], 'base64url').toString('utf8'));
      if (payload.role === 'service_role') problems.push(`${file}: contains a service_role JWT`);
    } catch {
      /* not a JWT */
    }
  }
}

const key = process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';
if (key.startsWith('sb_secret_')) problems.push('PUBLIC_SUPABASE_PUBLISHABLE_KEY is set to a SECRET key (sb_secret_…). Use the publishable key.');

walk(dist);
if (problems.length) {
  console.error('\n✗ SECRET KEY EXPOSED — do not deploy this build:\n  ' + problems.join('\n  '));
  console.error('  Replace it with the publishable key, rotate the secret key in Supabase, and rebuild.\n');
  process.exit(1);
}
console.log('✓ No Supabase secret keys in the built site.');
