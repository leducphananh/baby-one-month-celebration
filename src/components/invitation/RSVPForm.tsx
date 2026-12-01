'use client';

import React, { useState } from 'react';
import { Check, Info } from 'lucide-react';
import type { Locale } from '@/config/babyConfig';
import type { TranslationDict } from '@/i18n';
import { submitRSVP } from '@/services/rsvpService';
import { audioEngine } from '@/utils/audioEngine';
import { PixelHeart, PixelStar } from '../pixel/PixelSprites';

interface RSVPFormProps {
  locale: Locale;
  t: TranslationDict;
}

export const RSVPForm: React.FC<RSVPFormProps> = ({ locale, t }) => {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<boolean>(true);
  const [guestCount, setGuestCount] = useState<number>(1);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedState, setSubmittedState] = useState<{
    persistedToBackend: boolean;
    mode?: 'google_sheet' | 'supabase' | 'local';
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = guestName.trim();
    if (!trimmedName || trimmedName.length < 2) {
      setError(t.rsvp.errors.nameRequired);
      return;
    }

    if (attending && (guestCount < 1 || guestCount > 10)) {
      setError(t.rsvp.errors.guestsInvalid);
      return;
    }

    setSubmitting(true);
    const result = await submitRSVP({
      guestName: trimmedName,
      phone: phone.trim(),
      attending,
      guestCount: attending ? guestCount : 0,
      message: message.trim(),
      website,
    });
    setSubmitting(false);

    if (!result.ok) {
      if (result.code === 'INVALID_PHONE') {
        setError(t.rsvp.errors.phoneInvalid);
      } else if (result.code === 'INVALID_MESSAGE') {
        setError(t.rsvp.errors.messageInvalid);
      } else if (result.code === 'INVALID_NAME') {
        setError(t.rsvp.errors.nameRequired);
      } else {
        setError(t.rsvp.errors.genericError);
      }
      return;
    }

    audioEngine.playSfx('levelComplete');
    setSubmittedState({
      persistedToBackend: result.persistedToBackend,
      mode: result.mode,
    });
  };

  const handleReset = () => {
    audioEngine.playSfx('click');
    setGuestName('');
    setPhone('');
    setAttending(true);
    setGuestCount(1);
    setMessage('');
    setWebsite('');
    setError(null);
    setSubmittedState(null);
  };

  return (
    <section
      id="rsvp"
      className="w-full border-t-[3px] border-[#5C3D2E] bg-[#FCEEF4] px-4 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <div
            className="mb-2 flex items-center justify-center gap-2"
            aria-hidden="true"
          >
            <PixelHeart size={20} />
            <PixelStar size={20} />
            <PixelHeart size={20} />
          </div>
          <h2
            className={`text-[#3E261B] text-balance ${
              locale === 'en'
                ? 'font-pixel text-base sm:text-xl leading-relaxed'
                : 'font-pixel-vi text-2xl sm:text-3xl'
            }`}
          >
            {t.rsvp.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base font-semibold text-[#7A5442]">
            {t.rsvp.subtitle}
          </p>
        </div>

        <div className="pixel-box mt-7 bg-[#FFFDF8] p-5 sm:p-8">
          {submittedState ? (
            <div className="py-4 text-center">
              <div className="mb-3 flex items-center justify-center gap-3">
                <PixelStar size={28} className="animate-bob-gentle" />
                <PixelHeart size={30} />
                <PixelStar size={28} className="animate-bob-gentle" />
              </div>

              <h3 className="font-pixel-vi text-xl sm:text-2xl text-[#3E261B]">
                {t.rsvp.successTitle}
              </h3>
              <p className="mt-2 text-base font-bold text-[#5C3D2E]">
                {t.rsvp.successMessage}
              </p>

              {/* Honest Persistence Notice */}
              <div className="mt-5 flex items-start gap-2.5 border-2 border-[#5C3D2E] bg-[#FFF5E4] p-3.5 text-left text-xs sm:text-sm font-semibold text-[#6E4B3A]">
                <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#8A6B5C]" />
                <span>
                  {submittedState.mode === 'google_sheet'
                    ? t.rsvp.googleSheetSavedNotice
                    : submittedState.persistedToBackend
                      ? t.rsvp.backendSavedNotice
                      : t.rsvp.localModeNotice}
                </span>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center border-2 border-[#5C3D2E] bg-[#FFF5E4] px-5 py-2 text-sm font-extrabold text-[#3E261B] hover:bg-[#FDE69A] cursor-pointer"
              >
                {t.rsvp.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden Honeypot Anti-Bot Field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="rsvp-website">Website</label>
                <input
                  id="rsvp-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {/* Guest Name */}
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-sm font-extrabold text-[#3E261B]"
                >
                  {t.rsvp.fields.name} <span className="text-[#C84B66]">*</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={t.rsvp.fields.namePlaceholder}
                  className="mt-1.5 w-full border-2 border-[#5C3D2E] bg-[#FFFBF2] px-3.5 py-2.5 text-base font-semibold text-[#3E261B] placeholder:text-[#A89184] focus:bg-white focus:outline-2 focus:outline-[#F48CA5]"
                />
              </div>

              {/* Phone (Optional) */}
              <div>
                <label
                  htmlFor="rsvp-phone"
                  className="block text-sm font-extrabold text-[#3E261B]"
                >
                  {t.rsvp.fields.phone}
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.rsvp.fields.phonePlaceholder}
                  className="mt-1.5 w-full border-2 border-[#5C3D2E] bg-[#FFFBF2] px-3.5 py-2.5 text-base font-semibold text-[#3E261B] placeholder:text-[#A89184] focus:bg-white focus:outline-2 focus:outline-[#F48CA5]"
                />
              </div>

              {/* Attendance Toggle YES / NO */}
              <div>
                <span className="block text-sm font-extrabold text-[#3E261B]">
                  {t.rsvp.fields.attendance}
                </span>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('click');
                      setAttending(true);
                    }}
                    className={`flex min-h-[46px] items-center justify-center gap-2 border-2 border-[#5C3D2E] px-4 py-2.5 text-sm font-extrabold transition-colors cursor-pointer ${
                      attending
                        ? 'bg-[#CBEFD8] text-[#3E261B]'
                        : 'bg-[#FFFBF2] text-[#7A5442] hover:bg-[#FFF5E4]'
                    }`}
                    aria-pressed={attending}
                  >
                    {attending && <Check className="h-4 w-4 shrink-0" strokeWidth={3} />}
                    <span>{t.rsvp.fields.attendYes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      audioEngine.playSfx('click');
                      setAttending(false);
                    }}
                    className={`flex min-h-[46px] items-center justify-center gap-2 border-2 border-[#5C3D2E] px-4 py-2.5 text-sm font-extrabold transition-colors cursor-pointer ${
                      !attending
                        ? 'bg-[#DFD5F5] text-[#3E261B]'
                        : 'bg-[#FFFBF2] text-[#7A5442] hover:bg-[#FFF5E4]'
                    }`}
                    aria-pressed={!attending}
                  >
                    {!attending && <Check className="h-4 w-4 shrink-0" strokeWidth={3} />}
                    <span>{t.rsvp.fields.attendNo}</span>
                  </button>
                </div>
              </div>

              {/* Number of Guests (shown when attending) */}
              {attending && (
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block text-sm font-extrabold text-[#3E261B]"
                  >
                    {t.rsvp.fields.guests}
                  </label>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => {
                          audioEngine.playSfx('click');
                          setGuestCount(num);
                        }}
                        className={`h-10 w-10 border-2 border-[#5C3D2E] font-pixel text-xs transition-colors cursor-pointer ${
                          guestCount === num
                            ? 'bg-[#FDE69A] text-[#3E261B]'
                            : 'bg-[#FFFBF2] text-[#7A5442] hover:bg-[#FFF5E4]'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <input
                      id="rsvp-guests"
                      type="number"
                      min={1}
                      max={10}
                      value={guestCount}
                      onChange={(e) =>
                        setGuestCount(
                          Math.max(1, Math.min(10, Number(e.target.value) || 1))
                        )
                      }
                      aria-label={t.rsvp.fields.guests}
                      className="h-10 w-16 border-2 border-[#5C3D2E] bg-[#FFFBF2] px-2 text-center font-extrabold text-[#3E261B] tabular-nums"
                    />
                  </div>
                </div>
              )}

              {/* Message to Family */}
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block text-sm font-extrabold text-[#3E261B]"
                >
                  {t.rsvp.fields.message}
                </label>
                <textarea
                  id="rsvp-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.rsvp.fields.messagePlaceholder}
                  className="mt-1.5 w-full border-2 border-[#5C3D2E] bg-[#FFFBF2] px-3.5 py-2.5 text-base font-semibold text-[#3E261B] placeholder:text-[#A89184] focus:bg-white focus:outline-2 focus:outline-[#F48CA5]"
                />
              </div>

              {error && (
                <p
                  className="border-2 border-[#B33951] bg-[#FFE7EC] px-3.5 py-2.5 text-sm font-bold text-[#8A2237]"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="pixel-btn inline-flex min-h-[50px] w-full items-center justify-center bg-[#FAD4DF] px-6 py-3 text-sm sm:text-base font-extrabold text-[#3E261B] hover:bg-[#F7C2D2] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? t.rsvp.submitting : t.rsvp.submitButton}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
