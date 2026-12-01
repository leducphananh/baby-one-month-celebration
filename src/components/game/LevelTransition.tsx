'use client';

import React from 'react';
import { PixelCloud, PixelHeart, PixelStar } from '../pixel/PixelSprites';

interface LevelTransitionProps {
  visible: boolean;
  label: string;
}

export const LevelTransition: React.FC<LevelTransitionProps> = ({
  visible,
  label,
}) => {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF5E4] pixel-dither-light animate-curtain-in px-4"
      aria-live="polite"
    >
      {/* Decorative Pixel Transition Frame */}
      <div className="pixel-box-rpg bg-[#FFFDF8] px-7 py-6 sm:px-10 sm:py-8 text-center animate-level-title max-w-md w-full">
        <div className="mb-4 flex items-center justify-center gap-4">
          <PixelCloud width={58} tint="pink" className="animate-float-cloud" />
          <PixelStar size={34} className="animate-bob-gentle" />
          <PixelCloud
            width={58}
            tint="lavender"
            className="animate-float-cloud-reverse"
          />
        </div>

        <p className="font-pixel-vi text-lg sm:text-xl text-[#3E261B] tracking-wide">
          {label}
        </p>

        <div
          className="mt-3 flex items-center justify-center gap-2"
          aria-hidden="true"
        >
          <PixelStar size={14} variant="soft" className="animate-twinkle" />
          <PixelHeart size={14} />
          <PixelStar
            size={14}
            variant="soft"
            className="animate-twinkle"
          />
        </div>
      </div>
    </div>
  );
};
