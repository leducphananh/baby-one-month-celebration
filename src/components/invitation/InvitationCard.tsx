'use client';

import React from 'react';
import { BABY_CONFIG, type Locale } from '../../config/babyConfig';
import type { TranslationDict } from '../../i18n';
import {
  PixelBalloon,
  PixelFlower,
  PixelHeart,
  PixelPacifier,
  PixelStar,
  PixelTeddyBear,
} from '../pixel/PixelSprites';

interface InvitationCardProps {
  locale: Locale;
  t: TranslationDict;
}

export const InvitationCard: React.FC<InvitationCardProps> = ({
  locale,
  t,
}) => {
  const rows = [
    { label: t.invitation.labels.baby, value: BABY_CONFIG.baby.name },
    {
      label: t.invitation.labels.dob,
      value: BABY_CONFIG.baby.dateOfBirthDisplay[locale],
    },
    {
      label: t.invitation.labels.date,
      value: BABY_CONFIG.event.dateDisplay[locale],
    },
    {
      label: t.invitation.labels.time,
      value: BABY_CONFIG.event.timeDisplay[locale],
    },
    {
      label: t.invitation.labels.venue,
      value: BABY_CONFIG.event.venueName[locale],
    },
    {
      label: t.invitation.labels.address,
      value: BABY_CONFIG.event.venueAddress[locale],
    },
  ].filter((row) => Boolean(row.value));

  return (
    <section
      id="official-invitation"
      className="relative w-full bg-[#FFFBF2] pixel-dither-light px-4 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-3xl animate-card-unfurl">
        {/* Ornate Double-Framed Pixel-Art Official Invitation Card */}
        <div className="pixel-box-ornate relative bg-[#FFFDF8] px-6 py-8 sm:px-12 sm:py-12 md:px-14">
          {/* Corner Golden Pixel Stars */}
          <div
            className="pointer-events-none absolute -left-3.5 -top-3.5 animate-twinkle"
            aria-hidden="true"
          >
            <PixelStar size={30} />
          </div>
          <div
            className="pointer-events-none absolute -right-3.5 -top-3.5 animate-twinkle"
            style={{ animationDelay: '0.7s' }}
            aria-hidden="true"
          >
            <PixelStar size={30} variant="soft" />
          </div>
          <div
            className="pointer-events-none absolute -left-3.5 -bottom-3.5"
            aria-hidden="true"
          >
            <PixelStar size={24} variant="soft" />
          </div>
          <div
            className="pointer-events-none absolute -right-3.5 -bottom-3.5"
            aria-hidden="true"
          >
            <PixelStar size={24} />
          </div>

          {/* Side Floating Pastel Balloons (Desktop) */}
          <div
            className="pointer-events-none hidden sm:block absolute left-6 top-8 animate-float-slow"
            aria-hidden="true"
          >
            <PixelBalloon size={32} color="pink" />
          </div>
          <div
            className="pointer-events-none hidden sm:block absolute right-6 top-8 animate-float-slow"
            style={{ animationDelay: '0.6s' }}
            aria-hidden="true"
          >
            <PixelBalloon size={32} color="blue" />
          </div>

          {/* Card Content */}
          <div className="relative z-10 text-center">
            <p className="text-xs font-extrabold tracking-widest text-[#8A6B5C]">
              {t.invitation.sectionKicker}
            </p>

            <h2
              className={`mt-2.5 text-[#3E261B] text-balance ${
                locale === 'en'
                  ? 'font-pixel text-base sm:text-xl leading-relaxed'
                  : 'font-pixel-vi text-2xl sm:text-4xl leading-snug'
              }`}
            >
              {t.invitation.title}
            </h2>

            {/* Delicate Pixel Floral & Baby Garland Divider */}
            <div
              className="my-5 flex items-center justify-center gap-3"
              aria-hidden="true"
            >
              <span className="h-[2px] w-10 sm:w-16 bg-[#DFC4B2]" />
              <PixelFlower size={22} petal="#FAD4DF" />
              <PixelHeart size={18} />
              <PixelStar size={20} />
              <PixelHeart size={18} color="#FDE69A" />
              <PixelFlower size={22} petal="#CFEBF9" />
              <span className="h-[2px] w-10 sm:w-16 bg-[#DFC4B2]" />
            </div>

            {/* Baby Spotlight Centerpiece */}
            <div className="mx-auto mb-5 inline-flex flex-col items-center border-y-2 border-dashed border-[#DFC4B2] px-6 py-3">
              <p className="font-pixel-vi text-xl sm:text-2xl text-[#A05B4B]">
                {BABY_CONFIG.baby.name}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#8A6B5C]">
                {BABY_CONFIG.baby.dateOfBirthDisplay[locale]} ·{' '}
                {BABY_CONFIG.baby.genderLabel[locale]}
              </p>
            </div>

            {/* Warm Vietnamese / English Family Message */}
            <div className="mx-auto max-w-xl space-y-3.5 text-base sm:text-[17px] font-semibold leading-relaxed text-[#4A2E20]">
              <p>{t.invitation.messageParagraph1}</p>
              <p className="font-extrabold text-[#3E261B]">
                {t.invitation.messageParagraph2}
              </p>
            </div>

            {/* Clean High-Hierarchy Event Information Table */}
            <div className="mt-8 border-[3px] border-[#5C3D2E] bg-[#FFF8EB] p-4 sm:p-6 text-left shadow-[3px_3px_0px_rgba(92,61,46,0.16)]">
              <dl className="divide-y-2 divide-dashed divide-[#E6D0BF]">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-4 sm:items-baseline"
                  >
                    <dt className="text-xs sm:text-sm font-extrabold text-[#7A5442] sm:col-span-4">
                      {row.label}
                    </dt>
                    <dd className="text-sm sm:text-base font-extrabold text-[#3E261B] sm:col-span-8 leading-snug">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Charming Pixel Illustration Lockup & Family Signature */}
            <div className="mt-7 flex items-end justify-center gap-4 sm:gap-6">
              <PixelFlower
                size={24}
                petal="#CBEFD8"
                className="animate-flower-sway"
              />
              <PixelPacifier size={26} className="mb-1" />
              <PixelTeddyBear size={52} />
              <PixelFlower
                size={24}
                petal="#FAD4DF"
                className="animate-flower-sway"
              />
            </div>
            <p className="mt-2.5 text-sm font-extrabold text-[#6E4B3A]">
              {BABY_CONFIG.baby.parentsNames[locale]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
