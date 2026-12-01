'use client';

import React, { useEffect, useState } from 'react';

/**
 * CONSISTENT 16-BIT PIXEL ART SPRITE & SCENERY LIBRARY
 * Every sprite uses integer coordinates on crispEdges SVG grids,
 * unified warm-brown outlines (#5C3D2E), and a cohesive pastel palette.
 */

export type BabyPose =
  | 'sleeping'
  | 'idle'
  | 'waving'
  | 'crawling'
  | 'sitting'
  | 'happy'
  | 'celebrating';

interface BabyCharacterProps {
  pose: BabyPose;
  size?: number;
  className?: string;
}

/**
 * Upgraded 32x32 16-bit pixel-art Baby Character!
 * 100% consistent identity across every single level:
 * - Same sculpted chubby head, iconic hair curl on crown, warm peach skin & cheek highlights
 * - Same pastel mint romper with cream scalloped collar & embroidered golden star button
 * - Expressive 3-frame animation cycle tailored to each pose
 */
export const BabyCharacter: React.FC<BabyCharacterProps> = ({
  pose,
  size = 118,
  className = '',
}) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const intervalMs =
      pose === 'sleeping'
        ? 850
        : pose === 'celebrating' || pose === 'happy'
          ? 340
          : 460;
    const id = window.setInterval(() => {
      setFrame((f) => (f + 1) % 3);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [pose]);

  const O = '#5C3D2E'; // Warm brown crisp outline
  const SKIN = '#FFE4CE';
  const SKIN_HI = '#FFF2E6';
  const SKIN_SH = '#F4C6A6';
  const CHEEK = '#F7A1B3';
  const CHEEK_HI = '#FFD1DC';
  const HAIR = '#6B442E';
  const HAIR_HI = '#916044';
  const ROMPER = '#CBEFD8';
  const ROMPER_HI = '#E3F8EA';
  const ROMPER_SH = '#95D4AE';
  const COLLAR = '#FFFBF2';
  const STAR = '#F6C94E';
  const STAR_HI = '#FFF3B8';
  const HAT_PINK = '#FAD4DF';
  const HAT_BLUE = '#CFEBF9';
  const RIBBON = '#F48CA5';

  const isBlink = (pose === 'idle' || pose === 'sitting') && frame === 2;
  const wavePhase = (pose === 'waving' || pose === 'happy' || pose === 'celebrating') && frame === 1;
  const breathY = pose === 'sleeping' && frame === 1 ? 0.5 : 0;
  const hopY = (pose === 'celebrating' || pose === 'happy') && frame === 1 ? -1 : 0;
  const bodyShiftY = pose === 'sleeping' ? breathY : hopY;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 32 32"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        className="pixel-art overflow-visible"
        aria-label="Pixel baby character"
      >
        <g transform={`translate(0, ${bodyShiftY})`}>
          {/* Celebration Star Party Hat (Level 4 celebrating pose) */}
          {pose === 'celebrating' && (
            <g>
              {/* Golden Star Topper */}
              <rect x="15" y="0" width="2" height="1" fill={O} />
              <rect x="14" y="1" width="4" height="2" fill={STAR} />
              <rect x="15" y="1" width="1" height="1" fill={STAR_HI} />
              {/* Hat Cone */}
              <rect x="13" y="3" width="6" height="1" fill={O} />
              <rect x="13" y="4" width="6" height="1" fill={HAT_PINK} />
              <rect x="12" y="5" width="8" height="1" fill={HAT_BLUE} />
              <rect x="11" y="6" width="10" height="1" fill={HAT_PINK} />
              <rect x="10" y="7" width="12" height="1" fill={STAR} />
              {/* Hat Outline Edges */}
              <rect x="12" y="4" width="1" height="1" fill={O} />
              <rect x="19" y="4" width="1" height="1" fill={O} />
              <rect x="11" y="5" width="1" height="1" fill={O} />
              <rect x="20" y="5" width="1" height="1" fill={O} />
              <rect x="10" y="6" width="1" height="1" fill={O} />
              <rect x="21" y="6" width="1" height="1" fill={O} />
              {/* White Pom-pom Dots on Trim */}
              <rect x="11" y="7" width="1" height="1" fill="#FFFDF8" />
              <rect x="15" y="7" width="2" height="1" fill="#FFFDF8" />
              <rect x="20" y="7" width="1" height="1" fill="#FFFDF8" />
            </g>
          )}

          {/* Signature Cute Hair Curl on Top (Consistent across levels 0-3 & Final) */}
          {pose !== 'celebrating' && (
            <g>
              <rect x="14" y="4" width="4" height="1" fill={O} />
              <rect x="13" y="5" width="1" height="2" fill={O} />
              <rect x="18" y="5" width="1" height="1" fill={O} />
              <rect x="14" y="5" width="4" height="2" fill={HAIR} />
              <rect x="15" y="5" width="2" height="1" fill={HAIR_HI} />
              <rect x="12" y="6" width="2" height="1" fill={HAIR} />
            </g>
          )}

          {/* Sculpted Round Baby Head Outline */}
          <rect x="10" y="7" width="12" height="1" fill={O} />
          <rect x="9" y="8" width="1" height="1" fill={O} />
          <rect x="22" y="8" width="1" height="1" fill={O} />
          <rect x="8" y="9" width="1" height="7" fill={O} />
          <rect x="23" y="9" width="1" height="7" fill={O} />
          <rect x="9" y="16" width="1" height="1" fill={O} />
          <rect x="22" y="16" width="1" height="1" fill={O} />
          <rect x="10" y="17" width="12" height="1" fill={O} />

          {/* Tiny Rounded Ears */}
          <rect x="6" y="12" width="1" height="3" fill={O} />
          <rect x="7" y="11" width="1" height="1" fill={O} />
          <rect x="7" y="15" width="1" height="1" fill={O} />
          <rect x="7" y="12" width="1" height="3" fill={SKIN_SH} />

          <rect x="25" y="12" width="1" height="3" fill={O} />
          <rect x="24" y="11" width="1" height="1" fill={O} />
          <rect x="24" y="15" width="1" height="1" fill={O} />
          <rect x="24" y="12" width="1" height="3" fill={SKIN_SH} />

          {/* Face Base Fill + Soft Shading */}
          <rect x="10" y="8" width="12" height="1" fill={SKIN} />
          <rect x="9" y="9" width="14" height="7" fill={SKIN} />
          <rect x="10" y="16" width="12" height="1" fill={SKIN_SH} />
          {/* Forehead gentle light */}
          <rect x="13" y="10" width="6" height="1" fill={SKIN_HI} />

          {/* Soft Bangs / Baby Hair Framing */}
          <rect x="10" y="8" width="12" height="1" fill={HAIR} />
          <rect x="12" y="8" width="3" height="1" fill={HAIR_HI} />
          <rect x="9" y="9" width="3" height="1" fill={HAIR} />
          <rect x="14" y="9" width="4" height="1" fill={HAIR} />
          <rect x="20" y="9" width="3" height="1" fill={HAIR} />
          <rect x="9" y="10" width="1" height="1" fill={HAIR} />
          <rect x="22" y="10" width="1" height="1" fill={HAIR} />

          {/* Expressive Pixel Eyes */}
          {pose === 'sleeping' ? (
            <g>
              {/* Peaceful curved closed eyelashes */}
              <rect x="10" y="12" width="3" height="1" fill={O} />
              <rect x="11" y="13" width="2" height="1" fill={SKIN_SH} />
              <rect x="19" y="12" width="3" height="1" fill={O} />
              <rect x="19" y="13" width="2" height="1" fill={SKIN_SH} />
            </g>
          ) : pose === 'celebrating' || pose === 'happy' ? (
            <g>
              {/* Joyful smiling arc eyes ^ ^ */}
              <rect x="10" y="12" width="1" height="1" fill={O} />
              <rect x="11" y="11" width="2" height="1" fill={O} />
              <rect x="13" y="12" width="1" height="1" fill={O} />

              <rect x="18" y="12" width="1" height="1" fill={O} />
              <rect x="19" y="11" width="2" height="1" fill={O} />
              <rect x="21" y="12" width="1" height="1" fill={O} />
            </g>
          ) : isBlink ? (
            <g>
              {/* Soft natural blink */}
              <rect x="10" y="12" width="3" height="1" fill={O} />
              <rect x="19" y="12" width="3" height="1" fill={O} />
            </g>
          ) : (
            <g>
              {/* Big kawaii sparkling 2x3 eyes */}
              <rect x="11" y="11" width="2" height="3" fill={O} />
              <rect x="11" y="11" width="1" height="1" fill="#FFFDF8" />
              <rect x="12" y="13" width="1" height="1" fill="#8C5B3E" />

              <rect x="19" y="11" width="2" height="3" fill={O} />
              <rect x="19" y="11" width="1" height="1" fill="#FFFDF8" />
              <rect x="20" y="13" width="1" height="1" fill="#8C5B3E" />
            </g>
          )}

          {/* Chubby Rosy Cheeks with Highlight Pixel */}
          <rect x="9" y="14" width="3" height="1" fill={CHEEK} />
          <rect x="10" y="14" width="1" height="1" fill={CHEEK_HI} />
          <rect x="20" y="14" width="3" height="1" fill={CHEEK} />
          <rect x="21" y="14" width="1" height="1" fill={CHEEK_HI} />

          {/* Expressive Mouth */}
          {pose === 'sleeping' ? (
            <rect x="15" y="15" width="2" height="1" fill="#D4848A" />
          ) : pose === 'celebrating' || pose === 'happy' || pose === 'waving' ? (
            <g>
              <rect x="14" y="14" width="1" height="1" fill={O} />
              <rect x="17" y="14" width="1" height="1" fill={O} />
              <rect x="15" y="15" width="2" height="1" fill="#E37B8E" />
            </g>
          ) : (
            <g>
              <rect x="15" y="15" width="2" height="1" fill={O} />
            </g>
          )}

          {/* BODY BY POSE */}
          {pose === 'sleeping' ? (
            /* Snuggled Cozy Swaddle Blanket */
            <g>
              <rect x="8" y="18" width="16" height="1" fill={O} />
              <rect x="7" y="19" width="1" height="6" fill={O} />
              <rect x="24" y="19" width="1" height="6" fill={O} />
              <rect x="8" y="25" width="16" height="1" fill={O} />

              <rect x="8" y="19" width="16" height="6" fill={ROMPER} />
              <rect x="8" y="19" width="16" height="2" fill={COLLAR} />
              <rect x="8" y="21" width="16" height="1" fill={ROMPER_HI} />
              <rect x="8" y="24" width="16" height="1" fill={ROMPER_SH} />

              {/* Golden Star Emblem on Blanket */}
              <rect x="15" y="21" width="2" height="3" fill={STAR} />
              <rect x="14" y="22" width="4" height="1" fill={STAR} />
              <rect x="15" y="22" width="1" height="1" fill={STAR_HI} />

              {/* Tiny Cozy Sleeping Hands */}
              <rect x="9" y="18" width="3" height="2" fill={SKIN} />
              <rect x="9" y="20" width="3" height="1" fill={O} />
              <rect x="20" y="18" width="3" height="2" fill={SKIN} />
              <rect x="20" y="20" width="3" height="1" fill={O} />
            </g>
          ) : pose === 'crawling' ? (
            /* Playful Nursery Crawling / Wiggling Pose */
            <g>
              <rect x="9" y="18" width="14" height="7" fill={ROMPER} />
              <rect x="8" y="18" width="1" height="7" fill={O} />
              <rect x="23" y="18" width="1" height="7" fill={O} />
              <rect x="9" y="25" width="14" height="1" fill={O} />
              {/* Scalloped Collar */}
              <rect x="10" y="18" width="12" height="2" fill={COLLAR} />
              <rect x="9" y="24" width="14" height="1" fill={ROMPER_SH} />
              {/* Golden Star Emblem */}
              <rect x="15" y="20" width="2" height="3" fill={STAR} />
              <rect x="14" y="21" width="4" height="1" fill={STAR} />
              <rect x="15" y="21" width="1" height="1" fill={STAR_HI} />
              {/* Playful Reaching Arms */}
              <rect x="5" y={frame === 0 ? 20 : 19} width="3" height="2" fill={SKIN} />
              <rect x="4" y={frame === 0 ? 20 : 19} width="1" height="2" fill={O} />
              <rect x="5" y={frame === 0 ? 22 : 21} width="3" height="1" fill={O} />

              <rect x="24" y={frame === 1 ? 20 : 19} width="3" height="2" fill={SKIN} />
              <rect x="27" y={frame === 1 ? 20 : 19} width="1" height="2" fill={O} />
              <rect x="24" y={frame === 1 ? 22 : 21} width="3" height="1" fill={O} />
              {/* Kicking Feet */}
              <rect x="9" y={frame === 0 ? 26 : 25} width="4" height="3" fill={SKIN} />
              <rect x="9" y={frame === 0 ? 29 : 28} width="4" height="1" fill={O} />
              <rect x="19" y={frame === 1 ? 26 : 25} width="4" height="3" fill={SKIN} />
              <rect x="19" y={frame === 1 ? 29 : 28} width="4" height="1" fill={O} />
            </g>
          ) : (
            /* Idle / Waving / Sitting / Happy / Celebrating Consistent Romper Body */
            <g>
              <rect x="9" y="18" width="1" height="7" fill={O} />
              <rect x="22" y="18" width="1" height="7" fill={O} />
              <rect x="10" y="18" width="12" height="7" fill={ROMPER} />
              <rect x="10" y="18" width="12" height="2" fill={COLLAR} />
              <rect x="10" y="20" width="12" height="1" fill={ROMPER_HI} />
              <rect x="10" y="24" width="12" height="1" fill={ROMPER_SH} />
              <rect x="10" y="25" width="12" height="1" fill={O} />

              {/* Signature Embroidered Star Button on Chest */}
              <rect x="15" y="21" width="2" height="3" fill={STAR} />
              <rect x="14" y="22" width="4" height="1" fill={STAR} />
              <rect x="15" y="22" width="1" height="1" fill={STAR_HI} />

              {/* Celebration Festive Bow Tie & Gold Trim */}
              {pose === 'celebrating' && (
                <g>
                  <rect x="13" y="18" width="2" height="2" fill={HAT_PINK} />
                  <rect x="15" y="18" width="2" height="2" fill={RIBBON} />
                  <rect x="17" y="18" width="2" height="2" fill={HAT_PINK} />
                  <rect x="10" y="24" width="12" height="1" fill={STAR} />
                </g>
              )}

              {/* Left Arm */}
              {pose === 'celebrating' || pose === 'happy' ? (
                <g>
                  <rect x="6" y={wavePhase ? 15 : 17} width="3" height="3" fill={SKIN} />
                  <rect x="5" y={wavePhase ? 15 : 17} width="1" height="3" fill={O} />
                  <rect x="6" y={wavePhase ? 14 : 16} width="3" height="1" fill={O} />
                  <rect x="6" y={wavePhase ? 18 : 20} width="3" height="1" fill={O} />
                </g>
              ) : (
                <g>
                  <rect x="6" y="19" width="3" height="3" fill={SKIN} />
                  <rect x="5" y="19" width="1" height="3" fill={O} />
                  <rect x="6" y="22" width="3" height="1" fill={O} />
                </g>
              )}

              {/* Right Arm (animated waving!) */}
              {pose === 'waving' || pose === 'celebrating' || pose === 'happy' ? (
                <g>
                  <rect x="23" y={wavePhase ? 15 : 17} width="3" height="3" fill={SKIN} />
                  <rect x="26" y={wavePhase ? 15 : 17} width="1" height="3" fill={O} />
                  <rect x="23" y={wavePhase ? 14 : 16} width="3" height="1" fill={O} />
                  <rect x="23" y={wavePhase ? 18 : 20} width="3" height="1" fill={O} />
                </g>
              ) : (
                <g>
                  <rect x="23" y="19" width="3" height="3" fill={SKIN} />
                  <rect x="26" y="19" width="1" height="3" fill={O} />
                  <rect x="23" y="22" width="3" height="1" fill={O} />
                </g>
              )}

              {/* Cute Little Feet (or sitting tucked feet) */}
              <rect x="10" y="26" width="4" height="3" fill={SKIN} />
              <rect x="9" y="26" width="1" height="3" fill={O} />
              <rect x="14" y="26" width="1" height="3" fill={O} />
              <rect x="10" y="29" width="4" height="1" fill={O} />

              <rect x="18" y="26" width="4" height="3" fill={SKIN} />
              <rect x="17" y="26" width="1" height="3" fill={O} />
              <rect x="22" y="26" width="1" height="3" fill={O} />
              <rect x="18" y="29" width="4" height="1" fill={O} />
            </g>
          )}
        </g>
      </svg>

      {/* Cute pixel Zzz when sleeping */}
      {pose === 'sleeping' && (
        <div
          className="pointer-events-none absolute -top-2 right-1 flex flex-col items-end font-pixel text-[10px] text-[#7A5442]"
          aria-hidden="true"
        >
          <span className="animate-zzz">z</span>
          <span
            className="animate-zzz -mt-1 mr-2 text-[8px] opacity-80"
            style={{ animationDelay: '0.8s' }}
          >
            z
          </span>
        </div>
      )}
    </div>
  );
};

