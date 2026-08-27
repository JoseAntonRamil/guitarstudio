/**
 * Real-time Web Audio Pitch Detection using Normalized Autocorrelation (YIN-inspired)
 * Specially optimized for 6-string acoustic/electric guitar fundamental frequencies (70Hz - 600Hz).
 */

export interface PitchDetectionResult {
  frequency: number;          // in Hz
  noteName: string;           // "E", "A", "D", etc.
  octave: number;             // 2, 3, 4
  fullNote: string;           // "E2", "A2", etc.
  cents: number;              // -50 to +50
  targetFrequency: number;    // exact theoretical Hz for note
  inTune: boolean;            // within ±3 cents
  clarity: number;            // 0 to 1 confidence
  rms: number;                // volume level
  closestGuitarString?: {
    stringNumber: number;     // 6 to 1
    targetNote: string;       // "E2", "A2", etc.
    targetFreq: number;
    diffHz: number;
  };
}

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

// Standard Guitar Tunings
export const STANDARD_GUITAR_NOTES = [
  { stringNumber: 6, note: "E2", freq: 82.41 },
  { stringNumber: 5, note: "A2", freq: 110.00 },
  { stringNumber: 4, note: "D3", freq: 146.83 },
  { stringNumber: 3, note: "G3", freq: 196.00 },
  { stringNumber: 2, note: "B3", freq: 246.94 },
  { stringNumber: 1, note: "E4", freq: 329.63 },
];

export class GuitarPitchDetector {
  private audioCtx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private mediaStream: MediaStream | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private buffer: Float32Array | null = null;
  private isListening: boolean = false;
  private animFrameId: number | null = null;
  private smoothedFreq: number = 0;

