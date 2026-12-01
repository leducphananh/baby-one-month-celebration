'use client';

import React from 'react';
import { Check, Lock, RotateCcw, SkipForward, X } from 'lucide-react';
import type { TranslationDict } from '../../i18n';
import { PixelStar } from '../pixel/PixelSprites';
import { audioEngine } from '../../utils/audioEngine';

interface GameMenuModalProps {
  open: boolean;
  currentLevel: number;
  highestUnlocked: number;
  starsScore: number;
  maxStarsScore: number;
  onClose: () => void;
  onSelectLevel: (level: number) => void;
  onSkipToInvitation: () => void;
  onRestart: () => void;
  t: TranslationDict;
}

export const GameMenuModal: React.FC<GameMenuModalProps> = ({
  open,
  currentLevel,
  highestUnlocked,
  starsScore,
  maxStarsScore,
  onClose,
  onSelectLevel,
  onSkipToInvitation,
  onRestart,
  t,
}) => {
  if (!open) return null;

  const levels = [0, 1, 2, 3, 4] as const;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E1E17]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-menu-title"
      onClick={onClose}
    >
      <div
        className="pixel-box w-full max-w-md bg-[#FFFBF2] p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="game-menu-title"
              className="font-pixel-vi text-lg sm:text-xl text-[#3E261B]"
            >
              {t.menu.title}
            </h2>
            <p className="mt-1 text-sm text-[#7A5442]">{t.menu.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onClose();
            }}
            aria-label={t.hud.close}
            className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#5C3D2E] bg-[#FFF5E4] text-[#3E261B] hover:bg-[#FAD4DF] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* Star Progress Summary */}
        <div className="mt-4 flex items-center justify-between border-2 border-[#5C3D2E] bg-[#FFF5E4] px-3.5 py-2.5">
          <span className="text-sm font-bold text-[#5C3D2E]">
            {t.menu.starsCollected}
          </span>
          <div className="flex items-center gap-1.5">
            <PixelStar size={20} />
            <span className="font-pixel text-xs text-[#3E261B] tabular-nums">
              {starsScore} / {maxStarsScore}
            </span>
          </div>
        </div>

        {/* Level List */}
        <div className="mt-4 space-y-2">
          {levels.map((lvl) => {
            const unlocked = lvl <= highestUnlocked;
            const isCurrent = lvl === currentLevel;
            const isCompleted = lvl < highestUnlocked;
            const name = t.menu.levels[lvl];

            return (
              <button
                key={lvl}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  audioEngine.playSfx('click');
                  onSelectLevel(lvl);
                  onClose();
                }}
                className={`flex w-full items-center justify-between gap-3 border-2 px-3.5 py-2.5 text-left transition-colors ${
                  isCurrent
                    ? 'border-[#5C3D2E] bg-[#FDE69A] text-[#3E261B] cursor-pointer'
                    : unlocked
                      ? 'border-[#5C3D2E] bg-[#FFFDF8] text-[#3E261B] hover:bg-[#CBEFD8] cursor-pointer'
                      : 'border-[#C8B2A4] bg-[#F5EFE6] text-[#9E8779] cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-pixel text-[10px] shrink-0">
                    LV.{lvl}
                  </span>
                  <span className="text-sm font-extrabold truncate">{name}</span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold shrink-0 whitespace-nowrap">
                  {!unlocked ? (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      {t.menu.locked}
                    </>
                  ) : isCurrent ? (
                    t.menu.current
                  ) : isCompleted ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#3B8258]" strokeWidth={3} />
                      {t.menu.completed}
                    </>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skip Story & Restart Actions */}
        <div className="mt-5 flex flex-col gap-2.5 border-t-2 border-dashed border-[#D7C0B0] pt-4">
          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('celebrate');
              onSkipToInvitation();
              onClose();
            }}
            className="pixel-btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 bg-[#FAD4DF] px-4 py-2.5 text-sm font-extrabold text-[#3E261B] hover:bg-[#F7C3D2] cursor-pointer"
          >
            <SkipForward className="h-4 w-4 shrink-0" />
            <span>{t.menu.skipToInvite}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              onRestart();
              onClose();
            }}
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 border-2 border-[#5C3D2E] bg-[#FFFDF8] px-4 py-2 text-xs font-extrabold text-[#7A5442] hover:bg-[#FFF5E4] hover:text-[#3E261B] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 shrink-0" />
            <span>{t.menu.restartAdventure}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