/** Warm Morning Pixel Sun (Level 1 Garden) */
export const PixelSun: React.FC<{ size?: number; className?: string }> = ({
  size = 58,
  className = '',
}) => (
  <svg
    viewBox="0 0 18 18"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    {/* Rays */}
    <rect x="8" y="0" width="2" height="2" fill="#FDE69A" />
    <rect x="8" y="16" width="2" height="2" fill="#FDE69A" />
    <rect x="0" y="8" width="2" height="2" fill="#FDE69A" />
    <rect x="16" y="8" width="2" height="2" fill="#FDE69A" />
    <rect x="2" y="2" width="2" height="2" fill="#FFF3B8" />
    <rect x="14" y="2" width="2" height="2" fill="#FFF3B8" />
    <rect x="2" y="14" width="2" height="2" fill="#FFF3B8" />
    <rect x="14" y="14" width="2" height="2" fill="#FFF3B8" />
    {/* Sun Core */}
    <rect x="6" y="4" width="6" height="10" fill="#FDE69A" />
    <rect x="4" y="6" width="10" height="6" fill="#FDE69A" />
    <rect x="6" y="5" width="6" height="8" fill="#FFF3B8" />
    <rect x="5" y="6" width="8" height="6" fill="#FFF3B8" />
    <rect x="6" y="6" width="3" height="2" fill="#FFFDF5" />
  </svg>
);

