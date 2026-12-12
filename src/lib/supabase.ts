import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Public config only. The anon key is designed to be shipped to browsers;
 * access control MUST be enforced by Supabase Row Level Security, never by
 * hiding a key in the front end. No service-role key is used here.
 */
export const supabase: SupabaseClient | null =
  url && anonKey ? createClient(url, anonKey, { auth: { persistSession: false } }) : null;

export const syncConfigured = Boolean(supabase);

export interface SyncPlanRow {
  share_token: string;
  data: unknown;
  created_by: string;
  updated_at: string;
}

export async function pushPlan(row: SyncPlanRow): Promise<{ ok: boolean; error?: string }> {
  if (!supabase) return { ok: false, error: '云端同步未配置' };
  const { error } = await supabase
    .from('travel_plans')
    .upsert(
      {
        share_token: row.share_token,
        data: row.data,
        created_by: row.created_by,
        updated_at: row.updated_at,
      },
      { onConflict: 'share_token' },
    );
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function pullPlan(token: string): Promise<SyncPlanRow | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('travel_plans')
    .select('share_token, data, created_by, updated_at')
    .eq('share_token', token)
    .maybeSingle();
  if (error || !data) return null;
  return data as unknown as SyncPlanRow;
}

/** SQL to run in the Supabase SQL editor is documented in README.md. */
