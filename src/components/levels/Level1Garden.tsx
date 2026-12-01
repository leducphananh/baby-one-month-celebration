'use client';

import React, { useState } from 'react';
import { BABY_CONFIG, type Locale } from '../../config/babyConfig';
import { interpolate, type TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import {
  BabyCharacter,
  PixelBird,
  PixelButterfly,
  PixelCloud,
  PixelCloudHouse,
  PixelFlower,
  PixelHeart,
  PixelPicketFence,
  PixelRabbit,
  PixelRollingHills,
  PixelSun,
  PixelTree,
} from '../pixel/PixelSprites';
import { CollectibleStar } from '../game/CollectibleStar';
import { DialogueBox } from '../game/DialogueBox';

interface Level1GardenProps {
  locale: Locale;
  t: TranslationDict;
  collectedIds: string[];
  onCollectStar: (id: string) => void;
  onNextLevel: () => void;
}

const GARDEN_STAR_ID = 'star-lv1-garden';

export const Level1Garden: React.FC<Level1GardenProps> = ({
  locale,
  t,
  collectedIds,
  onCollectStar,
  onNextLevel,
}) => {
  const [dialogueFinished, setDialogueFinished] = useState(false);

  const dobDisplay = BABY_CONFIG.baby.dateOfBirthDisplay[locale];
  const dialogueLines = t.level1.dialogue.map((line) =>
    interpolate(line, { dob: dobDisplay })
  );
  const starCollected = collectedIds.includes(GARDEN_STAR_ID);

  return (
    <section
      className="relative flex min-h-[calc(100vh-58px)] w-full flex-col justify-between overflow-hidden px-4 py-6 sm:py-8 animate-pixel-fade"
      style={{
        // Layered 16-bit pastel morning sky & meadow backdrop
        background:
          'linear-gradient(180deg, #C7E7FA 0%, #C7E7FA 36%, #E3F4FD 36%, #E3F4FD 58%, #D7F2DF 58%, #D7F2DF 78%, #BEE7CC 78%, #BEE7CC 100%)',
      }}
    >
      {/* Top Heading with Smooth Title Reveal */}
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center animate-level-title">
        <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#5C3D2E]">
          {t.level1.badge}
        </p>
        <h1
          className={`mt-2 text-[#3E261B] text-balance ${
            locale === 'en'
              ? 'font-pixel text-xl sm:text-2xl md:text-3xl leading-relaxed'
              : 'font-pixel-vi text-2xl sm:text-4xl'
          }`}
          style={{ textShadow: '3px 3px 0px #FFFDF8' }}
        >
          {t.level1.heading}
        </h1>
        <p className="mt-1 text-sm sm:text-base font-extrabold text-[#6E4B3A]">
          {interpolate(t.level1.bornLabel, { dob: dobDisplay })}
        </p>
      </div>

      {/* Multi-Layered 16-Bit Pastel Garden RPG Viewport */}
      <div className="relative z-10 mx-auto my-4 w-full max-w-4xl">
        <div className="pixel-box-rpg relative overflow-hidden min-h-[280px] sm:min-h-[330px] flex flex-col justify-end px-3 sm:px-6 pt-14 pb-5">
          {/* Layer 1: Crisp Stepped Morning Sky */}
          <div
            className="pointer-events-none absolute inset-0 -z-30"
            style={{
              background:
                'linear-gradient(180deg, #C5E6FA 0%, #C5E6FA 38%, #E1F4FC 38%, #E1F4FC 60%, #CBEFD8 60%, #CBEFD8 80%, #A9DCBA 80%, #A9DCBA 100%)',
            }}
            aria-hidden="true"
          />

          {/* Layer 2: Warm Sun + Atmospheric Soft Light Halo */}
          <div
            className="pointer-events-none absolute left-5 top-4 sm:left-9 sm:top-5 -z-20"
            aria-hidden="true"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute h-20 w-20 rounded-full bg-[#FFF3B8]/55 animate-glow-breath" />
              <PixelSun size={54} className="relative z-10 animate-float-slow" />
            </div>
          </div>

          {/* Layer 3: Drifting Pastel Clouds */}
          <div
            className="pointer-events-none absolute left-[22%] top-6 -z-20 animate-float-cloud"
            aria-hidden="true"
          >
            <PixelCloud width={74} tint="white" />
          </div>
          <div
            className="pointer-events-none absolute right-6 top-4 -z-20 animate-float-cloud-reverse"
            aria-hidden="true"
          >
            <PixelCloud width={68} tint="pink" />
          </div>

          {/* Layer 4: Distant Rolling Pastel Hills + White Picket Fence */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-[34%] -z-20"
            aria-hidden="true"
          >
            <PixelRollingHills variant="meadow" className="h-14 sm:h-16" />
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-[26%] -z-10 opacity-95"
            aria-hidden="true"
          >
            <PixelPicketFence />
          </div>

          {/* Layer 5: Animated Butterflies & Songbird */}
          <div
            className="pointer-events-none absolute left-[20%] top-20 z-10 animate-butterfly"
            aria-hidden="true"
          >
            <PixelButterfly size={24} color="#DFD5F5" />
          </div>
          <div
            className="pointer-events-none absolute right-[30%] top-16 z-10 animate-butterfly"
            style={{ animationDelay: '1.8s' }}
            aria-hidden="true"
          >
            <PixelButterfly size={20} color="#FDE69A" />
          </div>
          <div
            className="pointer-events-none absolute right-[18%] top-24 z-10 animate-bob-gentle"
            aria-hidden="true"
          >
            <PixelBird size={30} flip />
          </div>

          {/* Interactive Collectible Golden Star */}
          <div className="absolute right-8 sm:right-20 top-12 sm:top-16 z-30">
            <CollectibleStar
              id={GARDEN_STAR_ID}
              collected={starCollected}
              label={t.level1.starCollected}
              ariaLabel={t.level1.starHint}
              onCollect={onCollectStar}
              size={46}
            />
          </div>

          {/* Layer 6: Foreground Garden Characters, Blossom Trees, Swaying Flowers & Cottage */}
          <div className="relative z-10 flex items-end justify-between gap-2 pt-12">
            {/* Left Tree + Swaying Flowerbed */}
            <div className="flex items-end gap-1 sm:gap-2">
              <PixelTree size={92} className="shrink-0" />
              <div className="hidden sm:flex items-end gap-1.5 mb-1">
                <PixelFlower
                  size={26}
                  petal="#FAD4DF"
                  className="animate-flower-sway"
                />
                <PixelFlower
                  size={22}
                  petal="#DFD5F5"
                  className="animate-flower-sway"
                />
              </div>
            </div>

            {/* Center: Baby Waving/Happy + Cute Stepping Stone Path + Bunny */}
            <div className="flex items-end justify-center gap-2 sm:gap-5">
              <div className="animate-bob-gentle mb-1.5">
                <PixelRabbit size={44} />
              </div>

              <div className="relative flex flex-col items-center">
                {starCollected && (
                  <div
                    className="pointer-events-none absolute -top-5 right-2 animate-heart-rise"
                    aria-hidden="true"
                  >
                    <PixelHeart size={18} />
                  </div>
                )}
                <BabyCharacter
                  pose={starCollected ? 'happy' : 'waving'}
                  size={122}
                />
                {/* Cute Meadow Stepping Stone under Baby */}
                <div
                  className="-mt-1 h-3 w-24 border-2 border-[#5C3D2E]/40 bg-[#FFF5E4]/85"
                  aria-hidden="true"
                />
              </div>

              <div className="hidden sm:flex items-end gap-1 mb-1">
                <PixelFlower
                  size={28}
                  petal="#FDE69A"
                  className="animate-flower-sway"
                />
                <PixelFlower
                  size={22}
                  petal="#CFEBF9"
                  className="animate-flower-sway"
                />
              </div>
            </div>

            {/* Right Cozy Cottage + Swaying Flower */}
            <div className="flex items-end gap-1 sm:gap-2">
              <div className="hidden sm:block mb-1">
                <PixelFlower
                  size={24}
                  petal="#FAD4DF"
                  className="animate-flower-sway"
                />
              </div>
              <PixelCloudHouse size={90} className="shrink-0" />
            </div>
          </div>
        </div>

        {/* Star Collection Hint */}
        <p className="mt-2.5 text-center text-xs sm:text-sm font-extrabold text-[#5C3D2E]">
          {starCollected ? t.level1.starDoneHint : t.level1.starHint}
        </p>
      </div>

      {/* Bottom RPG Dialogue & Next CTA */}
      <div className="relative z-10 mx-auto w-full max-w-2xl space-y-4">
        <DialogueBox
          lines={dialogueLines}
          speaker={t.dialogue.narrator}
          portraitPose={starCollected ? 'happy' : 'waving'}
          onComplete={() => setDialogueFinished(true)}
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
              dialogueFinished || starCollected
                ? 'bg-[#FDE69A] hover:bg-[#FFF0B8]'
                : 'bg-[#FFFDF8] hover:bg-[#FFF5E4]'
            }`}
          >
            {t.level1.nextButton}
          </button>
        </div>
      </div>
    </section>
  );
};
