import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase is initialised lazily, on the enquiry submit path.
 *
 * Creating the client at module scope used to throw "supabaseUrl is required."
 * during import whenever VITE_SUPABASE_URL was missing, which blanked the whole
 * site before React could render. Nothing here runs until `getSupabaseClient()`
 * is called, so a missing or invalid configuration can now degrade gracefully.
 */

export type SupabaseConfigError =
  | 'missing-url'
  | 'missing-key'
  | 'invalid-url'
  | 'invalid-key'
  | 'initialisation-failed';

export type SupabaseClientResult =
  | { client: SupabaseClient; error: null }
  | { client: null; error: SupabaseConfigError };

let cachedClient: SupabaseClient | null = null;
let cachedSignature = '';

function readConfig() {
  const url = (import.meta.env.VITE_SUPABASE_URL ?? '').trim();
  const key = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();
  return { url, key };
}

/** True only when both variables are present and the URL looks usable. */
export function isSupabaseConfigured(): boolean {
  return getSupabaseClient().client !== null;
}

/**
 * Returns a memoised Supabase client, or a typed error describing why the
 * configuration cannot be used. Never throws.
 */
export function getSupabaseClient(): SupabaseClientResult {
  const { url, key } = readConfig();

  if (!url) return { client: null, error: 'missing-url' };
  if (!key) return { client: null, error: 'missing-key' };

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { client: null, error: 'invalid-url' };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { client: null, error: 'invalid-url' };
  }

  // Publishable (sb_publishable_…) and legacy anon JWTs are both well over 30 chars.
  if (key.length < 30) return { client: null, error: 'invalid-key' };

  const signature = `${url}::${key}`;
  if (cachedClient && cachedSignature === signature) {
    return { client: cachedClient, error: null };
  }

  try {
    cachedClient = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
    cachedSignature = signature;
    return { client: cachedClient, error: null };
  } catch {
    cachedClient = null;
    cachedSignature = '';
    return { client: null, error: 'initialisation-failed' };
  }
}

export type EnquiryInsert = {
  name: string;
  email: string;
  phone: string;
  event_type: string;
  event_date: string | null;
  guests: string | null;
  message: string;
};
