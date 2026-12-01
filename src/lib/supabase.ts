import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { BABY_CONFIG } from '@/config/babyConfig';

export type WishRelationship =
  | 'family'
  | 'relative'
  | 'friend'
  | 'colleague'
  | 'other';

export interface WishRecord {
  id: string;
  sender: string;
  message: string;
  relationship: WishRelationship;
  likes_count: number;
  created_at: string;
}

export function getSupabaseConfig(): {
  url: string;
  anonKey: string;
  isConfigured: boolean;
} {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    BABY_CONFIG.backend.supabaseUrl.trim();
  const anonKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    BABY_CONFIG.backend.supabaseAnonKey.trim();

  const isConfigured = Boolean(
    url && anonKey && url.startsWith('https://') && url.includes('supabase.')
  );

  return { url, anonKey, isConfigured };
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  const { url, anonKey, isConfigured } = getSupabaseConfig();
  if (!isConfigured) return null;

  if (!cachedClient) {
    try {
      cachedClient = createClient(url, anonKey);
    } catch (err) {
      console.error('Failed to create Supabase client:', err);
      return null;
    }
  }
  return cachedClient;
}
