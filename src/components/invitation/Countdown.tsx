'use client';

import React, { useEffect, useState } from 'react';
import { BABY_CONFIG } from '@/config/babyConfig';
import type { TranslationDict } from '@/i18n';

interface CountdownProps {
  t: TranslationDict;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
}

function computeTimeRemaining(targetISO: string): TimeRemaining {
  const targetMs = new Date(targetISO).getTime();
  const diff = targetMs - Date.now();
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, finished: false };
}

export const Countdown: React.FC<CountdownProps> = ({ t }) => {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    setRemaining(computeTimeRemaining(BABY_CONFIG.event.celebrationDateISO));
    const id = window.setInterval(() => {
      setRemaining(computeTimeRemaining(BABY_CONFIG.event.celebrationDateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (remaining?.finished) {
    return (
      <div className="pixel-box-sm bg-[#CBEFD8] px-5 py-4 text-center">
        <p className="text-base font-extrabold text-[#3E261B]">
          {t.eventInfo.eventStarted}
        </p>
      </div>
    );
  }

  const items = [
    {
      value: remaining ? String(remaining.days).padStart(2, '0') : '--',
      label: t.eventInfo.units.days,
      bg: 'bg-[#FAD4DF]',
    },
    {
      value: remaining ? String(remaining.hours).padStart(2, '0') : '--',
      label: t.eventInfo.units.hours,
      bg: 'bg-[#FDE69A]',
    },
    {
      value: remaining ? String(remaining.minutes).padStart(2, '0') : '--',
      label: t.eventInfo.units.minutes,
      bg: 'bg-[#CFEBF9]',
    },
    {
      value: remaining ? String(remaining.seconds).padStart(2, '0') : '--',
      label: t.eventInfo.units.seconds,
      bg: 'bg-[#CBEFD8]',
    },
  ];

  return (
    <div>
      <p className="mb-3 text-center text-sm font-extrabold text-[#7A5442]">
        {t.eventInfo.countdownTitle}
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {items.map((item) => (
          <div
            key={item.label}
            className={`pixel-box-sm flex flex-col items-center justify-center px-2 py-3.5 sm:py-4 ${item.bg}`}
          >
            <span className="font-pixel text-lg sm:text-2xl text-[#3E261B] tabular-nums">
              {item.value}
            </span>
            <span className="mt-1.5 text-xs font-extrabold text-[#5C3D2E]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
