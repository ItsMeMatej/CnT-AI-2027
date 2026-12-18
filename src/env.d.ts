/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Supabase project URL, e.g. https://abcd1234.supabase.co */
  readonly PUBLIC_SUPABASE_URL?: string;
  /** Supabase publishable key (sb_publishable_…). Never a secret / service-role key. */
  readonly PUBLIC_SUPABASE_PUBLISHABLE_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
