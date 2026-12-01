'use client';

import React from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import type { TranslationDict } from '../../i18n';

interface MusicPlayerProps {
  musicEnabled: boolean;
  sfxEnabled: boolean;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  t: TranslationDict;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  musicEnabled,
  sfxEnabled,
  onToggleMusic,
  onToggleSfx,
  t,
}) => {
  return (
    <div className="inline-flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={onToggleMusic}
        title={musicEnabled ? t.hud.musicOn : t.hud.musicOff}
        aria-label={musicEnabled ? t.hud.musicOn : t.hud.musicOff}
        aria-pressed={musicEnabled}
        className={`inline-flex h-9 w-9 items-center justify-center border-2 border-[#5C3D2E] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#5C3D2E] ${
          musicEnabled
            ? 'bg-[#FDE69A] text-[#3E261B]'
            : 'bg-[#FFFDF8] text-[#8A6B5C] hover:bg-[#FFF5E4]'
        }`}
      >
        <Music className="h-4 w-4" strokeWidth={2.4} />
      </button>

      <button
        type="button"
        onClick={onToggleSfx}
        title={sfxEnabled ? t.hud.sfxOn : t.hud.sfxOff}
        aria-label={sfxEnabled ? t.hud.sfxOn : t.hud.sfxOff}
        aria-pressed={sfxEnabled}
        className={`inline-flex h-9 w-9 items-center justify-center border-2 border-[#5C3D2E] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#5C3D2E] ${
          sfxEnabled
            ? 'bg-[#CBEFD8] text-[#3E261B]'
            : 'bg-[#FFFDF8] text-[#8A6B5C] hover:bg-[#FFF5E4]'
        }`}
      >
        {sfxEnabled ? (
          <Volume2 className="h-4 w-4" strokeWidth={2.4} />
        ) : (
          <VolumeX className="h-4 w-4" strokeWidth={2.4} />
        )}
      </button>
    </div>
  );
};
