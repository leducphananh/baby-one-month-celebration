'use client';

import React, { useEffect, useState } from 'react';
import { BABY_CONFIG } from '../../config/babyConfig';
import type { TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import { BabyCharacter, PixelStar, type BabyPose } from '../pixel/PixelSprites';

interface DialogueBoxProps {
  lines: readonly string[];
  speaker?: string;
  portraitPose?: BabyPose;
  darkTheme?: boolean;
  onComplete?: () => void;
  t: TranslationDict;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  lines,
  speaker,
  portraitPose = 'idle',
  darkTheme = false,
  onComplete,
  t,
}) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [completedAll, setCompletedAll] = useState(false);

  const safeIndex = Math.min(lineIndex, Math.max(0, lines.length - 1));
  const currentLine = lines[safeIndex] ?? '';
  const isTyping = !completedAll && charCount < currentLine.length;

  useEffect(() => {
    setCharCount(0);
  }, [safeIndex, currentLine]);

  useEffect(() => {
    if (completedAll) return;
    if (charCount >= currentLine.length) return;

    const timer = window.setTimeout(() => {
      setCharCount((prev) => {
        const next = prev + 1;
        if (next % 4 === 0) {
          audioEngine.playSfx('dialogue');
        }
        return next;
      });
    }, 24);

    return () => window.clearTimeout(timer);
  }, [charCount, currentLine, completedAll]);

  const handleAdvance = () => {
    if (isTyping) {
      setCharCount(currentLine.length);
      return;
    }

    audioEngine.playSfx('click');

    if (safeIndex < lines.length - 1) {
      setLineIndex((idx) => idx + 1);
    } else if (!completedAll) {
      setCompletedAll(true);
      onComplete?.();
    }
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioEngine.playSfx('click');
    setLineIndex(lines.length - 1);
    setCharCount((lines[lines.length - 1] ?? '').length);
    if (!completedAll) {
      setCompletedAll(true);
      onComplete?.();
    }
  };

  const displayedText = completedAll
    ? currentLine
    : currentLine.slice(0, charCount);

  const speakerLabel =
    speaker || t.dialogue.narrator || BABY_CONFIG.baby.shortName;

  return (
    <div className="relative mx-auto w-full max-w-2xl animate-pixel-fade">
      {/* Speaker Label Tab & Skip Control */}
      <div className="mb-[-4px] ml-3 flex items-center justify-between gap-2 pr-2">
        <div
          className={`inline-flex items-center gap-1.5 border-[3px] border-b-0 px-3.5 py-1.5 text-xs font-extrabold tracking-wide ${
            darkTheme
              ? 'border-[#FDE69A] bg-[#463A74] text-[#FFF3B8]'
              : 'border-[#5C3D2E] bg-[#FDE69A] text-[#3E261B]'
          }`}
        >
          <PixelStar size={12} variant={darkTheme ? 'soft' : 'gold'} />
          <span className="whitespace-nowrap">{speakerLabel}</span>
        </div>

        {!completedAll && (
          <button
            type="button"
            onClick={handleSkip}
            className={`px-2.5 py-1 text-xs font-extrabold underline underline-offset-4 cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
              darkTheme
                ? 'text-[#DFD5F5] hover:text-[#FFF3B8]'
                : 'text-[#7A5442] hover:text-[#3E261B]'
            }`}
          >
            {t.dialogue.skip}
          </button>
        )}
      </div>

      {/* Double-Framed Authentic 16-bit RPG Dialogue Window */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleAdvance}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleAdvance();
          }
        }}
        className={`relative flex items-start gap-3.5 sm:gap-4 p-4 sm:p-6 text-left cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#F6C94E] ${
          darkTheme
            ? 'pixel-box-rpg-night bg-[#2B224C] text-[#FFFDF5]'
            : 'pixel-box-rpg bg-[#FFFDF8] text-[#3E261B]'
        }`}
      >
        {/* Corner Pixel Accent Pips */}
        <span
          className={`pointer-events-none absolute left-2 top-2 h-1.5 w-1.5 ${
            darkTheme ? 'bg-[#FDE69A]' : 'bg-[#F48CA5]'
          }`}
          aria-hidden="true"
        />
        <span
          className={`pointer-events-none absolute right-2 top-2 h-1.5 w-1.5 ${
            darkTheme ? 'bg-[#FDE69A]' : 'bg-[#F48CA5]'
          }`}
          aria-hidden="true"
        />
        <span
          className={`pointer-events-none absolute left-2 bottom-2 h-1.5 w-1.5 ${
            darkTheme ? 'bg-[#FDE69A]' : 'bg-[#F48CA5]'
          }`}
          aria-hidden="true"
        />
        <span
          className={`pointer-events-none absolute right-2 bottom-2 h-1.5 w-1.5 ${
            darkTheme ? 'bg-[#FDE69A]' : 'bg-[#F48CA5]'
          }`}
          aria-hidden="true"
        />

        {/* Expressive Character Portrait */}
        <div
          className={`hidden sm:flex h-[68px] w-[68px] shrink-0 items-center justify-center border-[3px] ${
            darkTheme
              ? 'border-[#FDE69A] bg-[#3B2F66]'
              : 'border-[#5C3D2E] bg-[#FFF5E4]'
          }`}
        >
          <div className={isTyping ? 'animate-bob-gentle' : ''}>
            <BabyCharacter pose={portraitPose} size={60} />
          </div>
        </div>

        {/* Text & Progress Footer */}
        <div className="flex-1 min-w-0">
          <p className="min-h-[3.75rem] text-base sm:text-[17px] font-bold leading-[1.68] break-words">
            {displayedText}
            {isTyping && (
              <span
                className={`ml-1 inline-block h-4 w-2 align-middle ${
                  darkTheme ? 'bg-[#FDE69A]' : 'bg-[#5C3D2E]'
                }`}
                aria-hidden="true"
              />
            )}
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-dashed border-current/20 text-xs font-extrabold">
            {/* Step Pips + Numeric Index */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1" aria-hidden="true">
                {lines.map((_, idx) => (
                  <span
                    key={idx}
                    className={`inline-block h-2 w-2 border ${
                      idx <= safeIndex
                        ? darkTheme
                          ? 'border-[#FFF3B8] bg-[#FDE69A]'
                          : 'border-[#5C3D2E] bg-[#F6C94E]'
                        : darkTheme
                          ? 'border-[#8A7AB8] bg-transparent'
                          : 'border-[#C8B2A4] bg-transparent'
                    }`}
                  />
                ))}
              </div>
              <span
                className={`tabular-nums ${
                  darkTheme ? 'text-[#C8BBE8]' : 'text-[#8A6B5C]'
                }`}
              >
                {safeIndex + 1} / {lines.length}
              </span>
            </div>

            {!completedAll && (
              <span
                className={`animate-bob-gentle whitespace-nowrap ${
                  darkTheme ? 'text-[#FDE69A]' : 'text-[#A05B4B]'
                }`}
              >
                {t.dialogue.tapToContinue}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
