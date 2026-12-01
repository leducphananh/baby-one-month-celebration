import React, { useState } from 'react';
import { Check, Copy, Eye, EyeOff } from 'lucide-react';
import { BABY_CONFIG, type Locale } from '../../config/babyConfig';
import type { TranslationDict } from '../../i18n';
import {
  loadLocalWishes,
  submitWish,
  type WishSubmission,
} from '../../services/rsvpService';
import { audioEngine } from '../../utils/audioEngine';
import {
  PixelGiftBox,
  PixelQRPlaceholder,
  PixelStar,
} from '../pixel/PixelSprites';

interface WishesSectionProps {
  locale: Locale;
  t: TranslationDict;
}

export const WishesSection: React.FC<WishesSectionProps> = ({ locale, t }) => {
  const [sender, setSender] = useState('');
  const [wishText, setWishText] = useState('');
  const [wishError, setWishError] = useState<string | null>(null);
  const [wishFeedback, setWishFeedback] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [savedWishes, setSavedWishes] = useState<WishSubmission[]>(() =>
    loadLocalWishes()
  );

  const [showBankInfo, setShowBankInfo] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleWishSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setWishError(null);
    setWishFeedback(null);

    if (!sender.trim() || !wishText.trim()) {
      setWishError(t.wishes.wishError);
      return;
    }

    setSubmitting(true);
    const result = await submitWish(sender, wishText);
    setSubmitting(false);

    if (!result.ok || !result.data) {
      setWishError(t.rsvp.errors.genericError);
      return;
    }

    audioEngine.playSfx('heart');
    setSavedWishes((prev) => [result.data!, ...prev]);
    setSender('');
    setWishText('');
    setWishFeedback(
      result.persistedToBackend
        ? t.wishes.wishSuccessBackend
        : t.wishes.wishSuccess
    );
  };

  const handleCopyAccount = async () => {
    const clean = BABY_CONFIG.bank.accountNumber.replace(/\s+/g, '');
    try {
      await navigator.clipboard.writeText(clean);
      audioEngine.playSfx('click');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored silently if clipboard blocked
    }
  };

  const allWishes = [...savedWishes, ...t.wishes.seedWishes];

  return (
    <section
      id="wishes"
      className="w-full border-t-[3px] border-[#5C3D2E] bg-[#FFFBF2] px-4 py-12 sm:py-16"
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
            {t.wishes.title}
          </h2>
          <p className="mt-2 max-w-2xl mx-auto text-sm sm:text-base font-semibold text-[#7A5442]">
            {t.wishes.subtitle}
          </p>
        </div>

        {/* Two-column Wish Form + Guestbook Wall */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start">
          {/* Left: Send a Wish Form */}
          <form
            onSubmit={handleWishSubmit}
            noValidate
            className="pixel-box bg-[#FFFDF8] p-5 sm:p-6 space-y-4"
          >
            <div>
              <label
                htmlFor="wish-sender"
                className="block text-sm font-extrabold text-[#3E261B]"
              >
                {t.wishes.senderLabel}
              </label>
              <input
                id="wish-sender"
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder={t.wishes.senderPlaceholder}
                className="mt-1.5 w-full border-2 border-[#5C3D2E] bg-[#FFFBF2] px-3.5 py-2.5 text-base font-semibold text-[#3E261B] placeholder:text-[#A89184] focus:bg-white focus:outline-2 focus:outline-[#F6C94E]"
              />
            </div>

            <div>
              <label
                htmlFor="wish-text"
                className="block text-sm font-extrabold text-[#3E261B]"
              >
                {t.wishes.wishLabel}
              </label>
              <textarea
                id="wish-text"
                rows={4}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder={t.wishes.wishPlaceholder}
                className="mt-1.5 w-full border-2 border-[#5C3D2E] bg-[#FFFBF2] px-3.5 py-2.5 text-base font-semibold text-[#3E261B] placeholder:text-[#A89184] focus:bg-white focus:outline-2 focus:outline-[#F6C94E]"
              />
            </div>

            {wishError && (
              <p
                className="border-2 border-[#B33951] bg-[#FFE7EC] px-3 py-2 text-sm font-bold text-[#8A2237]"
                role="alert"
              >
                {wishError}
              </p>
            )}

            {wishFeedback && (
              <p
                className="border-2 border-[#3B8258] bg-[#EAF8EF] px-3 py-2 text-sm font-bold text-[#255C3C]"
                role="status"
              >
                {wishFeedback}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="pixel-btn inline-flex min-h-[46px] w-full items-center justify-center bg-[#FDE69A] px-5 py-2.5 text-sm sm:text-base font-extrabold text-[#3E261B] hover:bg-[#FFF0B8] disabled:opacity-60 cursor-pointer"
            >
              {t.wishes.submitWish}
            </button>
          </form>

          {/* Right: Warm Guestbook Wall */}
          <div className="pixel-box bg-[#FFF5E4] p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <PixelStar size={18} />
              <h3 className="text-base font-extrabold text-[#3E261B]">
                {t.wishes.wallTitle}
              </h3>
            </div>

            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {allWishes.map((w) => (
                <article
                  key={w.id}
                  className="border-2 border-[#5C3D2E] bg-[#FFFDF8] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#8A6B5C]">
                    <span className="text-sm text-[#3E261B]">{w.sender}</span>
                    <span>{w.createdAt}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#4A2E20]">
                    {w.message}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Soft Minimal Optional Gift & Reveal/Hide Bank Info */}
        <div className="pixel-box mt-8 bg-[#FFFDF8] p-5 sm:p-7 text-center">
          <div className="mx-auto flex max-w-xl flex-col items-center">
            <PixelGiftBox size={48} boxColor="#FAD4DF" ribbonColor="#F6C94E" />
            <h3 className="mt-3 text-lg font-extrabold text-[#3E261B]">
              {t.wishes.giftBoxTitle}
            </h3>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#7A5442]">
              {t.wishes.giftBoxDesc}
            </p>

            <button
              type="button"
              onClick={() => {
                audioEngine.playSfx('click');
                setShowBankInfo((prev) => !prev);
              }}
              aria-expanded={showBankInfo}
              className="mt-4 inline-flex min-h-[42px] items-center justify-center gap-2 border-2 border-[#5C3D2E] bg-[#FFF5E4] px-5 py-2 text-sm font-extrabold text-[#3E261B] hover:bg-[#CFEBF9] transition-colors cursor-pointer"
            >
              {showBankInfo ? (
                <>
                  <EyeOff className="h-4 w-4" />
                  <span>{t.wishes.hideBankBtn}</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" />
                  <span>{t.wishes.showBankBtn}</span>
                </>
              )}
            </button>
          </div>

          {showBankInfo && (
            <div className="mt-6 grid grid-cols-1 items-center gap-6 border-t-2 border-dashed border-[#DFC4B2] pt-6 sm:grid-cols-2 text-left">
              {/* Bank Text Details */}
              <div className="space-y-2.5 text-sm">
                <div>
                  <span className="block text-xs font-extrabold text-[#8A6B5C]">
                    {t.wishes.bankLabels.bank}
                  </span>
                  <span className="font-extrabold text-[#3E261B]">
                    {BABY_CONFIG.bank.bankName}
                  </span>
                </div>

                <div>
                  <span className="block text-xs font-extrabold text-[#8A6B5C]">
                    {t.wishes.bankLabels.account}
                  </span>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <span className="font-pixel text-sm text-[#3E261B] tabular-nums">
                      {BABY_CONFIG.bank.accountNumber}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="inline-flex items-center gap-1 border-2 border-[#5C3D2E] bg-[#CBEFD8] px-2.5 py-1 text-xs font-extrabold text-[#3E261B] hover:bg-[#B2E3C4] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{t.wishes.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.wishes.copyAccount}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-extrabold text-[#8A6B5C]">
                    {t.wishes.bankLabels.holder}
                  </span>
                  <span className="font-extrabold text-[#3E261B]">
                    {BABY_CONFIG.bank.accountHolder}
                  </span>
                </div>

                <div>
                  <span className="block text-xs font-extrabold text-[#8A6B5C]">
                    {t.wishes.bankLabels.note}
                  </span>
                  <span className="font-bold text-[#6E4B3A]">
                    {BABY_CONFIG.bank.transferNote}
                  </span>
                </div>
              </div>

              {/* QR Code Placeholder / Configured QR Image */}
              <div className="flex flex-col items-center justify-center">
                <div className="border-[3px] border-[#5C3D2E] bg-white p-3">
                  {BABY_CONFIG.bank.qrImageUrl ? (
                    <img
                      src={BABY_CONFIG.bank.qrImageUrl}
                      alt="Bank QR Code"
                      referrerPolicy="no-referrer"
                      className="h-36 w-36 object-contain"
                    />
                  ) : (
                    <PixelQRPlaceholder size={136} />
                  )}
                </div>
                <p className="mt-2 max-w-[220px] text-center text-xs font-semibold text-[#8A6B5C]">
                  {t.wishes.qrCaption}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
