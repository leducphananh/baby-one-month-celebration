'use client';

import React from 'react';
import { CalendarPlus, Clock, Download, MapPin } from 'lucide-react';
import { BABY_CONFIG, type Locale } from '../../config/babyConfig';
import type { TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import { Countdown } from './Countdown';

interface EventInformationProps {
  locale: Locale;
  t: TranslationDict;
}

function formatGoogleCalendarDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function buildGoogleCalendarUrl(locale: Locale): string {
  const start = formatGoogleCalendarDate(BABY_CONFIG.event.celebrationDateISO);
  const end = formatGoogleCalendarDate(BABY_CONFIG.event.celebrationEndISO);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: BABY_CONFIG.event.calendarTitle[locale],
    dates: `${start}/${end}`,
    details: BABY_CONFIG.event.calendarDescription[locale],
    location: `${BABY_CONFIG.event.venueName[locale]}, ${BABY_CONFIG.event.venueAddress[locale]}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadIcsFile(locale: Locale): void {
  const start = formatGoogleCalendarDate(BABY_CONFIG.event.celebrationDateISO);
  const end = formatGoogleCalendarDate(BABY_CONFIG.event.celebrationEndISO);
  const title = BABY_CONFIG.event.calendarTitle[locale];
  const desc = BABY_CONFIG.event.calendarDescription[locale];
  const loc = `${BABY_CONFIG.event.venueName[locale]}, ${BABY_CONFIG.event.venueAddress[locale]}`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pixel Baby Adventure//One Month Celebration//EN',
    'BEGIN:VEVENT',
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${desc}`,
    `LOCATION:${loc}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'tiec-day-thang.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const EventInformation: React.FC<EventInformationProps> = ({
  locale,
  t,
}) => {
  const googleCalendarUrl = buildGoogleCalendarUrl(locale);

  return (
    <section
      id="event-information"
      className="w-full border-t-[3px] border-[#5C3D2E] bg-[#FFF5E4] px-4 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h2
            className={`text-[#3E261B] text-balance ${
              locale === 'en'
                ? 'font-pixel text-lg sm:text-2xl leading-relaxed'
                : 'font-pixel-vi text-2xl sm:text-3xl'
            }`}
          >
            {t.eventInfo.title}
          </h2>
        </div>

        {/* Dynamic Live Countdown */}
        <div className="mx-auto mt-7 max-w-2xl">
          <Countdown t={t} />
        </div>

        {/* Details Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Date & Time Card */}
          <div className="pixel-box bg-[#FFFDF8] p-5 sm:p-6">
            <div className="flex items-center gap-2.5 text-[#7A5442]">
              <Clock className="h-5 w-5 shrink-0" strokeWidth={2.4} />
              <h3 className="text-sm font-extrabold uppercase tracking-wider">
                {BABY_CONFIG.event.timeDisplay[locale]
                  ? `${t.eventInfo.dateLabel} · ${t.eventInfo.timeLabel}`
                  : t.eventInfo.dateLabel}
              </h3>
            </div>
            <p className="mt-3 text-lg sm:text-xl font-extrabold text-[#3E261B]">
              {BABY_CONFIG.event.dateDisplay[locale]}
            </p>
            {BABY_CONFIG.event.timeDisplay[locale] && (
              <p className="mt-1 text-base font-bold text-[#6E4B3A]">
                {BABY_CONFIG.event.timeDisplay[locale]}
              </p>
            )}
          </div>

          {/* Venue & Address Card */}
          <div className="pixel-box bg-[#FFFDF8] p-5 sm:p-6">
            <div className="flex items-center gap-2.5 text-[#7A5442]">
              <MapPin className="h-5 w-5 shrink-0" strokeWidth={2.4} />
              <h3 className="text-sm font-extrabold uppercase tracking-wider">
                {t.eventInfo.venueLabel}
              </h3>
            </div>
            <p className="mt-3 text-lg sm:text-xl font-extrabold text-[#3E261B]">
              {BABY_CONFIG.event.venueName[locale]}
            </p>
            <p className="mt-1 text-sm sm:text-base font-semibold leading-relaxed text-[#6E4B3A]">
              {BABY_CONFIG.event.venueAddress[locale]}
            </p>
          </div>
        </div>

        {/* Map & Calendar Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href={BABY_CONFIG.event.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audioEngine.playSfx('click')}
            className="pixel-btn inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#CBEFD8] px-6 py-3 text-sm sm:text-base font-extrabold text-[#3E261B] hover:bg-[#B7E6C8] whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span>{t.eventInfo.viewMapButton}</span>
          </a>

          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audioEngine.playSfx('click')}
            className="pixel-btn inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#CFEBF9] px-6 py-3 text-sm sm:text-base font-extrabold text-[#3E261B] hover:bg-[#B9E0F5] whitespace-nowrap"
          >
            <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span>{t.eventInfo.addCalendarButton}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSfx('click');
              downloadIcsFile(locale);
            }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 border-2 border-[#5C3D2E] bg-[#FFFDF8] px-5 py-3 text-sm font-extrabold text-[#5C3D2E] hover:bg-[#FDE69A] hover:text-[#3E261B] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="h-4 w-4 shrink-0" strokeWidth={2.4} />
            <span>{t.eventInfo.downloadIcsButton}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