  public async start(onPitchDetected: (result: PitchDetectionResult | null) => void): Promise<void> {
    try {
      this.stop();

      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtxClass();
      
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          autoGainControl: false,
          noiseSuppression: false,
        }
      });

      this.source = this.audioCtx.createMediaStreamSource(this.mediaStream);
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 4096; // high frequency resolution for bass string E2 (82Hz)
      this.buffer = new Float32Array(this.analyser.fftSize);

      // Low-pass filter to dampen upper room hiss and emphasize guitar fundamentals
      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1000;

      this.source.connect(filter);
      filter.connect(this.analyser);

      this.isListening = true;

      const loop = () => {
        if (!this.isListening || !this.analyser || !this.buffer || !this.audioCtx) return;

        this.analyser.getFloatTimeDomainData(this.buffer);
        const result = this.detectPitch(this.buffer, this.audioCtx.sampleRate);
        onPitchDetected(result);

        this.animFrameId = requestAnimationFrame(loop);
      };

      this.animFrameId = requestAnimationFrame(loop);
    } catch (err) {
      this.stop();
      throw err;
    }
  }

  public stop(): void {
    this.isListening = false;
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(t => t.stop());
      this.mediaStream = null;
    }
    if (this.source) {
      this.source.disconnect();
      this.source = null;
    }
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      this.audioCtx.close();
      this.audioCtx = null;
    }
    this.smoothedFreq = 0;
  }

  private detectPitch(buffer: Float32Array, sampleRate: number): PitchDetectionResult | null {
    // 1. Calculate RMS volume
    let sumSq = 0;
    for (let i = 0; i < buffer.length; i++) {
      sumSq += buffer[i] * buffer[i];
    }
    const rms = Math.sqrt(sumSq / buffer.length);
    if (rms < 0.015) {
      // Below noise threshold
      return null;
    }

    // 2. Normalized Autocorrelation
    const minFreq = 65;  // Low C / Drop D
    const maxFreq = 650; // Above high E
    const maxPeriod = Math.floor(sampleRate / minFreq);
    const minPeriod = Math.floor(sampleRate / maxFreq);

    let bestCorrelation = 0;
    let bestPeriod = -1;

    // Autocorrelation with parabolic interpolation
    for (let lag = minPeriod; lag <= maxPeriod; lag++) {
      let correlation = 0;
      let energyA = 0;
      let energyB = 0;

      const length = buffer.length - lag;
      for (let i = 0; i < length; i++) {
        correlation += buffer[i] * buffer[i + lag];
        energyA += buffer[i] * buffer[i];
        energyB += buffer[i + lag] * buffer[i + lag];
      }

      const norm = Math.sqrt(energyA * energyB);
      if (norm > 0) {
        const normCorrelation = correlation / norm;
        if (normCorrelation > bestCorrelation) {
          bestCorrelation = normCorrelation;
          bestPeriod = lag;
        }
      }
    }

    // Confidence threshold
    if (bestCorrelation < 0.78 || bestPeriod <= 0) {
      return null;
    }

    // Parabolic interpolation for sub-sample accuracy
    let accuratePeriod = bestPeriod;
    if (bestPeriod > minPeriod && bestPeriod < maxPeriod) {
      const prev = this.calcLagCorrelation(buffer, bestPeriod - 1);
      const curr = bestCorrelation;
      const next = this.calcLagCorrelation(buffer, bestPeriod + 1);

      const delta = (next - prev) / (2 * (2 * curr - prev - next) || 1);
      if (Math.abs(delta) < 1) {
        accuratePeriod = bestPeriod + delta;
      }
    }

    const rawFreq = sampleRate / accuratePeriod;
    if (rawFreq < minFreq || rawFreq > maxFreq) {
      return null;
    }

    // Low-pass smoothing for jitter reduction
    if (this.smoothedFreq === 0 || Math.abs(rawFreq - this.smoothedFreq) > 30) {
      this.smoothedFreq = rawFreq;
    } else {
      this.smoothedFreq = this.smoothedFreq * 0.7 + rawFreq * 0.3;
    }

    const finalFreq = this.smoothedFreq;

    // Convert frequency to MIDI note & note details
    // MIDI 69 = A4 (440 Hz)
    const midiNum = 69 + 12 * Math.log2(finalFreq / 440);
    const nearestMidi = Math.round(midiNum);
    const cents = Math.round((midiNum - nearestMidi) * 100);

    const noteIndex = (nearestMidi % 12 + 12) % 12;
    const noteName = NOTE_NAMES[noteIndex];
    const octave = Math.floor(nearestMidi / 12) - 1;
    const fullNote = `${noteName}${octave}`;
    const targetFrequency = 440 * Math.pow(2, (nearestMidi - 69) / 12);

    // Find closest standard guitar string
    let closestGuitarString: PitchDetectionResult['closestGuitarString'] = undefined;
    let minDiff = Infinity;

    for (const gString of STANDARD_GUITAR_NOTES) {
      const diff = Math.abs(finalFreq - gString.freq);
      if (diff < minDiff) {
        minDiff = diff;
        closestGuitarString = {
          stringNumber: gString.stringNumber,
          targetNote: gString.note,
          targetFreq: gString.freq,
          diffHz: finalFreq - gString.freq,
        };
      }
    }

    return {
      frequency: Number(finalFreq.toFixed(1)),
      noteName,
      octave,
      fullNote,
      cents: Math.max(-50, Math.min(50, cents)),
      targetFrequency: Number(targetFrequency.toFixed(1)),
      inTune: Math.abs(cents) <= 3,
      clarity: Number(bestCorrelation.toFixed(2)),
      rms: Number(rms.toFixed(3)),
      closestGuitarString,
    };
  }

  private calcLagCorrelation(buffer: Float32Array, lag: number): number {
    let corr = 0;
    let a = 0;
    let b = 0;
    const len = buffer.length - lag;
    for (let i = 0; i < len; i++) {
      corr += buffer[i] * buffer[i + lag];
      a += buffer[i] * buffer[i];
      b += buffer[i + lag] * buffer[i + lag];
    }
    const norm = Math.sqrt(a * b);
    return norm > 0 ? corr / norm : 0;
  }
}
