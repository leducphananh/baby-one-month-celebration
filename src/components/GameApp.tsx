'use client';

import React, { useEffect, useState } from 'react';
import type { Locale } from '@/config/babyConfig';
import { getSavedLocale, locales, saveLocale } from '@/i18n';
import { audioEngine } from '@/utils/audioEngine';
import { GameHUD } from './game/GameHUD';
import { GameMenuModal } from './game/GameMenuModal';
import { LevelTransition } from './game/LevelTransition';
import { StartScreen } from './levels/StartScreen';
import { Level1Garden } from './levels/Level1Garden';
import { Level2Nursery } from './levels/Level2Nursery';
import { Level3StarSky } from './levels/Level3StarSky';
import { Level4Celebration } from './levels/Level4Celebration';
import { InvitationCard } from './invitation/InvitationCard';
import { EventInformation } from './invitation/EventInformation';
import { BabyGallery } from './invitation/BabyGallery';
import { RSVPForm } from './invitation/RSVPForm';
import { WishesSection } from './invitation/WishesSection';
import { LiveWishToast } from './invitation/LiveWishToast';
import { FinalScreen } from './invitation/FinalScreen';

const PROGRESS_STORAGE_KEY = 'pixel_baby_adventure_progress_v1';
const MAX_STARS_SCORE = 60; // 6 collectibles * 10 pts

interface SavedProgress {
  currentLevel: number;
  highestUnlocked: number;
  collectedIds: string[];
}

const DEFAULT_PROGRESS: SavedProgress = {
  currentLevel: 0,
  highestUnlocked: 0,
  collectedIds: [],
};

