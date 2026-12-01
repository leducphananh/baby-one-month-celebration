'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Heart,
  RefreshCw,
} from 'lucide-react';
import { BABY_CONFIG, type Locale } from '@/config/babyConfig';
import { interpolate, type TranslationDict } from '@/i18n';
import type { WishRelationship } from '@/lib/supabase';
import {
  fetchWishes,
  likeWish,
  subscribeWishesRealtime,
  submitWish,
  type WishSubmission,
} from '@/services/rsvpService';
import { audioEngine } from '@/utils/audioEngine';
import {
  PixelGiftBox,
  PixelQRPlaceholder,
  PixelStar,
} from '../pixel/PixelSprites';

interface WishesSectionProps {
  locale: Locale;
  t: TranslationDict;
}

export const WishesSection: React.FC<WishesSectionProps> = ({ locale, t }) => {
  const [sender, setSender] = useState('');
  const [relationship, setRelationship] = useState<WishRelationship>('friend');
  const [wishText, setWishText] = useState('');
  const [wishError, setWishError] = useState<string | null>(null);
  const [wishFeedback, setWishFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [loadingWishes, setLoadingWishes] = useState(true);
  const [savedWishes, setSavedWishes] = useState<WishSubmission[]>([]);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [isRealtimeBackend, setIsRealtimeBackend] = useState(false);

  const [showBankInfo, setShowBankInfo] = useState(false);
  const [copied, setCopied] = useState(false);

  const loadWishes = useCallback(async () => {
    setLoadingWishes(true);
    const res = await fetchWishes();
    setSavedWishes(res.data);
    setIsRealtimeBackend(res.persistedToBackend);
    setLoadingWishes(false);
  }, []);

  useEffect(() => {
    loadWishes();

    const unsubscribe = subscribeWishesRealtime(
      (newWish) => {
        setSavedWishes((prev) =>
          prev.some((w) => w.id === newWish.id) ? prev : [newWish, ...prev]
        );
      },
      (updatedWish) => {
        setSavedWishes((prev) =>
          prev.map((w) =>
            w.id === updatedWish.id ? { ...w, ...updatedWish } : w
          )
        );
      }
    );

    return () => unsubscribe();
  }, [loadWishes]);

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWishError(null);
    setWishFeedback(null);

    if (!sender.trim() || !wishText.trim()) {
      setWishError(t.wishes.wishError);
      return;
    }

    setSubmitting(true);
    const result = await submitWish(sender, wishText, relationship);
    setSubmitting(false);

    if (!result.ok || !result.data) {
      setWishError(
        result.code === 'INVALID_WISH'
          ? t.wishes.wishSpamError
          : t.rsvp.errors.genericError
      );
      return;
    }

    audioEngine.playSfx('heart');
    setSavedWishes((prev) =>
      prev.some((w) => w.id === result.data!.id)
        ? prev
        : [result.data!, ...prev]
    );
    setSender('');
    setWishText('');
    setIsRealtimeBackend(result.persistedToBackend);
    setWishFeedback(
      result.persistedToBackend
        ? t.wishes.wishSuccessBackend
        : t.wishes.wishSuccess
    );
  };

  const handleLike = async (id: string) => {
    if (likedIds[id]) return;
    audioEngine.playSfx('heart');
    setLikedIds((prev) => ({ ...prev, [id]: true }));
    setSavedWishes((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, likes_count: (w.likes_count || 0) + 1 } : w
      )
    );
    await likeWish(id);
  };

  const handleCopyAccount = async () => {
    const clean = BABY_CONFIG.bank.accountNumber.replace(/\s+/g, '');
    try {
      await navigator.clipboard.writeText(clean);
      audioEngine.playSfx('click');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored silently if clipboard blocked
    }
  };

  const formatRelativeTime = (isoString?: string, fallbackLabel?: string) => {
    if (!isoString) return fallbackLabel || t.wishes.justNow;
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return fallbackLabel || t.wishes.justNow;
    const diffMs = Date.now() - date.getTime();
    if (diffMs < 60 * 1000) return t.wishes.justNow;
    const diffMinutes = Math.floor(diffMs / 60000);
    if (diffMinutes < 60) {
      return interpolate(t.wishes.minutesAgo, { n: diffMinutes });
    }
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) {
      return interpolate(t.wishes.hoursAgo, { n: diffHours });
    }
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return t.wishes.yesterday;
    if (diffDays < 7) {
      return interpolate(t.wishes.daysAgo, { n: diffDays });
    }
    return date.toLocaleDateString(locale === 'vi' ? 'vi-VN' : 'en-US');
  };

  const seedWishesFormatted: WishSubmission[] = t.wishes.seedWishes.map(
    (s) => ({
      id: s.id,
      sender: s.sender,
      message: s.message,
      relationship: 'family',
      likes_count: 5,
      created_at: '',
      createdAt: s.createdAt,
    })
  );

  // When connected to Supabase and wishes exist in DB, show DB wishes; otherwise append seed wishes
  const allWishes =
    isRealtimeBackend && savedWishes.length > 0
      ? savedWishes
      : [...savedWishes, ...seedWishesFormatted];

  return (
    <section
      id="wishes"
      className="w-full border-t-[3px] border-[#5C3D2E] bg-[#FFFBF2] px-4 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2
            className={`text-[#3E261B] text-balance ${
              locale === 'en'
                ? 'font-pixel text-lg sm:text-2xl leading-relaxed'
                : 'font-pixel-vi text-2xl sm:text-3xl'
            }`}
          >
            {t.wishes.title}
          </h2>
          <p className="mt-2 max-w-2xl mx-auto text-sm sm:text-base font-semibold text-[#7A5442]">
            {t.wishes.subtitle}
          </p>
        </div>

        {/* Two-column Wish Form + Realtime Guestbook Wall */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          {/* Left: Send a Wish Form */}
          <form
            onSubmit={handleWishSubmit}
            noValidate
            className="pixel-box bg-[#FFFDF8] p-5 sm:p-6 space-y-4"
          >
            <div>
              <label
                htmlFor="wish-sender"
                className="block text-sm font-extrabold text-[#3E261B]"
              >
                {t.wishes.senderLabel}
              </label>
              <input
                id="wish-sender"
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder={t.wishes.senderPlaceholder}
                className="mt-1.5 w-full border-2 border-[#5C3D2E] bg-[#FFFBF2] px-3.5 py-2.5 text-base font-semibold text-[#3E261B] placeholder:text-[#A89184] focus:bg-white focus:outline-2 focus:outline-[#F6C94E]"
              />
            </div>

            <div>
              <label
                htmlFor="wish-relationship"
                className="block text-sm font-extrabold text-[#3E261B]"
              >
                {t.wishes.relationshipLabel}
              </label>
              <select
                id="wish-relationship"
                value={relationship}
                onChange={(e) =>
                  setRelationship(e.target.value as WishRelationship)
                }
                className="mt-1.5 w-full border-2 border-[#5C3D2E] bg-[#FFFBF2] px-3.5 py-2.5 text-base font-semibold text-[#3E261B] focus:bg-white focus:outline-2 focus:outline-[#F6C94E]"
              >
                <option value="family">{t.wishes.relationships.family}</option>
                <option value="relative">
                  {t.wishes.relationships.relative}
                </option>
                <option value="friend">{t.wishes.relationships.friend}</option>
                <option value="colleague">
                  {t.wishes.relationships.colleague}
                </option>
                <option value="other">{t.wishes.relationships.other}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="wish-text"
                className="block text-sm font-extrabold text-[#3E261B]"
              >
                {t.wishes.wishLabel}
              </label>
              <textarea
                id="wish-text"
                rows={4}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder={t.wishes.wishPlaceholder}
                className="mt-1.5 w-full border-2 border-[#5C3D2E] bg-[#FFFBF2] px-3.5 py-2.5 text-base font-semibold text-[#3E261B] placeholder:text-[#A89184] focus:bg-white focus:outline-2 focus:outline-[#F6C94E]"
              />
            </div>

            {wishError && (
              <p
                className="border-2 border-[#B33951] bg-[#FFE7EC] px-3 py-2 text-sm font-bold text-[#8A2237]"
                role="alert"
              >
                {wishError}
              </p>
            )}

            {wishFeedback && (
              <p
                className="border-2 border-[#3B8258] bg-[#EAF8EF] px-3 py-2 text-sm font-bold text-[#255C3C]"
                role="status"
              >
                {wishFeedback}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="pixel-btn inline-flex min-h-[46px] w-full items-center justify-center bg-[#FDE69A] px-5 py-2.5 text-sm sm:text-base font-extrabold text-[#3E261B] hover:bg-[#FFF0B8] disabled:opacity-60 cursor-pointer"
            >
              {submitting ? t.wishes.submittingWish : t.wishes.submitWish}
            </button>
          </form>

          {/* Right: Realtime Guestbook Wall */}
          <div className="pixel-box bg-[#FFF5E4] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 min-w-0">
                <PixelStar size={18} />
                <h3 className="text-base font-extrabold text-[#3E261B] truncate">
                  {t.wishes.wallTitle} ({allWishes.length})
                </h3>
                {isRealtimeBackend && (
                  <span className="text-xs font-extrabold text-[#2E7D4E] whitespace-nowrap">
                    · {t.wishes.realtimeLabel}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playSfx('click');
                  loadWishes();
                }}
                className="inline-flex items-center gap-1 text-xs font-extrabold text-[#7A5442] hover:text-[#3E261B] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>{t.wishes.refreshWishes}</span>
              </button>
            </div>

            {loadingWishes ? (
              <p className="py-10 text-center text-sm font-bold text-[#7A5442]">
                {t.wishes.loadingWishes}
              </p>
            ) : (
              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {allWishes.map((w) => {
                  const isLiked = Boolean(likedIds[w.id]);
                  const relLabel =
                    t.wishes.relationships[w.relationship || 'friend'];
                  return (
                    <article
                      key={w.id}
                      className="border-2 border-[#5C3D2E] bg-[#FFFDF8] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-sm font-extrabold text-[#3E261B] truncate">
                            {w.sender}
                          </h4>
                          <div className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-[#8A6B5C]">
                            <span className="text-[#A05B4B]">{relLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatRelativeTime(w.created_at, w.createdAt)}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleLike(w.id)}
                          title={t.wishes.likeWish}
                          aria-label={t.wishes.likeWish}
                          className={`inline-flex items-center gap-1 border-2 border-[#5C3D2E] px-2 py-1 text-xs font-extrabold transition-colors cursor-pointer shrink-0 ${
                            isLiked
                              ? 'bg-[#FAD4DF] text-[#3E261B]'
                              : 'bg-[#FFF5E4] text-[#7A5442] hover:bg-[#FAD4DF]'
                          }`}
                        >
                          <Heart
                            className={`h-3.5 w-3.5 ${
                              isLiked
                                ? 'fill-[#E05375] text-[#E05375]'
                                : 'text-[#8A6B5C]'
                            }`}
                          />
                          <span className="tabular-nums">
                            {w.likes_count || 0}
                          </span>
                        </button>
                      </div>

                      <p className="mt-2 text-sm font-semibold leading-relaxed text-[#4A2E20] whitespace-pre-line">
                        {w.message}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Soft Minimal Optional Gift & Reveal/Hide Bank Info */}
        <div className="pixel-box mt-8 bg-[#FFFDF8] p-5 sm:p-7 text-center">
          <div className="mx-auto flex max-w-xl flex-col items-center">
            <PixelGiftBox size={48} boxColor="#FAD4DF" ribbonColor="#F6C94E" />
            <h3 className="mt-3 text-lg font-extrabold text-[#3E261B]">
              {t.wishes.giftBoxTitle}
            </h3>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#7A5442]">
              {t.wishes.giftBoxDesc}
            </p>

            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('click');
                setShowBankInfo((prev) => !prev);
              }}
              aria-expanded={showBankInfo}
              className="mt-4 inline-flex min-h-[42px] items-center justify-center gap-2 border-2 border-[#5C3D2E] bg-[#FFF5E4] px-5 py-2 text-sm font-extrabold text-[#3E261B] hover:bg-[#CFEBF9] transition-colors cursor-pointer"
            >
              {showBankInfo ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  <span>{t.wishes.hideBankBtn}</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  <span>{t.wishes.showBankBtn}</span>
                </>
              )}
            </button>
          </div>

          {showBankInfo && (
            <div className="mt-6 grid grid-cols-1 items-center gap-6 border-t-2 border-dashed border-[#DFC4B2] pt-6 sm:grid-cols-2 text-left">
              <div className="space-y-2.5 text-sm">
                <div>
                  <span className="block text-xs font-extrabold text-[#8A6B5C]">
                    {t.wishes.bankLabels.bank}
                  </span>
                  <span className="font-extrabold text-[#3E261B]">
                    {BABY_CONFIG.bank.bankName}
                  </span>
                </div>

                <div>
                  <span className="block text-xs font-extrabold text-[#8A6B5C]">
                    {t.wishes.bankLabels.account}
                  </span>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <span className="font-pixel text-sm text-[#3E261B] tabular-nums">
                      {BABY_CONFIG.bank.accountNumber}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="inline-flex items-center gap-1 border-2 border-[#5C3D2E] bg-[#CBEFD8] px-2.5 py-1 text-xs font-extrabold text-[#3E261B] hover:bg-[#B2E3C4] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{t.wishes.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.wishes.copyAccount}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-extrabold text-[#8A6B5C]">
                    {t.wishes.bankLabels.holder}
                  </span>
                  <span className="font-extrabold text-[#3E261B]">
                    {BABY_CONFIG.bank.accountHolder}
                  </span>
                </div>

                <div>
                  <span className="block text-xs font-extrabold text-[#8A6B5C]">
                    {t.wishes.bankLabels.note}
                  </span>
                  <span className="font-bold text-[#6E4B3A]">
                    {BABY_CONFIG.bank.transferNote}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <div className="border-[3px] border-[#5C3D2E] bg-white p-3">
                  {BABY_CONFIG.bank.qrImageUrl ? (
                    <img
                      src={BABY_CONFIG.bank.qrImageUrl}
                      alt="Bank QR Code"
                      referrerPolicy="no-referrer"
                      className="h-36 w-36 object-contain"
                    />
                  ) : (
                    <PixelQRPlaceholder size={136} />
                  )}
                </div>
                <p className="mt-2 max-w-[220px] text-center text-xs font-semibold text-[#8A6B5C]">
                  {t.wishes.qrCaption}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
