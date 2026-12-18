/**
 * Live check of the production enquiry backend — run it after adding your Supabase
 * credentials and applying the migrations:
 *
 *     npm run verify:supabase
 *
 * Uses ONLY the publishable key, exactly like the website, and checks that:
 *   1. a real enquiry is saved                     (must succeed)
 *   2. sending the same enquiry again is detected  (duplicate protection)
 *   3. an invalid enquiry is rejected              (database validation)
 *   4. the public key can NOT read enquiries       (RLS)
 *   5. the public key can NOT edit enquiries       (RLS / privileges)
 *   6. the public key can NOT delete enquiries     (RLS / privileges)
 *
 * It leaves ONE clearly labelled test row ("Connection test") in website_enquiries.
 * Confirm it in Supabase → Table Editor, then delete it there.
 */
import { existsSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

for (const file of ['.env.local', '.env']) if (existsSync(file)) process.loadEnvFile(file);

const url = process.env.PUBLIC_SUPABASE_URL ?? '';
const key = process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';
const table = 'website_enquiries';

const fail = (msg) => {
  console.error(`\n✗ ${msg}\n`);
  process.exit(1);
};
if (!url || !key) fail('PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_PUBLISHABLE_KEY are not set. Add them to .env.local (see .env.example).');
if (!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url)) console.warn(`! PUBLIC_SUPABASE_URL looks unusual: ${url}`);
if (key.startsWith('sb_secret_')) fail('That is a SECRET key. Use the publishable key (sb_publishable_…). Never put a secret key in a PUBLIC_ variable.');
if (key.startsWith('eyJ')) {
  try {
    const role = JSON.parse(Buffer.from(key.split('.')[1], 'base64url').toString()).role;
    if (role === 'service_role') fail('That is the legacy service_role key. Use the publishable (or legacy anon) key.');
  } catch {
    /* ignore */
  }
}

const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
const stamp = new Date().toISOString();
const testRow = {
  name: 'Connection test',
  email: `connection-test-${Date.now()}@example.com`,
  company: 'CnT AI — automated check',
  service_interest: 'review-automation',
  message: `Automated connection test from scripts/verify-supabase.mjs at ${stamp}. Safe to delete.`,
  source_page: '/__connection-test',
  locale: 'en',
};

let passed = 0;
let failed = 0;
const check = (ok, label, detail = '') => {
  ok ? passed++ : failed++;
  console.log(`${ok ? '✓' : '✗'} ${label}${detail ? ` — ${detail}` : ''}`);
};

console.log(`\nChecking ${url} → ${table}\n`);

// 1. Insert
let { error } = await supabase.from(table).insert(testRow);
if (error && /locale/i.test(error.message)) {
  console.log('! The locale migration is not applied yet (20261218100000_…). Retrying without locale.');
  const { locale: _l, ...rest } = testRow;
  ({ error } = await supabase.from(table).insert(rest));
}
check(!error, 'Test enquiry saved', error ? `${error.code ?? ''} ${error.message}` : '');
if (error) {
  if (/relation .* does not exist|Could not find the table/i.test(error.message))
    console.log('  → The table is missing. Apply the migrations in supabase/migrations/ first (see README → Supabase).');
  if (/Invalid API key|JWT/i.test(error.message)) console.log('  → The key is not valid for this project. Copy the publishable key again.');
  fail('The website cannot save enquiries yet. Fix the error above and run this again.');
}

// 2. Duplicate
({ error } = await supabase.from(table).insert({ ...testRow, locale: undefined }));
check(Boolean(error && /duplicate_enquiry/.test(`${error.message}`)), 'Duplicate submission detected', error ? '' : 'a second identical row was accepted');

// 3. Invalid
({ error } = await supabase.from(table).insert({ ...testRow, email: 'not-an-email', message: 'x' }));
check(Boolean(error), 'Invalid enquiry rejected by the database', error ? error.code ?? '' : 'invalid data was accepted');

// 4. Read
const read = await supabase.from(table).select('id, email').limit(5);
check(Boolean(read.error) || (read.data ?? []).length === 0, 'Public key cannot read enquiries', read.error ? read.error.code ?? 'denied' : `${read.data?.length ?? 0} rows visible`);

// 5. Update
const upd = await supabase.from(table).update({ status: 'won' }).eq('email', testRow.email);
check(Boolean(upd.error), 'Public key cannot edit enquiries', upd.error ? upd.error.code ?? 'denied' : 'update was not refused');

// 6. Delete
const del = await supabase.from(table).delete().eq('email', testRow.email);
check(Boolean(del.error), 'Public key cannot delete enquiries', del.error ? del.error.code ?? 'denied' : 'delete was not refused');

console.log(`\n${passed} passed, ${failed} failed.`);
console.log(`\nNow open Supabase → Table Editor → ${table}: you should see "Connection test" (${testRow.email}).`);
console.log('That confirms the website’s enquiries are being saved. Delete the test row there afterwards.\n');
process.exit(failed ? 1 : 0);
