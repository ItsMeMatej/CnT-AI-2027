/**
 * Browser-side enquiry submission to Supabase.
 *
 * Uses ONLY the publishable key (safe to expose). The database decides what is
 * allowed: Row Level Security permits INSERT only, CHECK constraints validate
 * every field, and a trigger rate-limits and rejects duplicates.
 * See supabase/migrations/ (table, RLS, trigger) and scripts/verify-supabase.mjs (live test).
 *
 * This module is loaded on demand (dynamic import) the first time someone submits,
 * so the Supabase client never slows down page loads.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface EnquiryInput {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service_interest?: string;
  message: string;
  source_page?: string;
  campaign?: string;
  /** Site language the enquiry was sent from (en / mk). */
  locale?: string;
}

export type EnquiryResult =
  | { ok: true; duplicate?: boolean }
  | { ok: false; reason: 'not_configured' | 'invalid' | 'rate_limited' | 'network' | 'unknown' };

let client: SupabaseClient | null = null;

function getClient(): SupabaseClient | null {
  const url = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
  const key = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY as string | undefined;
  if (!url || !key) return null;
  client ??= createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}

const clip = (v: string | undefined, max: number) => {
  const s = (v ?? '').trim();
  return s ? s.slice(0, max) : null;
};

export async function submitEnquiry(input: EnquiryInput, table = 'website_enquiries'): Promise<EnquiryResult> {
  const supabase = getClient();
  if (!supabase) return { ok: false, reason: 'not_configured' };

  const row = {
    name: input.name.trim().slice(0, 120),
    email: input.email.trim().slice(0, 254),
    company: clip(input.company, 160),
    phone: clip(input.phone, 40),
    service_interest: clip(input.service_interest, 500),
    message: input.message.trim().slice(0, 5000),
    source_page: clip(input.source_page, 300),
    campaign: clip(input.campaign, 60),
    locale: input.locale === 'en' || input.locale === 'mk' ? input.locale : null,
  };

  try {
    // No .select(): the public role cannot read rows back, by design.
    let { error } = await supabase.from(table).insert(row);
    // If the 'locale' migration hasn't been applied yet, still save the enquiry without it.
    if (error && /locale/i.test(error.message) && (error.code === 'PGRST204' || error.code === '42501' || error.code === '42703')) {
      const { locale: _omit, ...withoutLocale } = row;
      ({ error } = await supabase.from(table).insert(withoutLocale));
    }
    if (!error) return { ok: true };

    const msg = `${error.message} ${error.hint ?? ''}`;
    // The same enquiry was already saved moments ago (e.g. a double click) — it IS stored.
    if (msg.includes('duplicate_enquiry')) return { ok: true, duplicate: true };
    if (msg.includes('rate_limited')) return { ok: false, reason: 'rate_limited' };
    if (error.code === '23514' || error.code === '23502') return { ok: false, reason: 'invalid' };
    // supabase-js reports a failed request (offline, DNS, blocked) as an error, not an exception.
    if (!error.code && /fetch|network|load failed/i.test(error.message)) return { ok: false, reason: 'network' };
    return { ok: false, reason: 'unknown' };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
