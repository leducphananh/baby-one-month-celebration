'use client';

import React, { useState } from 'react';
import type { Locale } from '../../config/babyConfig';
import type { TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import {
  BabyCharacter,
  PixelCloud,
  PixelCrescentMoon,
  PixelRollingHills,
  PixelStar,
} from '../pixel/PixelSprites';
import { DialogueBox } from '../game/DialogueBox';
import { LevelComplete } from '../game/LevelComplete';

interface Level3StarSkyProps {
  locale: Locale;
  t: TranslationDict;
  collectedIds: string[];
  onCollectStar: (id: string) => void;
  onUnlockCelebration: () => void;
}

const CONSTELLATION_STAR_ID = 'star-lv3-constellation';

// Pixel coordinates (%) forming a heart-shaped constellation around the baby
const HEART_STARS: Array<{ x: number; y: number }> = [
  { x: 50, y: 18 },
  { x: 38, y: 10 },
  { x: 26, y: 16 },
  { x: 20, y: 30 },
  { x: 25, y: 46 },
  { x: 36, y: 60 },
  { x: 50, y: 72 },
  { x: 64, y: 60 },
  { x: 75, y: 46 },
  { x: 80, y: 30 },
  { x: 74, y: 16 },
  { x: 62, y: 10 },
];

export const Level3StarSky: React.FC<Level3StarSkyProps> = ({
  locale,
  t,
  collectedIds,
  onCollectStar,
  onUnlockCelebration,
}) => {
  const alreadyLit = collectedIds.includes(CONSTELLATION_STAR_ID);
  const [constellationLit, setConstellationLit] = useState(alreadyLit);

  const handleLightConstellation = () => {
    audioEngine.playSfx('levelComplete');
    setConstellationLit(true);
    if (!alreadyLit) {
      onCollectStar(CONSTELLATION_STAR_ID);
    }
  };

  return (
    <section
      className="relative flex min-h-[calc(100vh-58px)] w-full flex-col justify-between overflow-hidden px-4 py-6 sm:py-8 text-[#FFFDF5] animate-pixel-fade"
      style={{
        // Deep cozy pastel lavender-indigo stepped night bands
        background:
          'linear-gradient(180deg, #261E47 0%, #261E47 28%, #34295E 28%, #34295E 58%, #453775 58%, #453775 82%, #57468C 82%, #57468C 100%)',
      }}
    >
      {/* Subtle Starlight Dither Pattern */}
      <div
        className="pointer-events-none absolute inset-0 pixel-dither-night"
        aria-hidden="true"
      />

      {/* Multi-Layer Night Sky: Shooting Stars, Glowing Crescent Moon, Twinkling Stars, Twilight Horizon */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Diagonal Pixel Shooting Star */}
        <div className="absolute left-[14%] top-12 animate-shooting-star">
          <div className="flex items-center">
            <div className="h-[2px] w-12 bg-[#FFF3B8]/80" />
            <PixelStar size={14} variant="gold" />
          </div>
        </div>
        <div
          className="hidden sm:block absolute right-[28%] top-20 animate-shooting-star"
          style={{ animationDelay: '3.2s' }}
        >
          <div className="flex items-center">
            <div className="h-[2px] w-10 bg-[#FAD4DF]/75" />
            <PixelStar size={12} variant="white" />
          </div>
        </div>

        {/* Glowing Crescent Moon */}
        <div className="absolute left-5 top-6 sm:left-12 sm:top-8 animate-float-slow">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-24 w-24 rounded-full bg-[#FDE69A]/25 animate-glow-breath" />
            <PixelCrescentMoon size={58} className="relative z-10" />
          </div>
        </div>

        {/* Ambient Starfield */}
        <div className="absolute right-8 top-10 animate-twinkle">
          <PixelStar size={18} variant="soft" />
        </div>
        <div
          className="absolute left-[22%] top-28 animate-twinkle"
          style={{ animationDelay: '0.5s' }}
        >
          <PixelStar size={14} variant="white" />
        </div>
        <div
          className="absolute right-[18%] top-32 animate-twinkle"
          style={{ animationDelay: '1.1s' }}
        >
          <PixelStar size={16} variant="soft" />
        </div>
        <div
          className="absolute left-[10%] bottom-40 animate-twinkle"
          style={{ animationDelay: '0.8s' }}
        >
          <PixelStar size={14} variant="white" />
        </div>
        <div
          className="absolute right-[10%] bottom-44 animate-twinkle"
          style={{ animationDelay: '1.5s' }}
        >
          <PixelStar size={16} variant="soft" />
        </div>

        {/* Drifting Lavender Clouds & Distant Twilight Hills */}
        <div className="absolute left-4 bottom-20 animate-float-cloud opacity-85">
          <PixelCloud width={94} tint="lavender" />
        </div>
        <div className="absolute right-4 bottom-24 animate-float-cloud-reverse opacity-85">
          <PixelCloud width={88} tint="lavender" />
        </div>
        <div className="absolute inset-x-0 bottom-0 opacity-75">
          <PixelRollingHills variant="twilight" className="h-16 sm:h-20" />
        </div>
      </div>

      {/* Header */}
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center animate-level-title">
        <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#DFD5F5]">
          {t.level3.badge}
        </p>
        <h1
          className={`mt-2 text-[#FFF3B8] text-balance ${
            locale === 'en'
              ? 'font-pixel text-xl sm:text-2xl md:text-3xl leading-relaxed'
              : 'font-pixel-vi text-2xl sm:text-4xl'
          }`}
        >
          {t.level3.heading}
        </h1>
      </div>

      {/* Heart Constellation & Baby Sitting on Glowing Cloud */}
      <div className="relative z-10 mx-auto my-4 flex w-full max-w-2xl flex-col items-center">
        <div className="relative h-68 sm:h-76 w-full max-w-md flex items-center justify-center">
          {/* Radiant Starlight Aura when constellation lights up */}
          <div
            className={`pointer-events-none absolute h-52 w-52 rounded-full transition-opacity duration-700 ${
              constellationLit
                ? 'bg-[#FDE69A]/25 opacity-100 animate-glow-breath'
                : 'bg-[#DFD5F5]/10 opacity-40'
            }`}
            aria-hidden="true"
          />

          {/* Constellation Connecting Lines */}
          <svg
            viewBox="0 0 100 84"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <polygon
              points={HEART_STARS.map((s) => `${s.x},${s.y}`).join(' ')}
              fill={constellationLit ? 'rgba(253, 230, 154, 0.08)' : 'none'}
              stroke={constellationLit ? '#FDE69A' : '#8A7AB8'}
              strokeWidth={constellationLit ? '1.3' : '0.7'}
              strokeDasharray="2 2"
              className="transition-all duration-500"
            />
          </svg>

          {/* Heart Constellation Stars */}
          {HEART_STARS.map((star, idx) => (
            <div
              key={idx}
              className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-500 ${
                constellationLit
                  ? 'scale-115 animate-twinkle'
                  : 'scale-75 opacity-60'
              }`}
              style={{
                left: `${star.x}%`,
                top: `${(star.y / 84) * 100}%`,
                animationDelay: `${idx * 0.14}s`,
              }}
              aria-hidden="true"
            >
              <PixelStar
                size={constellationLit ? 22 : 14}
                variant={constellationLit ? 'gold' : 'white'}
              />
            </div>
          ))}

          {/* Baby Sitting Happily on Cloud in Center of Heart */}
          <div className="relative z-10 flex flex-col items-center animate-float-slow">
            <div className="-mb-5">
              <BabyCharacter
                pose={constellationLit ? 'happy' : 'sitting'}
                size={118}
              />
            </div>
            <PixelCloud width={168} tint="lavender" />
          </div>
        </div>
      </div>

      {/* Dialogue OR Star Explosion Level Complete Banner */}
      <div className="relative z-10 mx-auto w-full max-w-2xl space-y-4">
        {!constellationLit ? (
          <>
            <DialogueBox
              lines={t.level3.dialogue}
              speaker={t.dialogue.narrator}
              portraitPose="sitting"
              darkTheme
              onComplete={handleLightConstellation}
              t={t}
            />
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleLightConstellation}
                className="pixel-btn inline-flex min-h-[48px] items-center justify-center bg-[#FDE69A] px-6 py-3 text-sm sm:text-base font-extrabold text-[#3E261B] hover:bg-[#FFF0B8] cursor-pointer whitespace-nowrap"
              >
                {t.level3.gatherButton}
              </button>
            </div>
          </>
        ) : (
          <LevelComplete
            bannerText={t.level3.completeBanner}
            subText={t.level3.completeSub}
            actionLabel={t.level3.unlockButton}
            onAction={() => {
              audioEngine.playSfx('celebrate');
              onUnlockCelebration();
            }}
          />
        )}
      </div>
    </section>
  );
};
