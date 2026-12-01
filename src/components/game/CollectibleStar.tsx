'use client';

import React, { useState } from 'react';
import { PixelHeart, PixelStar } from '../pixel/PixelSprites';
import { audioEngine } from '../../utils/audioEngine';

interface CollectibleStarProps {
  id: string;
  collected: boolean;
  label: string;
  ariaLabel: string;
  onCollect: (id: string) => void;
  size?: number;
  className?: string;
}

const CELEBRATION_BURST = [
  { x: '-36px', y: '-34px', kind: 'star' as const, size: 14, delay: '0s' },
  { x: '38px', y: '-30px', kind: 'heart' as const, size: 13, delay: '0.04s' },
  { x: '-44px', y: '6px', kind: 'heart' as const, size: 12, delay: '0.08s' },
  { x: '44px', y: '8px', kind: 'star' as const, size: 14, delay: '0.06s' },
  { x: '0px', y: '-48px', kind: 'star' as const, size: 16, delay: '0.02s' },
];

export const CollectibleStar: React.FC<CollectibleStarProps> = ({
  id,
  collected,
  label,
  ariaLabel,
  onCollect,
  size = 44,
  className = '',
}) => {
  const [justCollected, setJustCollected] = useState(false);

  const handleClick = () => {
    if (collected) return;
    audioEngine.playSfx('star');
    setJustCollected(true);
    onCollect(id);
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      {!collected ? (
        <button
          type="button"
          onClick={handleClick}
          aria-label={ariaLabel}
          className="group relative flex h-14 w-14 items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5C3D2E]"
        >
          {/* Soft warm golden pixel aura */}
          <span
            className="pointer-events-none absolute inset-0 bg-[#FFF3B8]/55 animate-glow-breath"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute inset-1 border-2 border-dashed border-[#F6C94E] animate-pulse-pixel"
            aria-hidden="true"
          />
          <span className="relative z-10 animate-bob-gentle transition-transform duration-150 group-hover:scale-115">
            <PixelStar size={size} />
          </span>
        </button>
      ) : null}

      {justCollected && (
        <>
          {/* Multi-particle Star & Heart Celebration Burst */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
            aria-hidden="true"
          >
            {CELEBRATION_BURST.map((p, idx) => (
              <div
                key={idx}
                className="absolute animate-star-burst"
                style={
                  {
                    '--burst-x': p.x,
                    '--burst-y': p.y,
                    animationDelay: p.delay,
                  } as React.CSSProperties
                }
              >
                {p.kind === 'star' ? (
                  <PixelStar size={p.size} />
                ) : (
                  <PixelHeart size={p.size} />
                )}
              </div>
            ))}
          </div>

          <div
            className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-pixel text-xs text-[#3E261B] bg-[#FDE69A] border-2 border-[#5C3D2E] px-3 py-1.5 shadow-[3px_3px_0px_#5C3D2E] animate-star-pop z-30"
            role="status"
          >
            {label}
          </div>
        </>
      )}
    </div>
  );
};
