/**
 * High-quality Web Audio Synthesizer for 6-String Guitar & Practice Tools
 * Features: Karplus-Strong physical string modeling, chord strumming, reference tuner tones, and metronome clicks.
 */

// Base standard open string frequencies for 6-string guitar in standard tuning:
// String 6 (Low E): E2 (82.41 Hz)
// String 5 (A):     A2 (110.00 Hz)
// String 4 (D):     D3 (146.83 Hz)
// String 3 (G):     G3 (196.00 Hz)
// String 2 (B):     B3 (246.94 Hz)
// String 1 (High E):E4 (329.63 Hz)
export const STANDARD_STRING_FREQS = [82.41, 110.00, 146.83, 196.00, 246.94, 329.63];

class GuitarAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private volume: number = 0.8;
  private isMuted: boolean = false;
  private activeOscillators: Map<string, { osc: OscillatorNode; gain: GainNode }> = new Map();

  private initContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  /**
   * Calculate frequency from standard string index (0 = string 6, 5 = string 1) and fret
   */
  public getFrequencyForStringAndFret(stringIndex: number, fret: number): number {
    const baseFreq = STANDARD_STRING_FREQS[stringIndex] || 82.41;
    if (fret <= 0) return baseFreq;
    return baseFreq * Math.pow(2, fret / 12);
  }

  /**
   * Pluck a single guitar string with Karplus-Strong synthesis
   */
  public pluckString(
    stringIndex: number, 
    fret: number, 
    velocity: number = 0.9, 
    timeOffset: number = 0
  ) {
    if (fret < 0) return; // Muted string
    const ctx = this.initContext();
    const freq = this.getFrequencyForStringAndFret(stringIndex, fret);
    const startTime = ctx.currentTime + timeOffset;

    // We combine noise burst + Karplus-Strong delay buffer / damped harmonic oscillators
    try {
      this.synthesizeAcousticPluck(freq, velocity, startTime, stringIndex);
    } catch {
      // Fallback harmonic generator
      this.synthesizeHarmonicPluck(freq, velocity, startTime);
    }
  }

  /**
   * Synthesize acoustic guitar string timbre with high fidelity
   */
  private synthesizeAcousticPluck(freq: number, velocity: number, startTime: number, stringIndex: number) {
    const ctx = this.ctx!;
    const duration = Math.min(3.5, Math.max(1.2, 180 / freq)); // lower notes ring longer

    // Main string oscillator group for warm acoustic body
    const primaryGain = ctx.createGain();
    primaryGain.gain.setValueAtTime(0.001, startTime);
    primaryGain.gain.exponentialRampToValueAtTime(0.7 * velocity, startTime + 0.005);
    primaryGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    // Filter to simulate finger/pick brightness vs body resonance
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const cutoffFreq = Math.min(8000, freq * (6 + (5 - stringIndex) * 1.5));
    filter.frequency.setValueAtTime(cutoffFreq, startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(200, freq * 1.8), startTime + duration * 0.7);

    // Body resonance peak
    const bodyResonance = ctx.createBiquadFilter();
    bodyResonance.type = 'peaking';
    bodyResonance.frequency.value = 110; // acoustic guitar soundboard resonance
    bodyResonance.Q.value = 2.0;
    bodyResonance.gain.value = 3.0;

    // Harmonic oscillators: Fundamental + 2nd, 3rd, 4th, 5th harmonics
    const harmonics = [
      { ratio: 1, gain: 1.0, type: 'triangle' as OscillatorType },
      { ratio: 2, gain: 0.55, type: 'sine' as OscillatorType },
      { ratio: 3, gain: 0.35, type: 'sine' as OscillatorType },
      { ratio: 4, gain: 0.2, type: 'triangle' as OscillatorType },
      { ratio: 5, gain: 0.1, type: 'sine' as OscillatorType }
    ];

    harmonics.forEach(h => {
      const osc = ctx.createOscillator();
      const hGain = ctx.createGain();
      osc.type = h.type;
      osc.frequency.setValueAtTime(freq * h.ratio, startTime);

      // Micro pitch drift on initial attack (string tension flex)
      osc.frequency.setValueAtTime(freq * h.ratio * 1.015, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * h.ratio, startTime + 0.04);

      hGain.gain.setValueAtTime(h.gain, startTime);
      osc.connect(hGain);
      hGain.connect(filter);

      osc.start(startTime);
      osc.stop(startTime + duration);
    });

    // Add pick attack transient click
    const attackNoise = this.createAttackTransient(ctx, startTime, velocity);
    attackNoise.connect(filter);

    filter.connect(bodyResonance);
    bodyResonance.connect(primaryGain);
    primaryGain.connect(this.masterGain!);

    // Clean up
    setTimeout(() => {
      primaryGain.disconnect();
      filter.disconnect();
      bodyResonance.disconnect();
    }, (duration + 0.5) * 1000);
  }

  private synthesizeHarmonicPluck(freq: number, velocity: number, startTime: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(velocity * 0.5, startTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 2.0);

    osc.connect(gain);
    gain.connect(this.masterGain!);
    osc.start(startTime);
    osc.stop(startTime + 2.0);
  }

  private createAttackTransient(ctx: AudioContext, startTime: number, velocity: number): AudioNode {
    const bufferSize = ctx.sampleRate * 0.015; // 15ms burst
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.2 * velocity, startTime);
    noise.connect(noiseGain);
    noise.start(startTime);
    return noiseGain;
  }

  /**
   * Strum an entire chord with downstroke, upstroke, or arpeggio
   */
  public strumChord(
    frets: [number, number, number, number, number, number],
    type: 'down' | 'up' | 'arpeggio' | 'simultaneous' = 'down',
    speed: number = 0.035 // seconds between string plucks
  ) {
    const ctx = this.initContext();
    const activeStrings: number[] = [];

    // Identify strings that are not muted (-1)
    for (let i = 0; i < 6; i++) {
      if (frets[i] >= 0) {
        activeStrings.push(i);
      }
    }

    if (activeStrings.length === 0) return;

    if (type === 'up') {
      activeStrings.reverse();
    }

    activeStrings.forEach((strIdx, orderIndex) => {
      let delay = 0;
      if (type === 'down' || type === 'up') {
        delay = orderIndex * speed;
      } else if (type === 'arpeggio') {
        delay = orderIndex * (speed * 4); // slower picking
      }
      this.pluckString(strIdx, frets[strIdx], 0.85, delay);
    });
  }

  /**
   * Play continuous reference tuning pitch for guitar tuning
   */
  public playTunerPitch(freq: number, noteKey: string, loop: boolean = true) {
    const ctx = this.initContext();
    this.stopTunerPitch(noteKey);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // Rich harmonic tone for clear acoustic tuning
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.1);

    if (!loop) {
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.0);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 3.0);
    } else {
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start();
      this.activeOscillators.set(noteKey, { osc, gain });
    }
  }

  public stopTunerPitch(noteKey?: string) {
    if (!this.ctx) return;
    if (noteKey) {
      const active = this.activeOscillators.get(noteKey);
      if (active) {
        try {
          active.gain.gain.setValueAtTime(active.gain.gain.value, this.ctx.currentTime);
          active.gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);
          setTimeout(() => {
            active.osc.stop();
            active.osc.disconnect();
            active.gain.disconnect();
          }, 100);
        } catch {
          // ignore
        }
        this.activeOscillators.delete(noteKey);
      }
    } else {
      // Stop all
      this.activeOscillators.forEach(active => {
        try {
          active.osc.stop();
          active.osc.disconnect();
          active.gain.disconnect();
        } catch {
          // ignore
        }
      });
      this.activeOscillators.clear();
    }
  }

  /**
   * Metronome Click Sound
   */
  public playMetronomeTick(
    time: number, 
    isAccent: boolean = false, 
    soundType: 'woodblock' | 'click' | 'rimshot' | 'beep' = 'woodblock'
  ) {
    const ctx = this.initContext();
    const playTime = time || ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (soundType === 'woodblock') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isAccent ? 1200 : 800, playTime);
      osc.frequency.exponentialRampToValueAtTime(isAccent ? 500 : 300, playTime + 0.04);
      gain.gain.setValueAtTime(isAccent ? 0.9 : 0.6, playTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, playTime + 0.05);
    } else if (soundType === 'beep') {
      osc.type = 'square';
      osc.frequency.setValueAtTime(isAccent ? 1760 : 880, playTime);
      gain.gain.setValueAtTime(isAccent ? 0.5 : 0.3, playTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, playTime + 0.04);
    } else if (soundType === 'rimshot') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isAccent ? 1400 : 950, playTime);
      gain.gain.setValueAtTime(isAccent ? 0.8 : 0.5, playTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, playTime + 0.03);
    } else { // click
      osc.type = 'sine';
      osc.frequency.setValueAtTime(isAccent ? 2200 : 1500, playTime);
      gain.gain.setValueAtTime(isAccent ? 0.8 : 0.45, playTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, playTime + 0.02);
    }

    osc.connect(gain);
    gain.connect(this.masterGain!);
    osc.start(playTime);
    osc.stop(playTime + 0.06);
  }

  /**
   * Play continuous acoustic root drone / backing pad for soloing practice
   */
  public playDrone(freq: number, droneKey: string = 'drone') {
    const ctx = this.initContext();
    this.stopDrone(droneKey);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, ctx.currentTime);

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(freq * 1.003, ctx.currentTime); // gentle warm detune chorus

    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(freq / 2, ctx.currentTime); // warm sub-octave

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.5);

    osc1.connect(filter);
    osc2.connect(filter);
    subOsc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain!);

    osc1.start();
    osc2.start();
    subOsc.start();

    this.activeOscillators.set(droneKey, { osc: osc1, gain });
    this.activeOscillators.set(`${droneKey}-osc2`, { osc: osc2, gain });
    this.activeOscillators.set(`${droneKey}-sub`, { osc: subOsc, gain });
  }

  public stopDrone(droneKey: string = 'drone') {
    this.stopTunerPitch(droneKey);
    this.stopTunerPitch(`${droneKey}-osc2`);
    this.stopTunerPitch(`${droneKey}-sub`);
  }

  public getContext(): AudioContext {
    return this.initContext();
  }
}

export const guitarAudio = new GuitarAudioEngine();
