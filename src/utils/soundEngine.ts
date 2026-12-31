import { LOVE_DATA } from '../data/loveData';

class RomanticSoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted = false;
  private userExplicitlyMuted = false;
  private isPlayingAmbient = false;
  private ambientInterval: number | null = null;
  private ambientAudioEl: HTMLAudioElement | null = null;
  private masterGain: GainNode | null = null;
  private listeners: Set<(muted: boolean) => void> = new Set();
  private unlockBound = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.45;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public subscribe(cb: (muted: boolean) => void) {
    this.listeners.add(cb);
    cb(this.isMuted);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private notify() {
    this.listeners.forEach((cb) => cb(this.isMuted));
  }

  public getMuted() {
    return this.isMuted;
  }

  /**
   * Attempts to start music immediately on entering the website.
   * If the browser blocks unmuted autoplay before the first gesture,
   * it automatically unlocks on the user's first tap/click/keypress anywhere,
   * unless the user explicitly turned music off.
   */
  public initAutoPlay() {
    if (typeof window === 'undefined' || this.userExplicitlyMuted) return;
    this.isMuted = false;
    this.notify();
    this.startAmbient();

    if (!this.unlockBound) {
      this.unlockBound = true;
      const unlock = () => {
        if (this.userExplicitlyMuted || this.isMuted) return;
        this.ensureContext();
        if (this.ambientAudioEl && this.ambientAudioEl.paused) {
          this.ambientAudioEl.muted = false;
          this.ambientAudioEl.play().catch(() => {});
        } else if (!this.isPlayingAmbient) {
          this.startAmbient();
        }
      };
      window.addEventListener('pointerdown', unlock, { passive: true });
      window.addEventListener('keydown', unlock, { passive: true });
    }
  }

  public startOnInteraction() {
    if (this.userExplicitlyMuted) return;
    this.isMuted = false;
    this.ensureContext();
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.45, this.ctx.currentTime, 0.25);
    }
    if (this.ambientAudioEl) {
      this.ambientAudioEl.muted = false;
      if (this.ambientAudioEl.paused) {
        this.ambientAudioEl.play().catch(() => {});
      }
    } else {
      this.startAmbient();
    }
    this.notify();
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    this.userExplicitlyMuted = this.isMuted;
    const ctx = this.ensureContext();
    if (this.masterGain && ctx) {
      this.masterGain.gain.setTargetAtTime(this.isMuted ? 0 : 0.45, ctx.currentTime, 0.2);
    }
    if (this.ambientAudioEl) {
      this.ambientAudioEl.muted = this.isMuted;
      if (!this.isMuted && this.ambientAudioEl.paused) {
        this.ambientAudioEl.play().catch(() => {});
      }
    }
    if (!this.isMuted && !this.isPlayingAmbient) {
      this.startAmbient();
    }
    this.notify();
    return this.isMuted;
  }

  private startAmbient() {
    if (this.isPlayingAmbient) return;
    this.isPlayingAmbient = true;

    const audio = new Audio(LOVE_DATA.audio.ambientMusic);
    audio.loop = true;
    audio.volume = 0.42;
    audio.muted = this.isMuted;
    this.ambientAudioEl = audio;

    audio.play().catch((err) => {
      // Only fall back to synth if the file itself is missing/unplayable;
      // if it's NotAllowedError (autoplay policy), keep ambientAudioEl ready for first gesture.
      if (err?.name !== 'NotAllowedError') {
        this.ambientAudioEl = null;
        this.startSynthPad();
      }
    });
  }

  private startSynthPad() {
    if (this.ambientInterval !== null) return;
    const chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ];
    let step = 0;

    const playChord = () => {
      if (this.isMuted || !this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const freqs = chords[step % chords.length];
      step++;

      freqs.forEach((f, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(f, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.045, now + 1.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);

        osc.start(now);
        osc.stop(now + 5.4);
      });
    };

    playChord();
    this.ambientInterval = window.setInterval(playChord, 4800);
  }

  public playHeartbeat() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const beat = (offset: number, freq: number, amp: number) => {
      const now = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.16);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(amp, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 0.22);
    };

    beat(0, 72, 0.35);
    beat(0.18, 58, 0.24);
  }

  public playFirework() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const bufferSize = ctx.sampleRate * 0.45;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.09));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900 + Math.random() * 700, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  public playGiftOpen() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 0.85);
    });
  }

  public playTicketReveal() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.06;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 1.15);
    });
  }

  public playBalloonPop() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  public playTransition() {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(392, now);
    osc.frequency.exponentialRampToValueAtTime(784, now + 0.35);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.5);
  }
}

export const soundEngine = new RomanticSoundEngine();
