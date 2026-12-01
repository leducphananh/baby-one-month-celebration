import { vi } from './locales/vi';
import { en } from './locales/en';
import type { Locale } from '../config/babyConfig';

export const LOCALE_STORAGE_KEY = 'pixel_baby_adventure_locale';

export const locales = {
  vi,
  en,
} as const;

export type TranslationDict = typeof vi | typeof en;

export function getSavedLocale(): Locale {
  if (typeof window === 'undefined') return 'vi';
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored === 'vi' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage errors in restricted iframes
  }
  return 'vi';
}

export function saveLocale(locale: Locale): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors
  }
}

export function interpolate(
  template: string,
  params: Record<string, string | number>
): string {
  return Object.entries(params).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template
  );
}