/** Layered 16-bit Pixel Rolling Hills Horizon */
export const PixelRollingHills: React.FC<{
  variant?: 'meadow' | 'twilight';
  className?: string;
}> = ({ variant = 'meadow', className = '' }) => {
  const back = variant === 'twilight' ? '#4C3E7A' : '#BEE7CC';
  const front = variant === 'twilight' ? '#3B2F66' : '#A5DCB8';
  const rim = variant === 'twilight' ? '#6D5CA3' : '#D9F5E3';

  return (
    <svg
      viewBox="0 0 320 48"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className={`pixel-art w-full ${className}`}
      aria-hidden="true"
    >
      {/* Distant Hill Layer */}
      <rect x="0" y="24" width="320" height="24" fill={back} />
      <rect x="16" y="20" width="64" height="4" fill={back} />
      <rect x="28" y="16" width="40" height="4" fill={back} />
      <rect x="130" y="18" width="84" height="6" fill={back} />
      <rect x="148" y="14" width="48" height="4" fill={back} />
      <rect x="248" y="20" width="56" height="4" fill={back} />

      {/* Foreground Hill Layer with 16-bit Highlight Rim */}
      <rect x="0" y="34" width="320" height="14" fill={front} />
      <rect x="0" y="32" width="320" height="2" fill={rim} />
      <rect x="68" y="28" width="72" height="6" fill={front} />
      <rect x="76" y="26" width="56" height="2" fill={rim} />
      <rect x="210" y="28" width="86" height="6" fill={front} />
      <rect x="222" y="26" width="62" height="2" fill={rim} />
    </svg>
  );
};

/** Cute White Pixel Picket Fence (Levels 1 & 4) */
export const PixelPicketFence: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 160 18"
    preserveAspectRatio="none"
    shapeRendering="crispEdges"
    className={`pixel-art w-full h-5 ${className}`}
    aria-hidden="true"
  >
    {/* Horizontal Rails */}
    <rect x="0" y="7" width="160" height="2" fill="#FFFDF8" />
    <rect x="0" y="9" width="160" height="1" fill="#8A6B5C" />
    <rect x="0" y="13" width="160" height="2" fill="#FFFDF8" />
    <rect x="0" y="15" width="160" height="1" fill="#8A6B5C" />
    {/* Vertical Pickets */}
    {Array.from({ length: 16 }).map((_, i) => {
      const x = i * 10 + 2;
      return (
        <g key={i}>
          <rect x={x + 1} y="2" width="3" height="2" fill="#FFFDF8" />
          <rect x={x} y="4" width="5" height="13" fill="#FFFDF8" />
          <rect x={x + 5} y="4" width="1" height="13" fill="#8A6B5C" />
          <rect x={x} y="17" width="6" height="1" fill="#5C3D2E" />
        </g>
      );
    })}
  </svg>
);

/** Pastel Celebration Floral Archway (Level 4) */
export const PixelArchway: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 120 74"
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    {/* Left & Right Wooden Posts */}
    <rect x="8" y="18" width="6" height="56" fill="#E3B998" />
    <rect x="7" y="18" width="1" height="56" fill="#5C3D2E" />
    <rect x="14" y="18" width="1" height="56" fill="#5C3D2E" />

    <rect x="106" y="18" width="6" height="56" fill="#E3B998" />
    <rect x="105" y="18" width="1" height="56" fill="#5C3D2E" />
    <rect x="112" y="18" width="1" height="56" fill="#5C3D2E" />

    {/* Stepped Arch Beam */}
    <rect x="12" y="12" width="14" height="6" fill="#CBEFD8" />
    <rect x="94" y="12" width="14" height="6" fill="#CBEFD8" />
    <rect x="24" y="6" width="72" height="7" fill="#CBEFD8" />
    <rect x="24" y="5" width="72" height="1" fill="#5C3D2E" />
    <rect x="26" y="13" width="68" height="1" fill="#5C3D2E" />

    {/* Floral Clusters along the Arch */}
    <rect x="14" y="11" width="5" height="5" fill="#FAD4DF" />
    <rect x="16" y="13" width="2" height="2" fill="#FDE69A" />

    <rect x="34" y="5" width="6" height="6" fill="#FAD4DF" />
    <rect x="36" y="7" width="2" height="2" fill="#FDE69A" />

    <rect x="56" y="3" width="8" height="8" fill="#FDE69A" />
    <rect x="58" y="5" width="4" height="4" fill="#FFFDF5" />

    <rect x="80" y="5" width="6" height="6" fill="#CFEBF9" />
    <rect x="82" y="7" width="2" height="2" fill="#FDE69A" />

    <rect x="101" y="11" width="5" height="5" fill="#DFD5F5" />
    <rect x="102" y="13" width="2" height="2" fill="#FDE69A" />
  </svg>
);

