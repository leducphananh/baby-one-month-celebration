'use client';

import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  BABY_CONFIG,
  type Locale,
  type NurseryMemoryConfig,
} from '../../config/babyConfig';
import { interpolate, type TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import {
  BabyCharacter,
  PixelBabyToy,
  PixelCloud,
  PixelCrib,
  PixelHeart,
  PixelMilkBottle,
  PixelMoonLamp,
  PixelStar,
  PixelStarMobile,
  PixelTeddyBear,
} from '../pixel/PixelSprites';
import { CollectibleStar } from '../game/CollectibleStar';
import { DialogueBox } from '../game/DialogueBox';

interface Level2NurseryProps {
  locale: Locale;
  t: TranslationDict;
  collectedIds: string[];
  onCollectStar: (id: string) => void;
  onNextLevel: () => void;
}

const BONUS_WINDOW_STAR = 'star-lv2-window';

export const Level2Nursery: React.FC<Level2NurseryProps> = ({
  locale,
  t,
  collectedIds,
  onCollectStar,
  onNextLevel,
}) => {
  const [activeMemory, setActiveMemory] = useState<NurseryMemoryConfig | null>(
    null
  );
  const [recentPopupId, setRecentPopupId] = useState<string | null>(null);

  const discoveredCount = BABY_CONFIG.nurseryMemories.filter((m) =>
    collectedIds.includes(`memory-${m.id}`)
  ).length;
  const bonusStarCollected = collectedIds.includes(BONUS_WINDOW_STAR);

  const handleInspectObject = (item: NurseryMemoryConfig) => {
    const starId = `memory-${item.id}`;
    const alreadyCollected = collectedIds.includes(starId);

    if (!alreadyCollected) {
      audioEngine.playSfx('star');
      onCollectStar(starId);
      setRecentPopupId(item.id);
      window.setTimeout(() => {
        setRecentPopupId((curr) => (curr === item.id ? null : curr));
      }, 1300);
    } else {
      audioEngine.playSfx('heart');
    }

    setActiveMemory(item);
  };

  const renderObjectSprite = (id: NurseryMemoryConfig['id']) => {
    switch (id) {
      case 'teddy':
        return <PixelTeddyBear size={56} />;
      case 'bottle':
        return <PixelMilkBottle size={52} />;
      case 'toy':
        return <PixelBabyToy size={56} />;
    }
  };

  return (
    <section
      className="relative flex min-h-[calc(100vh-58px)] w-full flex-col justify-between overflow-hidden px-4 py-6 sm:py-8 animate-pixel-fade"
      style={{
        background:
          'linear-gradient(180deg, #FFF5E4 0%, #FFF5E4 62%, #FCE6D8 62%, #FCE6D8 100%)',
      }}
    >
      {/* Header */}
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center animate-level-title">
        <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#7A5442]">
          {t.level2.badge}
        </p>
        <h1
          className={`mt-2 text-[#3E261B] text-balance ${
            locale === 'en'
              ? 'font-pixel text-xl sm:text-2xl md:text-3xl leading-relaxed'
              : 'font-pixel-vi text-2xl sm:text-4xl'
          }`}
          style={{ textShadow: '3px 3px 0px #FFFDF8' }}
        >
          {t.level2.heading}
        </h1>
        <p className="mt-1 text-sm sm:text-base font-extrabold text-[#8A6B5C]">
          {BABY_CONFIG.baby.name}
        </p>
      </div>

      {/* Richly Illustrated Cozy 16-Bit Pastel Nursery Room */}
      <div className="relative z-10 mx-auto my-4 w-full max-w-4xl">
        <div className="pixel-box-rpg relative overflow-hidden bg-[#FFFBF2] px-4 pt-5 pb-6 sm:px-6">
          {/* Indoor Room Diorama: Striped Wallpaper + Wood Floorboards + Sunlit Window + Crib Mobile + Moon Lamp */}
          <div className="relative mb-5 overflow-hidden border-[3px] border-[#5C3D2E]">
            {/* Upper Wall with Pastel Stripes & Hanging Garland */}
            <div className="relative flex flex-wrap items-end justify-between gap-4 bg-[#FFF6EA] pixel-wallpaper-stripes px-4 pt-6 pb-4">
              {/* Soft Diagonal Window Sunlight Beam */}
              <div
                className="pointer-events-none absolute left-10 top-0 h-full w-44 -skew-x-12 bg-[#FFF3B8]/30"
                aria-hidden="true"
              />

              {/* Pixel Nursery Window with Pastel Curtains */}
              <div className="relative z-10 shrink-0">
                {/* Curtain Rod */}
                <div className="mx-[-6px] mb-0.5 h-1.5 bg-[#8A6B5C] border border-[#5C3D2E]" />
                <div className="relative border-[3px] border-[#5C3D2E] bg-[#CFEBF9] w-28 h-24 sm:w-36 sm:h-28 overflow-hidden">
                  {/* Left & Right Pastel Drapes */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-[#FAD4DF] border-r-2 border-[#5C3D2E]/40 z-10"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-y-0 right-0 w-3.5 bg-[#FAD4DF] border-l-2 border-[#5C3D2E]/40 z-10"
                    aria-hidden="true"
                  />
                  <div className="absolute left-3 top-3 animate-float-cloud">
                    <PixelCloud width={48} tint="white" />
                  </div>
                  {/* Window Crossbars */}
                  <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[3px] bg-[#5C3D2E]" />
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[3px] bg-[#5C3D2E]" />

                  {/* Bonus Collectible Star by the sunny window */}
                  <div className="absolute right-2 bottom-1 z-20">
                    <CollectibleStar
                      id={BONUS_WINDOW_STAR}
                      collected={bonusStarCollected}
                      label={t.level2.starPopup}
                      ariaLabel={t.level2.starPopup}
                      onCollect={onCollectStar}
                      size={30}
                    />
                  </div>
                </div>
              </div>

              {/* Center: Crawling / Happy Baby on Soft Woven Rug */}
              <div className="relative z-10 flex flex-col items-center mx-auto">
                <div className="pointer-events-none absolute -top-5 left-2 animate-heart-rise">
                  <PixelHeart size={18} />
                </div>
                <div
                  className="pointer-events-none absolute -top-4 right-2 animate-heart-rise"
                  style={{ animationDelay: '1.1s' }}
                >
                  <PixelHeart size={16} color="#F6C94E" />
                </div>
                <BabyCharacter
                  pose={discoveredCount === 3 ? 'happy' : 'crawling'}
                  size={114}
                />
                {/* Cozy Woven Pastel Rug */}
                <div
                  className="-mt-1 h-4 w-32 border-2 border-[#5C3D2E] bg-[#FAD4DF] flex items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="h-1.5 w-24 bg-[#FFF5E4]" />
                </div>
              </div>

              {/* Right: Wooden Baby Crib + Hanging Star Mobile + Warm Glowing Moon Lamp */}
              <div className="relative z-10 flex items-end gap-3 shrink-0">
                <div className="relative flex flex-col items-center">
                  <div
                    className="pointer-events-none absolute -top-2 h-14 w-14 rounded-full bg-[#FFF3B8]/60 animate-glow-breath"
                    aria-hidden="true"
                  />
                  <PixelMoonLamp
                    size={40}
                    className="relative z-10 animate-bob-gentle"
                  />
                </div>
                <div className="hidden sm:flex flex-col items-center">
                  <PixelStarMobile
                    size={62}
                    className="-mb-1 animate-float-slow"
                  />
                  <PixelCrib size={114} />
                </div>
              </div>
            </div>

            {/* Warm Wooden Baseboard & Floorboards */}
            <div
              className="h-5 w-full border-t-[3px] border-[#5C3D2E] pixel-wood-floor"
              aria-hidden="true"
            />
          </div>

          {/* Interactive Prompt */}
          <p className="mb-4 text-center text-xs sm:text-sm font-extrabold text-[#5C3D2E]">
            {discoveredCount === 3
              ? t.level2.exploreComplete
              : interpolate(t.level2.exploreHint, { found: discoveredCount })}
          </p>

          {/* 3 Interactive Nursery Keepsake Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {BABY_CONFIG.nurseryMemories.map((item) => {
              const found = collectedIds.includes(`memory-${item.id}`);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleInspectObject(item)}
                  className={`relative flex flex-col items-center border-[3px] border-[#5C3D2E] p-4 text-center transition-transform duration-150 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5C3D2E] shadow-[3px_3px_0px_rgba(92,61,46,0.2)] ${
                    found
                      ? 'bg-[#EAF8EF]'
                      : 'bg-[#FFFDF8] hover:bg-[#FFF5E4]'
                  }`}
                >
                  {/* Floating +10 Star Popup */}
                  {recentPopupId === item.id && (
                    <span className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-pixel text-[10px] bg-[#FDE69A] border-2 border-[#5C3D2E] px-2.5 py-1 text-[#3E261B] shadow-[2px_2px_0px_#5C3D2E] animate-star-pop z-20">
                      {t.level2.starPopup}
                    </span>
                  )}

                  {/* Discovered Check or Unvisited Star indicator */}
                  <div className="absolute right-2.5 top-2.5">
                    {found ? (
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center border-2 border-[#5C3D2E] bg-[#CBEFD8] text-[#3E261B]"
                        aria-label="Discovered"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                    ) : (
                      <span className="animate-twinkle inline-block">
                        <PixelStar size={18} />
                      </span>
                    )}
                  </div>

                  <div className="my-1 animate-bob-gentle">
                    {renderObjectSprite(item.id)}
                  </div>

                  <h2 className="mt-2 font-pixel-vi text-sm sm:text-base text-[#3E261B]">
                    {item.title[locale]}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#7A5442] leading-snug">
                    {item.description[locale]}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dialogue & Next Button */}
      <div className="relative z-10 mx-auto w-full max-w-2xl space-y-4">
        <DialogueBox
          lines={t.level2.dialogue}
          speaker={t.dialogue.narrator}
          portraitPose={discoveredCount === 3 ? 'happy' : 'crawling'}
          t={t}
        />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('levelComplete');
              onNextLevel();
            }}
            className={`pixel-btn inline-flex min-h-[48px] items-center justify-center px-6 py-3 text-sm sm:text-base font-extrabold text-[#3E261B] cursor-pointer whitespace-nowrap ${
              discoveredCount === 3
                ? 'bg-[#FDE69A] hover:bg-[#FFF0B8]'
                : 'bg-[#FFFDF8] hover:bg-[#FFF5E4]'
            }`}
          >
            {t.level2.nextButton}
          </button>
        </div>
      </div>

      {/* Heartwarming Memory Modal */}
      {activeMemory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E1E17]/65 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveMemory(null)}
        >
          <div
            className="pixel-box-rpg w-full max-w-md bg-[#FFFBF2] p-6 text-center animate-card-unfurl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setActiveMemory(null)}
                aria-label={t.hud.close}
                className="inline-flex h-8 w-8 items-center justify-center border-2 border-[#5C3D2E] bg-[#FFF5E4] text-[#3E261B] hover:bg-[#FAD4DF] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>

            <div className="mx-auto flex h-20 w-20 items-center justify-center border-[3px] border-[#5C3D2E] bg-[#FFF5E4]">
              {renderObjectSprite(activeMemory.id)}
            </div>

            <p className="mt-3 text-xs font-extrabold tracking-wide text-[#8A6B5C]">
              {activeMemory.dateNote[locale]}
            </p>
            <h3 className="mt-1 font-pixel-vi text-lg text-[#3E261B]">
              {activeMemory.title[locale]}
            </h3>
            <p className="mt-2 text-sm font-bold text-[#A05B4B]">
              “{activeMemory.description[locale]}”
            </p>
            <p className="mt-3 text-sm sm:text-base font-semibold leading-relaxed text-[#4A2E20]">
              {activeMemory.memory[locale]}
            </p>

            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('heart');
                setActiveMemory(null);
              }}
              className="pixel-btn mt-5 inline-flex min-h-[44px] items-center justify-center bg-[#FAD4DF] px-6 py-2.5 text-sm font-extrabold text-[#3E261B] hover:bg-[#F7C2D2] cursor-pointer"
            >
              {t.level2.memoryClose}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
