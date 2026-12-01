'use client';

import React from 'react';
import { PixelHeart, PixelStar } from '../pixel/PixelSprites';

interface LevelCompleteProps {
  bannerText: string;
  subText: string;
  actionLabel: string;
  onAction: () => void;
}

const BURST_PARTICLES = [
  { x: '-105px', y: '-68px', delay: '0s', size: 22, kind: 'star' as const },
  { x: '110px', y: '-62px', delay: '0.07s', size: 22, kind: 'star' as const },
  { x: '-125px', y: '8px', delay: '0.12s', size: 18, kind: 'heart' as const },
  { x: '128px', y: '14px', delay: '0.15s', size: 18, kind: 'heart' as const },
  { x: '-72px', y: '72px', delay: '0.05s', size: 18, kind: 'star' as const },
  { x: '76px', y: '68px', delay: '0.14s', size: 18, kind: 'star' as const },
  { x: '0px', y: '-96px', delay: '0.02s', size: 26, kind: 'star' as const },
  { x: '-45px', y: '-82px', delay: '0.1s', size: 16, kind: 'heart' as const },
  { x: '48px', y: '-80px', delay: '0.11s', size: 16, kind: 'heart' as const },
];

export const LevelComplete: React.FC<LevelCompleteProps> = ({
  bannerText,
  subText,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="relative mx-auto flex max-w-lg flex-col items-center text-center animate-card-unfurl">
      {/* Star & Heart Explosion Particles */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        {BURST_PARTICLES.map((p, idx) => (
          <div
            key={idx}
            className="absolute animate-star-burst"
            style={
              {
                '--burst-x': p.x,
                '--burst-y': p.y,
                animationDelay: p.delay,
              } as React.CSSProperties
            }
          >
            {p.kind === 'star' ? (
              <PixelStar size={p.size} />
            ) : (
              <PixelHeart size={p.size} color="#FAD4DF" />
            )}
          </div>
        ))}
      </div>

      <div className="pixel-box-rpg-night relative z-10 w-full bg-[#362C63] px-6 py-6 sm:px-8 sm:py-7">
        <div className="mb-3 flex items-center justify-center gap-3">
          <PixelStar size={24} className="animate-twinkle" />
          <PixelStar size={34} className="animate-bob-gentle" />
          <PixelStar size={24} className="animate-twinkle" />
        </div>

        <h2 className="font-pixel-vi text-xl sm:text-2xl text-[#FFF3B8] leading-snug text-balance">
          {bannerText}
        </h2>
        <p className="mt-2 font-pixel text-xs sm:text-sm text-[#FAD4DF] tracking-wider">
          {subText}
        </p>

        <button
          type="button"
          onClick={onAction}
          className="pixel-btn mt-6 inline-flex min-h-[48px] items-center justify-center bg-[#FDE69A] px-6 py-3 text-sm sm:text-base font-extrabold text-[#3E261B] hover:bg-[#FFF0B8] cursor-pointer whitespace-nowrap"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
};
