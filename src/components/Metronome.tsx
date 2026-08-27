import React, { useState, useEffect, useRef, useCallback } from 'react';
import { guitarAudio } from '../utils/guitarAudio';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Clock, 
  Activity, 
  Zap, 
  Check,
  Sparkles
} from 'lucide-react';

export const Metronome: React.FC = () => {
  const [bpm, setBpm] = useState<number>(100);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [beatsPerBar, setBeatsPerBar] = useState<number>(4);
  const [subdivision, setSubdivision] = useState<'quarter' | 'eighth' | 'triplet' | 'sixteenth'>('quarter');
  const [accentFirstBeat, setAccentFirstBeat] = useState<boolean>(true);
  const [soundType, setSoundType] = useState<'woodblock' | 'click' | 'rimshot' | 'beep'>('woodblock');
  const [currentBeat, setCurrentBeat] = useState<number>(0);
  const [currentSubBeat, setCurrentSubBeat] = useState<number>(0);
  const [tapTimes, setTapTimes] = useState<number[]>([]);

  // Web Audio Scheduling Refs
  const isPlayingRef = useRef(false);
  const bpmRef = useRef(bpm);
  const beatsPerBarRef = useRef(beatsPerBar);
  const subdivisionRef = useRef(subdivision);
  const accentRef = useRef(accentFirstBeat);
  const soundTypeRef = useRef(soundType);

  const nextNoteTimeRef = useRef(0);
  const currentBeatRef = useRef(0);
  const currentSubBeatRef = useRef(0);
  const timerIdRef = useRef<number | null>(null);

  // Sync refs
  useEffect(() => {
    bpmRef.current = bpm;
    beatsPerBarRef.current = beatsPerBar;
    subdivisionRef.current = subdivision;
    accentRef.current = accentFirstBeat;
    soundTypeRef.current = soundType;
  }, [bpm, beatsPerBar, subdivision, accentFirstBeat, soundType]);

  const getSubdivisionsPerBeat = (sub: 'quarter' | 'eighth' | 'triplet' | 'sixteenth'): number => {
    switch (sub) {
      case 'eighth': return 2;
      case 'triplet': return 3;
      case 'sixteenth': return 4;
      default: return 1;
    }
  };

  const scheduleNote = (beatNumber: number, subBeat: number, time: number) => {
    const isPrimaryBeat = subBeat === 0;
    const isAccent = isPrimaryBeat && beatNumber === 0 && accentRef.current;

    // Trigger audio
    guitarAudio.playMetronomeTick(time, isAccent, soundTypeRef.current);

    // Schedule UI update
    const delayMs = Math.max(0, (time - guitarAudio.getContext().currentTime) * 1000);
    setTimeout(() => {
      if (isPlayingRef.current) {
        if (isPrimaryBeat) {
          setCurrentBeat(beatNumber);
        }
        setCurrentSubBeat(subBeat);
      }
    }, delayMs);
  };

  const nextNote = () => {
    const secondsPerBeat = 60.0 / bpmRef.current;
    const subDivs = getSubdivisionsPerBeat(subdivisionRef.current);
    const secondsPerSubBeat = secondsPerBeat / subDivs;

    nextNoteTimeRef.current += secondsPerSubBeat;

    currentSubBeatRef.current++;
    if (currentSubBeatRef.current >= subDivs) {
      currentSubBeatRef.current = 0;
      currentBeatRef.current = (currentBeatRef.current + 1) % beatsPerBarRef.current;
    }
  };

  const scheduler = useCallback(() => {
    const audioCtx = guitarAudio.getContext();
    // Lookahead: schedule notes that fall in the next 0.1 seconds
    while (nextNoteTimeRef.current < audioCtx.currentTime + 0.1) {
      scheduleNote(currentBeatRef.current, currentSubBeatRef.current, nextNoteTimeRef.current);
      nextNote();
    }
    if (isPlayingRef.current) {
      timerIdRef.current = window.setTimeout(scheduler, 25);
    }
  }, []);

  const startMetronome = () => {
    setIsPlaying(true);
    isPlayingRef.current = true;
    currentBeatRef.current = 0;
    currentSubBeatRef.current = 0;
    setCurrentBeat(0);
    setCurrentSubBeat(0);

    const audioCtx = guitarAudio.getContext();
    nextNoteTimeRef.current = audioCtx.currentTime + 0.05;
    scheduler();
  };

  const stopMetronome = () => {
    setIsPlaying(false);
    isPlayingRef.current = false;
    if (timerIdRef.current) {
      clearTimeout(timerIdRef.current);
      timerIdRef.current = null;
    }
    setCurrentBeat(0);
    setCurrentSubBeat(0);
  };

  useEffect(() => {
    return () => {
      stopMetronome();
    };
  }, []);

  // Tap Tempo logic
  const handleTapTempo = () => {
    const now = Date.now();
    setTapTimes(prev => {
      // Clear history if gap > 2.5 seconds
      const recentTaps = prev.filter(t => now - t < 2500);
      const newTaps = [...recentTaps, now];

      if (newTaps.length >= 2) {
        let totalInterval = 0;
        for (let i = 1; i < newTaps.length; i++) {
          totalInterval += newTaps[i] - newTaps[i - 1];
        }
        const avgInterval = totalInterval / (newTaps.length - 1);
        const calculatedBpm = Math.round(60000 / avgInterval);
        if (calculatedBpm >= 30 && calculatedBpm <= 260) {
          setBpm(calculatedBpm);
        }
      }
      return newTaps;
    });
  };

  const tempoNames: Array<{ range: [number, number]; label: string }> = [
    { range: [30, 59], label: 'Largo (Broad & Slow)' },
    { range: [60, 69], label: 'Adagio (Slow & Stately)' },
    { range: [70, 89], label: 'Andante (Walking Pace)' },
    { range: [90, 115], label: 'Moderato (Moderate)' },
    { range: [116, 139], label: 'Allegro (Fast & Bright)' },
    { range: [140, 175], label: 'Vivace (Lively)' },
    { range: [176, 260], label: 'Presto (Very Fast)' },
  ];

  const currentTempoName = tempoNames.find(t => bpm >= t.range[0] && bpm <= t.range[1])?.label || 'Custom Tempo';

  // Pendulum angle (-25deg to +25deg)
  const pendulumAngle = isPlaying ? (currentBeat % 2 === 0 ? -24 : 24) : 0;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
                <Activity className="w-5 h-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
                Rhythm & Timing Engine
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Customizable Precision Metronome
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Rock-solid timing with tap tempo, customizable subdivisions, accented downbeats, and visual pendulum.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
              {currentTempoName}
            </span>
          </div>
        </div>
      </div>

      {/* Main Metronome Center Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Visual Dial, Pendulum & Transport */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-between shadow-2xl">
          {/* Visual Beat Indicator Pills */}
          <div className="w-full flex items-center justify-center gap-3 my-2">
            {Array.from({ length: beatsPerBar }).map((_, bIdx) => {
              const isActive = isPlaying && currentBeat === bIdx;
              const isAccent = bIdx === 0 && accentFirstBeat;

              return (
                <div
                  key={bIdx}
                  className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-mono font-bold transition-all duration-75 ${
                    isActive
                      ? isAccent
                        ? 'bg-sky-400 text-slate-950 scale-110 shadow-lg shadow-sky-500/50 ring-4 ring-sky-500/40'
                        : 'bg-indigo-400 text-slate-950 scale-105 shadow-md shadow-indigo-500/40 ring-2 ring-indigo-400/30'
                      : 'bg-slate-950 border border-slate-800 text-slate-500'
                  }`}
                >
                  <span className="text-xl leading-none">{bIdx + 1}</span>
                  <span className="text-[9px] font-medium opacity-80 uppercase">
                    {isAccent ? 'Accent' : 'Beat'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Analog Pendulum Visualizer */}
          <div className="w-full h-32 relative flex justify-center items-start my-4 overflow-hidden">
            {/* Pivot Point */}
            <div className="w-4 h-4 rounded-full bg-slate-600 border-2 border-slate-400 z-10" />

            {/* Swinging Rod */}
            <div
              className="absolute top-2 w-1.5 h-28 bg-slate-500 origin-top rounded-full transition-transform duration-150 ease-in-out"
              style={{
                transform: `rotate(${pendulumAngle}deg)`,
              }}
            >
              {/* Weight bob */}
              <div className="w-6 h-6 rounded-full bg-sky-400 border-2 border-slate-900 absolute bottom-0 -left-[9px] shadow-lg shadow-sky-500/30" />
            </div>

            {/* Pendulum Base Arc */}
            <div className="absolute bottom-2 w-48 h-1 bg-slate-800/80 rounded-full" />
          </div>

          {/* Big BPM Display & Increment Buttons */}
          <div className="flex items-center gap-4 my-2">
            <button
              onClick={() => setBpm(Math.max(30, bpm - 5))}
              className="w-12 h-12 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-xl flex items-center justify-center transition-all active:scale-95"
            >
              -5
            </button>
            <button
              onClick={() => setBpm(Math.max(30, bpm - 1))}
              className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-bold text-lg flex items-center justify-center transition-all active:scale-95"
            >
              -1
            </button>

            <div className="text-center px-4">
              <div className="text-6xl sm:text-7xl font-black font-mono text-white tracking-tighter">
                {bpm}
              </div>
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-sky-400">
                Beats Per Minute
              </div>
            </div>

            <button
              onClick={() => setBpm(Math.min(260, bpm + 1))}
              className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-bold text-lg flex items-center justify-center transition-all active:scale-95"
            >
              +1
            </button>
            <button
              onClick={() => setBpm(Math.min(260, bpm + 5))}
              className="w-12 h-12 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-extrabold text-xl flex items-center justify-center transition-all active:scale-95"
            >
              +5
            </button>
          </div>

          {/* BPM Slider */}
          <div className="w-full max-w-md my-4">
            <input
              type="range"
              min="30"
              max="260"
              value={bpm}
              onChange={e => setBpm(Number(e.target.value))}
              className="w-full accent-sky-500 cursor-pointer h-2.5 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5 px-1">
              <span>30 (Slow)</span>
              <span>120 (Standard)</span>
              <span>260 (Fast)</span>
            </div>
          </div>

          {/* Action Buttons: Play/Stop & Tap Tempo */}
          <div className="w-full flex items-center gap-3 mt-4">
            <button
              onClick={isPlaying ? stopMetronome : startMetronome}
              className={`flex-1 py-4 rounded-2xl font-extrabold text-base flex items-center justify-center gap-2.5 shadow-xl transition-all active:scale-98 ${
                isPlaying
                  ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20 animate-pulse'
                  : 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-sky-500/20'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5 fill-current" />
                  <span>Stop Metronome</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>Start Metronome</span>
                </>
              )}
            </button>

            <button
              onClick={handleTapTempo}
              className="px-6 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-400 font-bold text-sm flex items-center gap-2 transition-all active:scale-90"
              title="Tap in time with a song to detect BPM"
            >
              <Zap className="w-4 h-4 fill-sky-400" />
              <span>Tap Tempo</span>
            </button>
          </div>
        </div>

        {/* Right: Customization Settings & Presets */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-sky-400" /> Custom Rhythm Settings
            </h3>

            {/* Time Signature */}
            <div className="space-y-2 mb-5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                Time Signature:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { beats: 4, label: '4/4 Common' },
                  { beats: 3, label: '3/4 Waltz' },
                  { beats: 2, label: '2/4 March' },
                  { beats: 6, label: '6/8 Ballad' },
                  { beats: 5, label: '5/4 Odd' },
                  { beats: 7, label: '7/8 Fusion' },
                ].map(ts => (
                  <button
                    key={ts.beats}
                    onClick={() => setBeatsPerBar(ts.beats)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold font-mono transition-all ${
                      beatsPerBar === ts.beats
                        ? 'bg-sky-500 text-slate-950 border-sky-400 font-bold shadow-md'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {ts.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Subdivisions */}
            <div className="space-y-2 mb-5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                Subdivisions (Rhythmic Grid):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'quarter', label: '1/4 (Beat)' },
                  { id: 'eighth', label: '1/8 (Eighths)' },
                  { id: 'triplet', label: '1/3 (Triplets)' },
                  { id: 'sixteenth', label: '1/16 (16ths)' },
                ].map(sub => (
                  <button
                    key={sub.id}
                    onClick={() => setSubdivision(sub.id as any)}
                    className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all ${
                      subdivision === sub.id
                        ? 'bg-slate-200 text-slate-950 font-bold border-white shadow-md'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sound Selector */}
            <div className="space-y-2 mb-5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                Click Sound:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'woodblock', label: 'Classic Woodblock' },
                  { id: 'click', label: 'Acoustic Click' },
                  { id: 'rimshot', label: 'Drum Rimshot' },
                  { id: 'beep', label: 'Digital Beep' },
                ].map(s => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSoundType(s.id as any);
                      guitarAudio.playMetronomeTick(0, true, s.id as any);
                    }}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium text-left transition-all ${
                      soundType === s.id
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 font-semibold'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Accent First Beat Toggle */}
            <div className="pt-2 border-t border-slate-800">
              <label className="flex items-center gap-3 text-xs text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={accentFirstBeat}
                  onChange={e => setAccentFirstBeat(e.target.checked)}
                  className="rounded accent-sky-500 w-4 h-4"
                />
                <span className="font-medium">
                  Accentuate Downbeat (Higher pitch on Beat 1)
                </span>
              </label>
            </div>
          </div>

          {/* Quick Tempo Presets */}
          <div className="pt-4 border-t border-slate-800">
            <span className="text-[11px] font-mono text-slate-500 uppercase font-semibold mb-2 block">
              Quick Tempo Shortcuts:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[60, 75, 90, 108, 120, 140, 160].map(pBpm => (
                <button
                  key={pBpm}
                  onClick={() => setBpm(pBpm)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all ${
                    bpm === pBpm
                      ? 'bg-sky-500 text-slate-950 border-sky-400'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {pBpm}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