/** Hanging Star Mobile above Nursery Crib (Level 2) */
export const PixelStarMobile: React.FC<{ size?: number; className?: string }> = ({
  size = 64,
  className = '',
}) => (
  <svg
    viewBox="0 0 24 18"
    width={size}
    height={(size * 18) / 24}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="11" y="0" width="2" height="4" fill="#8A6B5C" />
    <rect x="4" y="4" width="16" height="2" fill="#B78566" />
    <rect x="5" y="6" width="1" height="5" fill="#8A6B5C" />
    <rect x="11" y="6" width="1" height="7" fill="#8A6B5C" />
    <rect x="18" y="6" width="1" height="5" fill="#8A6B5C" />
    {/* Dangling Star, Moon, Heart */}
    <rect x="4" y="11" width="3" height="3" fill="#FDE69A" />
    <rect x="10" y="13" width="3" height="3" fill="#FAD4DF" />
    <rect x="17" y="11" width="3" height="3" fill="#CFEBF9" />
  </svg>
);

/** Cute Pixel Pacifier (Invitation Decoration) */
export const PixelPacifier: React.FC<{ size?: number; className?: string }> = ({
  size = 26,
  className = '',
}) => (
  <svg
    viewBox="0 0 14 14"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="5" y="1" width="4" height="3" fill="#FDE69A" />
    <rect x="4" y="4" width="6" height="1" fill="#5C3D2E" />
    <rect x="2" y="5" width="10" height="4" fill="#CFEBF9" />
    <rect x="1" y="6" width="1" height="2" fill="#5C3D2E" />
    <rect x="12" y="6" width="1" height="2" fill="#5C3D2E" />
    <rect x="5" y="6" width="4" height="2" fill="#FAD4DF" />
    <rect x="4" y="9" width="6" height="3" fill="#FFFDF8" />
    <rect x="5" y="10" width="4" height="1" fill="#CFEBF9" />
    <rect x="4" y="12" width="6" height="1" fill="#5C3D2E" />
  </svg>
);

/** Cute Pixel Cloud */
export const PixelCloud: React.FC<{
  width?: number;
  tint?: 'white' | 'lavender' | 'pink';
  className?: string;
}> = ({ width = 96, tint = 'white', className = '' }) => {
  const fill =
    tint === 'lavender' ? '#F1ECFC' : tint === 'pink' ? '#FFF0F5' : '#FFFFFF';
  const shade =
    tint === 'lavender' ? '#DFD5F5' : tint === 'pink' ? '#FAD4DF' : '#E8EEF5';
  const outline = '#8A6B5C';

  return (
    <svg
      viewBox="0 0 24 12"
      width={width}
      height={width / 2}
      shapeRendering="crispEdges"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      <rect x="6" y="1" width="6" height="1" fill={outline} />
      <rect x="12" y="2" width="4" height="1" fill={outline} />
      <rect x="4" y="2" width="2" height="1" fill={outline} />
      <rect x="2" y="3" width="2" height="1" fill={outline} />
      <rect x="16" y="3" width="3" height="1" fill={outline} />
      <rect x="1" y="4" width="1" height="4" fill={outline} />
      <rect x="19" y="4" width="2" height="1" fill={outline} />
      <rect x="21" y="5" width="1" height="3" fill={outline} />
      <rect x="2" y="8" width="19" height="1" fill={outline} />

      <rect x="6" y="2" width="6" height="5" fill={fill} />
      <rect x="4" y="3" width="12" height="4" fill={fill} />
      <rect x="2" y="4" width="17" height="3" fill={fill} />
      <rect x="18" y="5" width="3" height="2" fill={fill} />
      <rect x="2" y="7" width="19" height="1" fill={shade} />
    </svg>
  );
};

/** Little Floating Pastel House on a Cloud (Level 0 & Level 1) */
export const PixelCloudHouse: React.FC<{ size?: number; className?: string }> = ({
  size = 88,
  className = '',
}) => (
  <svg
    viewBox="0 0 24 22"
    width={size}
    height={(size * 22) / 24}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    {/* Tiny Smoke Puff */}
    <rect x="16" y="0" width="2" height="1" fill="#FFFDF8" />
    {/* Chimney */}
    <rect x="15" y="2" width="3" height="4" fill="#5C3D2E" />
    <rect x="16" y="3" width="1" height="3" fill="#FCD5BE" />
    {/* Roof */}
    <rect x="10" y="2" width="4" height="1" fill="#5C3D2E" />
    <rect x="8" y="3" width="8" height="1" fill="#F29CB0" />
    <rect x="7" y="4" width="10" height="1" fill="#FAD4DF" />
    <rect x="6" y="5" width="12" height="1" fill="#F29CB0" />
    <rect x="5" y="6" width="14" height="1" fill="#5C3D2E" />
    {/* Walls */}
    <rect x="6" y="7" width="12" height="7" fill="#FFF8E8" />
    <rect x="6" y="7" width="1" height="7" fill="#5C3D2E" />
    <rect x="17" y="7" width="1" height="7" fill="#5C3D2E" />
    {/* Door */}
    <rect x="10" y="10" width="4" height="4" fill="#C99875" />
    <rect x="11" y="11" width="2" height="3" fill="#E3B998" />
    <rect x="13" y="12" width="1" height="1" fill="#F6C94E" />
    {/* Warm Glowing Windows */}
    <rect x="7" y="8" width="2" height="2" fill="#FDE69A" />
    <rect x="15" y="8" width="2" height="2" fill="#FDE69A" />
    {/* Cloud Base */}
    <rect x="4" y="14" width="16" height="1" fill="#8A6B5C" />
    <rect x="2" y="15" width="20" height="4" fill="#FFFFFF" />
    <rect x="3" y="18" width="18" height="1" fill="#E2ECF5" />
    <rect x="2" y="19" width="20" height="1" fill="#8A6B5C" />
    <rect x="1" y="16" width="1" height="3" fill="#8A6B5C" />
    <rect x="22" y="16" width="1" height="3" fill="#8A6B5C" />
  </svg>
);

/** Glowing Crescent Moon */
export const PixelCrescentMoon: React.FC<{ size?: number; className?: string }> = ({
  size = 56,
  className = '',
}) => (
  <svg
    viewBox="0 0 16 16"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="6" y="1" width="4" height="1" fill="#5C3D2E" />
    <rect x="4" y="2" width="2" height="1" fill="#5C3D2E" />
    <rect x="3" y="3" width="1" height="2" fill="#5C3D2E" />
    <rect x="2" y="5" width="1" height="6" fill="#5C3D2E" />
    <rect x="3" y="11" width="1" height="2" fill="#5C3D2E" />
    <rect x="4" y="13" width="2" height="1" fill="#5C3D2E" />
    <rect x="6" y="14" width="5" height="1" fill="#5C3D2E" />
    <rect x="11" y="13" width="2" height="1" fill="#5C3D2E" />
    <rect x="6" y="2" width="3" height="2" fill="#FFF3B8" />
    <rect x="4" y="3" width="4" height="3" fill="#FDE69A" />
    <rect x="3" y="5" width="4" height="6" fill="#FDE69A" />
    <rect x="4" y="11" width="6" height="2" fill="#F6C94E" />
    <rect x="6" y="12" width="6" height="2" fill="#FDE69A" />
    <rect x="5" y="4" width="1" height="2" fill="#FFFDF2" />
  </svg>
);

