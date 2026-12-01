'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { TranslationDict } from '@/i18n';
import {
  fetchWishes,
  subscribeWishesRealtime,
  type WishSubmission,
} from '@/services/rsvpService';
import { PixelHeart, PixelStar } from '../pixel/PixelSprites';

interface LiveWishToastProps {
  t: TranslationDict;
}

export const LiveWishToast: React.FC<LiveWishToastProps> = ({ t }) => {
  const [wishes, setWishes] = useState<WishSubmission[]>([]);
  const [currentWish, setCurrentWish] = useState<WishSubmission | null>(null);
  const [visible, setVisible] = useState(false);

  const hideTimerRef = useRef<number | null>(null);
  const indexRef = useRef<number>(-1);
  const dismissedRef = useRef<boolean>(false);

  const showToast = (wish: WishSubmission) => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
    }
    setCurrentWish(wish);
    setVisible(true);
    hideTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, 6000);
  };

  useEffect(() => {
    let active = true;

    const load = async () => {
      const res = await fetchWishes();
      if (!active) return;
      if (res.data.length > 0) {
        setWishes(res.data);
      } else {
        setWishes(
          t.wishes.seedWishes.map((s) => ({
            id: s.id,
            sender: s.sender,
            message: s.message,
            relationship: 'family',
            likes_count: 5,
            created_at: '',
            createdAt: s.createdAt,
          }))
        );
      }
    };

    load();

    const unsubscribe = subscribeWishesRealtime((newWish) => {
      if (!active) return;
      setWishes((prev) => [newWish, ...prev.filter((w) => w.id !== newWish.id)]);
      dismissedRef.current = false;
      showToast(newWish);
    });

    return () => {
      active = false;
      unsubscribe();
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [t.wishes.seedWishes]);

  useEffect(() => {
    if (wishes.length === 0) return;

    const initialTimer = window.setTimeout(() => {
      if (!dismissedRef.current && wishes.length > 0) {
        indexRef.current = 0;
        showToast(wishes[0]);
      }
    }, 8000);

    const interval = window.setInterval(() => {
      if (dismissedRef.current || wishes.length === 0) return;
      const nextIdx = (indexRef.current + 1) % wishes.length;
      indexRef.current = nextIdx;
      showToast(wishes[nextIdx]);
    }, 30000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [wishes]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.stopPropagation();
    setVisible(false);
    dismissedRef.current = true;
    window.setTimeout(() => {
      dismissedRef.current = false;
    }, 180000);
  };

  const handleScrollToWishes = () => {
    const el = document.getElementById('wishes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setVisible(false);
  };

  if (!currentWish) return null;

  const relLabel =
    t.wishes.relationships[currentWish.relationship || 'friend'];

  return (
    <aside
      aria-label={t.wishes.liveToastTitle}
      className={`fixed bottom-4 left-3 right-3 sm:left-5 sm:right-auto z-40 max-w-sm mx-auto sm:mx-0 transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none'
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={handleScrollToWishes}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleScrollToWishes();
          }
        }}
        className="pixel-box-rpg bg-[#FFFDF8] p-3.5 cursor-pointer hover:bg-[#FFF8EB] transition-colors"
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#A05B4B]">
            <PixelHeart size={14} />
            <span>{t.wishes.liveToastTitle}</span>
            <span className="text-[#8A6B5C]">· {relLabel}</span>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label={t.wishes.liveToastClose}
            className="inline-flex h-6 w-6 items-center justify-center border border-[#5C3D2E] bg-[#FFF5E4] text-[#3E261B] hover:bg-[#FAD4DF] cursor-pointer shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="text-sm font-extrabold text-[#3E261B] truncate">
          {currentWish.sender}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-[#5C3D2E] line-clamp-2 leading-relaxed">
          “{currentWish.message}”
        </p>

        <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-[#8A6B5C]">
          <span className="inline-flex items-center gap-1 text-[#A05B4B]">
            <PixelStar size={12} />
            {t.wishes.liveToastAction}
          </span>
        </div>
      </div>
    </aside>
  );
};
