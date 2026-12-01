'use client';

import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { BABY_CONFIG, type Locale } from '../../config/babyConfig';
import type { TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import {
  BabyCharacter,
  PixelArchway,
  PixelBalloon,
  PixelBird,
  PixelButterfly,
  PixelCake,
  PixelCloud,
  PixelFlower,
  PixelGiftBox,
  PixelHeart,
  PixelPicketFence,
  PixelRabbit,
  PixelRollingHills,
  PixelStar,
  PixelTeddyBear,
} from '../pixel/PixelSprites';

interface Level4CelebrationProps {
  locale: Locale;
  t: TranslationDict;
}

const CONFETTI_PIECES = [
  { left: '4%', color: '#FAD4DF', delay: '0s', size: 8 },
  { left: '11%', color: '#FDE69A', delay: '0.5s', size: 10 },
  { left: '18%', color: '#CFEBF9', delay: '1.1s', size: 8 },
  { left: '26%', color: '#CBEFD8', delay: '0.3s', size: 10 },
  { left: '34%', color: '#DFD5F5', delay: '1.5s', size: 8 },
  { left: '43%', color: '#FAD4DF', delay: '0.8s', size: 10 },
  { left: '52%', color: '#FDE69A', delay: '0.2s', size: 8 },
  { left: '61%', color: '#CFEBF9', delay: '1.3s', size: 10 },
  { left: '70%', color: '#CBEFD8', delay: '0.6s', size: 8 },
  { left: '79%', color: '#FCD5BE', delay: '1.0s', size: 10 },
  { left: '87%', color: '#DFD5F5', delay: '0.4s', size: 8 },
  { left: '94%', color: '#FAD4DF', delay: '1.6s', size: 9 },
];

export const Level4Celebration: React.FC<Level4CelebrationProps> = ({
  locale,
  t,
}) => {
  // Cinematic reveal sequence:
  // 1 = Baby appears in celebration outfit
  // 2 = Pastel balloons float upward
  // 3 = Confetti & glowing stars fill the garden
  // 4 = Official Invitation Card reveal prompt settles in
  const [phase, setPhase] = useState(1);
  const [replaySeed, setReplaySeed] = useState(0);

  useEffect(() => {
    setPhase(1);
    const t1 = window.setTimeout(() => setPhase(2), 320);
    const t2 = window.setTimeout(() => setPhase(3), 760);
    const t3 = window.setTimeout(() => setPhase(4), 1200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [replaySeed]);

  const handleReplayCinematic = () => {
    audioEngine.playSfx('celebrate');
    setReplaySeed((s) => s + 1);
  };

  return (
    <section
      className="relative w-full overflow-hidden border-b-[4px] border-[#5C3D2E] px-4 pt-9 pb-12 sm:pt-14 sm:pb-16 animate-pixel-fade"
      style={{
        // Bright joyful 16-bit pastel party garden bands
        background:
          'linear-gradient(180deg, #C7E7FA 0%, #C7E7FA 40%, #FCEEF4 40%, #FCEEF4 66%, #CBEFD8 66%, #CBEFD8 85%, #AEE0BF 85%, #AEE0BF 100%)',
      }}
    >
      {/* Distant Rolling Meadow Hills & White Picket Fence */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[26%] z-0"
        aria-hidden="true"
      >
        <PixelRollingHills variant="meadow" className="h-16 sm:h-20" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-[21%] z-0 opacity-90"
        aria-hidden="true"
      >
        <PixelPicketFence />
      </div>

      {/* Festive Pixel Bunting Banner along top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 320 20"
          className="h-6 sm:h-8 w-full max-w-5xl pixel-art"
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
        >
          <rect x="0" y="1" width="320" height="2" fill="#5C3D2E" />
          {Array.from({ length: 16 }).map((_, i) => {
            const colors = ['#FAD4DF', '#FDE69A', '#CFEBF9', '#CBEFD8', '#DFD5F5'];
            const fill = colors[i % colors.length];
            const x = i * 20 + 2;
            return (
              <g key={i}>
                <rect x={x} y="3" width="16" height="4" fill={fill} />
                <rect x={x + 2} y="7" width="12" height="4" fill={fill} />
                <rect x={x + 5} y="11" width="6" height="4" fill={fill} />
                <rect x={x + 7} y="15" width="2" height="2" fill="#5C3D2E" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Falling Pixel Confetti (Phase >= 3) */}
      {phase >= 3 && (
        <div
          key={`confetti-${replaySeed}`}
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          aria-hidden="true"
        >
          {CONFETTI_PIECES.map((c, idx) => (
            <div
              key={idx}
              className="absolute top-0 border border-[#5C3D2E]/50 animate-confetti-fall"
              style={{
                left: c.left,
                width: c.size,
                height: c.size,
                backgroundColor: c.color,
                animationDelay: c.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Main Celebration Stage */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="animate-level-title">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#6E4B3A]">
            {t.level4.badge}
          </p>

          <h1
            className={`mt-2.5 text-[#3E261B] text-balance ${
              locale === 'en'
                ? 'font-pixel text-lg sm:text-2xl md:text-3xl leading-relaxed'
                : 'font-pixel-vi text-2xl sm:text-4xl md:text-5xl leading-tight'
            }`}
            style={{ textShadow: '3px 3px 0px #FFFDF8' }}
          >
            {t.level4.headline}
          </h1>

          <p className="mt-2 font-pixel-vi text-xl sm:text-2xl text-[#A05B4B]">
            {BABY_CONFIG.baby.name}
          </p>
          <p className="mt-1 text-sm sm:text-base font-extrabold text-[#5C3D2E]">
            {t.level4.subheadline}
          </p>
        </div>

        {/* Unforgettable Celebration Pixel Garden Diorama */}
        <div className="relative mx-auto mt-6 max-w-4xl pt-8 pb-2">
          {/* Drifting Clouds & Butterflies */}
          <div
            className="pointer-events-none absolute left-2 top-0 animate-float-cloud"
            aria-hidden="true"
          >
            <PixelCloud width={82} tint="white" />
          </div>
          <div
            className="pointer-events-none absolute right-2 top-2 animate-float-cloud-reverse"
            aria-hidden="true"
          >
            <PixelCloud width={76} tint="pink" />
          </div>
          <div
            className="pointer-events-none hidden sm:block absolute left-[24%] top-8 animate-butterfly"
            aria-hidden="true"
          >
            <PixelButterfly size={22} color="#FDE69A" />
          </div>

          {/* Rising Pastel Balloon Bouquets (Phase >= 2) */}
          {phase >= 2 && (
            <div
              key={`balloons-${replaySeed}`}
              className="pointer-events-none absolute inset-x-0 top-0 flex justify-between px-1 sm:px-6"
              aria-hidden="true"
            >
              <div className="flex gap-1.5 sm:gap-2">
                <div className="animate-balloon-rise">
                  <PixelBalloon size={40} color="pink" />
                </div>
                <div
                  className="animate-balloon-rise mt-5"
                  style={{ animationDelay: '0.18s' }}
                >
                  <PixelBalloon size={34} color="yellow" />
                </div>
                <div
                  className="hidden md:block animate-balloon-drift mt-2"
                  style={{ animationDelay: '0.5s' }}
                >
                  <PixelBalloon size={30} color="blue" />
                </div>
              </div>
              <div className="flex gap-1.5 sm:gap-2">
                <div
                  className="hidden md:block animate-balloon-drift mt-3"
                  style={{ animationDelay: '0.9s' }}
                >
                  <PixelBalloon size={30} color="pink" />
                </div>
                <div
                  className="animate-balloon-rise mt-4"
                  style={{ animationDelay: '0.15s' }}
                >
                  <PixelBalloon size={34} color="mint" />
                </div>
                <div
                  className="animate-balloon-rise"
                  style={{ animationDelay: '0.28s' }}
                >
                  <PixelBalloon size={40} color="lavender" />
                </div>
              </div>
            </div>
          )}

          {/* Glowing Stars & Floating Hearts around Archway (Phase >= 3) */}
          {phase >= 3 && (
            <div
              className="pointer-events-none absolute left-1/2 top-6 flex -translate-x-1/2 items-center gap-40 sm:gap-60"
              aria-hidden="true"
            >
              <div className="flex flex-col items-center gap-2">
                <PixelStar size={28} className="animate-twinkle" />
                <PixelHeart size={18} className="animate-heart-rise" />
              </div>
              <div className="flex flex-col items-center gap-2">
                <PixelStar
                  size={28}
                  className="animate-twinkle"
                  variant="soft"
                />
                <PixelHeart
                  size={18}
                  color="#FDE69A"
                  className="animate-heart-rise"
                />
              </div>
            </div>
          )}

          {/* Centerpiece Floral Pixel Archway framing the Baby & 1-Month Cake */}
          <div className="relative z-10 mt-10 flex flex-wrap items-end justify-center gap-3 sm:gap-6">
            {/* Left Cheering Friends + Gift */}
            <div className="flex items-end gap-2">
              <div className="hidden sm:block">
                <PixelFlower
                  size={24}
                  petal="#FAD4DF"
                  className="animate-flower-sway"
                />
              </div>
              <PixelGiftBox size={46} boxColor="#CFEBF9" ribbonColor="#F48CA5" />
              <div className="animate-bob-gentle">
                <PixelRabbit size={48} partyHat />
              </div>
              <div className="hidden sm:block">
                <PixelTeddyBear size={52} />
              </div>
            </div>

            {/* Center: Floral Archway + Baby in Celebration Outfit + Lacy Party Table with 1-Month Cake */}
            <div className="relative flex items-end justify-center gap-3 sm:gap-5 px-4 pt-10">
              {/* Background Floral Archway */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex justify-center"
                aria-hidden="true"
              >
                <PixelArchway className="w-[260px] sm:w-[310px] h-auto" />
              </div>

              {/* Baby in Celebration Outfit */}
              <div className="relative flex flex-col items-center animate-baby-hop">
                <BabyCharacter pose="celebrating" size={134} />
              </div>

              {/* Lacy Pixel Cake Table */}
              <div className="flex flex-col items-center mb-1">
                <PixelCake size={78} className="-mb-1 relative z-10" />
                {/* Cute Pixel Table with Scalloped Cloth */}
                <div
                  className="w-20 border-2 border-[#5C3D2E] bg-[#FFFDF8]"
                  aria-hidden="true"
                >
                  <div className="h-2 bg-[#FAD4DF] border-b border-[#5C3D2E]/40" />
                  <div className="h-4 bg-[#FFF5E4]" />
                </div>
              </div>
            </div>

            {/* Right Cheering Bird + Gift + Swaying Flowers */}
            <div className="flex items-end gap-2">
              <div
                className="animate-bob-gentle"
                style={{ animationDelay: '0.4s' }}
              >
                <PixelBird size={38} flip partyHat />
              </div>
              <PixelGiftBox size={46} boxColor="#FAD4DF" ribbonColor="#F6C94E" />
              <div className="hidden sm:flex items-end gap-1">
                <PixelFlower
                  size={26}
                  petal="#FDE69A"
                  className="animate-flower-sway"
                />
                <PixelFlower
                  size={24}
                  petal="#DFD5F5"
                  className="animate-flower-sway"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Replay Confetti + Scroll Hint */}
        <div
          className={`mt-7 flex flex-col items-center gap-3 transition-opacity duration-500 ${
            phase >= 4 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <button
            type="button"
            onClick={handleReplayCinematic}
            className="inline-flex min-h-[42px] items-center gap-2 border-2 border-[#5C3D2E] bg-[#FFFDF8] px-4 py-2 text-xs sm:text-sm font-extrabold text-[#3E261B] hover:bg-[#FDE69A] transition-colors cursor-pointer whitespace-nowrap shadow-[3px_3px_0px_rgba(92,61,46,0.2)]"
          >
            <Sparkles className="h-4 w-4 text-[#C98A1A]" />
            <span>{t.level4.replayCinematic}</span>
          </button>

          <a
            href="#official-invitation"
            className="text-sm font-extrabold text-[#5C3D2E] underline underline-offset-4 hover:text-[#3E261B]"
          >
            {t.level4.scrollHint}
          </a>
        </div>
      </div>
    </section>
  );
};