/** Crisp Golden Pixel Star */
export const PixelStar: React.FC<{
  size?: number;
  variant?: 'gold' | 'soft' | 'white';
  className?: string;
}> = ({ size = 28, variant = 'gold', className = '' }) => {
  const main =
    variant === 'white' ? '#FFFDF5' : variant === 'soft' ? '#FFF0A8' : '#F6C94E';
  const hi = '#FFFDF0';
  const outline = variant === 'white' ? '#DFD5F5' : '#5C3D2E';

  return (
    <svg
      viewBox="0 0 14 14"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      <rect x="6" y="0" width="2" height="1" fill={outline} />
      <rect x="5" y="1" width="1" height="3" fill={outline} />
      <rect x="8" y="1" width="1" height="3" fill={outline} />
      <rect x="1" y="4" width="4" height="1" fill={outline} />
      <rect x="9" y="4" width="4" height="1" fill={outline} />
      <rect x="0" y="5" width="1" height="2" fill={outline} />
      <rect x="13" y="5" width="1" height="2" fill={outline} />
      <rect x="1" y="7" width="2" height="1" fill={outline} />
      <rect x="11" y="7" width="2" height="1" fill={outline} />
      <rect x="3" y="8" width="1" height="4" fill={outline} />
      <rect x="10" y="8" width="1" height="4" fill={outline} />
      <rect x="4" y="12" width="2" height="1" fill={outline} />
      <rect x="8" y="12" width="2" height="1" fill={outline} />
      <rect x="6" y="10" width="2" height="2" fill={outline} />

      <rect x="6" y="1" width="2" height="9" fill={main} />
      <rect x="1" y="5" width="12" height="2" fill={main} />
      <rect x="3" y="7" width="8" height="1" fill={main} />
      <rect x="4" y="8" width="2" height="4" fill={main} />
      <rect x="8" y="8" width="2" height="4" fill={main} />
      <rect x="6" y="3" width="1" height="2" fill={hi} />
      <rect x="4" y="5" width="2" height="1" fill={hi} />
    </svg>
  );
};

/** Pixel Heart */
export const PixelHeart: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({ size = 24, color = '#F48CA5', className = '' }) => (
  <svg
    viewBox="0 0 13 12"
    width={size}
    height={(size * 12) / 13}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="2" y="0" width="3" height="1" fill="#5C3D2E" />
    <rect x="8" y="0" width="3" height="1" fill="#5C3D2E" />
    <rect x="1" y="1" width="1" height="1" fill="#5C3D2E" />
    <rect x="5" y="1" width="1" height="1" fill="#5C3D2E" />
    <rect x="7" y="1" width="1" height="1" fill="#5C3D2E" />
    <rect x="11" y="1" width="1" height="1" fill="#5C3D2E" />
    <rect x="0" y="2" width="1" height="4" fill="#5C3D2E" />
    <rect x="6" y="2" width="1" height="1" fill="#5C3D2E" />
    <rect x="12" y="2" width="1" height="4" fill="#5C3D2E" />
    <rect x="1" y="6" width="1" height="1" fill="#5C3D2E" />
    <rect x="11" y="6" width="1" height="1" fill="#5C3D2E" />
    <rect x="2" y="7" width="1" height="1" fill="#5C3D2E" />
    <rect x="10" y="7" width="1" height="1" fill="#5C3D2E" />
    <rect x="3" y="8" width="1" height="1" fill="#5C3D2E" />
    <rect x="9" y="8" width="1" height="1" fill="#5C3D2E" />
    <rect x="4" y="9" width="1" height="1" fill="#5C3D2E" />
    <rect x="8" y="9" width="1" height="1" fill="#5C3D2E" />
    <rect x="5" y="10" width="3" height="1" fill="#5C3D2E" />

    <rect x="2" y="1" width="3" height="1" fill={color} />
    <rect x="8" y="1" width="3" height="1" fill={color} />
    <rect x="1" y="2" width="5" height="4" fill={color} />
    <rect x="7" y="2" width="5" height="4" fill={color} />
    <rect x="6" y="3" width="1" height="3" fill={color} />
    <rect x="2" y="6" width="9" height="1" fill={color} />
    <rect x="3" y="7" width="7" height="1" fill={color} />
    <rect x="4" y="8" width="5" height="1" fill={color} />
    <rect x="5" y="9" width="3" height="1" fill={color} />
    <rect x="2" y="2" width="2" height="1" fill="#FFD6E0" />
  </svg>
);

/** Pastel Pixel Balloon */
export const PixelBalloon: React.FC<{
  size?: number;
  color?: 'pink' | 'blue' | 'yellow' | 'mint' | 'lavender';
  className?: string;
}> = ({ size = 40, color = 'pink', className = '' }) => {
  const map = {
    pink: ['#FAD4DF', '#F3A8BF'],
    blue: ['#CFEBF9', '#99D2EE'],
    yellow: ['#FDE69A', '#F4CD60'],
    mint: ['#CBEFD8', '#96D9AE'],
    lavender: ['#DFD5F5', '#BEADE8'],
  };
  const [fill, shade] = map[color];
  return (
    <svg
      viewBox="0 0 12 20"
      width={size}
      height={(size * 20) / 12}
      shapeRendering="crispEdges"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      <rect x="4" y="0" width="4" height="1" fill="#5C3D2E" />
      <rect x="2" y="1" width="2" height="1" fill="#5C3D2E" />
      <rect x="8" y="1" width="2" height="1" fill="#5C3D2E" />
      <rect x="1" y="2" width="1" height="6" fill="#5C3D2E" />
      <rect x="10" y="2" width="1" height="6" fill="#5C3D2E" />
      <rect x="2" y="8" width="2" height="1" fill="#5C3D2E" />
      <rect x="8" y="8" width="2" height="1" fill="#5C3D2E" />
      <rect x="4" y="9" width="4" height="1" fill="#5C3D2E" />
      <rect x="5" y="10" width="2" height="1" fill="#5C3D2E" />

      <rect x="4" y="1" width="4" height="8" fill={fill} />
      <rect x="2" y="2" width="8" height="6" fill={fill} />
      <rect x="8" y="3" width="2" height="5" fill={shade} />
      <rect x="4" y="8" width="4" height="1" fill={shade} />
      <rect x="3" y="3" width="2" height="2" fill="#FFFFFF" />
      <rect x="5" y="11" width="1" height="3" fill="#8A6B5C" />
      <rect x="6" y="14" width="1" height="3" fill="#8A6B5C" />
      <rect x="5" y="17" width="1" height="3" fill="#8A6B5C" />
    </svg>
  );
};

/** Pixel Flower */
export const PixelFlower: React.FC<{
  size?: number;
  petal?: string;
  className?: string;
}> = ({ size = 28, petal = '#FAD4DF', className = '' }) => (
  <svg
    viewBox="0 0 12 14"
    width={size}
    height={(size * 14) / 12}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="5" y="1" width="2" height="2" fill={petal} />
    <rect x="5" y="6" width="2" height="2" fill={petal} />
    <rect x="2" y="3" width="2" height="3" fill={petal} />
    <rect x="8" y="3" width="2" height="3" fill={petal} />
    <rect x="4" y="3" width="4" height="3" fill="#FDE69A" />
    <rect x="5" y="4" width="2" height="1" fill="#F6C94E" />
    <rect x="5" y="8" width="2" height="6" fill="#77B88E" />
    <rect x="3" y="10" width="2" height="2" fill="#9ED8B5" />
    <rect x="7" y="11" width="2" height="2" fill="#9ED8B5" />
  </svg>
);

