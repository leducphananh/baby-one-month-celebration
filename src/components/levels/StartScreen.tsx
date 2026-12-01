'use client';

import React, { useState } from 'react';
import { BABY_CONFIG, type Locale } from '../../config/babyConfig';
import { interpolate, type TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import {
  BabyCharacter,
  PixelBalloon,
  PixelBird,
  PixelCloud,
  PixelCloudHouse,
  PixelCrescentMoon,
  PixelHeart,
  PixelRabbit,
  PixelStar,
} from '../pixel/PixelSprites';
import { DialogueBox } from '../game/DialogueBox';

interface StartScreenProps {
  locale: Locale;
  t: TranslationDict;
  onStartLevel1: () => void;
  onSkipToInvitation: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  locale,
  t,
  onStartLevel1,
  onSkipToInvitation,
}) => {
  const [showIntroDialogue, setShowIntroDialogue] = useState(false);

  const dobDisplay = BABY_CONFIG.baby.dateOfBirthDisplay[locale];
  const bornText = interpolate(t.level0.bornOn, { dob: dobDisplay });

  const handleStartClick = () => {
    audioEngine.playSfx('star');
    setShowIntroDialogue(true);
  };

  return (
    <section
      className="relative flex min-h-[calc(100vh-58px)] w-full flex-col items-center justify-between overflow-hidden px-4 py-6 sm:py-10 animate-pixel-fade"
      style={{
        // Crisp 16-bit stepped pastel dream-sky bands
        background:
          'linear-gradient(180deg, #D5C8F2 0%, #D5C8F2 20%, #E4DCF8 20%, #E4DCF8 40%, #F7DFEB 40%, #F7DFEB 62%, #FCECE2 62%, #FCECE2 82%, #FFF5E4 82%, #FFF5E4 100%)',
      }}
    >
      {/* Subtle 16-bit Pixel Dither Layer */}
      <div
        className="pointer-events-none absolute inset-0 pixel-dither-light opacity-70"
        aria-hidden="true"
      />

      {/* Multi-Layer Decorative Pixel Sky */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl overflow-hidden"
        aria-hidden="true"
      >
        {/* Occasional Diagonal Pixel Shooting Star */}
        <div className="absolute left-[18%] top-8 animate-shooting-star">
          <div className="flex items-center">
            <div className="h-[2px] w-10 bg-[#FFFDF5]/70" />
            <PixelStar size={14} variant="white" />
          </div>
        </div>

        {/* Glowing Crescent Moon with Soft Aura */}
        <div className="absolute left-4 top-5 sm:left-12 sm:top-8 animate-float-slow">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-20 w-20 rounded-full bg-[#FFF3B8]/40 blur-[1px] animate-glow-breath" />
            <PixelCrescentMoon size={58} className="relative z-10" />
          </div>
        </div>

        {/* Layered Twinkling Starfield */}
        <div className="absolute left-[22%] top-12 animate-twinkle">
          <PixelStar size={18} variant="soft" />
        </div>
        <div
          className="absolute left-[36%] top-7 animate-twinkle"
          style={{ animationDelay: '0.4s' }}
        >
          <PixelStar size={12} variant="white" />
        </div>
        <div
          className="absolute right-[26%] top-9 animate-twinkle"
          style={{ animationDelay: '0.7s' }}
        >
          <PixelStar size={22} />
        </div>
        <div
          className="absolute right-[12%] top-24 animate-twinkle"
          style={{ animationDelay: '1.2s' }}
        >
          <PixelStar size={16} variant="white" />
        </div>

        {/* Floating Pixel Cottage on a Cloud */}
        <div className="hidden sm:block absolute right-8 top-10 md:right-14 animate-float-slow">
          <PixelCloudHouse size={102} />
        </div>

        {/* Mid-Sky Drifting Clouds */}
        <div className="absolute left-2 top-36 sm:left-10 sm:top-44 animate-float-cloud opacity-95">
          <PixelCloud width={98} tint="white" />
        </div>
        <div className="absolute right-2 top-44 sm:right-14 sm:top-52 animate-float-cloud-reverse opacity-95">
          <PixelCloud width={88} tint="pink" />
        </div>
        <div
          className="hidden lg:block absolute left-[20%] top-64 animate-float-cloud opacity-80"
          style={{ animationDelay: '1.5s' }}
        >
          <PixelCloud width={72} tint="lavender" />
        </div>

        {/* Floating Pastel Balloons */}
        <div className="hidden md:block absolute left-14 bottom-24 animate-float-slow">
          <PixelBalloon size={40} color="pink" />
        </div>
        <div
          className="hidden md:block absolute left-28 bottom-36 animate-float-slow"
          style={{ animationDelay: '0.8s' }}
        >
          <PixelBalloon size={32} color="blue" />
        </div>
        <div
          className="hidden md:block absolute right-16 bottom-28 animate-float-slow"
          style={{ animationDelay: '0.4s' }}
        >
          <PixelBalloon size={38} color="yellow" />
        </div>
        <div
          className="hidden md:block absolute right-32 bottom-40 animate-float-slow"
          style={{ animationDelay: '1.1s' }}
        >
          <PixelBalloon size={30} color="mint" />
        </div>
      </div>

      {/* Main Centered Hero Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center text-center">
        {/* Level Kicker */}
        <div className="animate-level-title">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#7A5442]">
            {t.level0.badge}
          </p>

          {/* Main Game Title */}
          <h1
            className={`mt-3 text-balance text-[#3E261B] ${
              locale === 'en'
                ? 'font-pixel text-xl sm:text-3xl md:text-4xl leading-relaxed'
                : 'font-pixel-vi text-3xl sm:text-4xl md:text-5xl leading-tight'
            }`}
            style={{
              textShadow: '3px 3px 0px #FFFDF8',
            }}
          >
            {t.level0.gameTitle}
          </h1>

          <p className="mt-2.5 max-w-xl mx-auto text-base sm:text-lg font-bold text-[#6E4B3A]">
            {t.level0.subtitle}
          </p>
        </div>

        {/* Center Pixel Diorama: Baby sleeping on fluffy hero cloud + Side companions on mini clouds */}
        <div className="relative mt-6 mb-5 flex flex-col items-center">
          <div className="relative flex items-end justify-center gap-3 sm:gap-7">
            {/* Bunny perched on mini puff cloud */}
            <div className="flex flex-col items-center mb-2 animate-bob-gentle">
              <div className="-mb-2 relative z-10">
                <PixelRabbit size={44} />
              </div>
              <PixelCloud width={64} tint="pink" />
            </div>

            {/* Hero Baby Sleeping Peacefully on Fluffy Cloud with soft halo */}
            <div className="relative flex flex-col items-center animate-float-slow">
              {/* Gentle rising dream heart */}
              <div
                className="pointer-events-none absolute -top-4 left-4 animate-heart-rise"
                aria-hidden="true"
              >
                <PixelHeart size={15} color="#FAD4DF" />
              </div>
              <div
                className="pointer-events-none absolute top-4 h-28 w-28 rounded-full bg-[#FFFDF5]/50 animate-glow-breath"
                aria-hidden="true"
              />
              <div className="relative z-10 -mb-6">
                <BabyCharacter pose="sleeping" size={126} />
              </div>
              <PixelCloud width={196} tint="white" className="relative z-0" />
            </div>

            {/* Little Bluebird perched on mini cloud */}
            <div
              className="flex flex-col items-center mb-3 animate-bob-gentle"
              style={{ animationDelay: '0.6s' }}
            >
              <div className="-mb-2 relative z-10">
                <PixelBird size={36} flip />
              </div>
              <PixelCloud width={58} tint="lavender" />
            </div>
          </div>

          {/* Baby Nameplate */}
          <div className="pixel-box-rpg mt-4 bg-[#FFFDF8] px-6 py-3.5 sm:px-8">
            <p className="font-pixel-vi text-lg sm:text-xl text-[#3E261B]">
              {BABY_CONFIG.baby.name}
            </p>
            <p className="mt-0.5 text-sm font-bold text-[#8A6B5C]">
              {bornText}
            </p>
          </div>
        </div>

        {/* Start CTA or Intro RPG Dialogue */}
        {!showIntroDialogue ? (
          <div className="mt-2 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={handleStartClick}
              className="pixel-btn inline-flex min-h-[52px] items-center justify-center bg-[#FAD4DF] px-7 py-3.5 text-sm sm:text-base font-extrabold text-[#3E261B] hover:bg-[#F7C2D2] cursor-pointer whitespace-nowrap"
            >
              {t.level0.startButton}
            </button>

            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('click');
                onSkipToInvitation();
              }}
              className="px-3 py-1.5 text-sm font-bold text-[#7A5442] underline underline-offset-4 hover:text-[#3E261B] cursor-pointer"
            >
              {t.level0.skipButton}
            </button>

            <p className="mt-1 max-w-md text-xs font-semibold text-[#8A6B5C]">
              {t.level0.audioHint}
            </p>
          </div>
        ) : (
          <div className="mt-3 w-full">
            <DialogueBox
              lines={t.level0.introDialogue}
              speaker={t.dialogue.narrator}
              portraitPose="sleeping"
              onComplete={onStartLevel1}
              t={t}
            />
          </div>
        )}
      </div>

      {/* Bottom Cloud Horizon Layer */}
      <div
        className="pointer-events-none relative z-0 mt-6 flex w-full max-w-5xl items-end justify-between opacity-95"
        aria-hidden="true"
      >
        <div className="flex items-end -space-x-4">
          <PixelCloud width={86} tint="white" />
          <PixelCloud width={64} tint="pink" className="hidden sm:block" />
        </div>
        <div className="sm:hidden">
          <PixelCloudHouse size={72} />
        </div>
        <div className="flex items-end -space-x-4">
          <PixelCloud width={64} tint="white" className="hidden sm:block" />
          <PixelCloud width={86} tint="lavender" />
        </div>
      </div>
    </section>
  );
};
