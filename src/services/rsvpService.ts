import { BABY_CONFIG } from '@/config/babyConfig';
import {
  hasLikelySpamContent,
  hasSuspiciousRepetition,
  hasUrlOrContact,
  normalizeSpaces,
} from '@/lib/spam';
import {
  getSupabaseClient,
  getSupabaseConfig,
  type WishRecord,
  type WishRelationship,
} from '@/lib/supabase';

export interface RSVPSubmission {
  guestName: string;
  phone: string;
  attending: boolean;
  guestCount: number;
  message: string;
  website?: string;
  submittedAt: string;
}

export interface WishSubmission {
  id: string;
  sender: string;
  message: string;
  relationship: WishRelationship;
  likes_count: number;
  created_at: string;
  createdAt?: string;
}

export interface SubmissionResult<T> {
  ok: boolean;
  persistedToBackend: boolean;
  mode?: 'google_sheet' | 'supabase' | 'local';
  data?: T;
  error?: string;
  code?: string;
}

const LOCAL_RSVP_KEY = 'pixel_baby_adventure_rsvps';
const LOCAL_WISHES_KEY = 'pixel_baby_adventure_wishes_v2';

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig().isConfigured;
}

function saveLocalRSVP(record: RSVPSubmission): void {
  if (typeof window === 'undefined') return;
  try {
    const existingRaw = window.localStorage.getItem(LOCAL_RSVP_KEY);
    const existing: RSVPSubmission[] = existingRaw
      ? JSON.parse(existingRaw)
      : [];
    existing.unshift(record);
    window.localStorage.setItem(LOCAL_RSVP_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage errors
  }
}

/**
 * RSVP submission service:
 * Calls Next.js `/api/rsvp` (Google Sheets + Supabase backup).
 * Falls back to localStorage preview only if no remote backend is configured.
 */
export async function submitRSVP(
  payload: Omit<RSVPSubmission, 'submittedAt'>
): Promise<SubmissionResult<RSVPSubmission>> {
  const record: RSVPSubmission = {
    ...payload,
    submittedAt: new Date().toISOString(),
  };

  try {
    const res = await fetch('/api/rsvp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const json = (await res.json()) as {
      success?: boolean;
      persistedToBackend?: boolean;
      mode?: 'google_sheet' | 'supabase' | 'local';
      message?: string;
      code?: string;
    };

    if (!res.ok || !json.success) {
      return {
        ok: false,
        persistedToBackend: false,
        error: json.message || `Server error (${res.status})`,
        code: json.code,
      };
    }

    saveLocalRSVP(record);

    return {
      ok: true,
      persistedToBackend: Boolean(json.persistedToBackend),
      mode: json.mode || (json.persistedToBackend ? 'supabase' : 'local'),
      data: record,
    };
  } catch {
    saveLocalRSVP(record);
    return {
      ok: true,
      persistedToBackend: false,
      mode: 'local',
      data: record,
    };
  }
}

// ==================== WISHES & REALTIME GUESTBOOK ====================

export function loadLocalWishes(): WishSubmission[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_WISHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalWishes(list: WishSubmission[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota issues
  }
}

function mapSupabaseWish(row: WishRecord): WishSubmission {
  return {
    id: row.id,
    sender: row.sender,
    message: row.message,
    relationship: row.relationship || 'friend',
    likes_count: row.likes_count || 0,
    created_at: row.created_at,
  };
}

export async function fetchWishes(): Promise<{
  data: WishSubmission[];
  persistedToBackend: boolean;
}> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from(BABY_CONFIG.backend.wishesTable)
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (!error && Array.isArray(data)) {
        return {
          data: (data as WishRecord[]).map(mapSupabaseWish),
          persistedToBackend: true,
        };
      }
    } catch (err) {
      console.warn('Supabase fetch wishes failed, using local fallback:', err);
    }
  }

  return {
    data: loadLocalWishes(),
    persistedToBackend: false,
  };
}

export async function submitWish(
  senderRaw: string,
  messageRaw: string,
  relationship: WishRelationship = 'friend'
): Promise<SubmissionResult<WishSubmission>> {
  const sender = normalizeSpaces(senderRaw);
  const message = normalizeSpaces(messageRaw);

  if (
    !sender ||
    !message ||
    sender.length < 2 ||
    sender.length > 60 ||
    message.length > 300 ||
    hasSuspiciousRepetition(sender) ||
    hasSuspiciousRepetition(message) ||
    hasLikelySpamContent(message) ||
    hasUrlOrContact(message)
  ) {
    return {
      ok: false,
      persistedToBackend: false,
      code: 'INVALID_WISH',
      error: 'Invalid or spammy wish content',
    };
  }

  const nowIso = new Date().toISOString();
  const fallbackWish: WishSubmission = {
    id: `wish-${Date.now()}`,
    sender,
    message,
    relationship,
    likes_count: 0,
    created_at: nowIso,
  };

  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from(BABY_CONFIG.backend.wishesTable)
        .insert([
          {
            sender,
            message,
            relationship,
            likes_count: 0,
          },
        ])
        .select()
        .single();

      if (!error && data) {
        return {
          ok: true,
          persistedToBackend: true,
          mode: 'supabase',
          data: mapSupabaseWish(data as WishRecord),
        };
      }
    } catch (err) {
      console.warn('Supabase submit wish error, falling back to local:', err);
    }
  }

  const existing = loadLocalWishes();
  existing.unshift(fallbackWish);
  saveLocalWishes(existing);

  return {
    ok: true,
    persistedToBackend: false,
    mode: 'local',
    data: fallbackWish,
  };
}

export async function likeWish(id: string): Promise<boolean> {
  const client = getSupabaseClient();
  if (client && !id.startsWith('wish-') && !id.startsWith('seed-')) {
    try {
      const { error: rpcError } = await client.rpc(
        'increment_baby_wish_like',
        { entry_id: id }
      );
      if (!rpcError) return true;

      const { data } = await client
        .from(BABY_CONFIG.backend.wishesTable)
        .select('likes_count')
        .eq('id', id)
        .single();

      if (data) {
        await client
          .from(BABY_CONFIG.backend.wishesTable)
          .update({ likes_count: (data.likes_count || 0) + 1 })
          .eq('id', id);
        return true;
      }
    } catch (err) {
      console.warn('Supabase likeWish error, falling back to local:', err);
    }
  }

  const list = loadLocalWishes();
  const idx = list.findIndex((item) => item.id === id);
  if (idx !== -1) {
    list[idx].likes_count = (list[idx].likes_count || 0) + 1;
    saveLocalWishes(list);
    return true;
  }
  return false;
}

export function subscribeWishesRealtime(
  onInsert?: (wish: WishSubmission) => void,
  onUpdate?: (wish: WishSubmission) => void
): () => void {
  const client = getSupabaseClient();
  if (!client) return () => {};

  try {
    const channelId = `baby-wishes-realtime-${Math.random().toString(36).slice(2, 9)}`;
    const channel = client
      .channel(channelId)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: BABY_CONFIG.backend.wishesTable,
        },
        (payload) => {
          if (payload.new && onInsert) {
            onInsert(mapSupabaseWish(payload.new as WishRecord));
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: BABY_CONFIG.backend.wishesTable,
        },
        (payload) => {
          if (payload.new && onUpdate) {
            onUpdate(mapSupabaseWish(payload.new as WishRecord));
          }
        }
      )
      .subscribe();

    return () => {
      try {
        client.removeChannel(channel);
      } catch {
        // Ignore cleanup errors
      }
    };
  } catch {
    return () => {};
  }
}
