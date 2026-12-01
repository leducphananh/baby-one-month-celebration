import { BABY_CONFIG } from '../config/babyConfig';

export type SfxType =
  | 'click'
  | 'dialogue'
  | 'star'
  | 'heart'
  | 'levelComplete'
  | 'celebrate';

export type BgmMode = 'lullaby' | 'celebration';

// Soft music-box 16-bit lullaby melody (Hz, duration in beats)
const LULLABY_NOTES: Array<[number, number]> = [
  [523.25, 1], // C5
  [659.25, 1], // E5
  [783.99, 1], // G5
  [659.25, 1], // E5
  [698.46, 1], // F5
  [880.0, 1],  // A5
  [783.99, 2], // G5
  [659.25, 1], // E5
  [587.33, 1], // D5
  [523.25, 1], // C5
  [587.33, 1], // D5
  [659.25, 2], // E5
  [0, 1],      // rest
  [523.25, 1], // C5
  [587.33, 1], // D5
  [659.25, 1], // E5
  [783.99, 1], // G5
  [880.0, 1],  // A5
  [783.99, 1], // G5
  [659.25, 1], // E5
  [587.33, 1], // D5
  [523.25, 2], // C5
  [0, 2],      // rest
];

// Cheerful cozy pastel celebration chiptune
const CELEBRATION_NOTES: Array<[number, number]> = [
  [523.25, 0.5],
  [659.25, 0.5],
  [783.99, 0.5],
  [1046.5, 1],
  [880.0, 0.5],
  [783.99, 1],
  [659.25, 0.5],
  [698.46, 0.5],
  [880.0, 0.5],
  [783.99, 1],
  [659.25, 0.5],
  [587.33, 1],
  [523.25, 1],
  [0, 0.5],
];

class PixelAudioEngine {
  private ctx: AudioContext | null = null;
  private musicEnabled = false;
  private sfxEnabled = true;
  private bgmMode: BgmMode = 'lullaby';
  private bgmTimer: number | null = null;
  private noteIndex = 0;
  private htmlAudio: HTMLAudioElement | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public setSfxEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    if (enabled) {
      this.playSfx('click');
    }
  }

  public setMusicMode(mode: BgmMode): void {
    if (this.bgmMode === mode) return;
    this.bgmMode = mode;
    this.noteIndex = 0;
    if (this.musicEnabled) {
      this.stopMusicLoop();
      this.startMusicLoop();
    }
  }

  public setMusicEnabled(enabled: boolean): void {
    this.musicEnabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.startMusicLoop();
    } else {
      this.stopMusicLoop();
    }
  }

  private stopMusicLoop(): void {
    if (this.bgmTimer !== null) {
      window.clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      this.htmlAudio.currentTime = 0;
      this.htmlAudio = null;
    }
  }

  private startMusicLoop(): void {
    this.stopMusicLoop();
    if (!this.musicEnabled) return;

    const customUrl =
      this.bgmMode === 'celebration'
        ? BABY_CONFIG.audio.celebrationBgmUrl
        : BABY_CONFIG.audio.lullabyBgmUrl;

    if (customUrl) {
      try {
        const audio = new Audio(customUrl);
        audio.loop = true;
        audio.volume = 0.35;
        audio.play().catch(() => {});
        this.htmlAudio = audio;
        return;
      } catch {
        // Fallback to built-in Web Audio lullaby
      }
    }

    const scheduleNext = () => {
      if (!this.musicEnabled) return;
      const notes =
        this.bgmMode === 'celebration' ? CELEBRATION_NOTES : LULLABY_NOTES;
      const tempoMs = this.bgmMode === 'celebration' ? 320 : 460;
      const [freq, beats] = notes[this.noteIndex % notes.length];
      this.noteIndex = (this.noteIndex + 1) % notes.length;

      if (freq > 0) {
        this.playMusicBoxTone(freq, (beats * tempoMs) / 1000);
      }

      this.bgmTimer = window.setTimeout(scheduleNext, beats * tempoMs);
    };

    scheduleNext();
  }

  private playMusicBoxTone(freq: number, durationSec: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Soft triangle wave feels like a dreamy 16-bit SNES/GBA music box
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec * 0.92);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec);
  }

  public playSfx(type: SfxType): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const tone = (
      freq: number,
      startOffset: number,
      dur: number,
      wave: OscillatorType = 'triangle',
      vol = 0.08
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.linearRampToValueAtTime(vol, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.02);
    };

    switch (type) {
      case 'click':
        tone(660, 0, 0.07, 'triangle', 0.06);
        tone(880, 0.04, 0.08, 'triangle', 0.05);
        break;
      case 'dialogue':
        tone(520 + Math.random() * 80, 0, 0.045, 'sine', 0.03);
        break;
      case 'star':
        tone(783.99, 0, 0.12, 'triangle', 0.09);
        tone(987.77, 0.08, 0.12, 'triangle', 0.09);
        tone(1174.66, 0.16, 0.14, 'triangle', 0.09);
        tone(1567.98, 0.24, 0.26, 'sine', 0.08);
        break;
      case 'heart':
        tone(659.25, 0, 0.1, 'sine', 0.08);
        tone(880.0, 0.09, 0.18, 'sine', 0.08);
        break;
      case 'levelComplete':
        tone(523.25, 0, 0.14, 'triangle', 0.09);
        tone(659.25, 0.11, 0.14, 'triangle', 0.09);
        tone(783.99, 0.22, 0.14, 'triangle', 0.09);
        tone(1046.5, 0.34, 0.36, 'triangle', 0.1);
        break;
      case 'celebrate':
        tone(523.25, 0, 0.11, 'triangle', 0.08);
        tone(659.25, 0.09, 0.11, 'triangle', 0.08);
        tone(783.99, 0.18, 0.11, 'triangle', 0.08);
        tone(1046.5, 0.27, 0.18, 'triangle', 0.09);
        tone(1318.5, 0.42, 0.32, 'sine', 0.09);
        break;
    }
  }
}

export const audioEngine = new PixelAudioEngine();