/** Stardew-style Cozy Pastel Tree */
export const PixelTree: React.FC<{ size?: number; className?: string }> = ({
  size = 86,
  className = '',
}) => (
  <svg
    viewBox="0 0 20 24"
    width={size}
    height={(size * 24) / 20}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="6" y="1" width="8" height="1" fill="#5C3D2E" />
    <rect x="4" y="2" width="2" height="1" fill="#5C3D2E" />
    <rect x="14" y="2" width="2" height="1" fill="#5C3D2E" />
    <rect x="3" y="3" width="1" height="2" fill="#5C3D2E" />
    <rect x="16" y="3" width="1" height="2" fill="#5C3D2E" />
    <rect x="2" y="5" width="1" height="7" fill="#5C3D2E" />
    <rect x="17" y="5" width="1" height="7" fill="#5C3D2E" />
    <rect x="3" y="12" width="2" height="1" fill="#5C3D2E" />
    <rect x="15" y="12" width="2" height="1" fill="#5C3D2E" />
    <rect x="5" y="13" width="10" height="1" fill="#5C3D2E" />

    <rect x="6" y="2" width="8" height="11" fill="#A5DCB8" />
    <rect x="4" y="3" width="12" height="9" fill="#A5DCB8" />
    <rect x="3" y="5" width="14" height="7" fill="#A5DCB8" />
    <rect x="5" y="3" width="5" height="3" fill="#CBEFD8" />
    <rect x="3" y="10" width="14" height="2" fill="#7CC096" />

    <rect x="6" y="5" width="2" height="2" fill="#FAD4DF" />
    <rect x="12" y="7" width="2" height="2" fill="#FFF3B8" />
    <rect x="8" y="9" width="2" height="2" fill="#FAD4DF" />

    <rect x="8" y="14" width="4" height="9" fill="#9C6E52" />
    <rect x="7" y="14" width="1" height="9" fill="#5C3D2E" />
    <rect x="12" y="14" width="1" height="9" fill="#5C3D2E" />
    <rect x="10" y="14" width="2" height="9" fill="#B78566" />
    <rect x="6" y="23" width="8" height="1" fill="#5C3D2E" />
  </svg>
);

/** Animated Wing-Flapping Pixel Butterfly */
export const PixelButterfly: React.FC<{
  size?: number;
  color?: string;
  className?: string;
}> = ({ size = 24, color = '#DFD5F5', className = '' }) => {
  const [flap, setFlap] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setFlap((f) => !f), 320);
    return () => window.clearInterval(id);
  }, []);

  return (
    <svg
      viewBox="0 0 12 10"
      width={size}
      height={(size * 10) / 12}
      shapeRendering="crispEdges"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      {flap ? (
        <>
          <rect x="2" y="2" width="3" height="3" fill={color} />
          <rect x="7" y="2" width="3" height="3" fill={color} />
          <rect x="3" y="5" width="2" height="2" fill="#FAD4DF" />
          <rect x="7" y="5" width="2" height="2" fill="#FAD4DF" />
        </>
      ) : (
        <>
          <rect x="1" y="1" width="4" height="4" fill={color} />
          <rect x="7" y="1" width="4" height="4" fill={color} />
          <rect x="2" y="5" width="3" height="3" fill="#FAD4DF" />
          <rect x="7" y="5" width="3" height="3" fill="#FAD4DF" />
        </>
      )}
      <rect x="5" y="2" width="2" height="6" fill="#5C3D2E" />
      <rect x="4" y="0" width="1" height="2" fill="#5C3D2E" />
      <rect x="7" y="0" width="1" height="2" fill="#5C3D2E" />
    </svg>
  );
};

/** Cute Little Pixel Bird */
export const PixelBird: React.FC<{
  size?: number;
  flip?: boolean;
  partyHat?: boolean;
  className?: string;
}> = ({ size = 34, flip = false, partyHat = false, className = '' }) => (
  <svg
    viewBox="0 0 14 14"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className={`pixel-art ${flip ? '-scale-x-100' : ''} ${className}`}
    aria-hidden="true"
  >
    {partyHat && (
      <g>
        <rect x="6" y="0" width="2" height="1" fill="#F6C94E" />
        <rect x="5" y="1" width="4" height="2" fill="#FAD4DF" />
      </g>
    )}
    <rect x="5" y="3" width="5" height="1" fill="#5C3D2E" />
    <rect x="4" y="4" width="7" height="5" fill="#CFEBF9" />
    <rect x="2" y="6" width="2" height="2" fill="#99D2EE" />
    <rect x="5" y="6" width="4" height="2" fill="#FFFFFF" />
    <rect x="9" y="5" width="1" height="1" fill="#5C3D2E" />
    <rect x="11" y="5" width="2" height="2" fill="#F6C94E" />
    <rect x="4" y="9" width="7" height="1" fill="#5C3D2E" />
    <rect x="6" y="10" width="1" height="2" fill="#5C3D2E" />
    <rect x="8" y="10" width="1" height="2" fill="#5C3D2E" />
  </svg>
);

/** Cute Pixel White Rabbit */
export const PixelRabbit: React.FC<{
  size?: number;
  partyHat?: boolean;
  className?: string;
}> = ({ size = 46, partyHat = false, className = '' }) => (
  <svg
    viewBox="0 0 16 18"
    width={size}
    height={(size * 18) / 16}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="4" y="1" width="2" height="5" fill="#5C3D2E" />
    <rect x="5" y="2" width="1" height="4" fill="#FAD4DF" />
    <rect x="10" y="1" width="2" height="5" fill="#5C3D2E" />
    <rect x="10" y="2" width="1" height="4" fill="#FAD4DF" />
    {partyHat && (
      <g>
        <rect x="7" y="1" width="2" height="1" fill="#F6C94E" />
        <rect x="6" y="2" width="4" height="3" fill="#CFEBF9" />
      </g>
    )}
    <rect x="4" y="5" width="8" height="1" fill="#5C3D2E" />
    <rect x="3" y="6" width="10" height="5" fill="#FFFDF8" />
    <rect x="2" y="6" width="1" height="5" fill="#5C3D2E" />
    <rect x="13" y="6" width="1" height="5" fill="#5C3D2E" />
    <rect x="5" y="8" width="1" height="1" fill="#5C3D2E" />
    <rect x="10" y="8" width="1" height="1" fill="#5C3D2E" />
    <rect x="4" y="9" width="1" height="1" fill="#FAD4DF" />
    <rect x="11" y="9" width="1" height="1" fill="#FAD4DF" />
    <rect x="7" y="9" width="2" height="1" fill="#F48CA5" />
    <rect x="4" y="11" width="8" height="5" fill="#FFFDF8" />
    <rect x="3" y="11" width="1" height="5" fill="#5C3D2E" />
    <rect x="12" y="11" width="1" height="5" fill="#5C3D2E" />
    <rect x="4" y="16" width="8" height="1" fill="#5C3D2E" />
    <rect x="6" y="11" width="4" height="1" fill="#CBEFD8" />
  </svg>
);

/** Interactive Object 1: Pixel Teddy Bear */
export const PixelTeddyBear: React.FC<{ size?: number; className?: string }> = ({
  size = 56,
  className = '',
}) => (
  <svg
    viewBox="0 0 18 18"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="3" y="1" width="3" height="3" fill="#5C3D2E" />
    <rect x="4" y="2" width="1" height="1" fill="#E3B998" />
    <rect x="12" y="1" width="3" height="3" fill="#5C3D2E" />
    <rect x="13" y="2" width="1" height="1" fill="#E3B998" />
    <rect x="5" y="2" width="8" height="1" fill="#5C3D2E" />
    <rect x="4" y="3" width="10" height="6" fill="#C9946B" />
    <rect x="3" y="4" width="1" height="4" fill="#5C3D2E" />
    <rect x="14" y="4" width="1" height="4" fill="#5C3D2E" />
    <rect x="7" y="6" width="4" height="3" fill="#F2D7B9" />
    <rect x="8" y="6" width="2" height="1" fill="#5C3D2E" />
    <rect x="6" y="5" width="1" height="1" fill="#5C3D2E" />
    <rect x="11" y="5" width="1" height="1" fill="#5C3D2E" />
    <rect x="5" y="6" width="1" height="1" fill="#F48CA5" />
    <rect x="12" y="6" width="1" height="1" fill="#F48CA5" />
    <rect x="4" y="9" width="10" height="7" fill="#C9946B" />
    <rect x="3" y="10" width="1" height="5" fill="#5C3D2E" />
    <rect x="14" y="10" width="1" height="5" fill="#5C3D2E" />
    <rect x="6" y="11" width="6" height="4" fill="#F2D7B9" />
    <rect x="6" y="9" width="6" height="1" fill="#FAD4DF" />
    <rect x="8" y="9" width="2" height="2" fill="#F48CA5" />
    <rect x="4" y="16" width="4" height="1" fill="#5C3D2E" />
    <rect x="10" y="16" width="4" height="1" fill="#5C3D2E" />
  </svg>
);

