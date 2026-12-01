'use client';

import React from 'react';
import type { Locale } from '../../config/babyConfig';
import { audioEngine } from '../../utils/audioEngine';

interface LanguageSwitcherProps {
  locale: Locale;
  onChange: (locale: Locale) => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  locale,
  onChange,
}) => {
  const handleSelect = (next: Locale) => {
    if (next !== locale) {
      audioEngine.playSfx('click');
      onChange(next);
    }
  };

  return (
    <div
      className="inline-flex items-center border-2 border-[#5C3D2E] bg-[#FFF5E4] p-0.5 shrink-0"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => handleSelect('vi')}
        className={`px-2 py-1 text-[11px] font-pixel leading-none transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5C3D2E] ${
          locale === 'vi'
            ? 'bg-[#FAD4DF] text-[#3E261B]'
            : 'text-[#7A5442] hover:text-[#3E261B]'
        }`}
        aria-pressed={locale === 'vi'}
      >
        VI
      </button>
      <button
        type="button"
        onClick={() => handleSelect('en')}
        className={`px-2 py-1 text-[11px] font-pixel leading-none transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5C3D2E] ${
          locale === 'en'
            ? 'bg-[#CFEBF9] text-[#3E261B]'
            : 'text-[#7A5442] hover:text-[#3E261B]'
        }`}
        aria-pressed={locale === 'en'}
      >
        EN
      </button>
    </div>
  );
};
