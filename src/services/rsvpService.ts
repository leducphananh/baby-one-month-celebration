import { BABY_CONFIG } from '../config/babyConfig';

export interface RSVPSubmission {
  guestName: string;
  phone: string;
  attending: boolean;
  guestCount: number;
  message: string;
  submittedAt: string;
}

export interface WishSubmission {
  id: string;
  sender: string;
  message: string;
  createdAt: string;
}

export interface SubmissionResult<T> {
  ok: boolean;
  persistedToBackend: boolean;
  data?: T;
  error?: string;
}

const LOCAL_RSVP_KEY = 'pixel_baby_adventure_rsvps';
const LOCAL_WISHES_KEY = 'pixel_baby_adventure_wishes';

export function isSupabaseConfigured(): boolean {
  return Boolean(
    BABY_CONFIG.backend.supabaseUrl && BABY_CONFIG.backend.supabaseAnonKey
  );
}

/**
 * Decoupled RSVP submission service.
 * When Supabase credentials are configured in BABY_CONFIG.backend,
 * submits via Supabase REST API; otherwise stores locally for preview
 * and explicitly reports persistedToBackend: false.
 */
export async function submitRSVP(
  payload: Omit<RSVPSubmission, 'submittedAt'>
): Promise<SubmissionResult<RSVPSubmission>> {
  const record: RSVPSubmission = {
    ...payload,
    submittedAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    try {
      const endpoint = `${BABY_CONFIG.backend.supabaseUrl.replace(/\/$/, '')}/rest/v1/${BABY_CONFIG.backend.rsvpTable}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: BABY_CONFIG.backend.supabaseAnonKey,
          Authorization: `Bearer ${BABY_CONFIG.backend.supabaseAnonKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          guest_name: record.guestName,
          phone: record.phone || null,
          attending: record.attending,
          guest_count: record.attending ? record.guestCount : 0,
          message: record.message || null,
          submitted_at: record.submittedAt,
        }),
      });

      if (!res.ok) {
        return {
          ok: false,
          persistedToBackend: false,
          error: `Backend error (${res.status})`,
        };
      }

      return { ok: true, persistedToBackend: true, data: record };
    } catch {
      return {
        ok: false,
        persistedToBackend: false,
        error: 'Network error while reaching backend',
      };
    }
  }

  // Local preview mode: store in browser localStorage and honestly flag persistedToBackend: false
  try {
    const existingRaw = window.localStorage.getItem(LOCAL_RSVP_KEY);
    const existing: RSVPSubmission[] = existingRaw
      ? JSON.parse(existingRaw)
      : [];
    existing.unshift(record);
    window.localStorage.setItem(LOCAL_RSVP_KEY, JSON.stringify(existing));
  } catch {
    // Even if storage is unavailable, allow graceful preview
  }

  await new Promise((resolve) => window.setTimeout(resolve, 350));
  return { ok: true, persistedToBackend: false, data: record };
}

export function loadLocalWishes(): WishSubmission[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_WISHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitWish(
  sender: string,
  message: string
): Promise<SubmissionResult<WishSubmission>> {
  const wish: WishSubmission = {
    id: `wish-${Date.now()}`,
    sender: sender.trim(),
    message: message.trim(),
    createdAt: new Date().toLocaleDateString('vi-VN'),
  };

  if (isSupabaseConfigured()) {
    try {
      const endpoint = `${BABY_CONFIG.backend.supabaseUrl.replace(/\/$/, '')}/rest/v1/${BABY_CONFIG.backend.wishesTable}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: BABY_CONFIG.backend.supabaseAnonKey,
          Authorization: `Bearer ${BABY_CONFIG.backend.supabaseAnonKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          sender: wish.sender,
          message: wish.message,
          created_at: new Date().toISOString(),
        }),
      });
      if (!res.ok) {
        return {
          ok: false,
          persistedToBackend: false,
          error: `Backend error (${res.status})`,
        };
      }
      return { ok: true, persistedToBackend: true, data: wish };
    } catch {
      return {
        ok: false,
        persistedToBackend: false,
        error: 'Network error while reaching backend',
      };
    }
  }

  try {
    const existing = loadLocalWishes();
    existing.unshift(wish);
    window.localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota issues
  }

  await new Promise((resolve) => window.setTimeout(resolve, 250));
  return { ok: true, persistedToBackend: false, data: wish };
}