/** Interactive Object 2: Pixel Milk Bottle */
export const PixelMilkBottle: React.FC<{ size?: number; className?: string }> = ({
  size = 56,
  className = '',
}) => (
  <svg
    viewBox="0 0 16 18"
    width={size}
    height={(size * 18) / 16}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="7" y="1" width="2" height="2" fill="#F6C94E" />
    <rect x="6" y="3" width="4" height="1" fill="#FDE69A" />
    <rect x="5" y="4" width="6" height="2" fill="#CFEBF9" />
    <rect x="4" y="4" width="1" height="2" fill="#5C3D2E" />
    <rect x="11" y="4" width="1" height="2" fill="#5C3D2E" />
    <rect x="5" y="3" width="6" height="1" fill="#5C3D2E" />
    <rect x="4" y="6" width="8" height="10" fill="#FFFDF8" />
    <rect x="3" y="6" width="1" height="10" fill="#5C3D2E" />
    <rect x="12" y="6" width="1" height="10" fill="#5C3D2E" />
    <rect x="4" y="16" width="8" height="1" fill="#5C3D2E" />
    <rect x="4" y="9" width="8" height="7" fill="#FFF4D9" />
    <rect x="9" y="8" width="2" height="1" fill="#99D2EE" />
    <rect x="9" y="11" width="2" height="1" fill="#99D2EE" />
    <rect x="9" y="14" width="2" height="1" fill="#99D2EE" />
    <rect x="5" y="11" width="2" height="2" fill="#FAD4DF" />
  </svg>
);

/** Interactive Object 3: Pixel Baby Rattle Toy */
export const PixelBabyToy: React.FC<{ size?: number; className?: string }> = ({
  size = 56,
  className = '',
}) => (
  <svg
    viewBox="0 0 18 18"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="6" y="1" width="6" height="1" fill="#5C3D2E" />
    <rect x="4" y="2" width="10" height="6" fill="#FDE69A" />
    <rect x="3" y="3" width="1" height="4" fill="#5C3D2E" />
    <rect x="14" y="3" width="1" height="4" fill="#5C3D2E" />
    <rect x="5" y="8" width="8" height="1" fill="#5C3D2E" />
    <rect x="6" y="4" width="1" height="1" fill="#5C3D2E" />
    <rect x="11" y="4" width="1" height="1" fill="#5C3D2E" />
    <rect x="8" y="5" width="2" height="1" fill="#F48CA5" />
    <rect x="5" y="5" width="1" height="1" fill="#FAD4DF" />
    <rect x="12" y="5" width="1" height="1" fill="#FAD4DF" />
    <rect x="7" y="9" width="4" height="2" fill="#FAD4DF" />
    <rect x="7" y="11" width="4" height="2" fill="#CBEFD8" />
    <rect x="6" y="9" width="1" height="4" fill="#5C3D2E" />
    <rect x="11" y="9" width="1" height="4" fill="#5C3D2E" />
    <rect x="6" y="13" width="6" height="4" fill="#CFEBF9" />
    <rect x="8" y="14" width="2" height="2" fill="#FFFBF2" />
    <rect x="5" y="13" width="1" height="4" fill="#5C3D2E" />
    <rect x="12" y="13" width="1" height="4" fill="#5C3D2E" />
    <rect x="6" y="17" width="6" height="1" fill="#5C3D2E" />
  </svg>
);

/** Wooden Pixel Baby Crib (Level 2) */
export const PixelCrib: React.FC<{ size?: number; className?: string }> = ({
  size = 112,
  className = '',
}) => (
  <svg
    viewBox="0 0 28 18"
    width={size}
    height={(size * 18) / 28}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="1" y="2" width="2" height="15" fill="#B78566" />
    <rect x="25" y="2" width="2" height="15" fill="#B78566" />
    <rect x="0" y="2" width="1" height="15" fill="#5C3D2E" />
    <rect x="27" y="2" width="1" height="15" fill="#5C3D2E" />
    <rect x="1" y="4" width="26" height="2" fill="#D5A684" />
    <rect x="1" y="12" width="26" height="3" fill="#B78566" />
    <rect x="3" y="8" width="6" height="4" fill="#FFFDF8" />
    <rect x="9" y="9" width="16" height="3" fill="#FAD4DF" />
    <rect x="13" y="9" width="6" height="3" fill="#FDE69A" />
    <rect x="6" y="6" width="1" height="6" fill="#5C3D2E" />
    <rect x="10" y="6" width="1" height="6" fill="#5C3D2E" />
    <rect x="14" y="6" width="1" height="6" fill="#5C3D2E" />
    <rect x="18" y="6" width="1" height="6" fill="#5C3D2E" />
    <rect x="22" y="6" width="1" height="6" fill="#5C3D2E" />
    <rect x="1" y="1" width="2" height="1" fill="#5C3D2E" />
    <rect x="25" y="1" width="2" height="1" fill="#5C3D2E" />
    <rect x="3" y="4" width="22" height="1" fill="#5C3D2E" />
    <rect x="1" y="15" width="26" height="1" fill="#5C3D2E" />
  </svg>
);

/** Glowing Moon Lamp (Level 2) */
export const PixelMoonLamp: React.FC<{ size?: number; className?: string }> = ({
  size = 44,
  className = '',
}) => (
  <svg
    viewBox="0 0 14 18"
    width={size}
    height={(size * 18) / 14}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="5" y="1" width="4" height="1" fill="#5C3D2E" />
    <rect x="3" y="2" width="6" height="2" fill="#FFF3B8" />
    <rect x="2" y="4" width="5" height="5" fill="#FDE69A" />
    <rect x="3" y="9" width="7" height="2" fill="#F6C94E" />
    <rect x="6" y="11" width="2" height="3" fill="#5C3D2E" />
    <rect x="4" y="14" width="6" height="2" fill="#B78566" />
    <rect x="3" y="16" width="8" height="1" fill="#5C3D2E" />
  </svg>
);

