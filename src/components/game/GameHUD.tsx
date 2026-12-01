'use client';

import React from 'react';
import { Map } from 'lucide-react';
import type { Locale } from '../../config/babyConfig';
import type { TranslationDict } from '../../i18n';
import { PixelStar } from '../pixel/PixelSprites';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MusicPlayer } from './MusicPlayer';

interface GameHUDProps {
  currentLevel: number;
  starsScore: number;
  maxStarsScore: number;
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onOpenMenu: () => void;
  t: TranslationDict;
}

export const GameHUD: React.FC<GameHUDProps> = ({
  currentLevel,
  starsScore,
  maxStarsScore,
  locale,
  onChangeLocale,
  musicEnabled,
  sfxEnabled,
  onToggleMusic,
  onToggleSfx,
  onOpenMenu,
  t,
}) => {
  const levelName =
    t.menu.levels[currentLevel as keyof typeof t.menu.levels] ?? '';

  return (
    <header className="sticky top-0 z-40 w-full border-b-[3px] border-[#5C3D2E] bg-[#FFFBF2] px-3 py-2 sm:px-5">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-4">
        {/* Left: Level & Star Counter */}
        <div className="flex items-center gap-3 sm:gap-5 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-pixel text-[11px] sm:text-xs text-[#3E261B] whitespace-nowrap shrink-0">
              {t.hud.levelPrefix} {currentLevel}
            </span>
            <span
              className="hidden md:inline text-sm font-bold text-[#7A5442] truncate"
              title={levelName}
            >
              · {levelName}
            </span>
          </div>

          <div
            className="flex items-center gap-1.5 whitespace-nowrap shrink-0"
            aria-label={`${t.hud.starsLabel}: ${starsScore} / ${maxStarsScore}`}
          >
            <PixelStar size={18} />
            <span className="font-pixel text-[11px] sm:text-xs text-[#3E261B] tabular-nums">
              {starsScore}/{maxStarsScore}
            </span>
          </div>
        </div>

        {/* Right: Map Menu, Audio Controls, Language Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex h-9 items-center gap-1.5 border-2 border-[#5C3D2E] bg-[#FFF5E4] px-2.5 text-xs font-extrabold text-[#3E261B] hover:bg-[#FAD4DF] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#5C3D2E]"
          >
            <Map className="h-3.5 w-3.5 shrink-0" strokeWidth={2.4} />
            <span className="hidden xs:inline sm:inline">{t.hud.menuButton}</span>
          </button>

          <MusicPlayer
            musicEnabled={musicEnabled}
            sfxEnabled={sfxEnabled}
            onToggleMusic={onToggleMusic}
            onToggleSfx={onToggleSfx}
            t={t}
          />

          <LanguageSwitcher locale={locale} onChange={onChangeLocale} />
        </div>
      </div>
    </header>
  );
};
