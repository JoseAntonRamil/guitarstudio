import React, { useState, useEffect, useRef } from 'react';
import { GuitarPitchDetector, PitchDetectionResult, STANDARD_GUITAR_NOTES } from '../utils/pitchDetector';
import { TUNING_PRESETS } from '../data/chordsData';
import { guitarAudio } from '../utils/guitarAudio';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Radio, 
  CheckCircle2, 
  Sparkles, 
  AlertCircle, 
  Play, 
  Square,
  HelpCircle
} from 'lucide-react';

export const Tuner: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [pitchData, setPitchData] = useState<PitchDetectionResult | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState('standard');
  const [targetString, setTargetString] = useState<number | 'auto'>('auto');
  const [activeRefPlaying, setActiveRefPlaying] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const detectorRef = useRef<GuitarPitchDetector | null>(null);

  const currentPreset = TUNING_PRESETS.find(p => p.id === selectedPresetId) || TUNING_PRESETS[0];

  useEffect(() => {
    return () => {
      if (detectorRef.current) {
        detectorRef.current.stop();
      }
      guitarAudio.stopTunerPitch();
    };
  }, []);

  const toggleListening = async () => {
    if (isListening) {
      if (detectorRef.current) {
        detectorRef.current.stop();
      }
      setIsListening(false);
      setPitchData(null);
    } else {
      setMicError(null);
      if (!detectorRef.current) {
        detectorRef.current = new GuitarPitchDetector();
      }
      try {
        await detectorRef.current.start((result) => {
          setPitchData(result);
        });
        setIsListening(true);
      } catch (err: unknown) {
        const error = err as Error;
        console.error('Microphone access failed:', error);
        setMicError('Microphone permission required for live pitch detection. You can also use the clickable string reference tones below!');
        setIsListening(false);
      }
    }
  };

  const handlePlayRefNote = (stringNum: number, freq: number, noteName: string) => {
    const key = `str-${stringNum}-${noteName}`;
    if (activeRefPlaying === key) {
      guitarAudio.stopTunerPitch(key);
      setActiveRefPlaying(null);
    } else {
      guitarAudio.stopTunerPitch();
      guitarAudio.playTunerPitch(freq, key, true);
      setActiveRefPlaying(key);
    }
  };

  const handlePluckRefNote = (stringNum: number, freq: number) => {
    // Single acoustic plucked note
    guitarAudio.pluckString(6 - stringNum, 0, 0.95);
  };

  // Cents offset for needle: -50 to +50
  const cents = pitchData?.cents || 0;
  const inTune = pitchData ? Math.abs(cents) <= 3 : false;
  const isFlat = cents < -3;
  const isSharp = cents > 3;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
                <Radio className="w-5 h-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
                Acoustic & Electric Tuner
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Precision 6-String Guitar Tuner
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Listen live through your microphone for automatic pitch detection, or tap any tuning peg to hear authentic reference tones.
            </p>
          </div>

          {/* Preset Selector */}
          <div className="flex flex-col gap-1.5 self-start sm:self-auto">
            <span className="text-[11px] font-semibold text-slate-400 uppercase font-mono">
              Tuning Preset:
            </span>
            <select
              value={selectedPresetId}
              onChange={e => {
                setSelectedPresetId(e.target.value);
                guitarAudio.stopTunerPitch();
                setActiveRefPlaying(null);
              }}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-100 focus:outline-none focus:border-sky-500"
            >
              {TUNING_PRESETS.map(preset => (
                <option key={preset.id} value={preset.id}>
                  {preset.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Mic Error Notice */}
        {micError && (
          <div className="mt-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <strong>Microphone Notice:</strong> {micError}
            </div>
          </div>
        )}
      </div>

      {/* Main Tuner Gauge & Microphone Center Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Needle Gauge & Pitch Display */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between shadow-2xl relative overflow-hidden">
          {/* Background Glow */}
          <div className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
            inTune
              ? 'bg-emerald-500/10'
              : isListening && pitchData
              ? 'bg-sky-500/5'
              : 'opacity-0'
          }`} />

          {/* Top Status */}
          <div className="w-full flex items-center justify-between z-10">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${isListening ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`} />
              {isListening ? 'Microphone Active' : 'Microphone Inactive'}
            </span>

            {inTune && (
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold font-mono flex items-center gap-1 animate-bounce">
                <CheckCircle2 className="w-3.5 h-3.5" /> IN TUNE
              </span>
            )}
          </div>

          {/* Pitch Note Big Display */}
          <div className="my-6 text-center z-10">
            {pitchData ? (
              <div className="space-y-1">
                <div className="text-7xl sm:text-8xl font-black tracking-tighter font-mono text-white flex items-baseline justify-center">
                  <span>{pitchData.noteName}</span>
                  <span className="text-3xl font-medium text-slate-500 ml-1">
                    {pitchData.octave}
                  </span>
                </div>
                <div className="text-sm font-mono text-sky-400 font-bold">
                  {pitchData.frequency} Hz{' '}
                  <span className="text-xs text-slate-500 font-normal">
                    (Target: {pitchData.targetFrequency} Hz)
                  </span>
                </div>
                <div className="text-xs font-medium mt-1">
                  {inTune ? (
                    <span className="text-emerald-400 font-bold">Perfect Pitch! Clean Vibration</span>
                  ) : isFlat ? (
                    <span className="text-sky-400 font-semibold">Too Low (Flat) → Tighten Tuning Peg ▲</span>
                  ) : (
                    <span className="text-rose-400 font-semibold">Too High (Sharp) → Loosen Tuning Peg ▼</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-6 text-center space-y-2">
                <div className="text-5xl sm:text-6xl font-bold font-mono text-slate-700">
                  --
                </div>
                <p className="text-xs text-slate-500 max-w-xs">
                  {isListening ? 'Pluck a guitar string cleanly...' : 'Click "Start Microphone" to tune live'}
                </p>
              </div>
            )}
          </div>

          {/* Semi-circular Needle Arc Meter */}
          <div className="w-full max-w-md my-4 relative flex flex-col items-center z-10">
            {/* Cents meter bar */}
            <div className="w-full h-3 bg-slate-950 rounded-full relative overflow-hidden border border-slate-800">
              {/* Center Green In-Tune Zone */}
              <div className="absolute top-0 bottom-0 left-[47%] right-[47%] bg-emerald-500/40 border-x border-emerald-400" />

              {/* Indicator Dot */}
              <div
                className={`absolute top-0 bottom-0 w-2.5 rounded-full transition-all duration-100 shadow-md ${
                  inTune
                    ? 'bg-emerald-400 shadow-emerald-400/50 scale-125'
                    : isFlat
                    ? 'bg-sky-400 shadow-sky-400/50'
                    : 'bg-rose-400 shadow-rose-400/50'
                }`}
                style={{
                  left: `calc(50% + ${(cents / 50) * 45}%)`,
                  transform: 'translateX(-50%)',
                }}
              />
            </div>

            {/* Scale Markings */}
            <div className="w-full flex justify-between text-[10px] font-mono text-slate-500 mt-2 px-1">
              <span>-50 Flat</span>
              <span>-25</span>
              <span className="text-emerald-400 font-bold">0 (In Tune)</span>
              <span>+25</span>
              <span>+50 Sharp</span>
            </div>

            {/* Digital Cents offset pill */}
            <div className="mt-3 font-mono text-xs px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-300 font-bold">
              Deviation: <span className={inTune ? 'text-emerald-400' : isFlat ? 'text-sky-400' : 'text-rose-400'}>
                {cents > 0 ? `+${cents}` : cents} cents
              </span>
            </div>
          </div>

          {/* Toggle Listening Button */}
          <div className="w-full mt-4 z-10">
            <button
              onClick={toggleListening}
              className={`w-full py-3.5 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl transition-all active:scale-98 ${
                isListening
                  ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20'
                  : 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-sky-500/20'
              }`}
            >
              {isListening ? (
                <>
                  <MicOff className="w-5 h-5" />
                  <span>Stop Microphone</span>
                </>
              ) : (
                <>
                  <Mic className="w-5 h-5" />
                  <span>Start Microphone Tuner</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Interactive Headstock & Reference Tones */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-white">
                  6-String Tuning Pegs & Reference Tones
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Click any string peg to play realistic acoustic pitch or loop continuous tone.
                </p>
              </div>
            </div>

            {/* Guitar Pegboard List */}
            <div className="space-y-2.5">
              {currentPreset.strings.map((str) => {
                const key = `str-${str.stringNumber}-${str.noteName}`;
                const isPlaying = activeRefPlaying === key;
                const isMatched = pitchData?.closestGuitarString?.stringNumber === str.stringNumber;

                return (
                  <div
                    key={str.stringNumber}
                    className={`p-3 rounded-2xl border transition-all flex items-center justify-between ${
                      isMatched && isListening
                        ? 'bg-sky-500/10 border-sky-500/50 ring-1 ring-sky-500/30'
                        : isPlaying
                        ? 'bg-slate-800 border-sky-400'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* String identity */}
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-mono font-bold text-xs text-slate-300">
                        {str.stringNumber}
                      </div>
                      <div>
                        <div className="text-base font-extrabold font-mono text-white flex items-center gap-1">
                          <span>{str.noteName}</span>
                          <span className="text-xs font-normal text-slate-500">
                            ({str.frequency} Hz)
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {str.stringNumber === 6 ? 'Low 6th String' : str.stringNumber === 1 ? 'High 1st String' : `String ${str.stringNumber}`}
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1.5">
                      {/* Pluck acoustic sound */}
                      <button
                        onClick={() => handlePluckRefNote(str.stringNumber, str.frequency)}
                        title="Pluck realistic acoustic string"
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 transition-all active:scale-95"
                      >
                        <Play className="w-3 h-3 text-sky-400 fill-sky-400" />
                        <span>Pluck</span>
                      </button>

                      {/* Continuous tone */}
                      <button
                        onClick={() => handlePlayRefNote(str.stringNumber, str.frequency, str.noteName)}
                        title={isPlaying ? "Stop Loop" : "Continuous Tone"}
                        className={`p-2 rounded-xl border text-xs font-semibold transition-all ${
                          isPlaying
                            ? 'bg-sky-500 text-slate-950 border-sky-400 animate-pulse'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                        }`}
                      >
                        {isPlaying ? <Square className="w-3.5 h-3.5 fill-current" /> : <Volume2 className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick tuning guide tips */}
          <div className="mt-5 p-3.5 bg-slate-950/80 rounded-2xl border border-slate-800 text-xs text-slate-400 space-y-1">
            <div className="text-slate-300 font-semibold flex items-center gap-1">
              <HelpCircle className="w-3.5 h-3.5 text-sky-400" /> Beginner Tuning Trick:
            </div>
            <p className="text-[11px] leading-relaxed">
              Always tune <strong>upwards</strong> to pitch. If a string is too sharp, tune it lower than the target first, then slowly tighten it up until the green light locks in.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