/** Adorable 1-Month Celebration Cake (Star Topper — NOT 1st Birthday!) */
export const PixelCake: React.FC<{ size?: number; className?: string }> = ({
  size = 76,
  className = '',
}) => (
  <svg
    viewBox="0 0 22 22"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="10" y="1" width="2" height="4" fill="#F6C94E" />
    <rect x="9" y="2" width="4" height="2" fill="#FFF0A8" />
    <rect x="10" y="5" width="2" height="3" fill="#5C3D2E" />
    <rect x="6" y="7" width="10" height="1" fill="#5C3D2E" />
    <rect x="5" y="8" width="12" height="5" fill="#FFFBF2" />
    <rect x="4" y="8" width="1" height="5" fill="#5C3D2E" />
    <rect x="17" y="8" width="1" height="5" fill="#5C3D2E" />
    <rect x="5" y="8" width="12" height="2" fill="#FAD4DF" />
    <rect x="6" y="10" width="2" height="1" fill="#FAD4DF" />
    <rect x="10" y="10" width="2" height="2" fill="#FAD4DF" />
    <rect x="14" y="10" width="2" height="1" fill="#FAD4DF" />
    <rect x="3" y="13" width="16" height="6" fill="#CBEFD8" />
    <rect x="2" y="13" width="1" height="6" fill="#5C3D2E" />
    <rect x="19" y="13" width="1" height="6" fill="#5C3D2E" />
    <rect x="3" y="13" width="16" height="1" fill="#5C3D2E" />
    <rect x="5" y="15" width="2" height="2" fill="#FDE69A" />
    <rect x="10" y="15" width="2" height="2" fill="#FAD4DF" />
    <rect x="15" y="15" width="2" height="2" fill="#FDE69A" />
    <rect x="1" y="19" width="20" height="2" fill="#FFFDF8" />
    <rect x="1" y="21" width="20" height="1" fill="#5C3D2E" />
  </svg>
);

/** Pixel Gift Box */
export const PixelGiftBox: React.FC<{
  size?: number;
  boxColor?: string;
  ribbonColor?: string;
  className?: string;
}> = ({
  size = 46,
  boxColor = '#CFEBF9',
  ribbonColor = '#F48CA5',
  className = '',
}) => (
  <svg
    viewBox="0 0 16 16"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className={`pixel-art ${className}`}
    aria-hidden="true"
  >
    <rect x="4" y="1" width="3" height="2" fill={ribbonColor} />
    <rect x="9" y="1" width="3" height="2" fill={ribbonColor} />
    <rect x="7" y="2" width="2" height="2" fill="#5C3D2E" />
    <rect x="2" y="4" width="12" height="3" fill={boxColor} />
    <rect x="1" y="4" width="1" height="3" fill="#5C3D2E" />
    <rect x="14" y="4" width="1" height="3" fill="#5C3D2E" />
    <rect x="2" y="3" width="12" height="1" fill="#5C3D2E" />
    <rect x="2" y="7" width="12" height="1" fill="#5C3D2E" />
    <rect x="3" y="8" width="10" height="6" fill={boxColor} />
    <rect x="2" y="8" width="1" height="6" fill="#5C3D2E" />
    <rect x="13" y="8" width="1" height="6" fill="#5C3D2E" />
    <rect x="3" y="14" width="10" height="1" fill="#5C3D2E" />
    <rect x="7" y="4" width="2" height="10" fill={ribbonColor} />
  </svg>
);

/** Cute Pixel Parents (Mom & Dad for Final Screen) */
export const PixelParent: React.FC<{
  role: 'mom' | 'dad';
  size?: number;
  className?: string;
}> = ({ role, size = 84, className = '' }) => {
  const O = '#5C3D2E';
  const SKIN = '#FFE2CC';
  const HAIR = '#4A3123';
  const SHIRT = role === 'mom' ? '#FAD4DF' : '#CFEBF9';
  const SHIRT_SH = role === 'mom' ? '#F2AEC2' : '#A4D4EE';

  return (
    <svg
      viewBox="0 0 20 26"
      width={size}
      height={(size * 26) / 20}
      shapeRendering="crispEdges"
      className={`pixel-art ${className}`}
      aria-hidden="true"
    >
      <rect x="6" y="2" width="8" height="1" fill={O} />
      <rect x="5" y="3" width="10" height="3" fill={HAIR} />
      {role === 'mom' && (
        <>
          <rect x="4" y="5" width="2" height="8" fill={HAIR} />
          <rect x="14" y="5" width="2" height="8" fill={HAIR} />
          <rect x="13" y="4" width="2" height="1" fill="#FDE69A" />
        </>
      )}
      <rect x="6" y="6" width="8" height="6" fill={SKIN} />
      <rect x="5" y="6" width="1" height="6" fill={O} />
      <rect x="14" y="6" width="1" height="6" fill={O} />
      <rect x="6" y="12" width="8" height="1" fill={O} />
      <rect x="7" y="8" width="2" height="1" fill={O} />
      <rect x="11" y="8" width="2" height="1" fill={O} />
      <rect x="6" y="9" width="1" height="1" fill="#F7A1B3" />
      <rect x="13" y="9" width="1" height="1" fill="#F7A1B3" />
      <rect x="9" y="10" width="2" height="1" fill="#C9737E" />
      <rect x="5" y="13" width="10" height="7" fill={SHIRT} />
      <rect x="4" y="14" width="1" height="6" fill={O} />
      <rect x="15" y="14" width="1" height="6" fill={O} />
      <rect x="5" y="19" width="10" height="1" fill={SHIRT_SH} />
      <rect x="8" y="13" width="4" height="1" fill="#FFFBF2" />
      <rect x="3" y="17" width="1" height="2" fill={SKIN} />
      <rect x="16" y="17" width="1" height="2" fill={SKIN} />
      <rect x="6" y="20" width="8" height="4" fill="#8C6E5D" />
      <rect x="9" y="21" width="2" height="3" fill={O} />
      <rect x="6" y="24" width="3" height="1" fill={O} />
      <rect x="11" y="24" width="3" height="1" fill={O} />
    </svg>
  );
};

/** Pixel QR Code Placeholder (used when no custom QR image is set in babyConfig) */
export const PixelQRPlaceholder: React.FC<{ size?: number }> = ({
  size = 136,
}) => (
  <svg
    viewBox="0 0 21 21"
    width={size}
    height={size}
    shapeRendering="crispEdges"
    className="pixel-art"
    aria-label="QR Code placeholder"
  >
    <rect x="0" y="0" width="21" height="21" fill="#FFFDF8" />
    <rect x="1" y="1" width="7" height="7" fill="#5C3D2E" />
    <rect x="2" y="2" width="5" height="5" fill="#FFFDF8" />
    <rect x="3" y="3" width="3" height="3" fill="#5C3D2E" />
    <rect x="13" y="1" width="7" height="7" fill="#5C3D2E" />
    <rect x="14" y="2" width="5" height="5" fill="#FFFDF8" />
    <rect x="15" y="3" width="3" height="3" fill="#5C3D2E" />
    <rect x="1" y="13" width="7" height="7" fill="#5C3D2E" />
    <rect x="2" y="14" width="5" height="5" fill="#FFFDF8" />
    <rect x="3" y="15" width="3" height="3" fill="#5C3D2E" />
    <rect x="9" y="2" width="1" height="2" fill="#5C3D2E" />
    <rect x="11" y="1" width="1" height="3" fill="#5C3D2E" />
    <rect x="9" y="5" width="3" height="1" fill="#5C3D2E" />
    <rect x="2" y="9" width="2" height="1" fill="#5C3D2E" />
    <rect x="5" y="9" width="2" height="2" fill="#5C3D2E" />
    <rect x="14" y="9" width="3" height="1" fill="#5C3D2E" />
    <rect x="18" y="9" width="2" height="2" fill="#5C3D2E" />
    <rect x="10" y="14" width="2" height="2" fill="#5C3D2E" />
    <rect x="13" y="13" width="3" height="1" fill="#5C3D2E" />
    <rect x="15" y="15" width="2" height="2" fill="#5C3D2E" />
    <rect x="18" y="14" width="2" height="2" fill="#5C3D2E" />
    <rect x="10" y="18" width="4" height="2" fill="#5C3D2E" />
    <rect x="16" y="18" width="3" height="2" fill="#5C3D2E" />
    <rect x="9" y="9" width="1" height="1" fill="#F48CA5" />
    <rect x="11" y="9" width="1" height="1" fill="#F48CA5" />
    <rect x="9" y="10" width="3" height="1" fill="#F48CA5" />
    <rect x="10" y="11" width="1" height="1" fill="#F48CA5" />
  </svg>
);