function loadSavedProgress(): SavedProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const currentLevel =
      typeof parsed.currentLevel === 'number' &&
      parsed.currentLevel >= 0 &&
      parsed.currentLevel <= 4
        ? parsed.currentLevel
        : 0;
    const highestUnlocked =
      typeof parsed.highestUnlocked === 'number' &&
      parsed.highestUnlocked >= currentLevel &&
      parsed.highestUnlocked <= 4
        ? parsed.highestUnlocked
        : currentLevel;
    const collectedIds = Array.isArray(parsed.collectedIds)
      ? parsed.collectedIds.filter((x): x is string => typeof x === 'string')
      : [];
    return { currentLevel, highestUnlocked, collectedIds };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export const GameApp: React.FC = () => {
  // Deterministic SSR defaults; hydrate from localStorage after mount to prevent hydration mismatch
  const [locale, setLocale] = useState<Locale>('vi');
  const [progress, setProgress] = useState<SavedProgress>(DEFAULT_PROGRESS);
  const [hydrated, setHydrated] = useState(false);

  // Audio defaults: music OFF (no autoplay), SFX ON
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null);

  useEffect(() => {
    setLocale(getSavedLocale());
    setProgress(loadSavedProgress());
    setHydrated(true);
  }, []);

  const t = locales[locale];
  const starsScore = Math.min(
    MAX_STARS_SCORE,
    progress.collectedIds.length * 10
  );

  // Persist progress only after client hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify(progress)
      );
    } catch {
      // Ignore storage restrictions
    }
  }, [progress, hydrated]);

  // Keep <html lang> synced with active language
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // Switch BGM track style based on current level (still only plays if musicEnabled)
  useEffect(() => {
    audioEngine.setMusicMode(
      progress.currentLevel === 4 ? 'celebration' : 'lullaby'
    );
  }, [progress.currentLevel]);

  const handleLocaleChange = (nextLocale: Locale) => {
    setLocale(nextLocale);
    saveLocale(nextLocale);
  };

  const handleToggleMusic = () => {
    const next = !musicEnabled;
    setMusicEnabled(next);
    audioEngine.setMusicEnabled(next);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    audioEngine.setSfxEnabled(next);
  };

  const handleCollectStar = (id: string) => {
    setProgress((prev) => {
      if (prev.collectedIds.includes(id)) return prev;
      return {
        ...prev,
        collectedIds: [...prev.collectedIds, id],
      };
    });
  };

  const navigateToLevel = (targetLevel: number, unlockAllUpToTarget = true) => {
    const lvlName =
      t.menu.levels[targetLevel as keyof typeof t.menu.levels] ?? '';
    setTransitionLabel(`${t.hud.levelPrefix} ${targetLevel} · ${lvlName}`);

    window.setTimeout(() => {
      setProgress((prev) => ({
        ...prev,
        currentLevel: targetLevel,
        highestUnlocked: unlockAllUpToTarget
          ? Math.max(prev.highestUnlocked, targetLevel)
          : prev.highestUnlocked,
      }));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 280);

    window.setTimeout(() => {
      setTransitionLabel(null);
    }, 620);
  };

  const handleSkipToInvitation = () => {
    navigateToLevel(4, true);
  };

  const handleRestartAdventure = () => {
    setTransitionLabel(`${t.hud.levelPrefix} 0 · ${t.menu.levels[0]}`);
    window.setTimeout(() => {
      setProgress(DEFAULT_PROGRESS);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 260);
    window.setTimeout(() => {
      setTransitionLabel(null);
    }, 600);
  };

  return (
    <div className="min-h-screen w-full bg-[#FFFBF2] text-[#3E261B] flex flex-col">
      {/* Persistent Top Game HUD */}
      <GameHUD
        currentLevel={progress.currentLevel}
        starsScore={starsScore}
        maxStarsScore={MAX_STARS_SCORE}
        locale={locale}
        onChangeLocale={handleLocaleChange}
        musicEnabled={musicEnabled}
        sfxEnabled={sfxEnabled}
        onToggleMusic={handleToggleMusic}
        onToggleSfx={handleToggleSfx}
        onOpenMenu={() => {
          audioEngine.playSfx('click');
          setMenuOpen(true);
        }}
        t={t}
      />

      {/* Main Adventure World */}
      <main className="flex-1 w-full">
        {progress.currentLevel === 0 && (
          <StartScreen
            locale={locale}
            t={t}
            onStartLevel1={() => navigateToLevel(1, true)}
            onSkipToInvitation={handleSkipToInvitation}
          />
        )}

        {progress.currentLevel === 1 && (
          <Level1Garden
            locale={locale}
            t={t}
            collectedIds={progress.collectedIds}
            onCollectStar={handleCollectStar}
            onNextLevel={() => navigateToLevel(2, true)}
          />
        )}

        {progress.currentLevel === 2 && (
          <Level2Nursery
            locale={locale}
            t={t}
            collectedIds={progress.collectedIds}
            onCollectStar={handleCollectStar}
            onNextLevel={() => navigateToLevel(3, true)}
          />
        )}

        {progress.currentLevel === 3 && (
          <Level3StarSky
            locale={locale}
            t={t}
            collectedIds={progress.collectedIds}
            onCollectStar={handleCollectStar}
            onUnlockCelebration={() => navigateToLevel(4, true)}
          />
        )}

        {progress.currentLevel === 4 && (
          <div className="w-full">
            <Level4Celebration locale={locale} t={t} />
            <InvitationCard locale={locale} t={t} />
            <EventInformation locale={locale} t={t} />
            <BabyGallery locale={locale} t={t} />
            <RSVPForm locale={locale} t={t} />
            <WishesSection locale={locale} t={t} />
            <FinalScreen
              locale={locale}
              t={t}
              onReplayAdventure={handleRestartAdventure}
            />
            <LiveWishToast t={t} />
          </div>
        )}
      </main>

      {/* Level Map & Controls Modal */}
      <GameMenuModal
        open={menuOpen}
        currentLevel={progress.currentLevel}
        highestUnlocked={progress.highestUnlocked}
        starsScore={starsScore}
        maxStarsScore={MAX_STARS_SCORE}
        onClose={() => setMenuOpen(false)}
        onSelectLevel={(lvl) => navigateToLevel(lvl, false)}
        onSkipToInvitation={handleSkipToInvitation}
        onRestart={handleRestartAdventure}
        t={t}
      />

      {/* Dreamy Cloud/Star Level Transition */}
      <LevelTransition
        visible={transitionLabel !== null}
        label={transitionLabel ?? ''}
      />
    </div>
  );
};
