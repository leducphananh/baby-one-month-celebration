'use client';

import React from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import { BABY_CONFIG, type Locale } from '../../config/babyConfig';
import { interpolate, type TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import {
  BabyCharacter,
  PixelCloud,
  PixelCrescentMoon,
  PixelHeart,
  PixelParent,
  PixelRollingHills,
  PixelStar,
} from '../pixel/PixelSprites';

interface FinalScreenProps {
  locale: Locale;
  t: TranslationDict;
  onReplayAdventure: () => void;
}

export const FinalScreen: React.FC<FinalScreenProps> = ({
  locale,
  t,
  onReplayAdventure,
}) => {
  return (
    <footer
      className="relative w-full overflow-hidden border-t-[4px] border-[#5C3D2E] px-4 py-14 sm:py-20 text-[#FFFDF5]"
      style={{
        // Warm dreamy twilight night-sky stepped bands
        background:
          'linear-gradient(180deg, #2B224C 0%, #2B224C 34%, #3B2F66 34%, #3B2F66 68%, #4F4080 68%, #4F4080 100%)',
      }}
    >
      {/* Subtle Night Dither */}
      <div
        className="pointer-events-none absolute inset-0 pixel-dither-night"
        aria-hidden="true"
      />

      {/* Moon, Shooting Star, Twinkling Stars & Twilight Horizon */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Gentle Shooting Star */}
        <div className="absolute left-[18%] top-10 animate-shooting-star">
          <div className="flex items-center">
            <div className="h-[2px] w-10 bg-[#FFF3B8]/80" />
            <PixelStar size={14} variant="gold" />
          </div>
        </div>

        {/* Glowing Crescent Moon */}
        <div className="absolute left-6 top-8 sm:left-14 animate-float-slow">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-20 w-20 rounded-full bg-[#FDE69A]/25 animate-glow-breath" />
            <PixelCrescentMoon size={54} className="relative z-10" />
          </div>
        </div>

        <div className="absolute left-[26%] top-14 animate-twinkle">
          <PixelStar size={16} variant="soft" />
        </div>
        <div
          className="absolute right-[24%] top-10 animate-twinkle"
          style={{ animationDelay: '0.7s' }}
        >
          <PixelStar size={20} />
        </div>
        <div
          className="absolute right-8 top-24 animate-twinkle"
          style={{ animationDelay: '1.2s' }}
        >
          <PixelStar size={14} variant="white" />
        </div>

        {/* Distant Twilight Hills */}
        <div className="absolute inset-x-0 bottom-0 opacity-65">
          <PixelRollingHills variant="twilight" className="h-14 sm:h-16" />
        </div>
      </div>

      {/* Center Closing Pixel Diorama: Mom + Sleeping Baby on Glowing Cloud + Dad */}
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="relative mx-auto flex items-end justify-center gap-3 sm:gap-8 pt-6 pb-4">
          {/* Gentle Floating Pixel Hearts */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 flex -translate-x-1/2 gap-16 sm:gap-24"
            aria-hidden="true"
          >
            <div className="animate-heart-rise">
              <PixelHeart size={20} color="#FAD4DF" />
            </div>
            <div
              className="animate-heart-rise"
              style={{ animationDelay: '1.1s' }}
            >
              <PixelHeart size={22} color="#FDE69A" />
            </div>
          </div>

          {/* Mom Pixel Character */}
          <div className="flex flex-col items-center">
            <PixelParent role="mom" size={78} />
          </div>

          {/* Baby Sleeping Peacefully on a Glowing Cloud */}
          <div className="relative flex flex-col items-center animate-float-slow mb-2">
            <div
              className="pointer-events-none absolute top-2 h-24 w-24 rounded-full bg-[#FFF3B8]/20 animate-glow-breath"
              aria-hidden="true"
            />
            <div className="relative z-10 -mb-5">
              <BabyCharacter pose="sleeping" size={114} />
            </div>
            <PixelCloud width={154} tint="lavender" />
          </div>

          {/* Dad Pixel Character */}
          <div className="flex flex-col items-center">
            <PixelParent role="dad" size={78} />
          </div>
        </div>

        {/* Heartfelt Closing Copy */}
        <h2
          className={`mt-6 text-[#FFF3B8] text-balance ${
            locale === 'en'
              ? 'font-pixel text-base sm:text-xl leading-relaxed'
              : 'font-pixel-vi text-2xl sm:text-3xl leading-snug'
          }`}
        >
          {t.finalScreen.headline}
        </h2>

        <p className="mt-3 text-base sm:text-lg font-bold text-[#F3ECFF]">
          {interpolate(t.finalScreen.subheadline, {
            babyName: BABY_CONFIG.baby.shortName,
          })}
        </p>

        <p className="mt-2 text-sm font-bold text-[#FAD4DF]">
          {t.finalScreen.signature}
        </p>

        <p className="mt-1 text-xs font-semibold text-[#C8BBE8]">
          {BABY_CONFIG.baby.parentsNames[locale]}
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onReplayAdventure();
            }}
            className="pixel-btn inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#FDE69A] px-5 py-2.5 text-sm font-extrabold text-[#3E261B] hover:bg-[#FFF0B8] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4 shrink-0" />
            <span>{t.finalScreen.replayButton}</span>
          </button>

          <a
            href="#official-invitation"
            onClick={() => audioEngine.playSfx('click')}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border-2 border-[#FDE69A] bg-[#463A74] px-5 py-2.5 text-sm font-extrabold text-[#FFFDF5] hover:bg-[#57488C] transition-colors whitespace-nowrap"
          >
            <ArrowUp className="h-4 w-4 shrink-0" />
            <span>{t.finalScreen.backToInvite}</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
