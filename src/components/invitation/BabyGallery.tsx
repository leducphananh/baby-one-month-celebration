'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BABY_CONFIG, type Locale } from '../../config/babyConfig';
import type { TranslationDict } from '../../i18n';
import { audioEngine } from '../../utils/audioEngine';
import { PixelFlower, PixelStar } from '../pixel/PixelSprites';

interface BabyGalleryProps {
  locale: Locale;
  t: TranslationDict;
}

export const BabyGallery: React.FC<BabyGalleryProps> = ({ locale, t }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const photos = BABY_CONFIG.gallery;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx + 1) % photos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, photos.length]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="baby-gallery"
      className="w-full border-t-[3px] border-[#5C3D2E] bg-[#FFFBF2] px-4 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <div
            className="mb-2 flex items-center justify-center gap-2.5"
            aria-hidden="true"
          >
            <PixelFlower size={20} petal="#FAD4DF" />
            <PixelStar size={20} />
            <PixelFlower size={20} petal="#CFEBF9" />
          </div>
          <h2
            className={`text-[#3E261B] text-balance ${
              locale === 'en'
                ? 'font-pixel text-lg sm:text-2xl leading-relaxed'
                : 'font-pixel-vi text-2xl sm:text-3xl'
            }`}
          >
            {t.gallery.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base font-semibold text-[#7A5442]">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Pixel-Framed Natural Baby Photographs Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => {
            const isBroken = failedImages[photo.id];
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  audioEngine.playSfx('click');
                  setSelectedIndex(index);
                }}
                className="pixel-photo-frame group relative flex flex-col p-3 text-left transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5C3D2E]"
              >
                {/* Decorative corner pixel star on alternate frames */}
                <div
                  className="pointer-events-none absolute -right-2.5 -top-2.5 z-10"
                  aria-hidden="true"
                >
                  <PixelStar
                    size={20}
                    variant={index % 2 === 0 ? 'gold' : 'soft'}
                  />
                </div>

                {/* Natural Unpixelated Baby Photograph */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-2 border-[#5C3D2E] bg-[#FFF5E4]">
                  {!isBroken ? (
                    <img
                      src={photo.src}
                      alt={photo.alt[locale]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [photo.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#FFF5E4] p-4 text-center">
                      <PixelStar size={32} />
                      <span className="mt-2 text-xs font-bold text-[#7A5442]">
                        {photo.dayLabel[locale]}
                      </span>
                    </div>
                  )}
                </div>

                {/* Clean Unboxed Milestone Label & Caption */}
                <div className="mt-3 px-1">
                  <p className="text-xs font-extrabold text-[#A05B4B]">
                    {photo.dayLabel[locale]}
                  </p>
                  <p className="mt-1 text-sm font-bold leading-snug text-[#3E261B]">
                    {photo.caption[locale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Click-to-Expand Lightbox */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E1E17]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt[locale]}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="pixel-box relative w-full max-w-3xl bg-[#FFFBF2] p-3 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Controls */}
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#7A5442]">
                {activePhoto.dayLabel[locale]} · {selectedIndex + 1} /{' '}
                {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#5C3D2E] bg-[#FFF5E4] text-[#3E261B] hover:bg-[#FAD4DF] cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>

            {/* Natural Full-Resolution Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden border-[3px] border-[#5C3D2E] bg-[#FFF5E4]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt[locale]}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Caption & Prev/Next Controls */}
            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  audioEngine.playSfx('click');
                  setSelectedIndex(
                    (selectedIndex - 1 + photos.length) % photos.length
                  );
                }}
                aria-label={t.gallery.prevPhoto}
                className="inline-flex h-10 w-10 items-center justify-center border-2 border-[#5C3D2E] bg-[#FFF5E4] text-[#3E261B] hover:bg-[#FDE69A] cursor-pointer shrink-0"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <p className="text-center text-sm sm:text-base font-bold text-[#3E261B]">
                {activePhoto.caption[locale]}
              </p>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playSfx('click');
                  setSelectedIndex((selectedIndex + 1) % photos.length);
                }}
                aria-label={t.gallery.nextPhoto}
                className="inline-flex h-10 w-10 items-center justify-center border-2 border-[#5C3D2E] bg-[#FFF5E4] text-[#3E261B] hover:bg-[#FDE69A] cursor-pointer shrink-0"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
