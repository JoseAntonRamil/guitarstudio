import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ProgressionData, ChordData } from '../types';
import { PROGRESSIONS_DATA } from '../data/progressionsData';
import { CHORDS_DATA } from '../data/chordsData';
import { ChordDiagram } from './ChordDiagram';
import { guitarAudio } from '../utils/guitarAudio';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Repeat, 
  TrendingUp, 
  Sparkles, 
  Music, 
  ChevronRight, 
  Sliders, 
  Plus, 
  Trash2,
  Clock,
  Zap,
  ArrowRight
} from 'lucide-react';

interface ProgressionPlayerProps {
  isLeftHanded: boolean;
  onLogPracticeSession?: (minutes: number, activity: string) => void;
}

export const ProgressionPlayer: React.FC<ProgressionPlayerProps> = ({
  isLeftHanded,
  onLogPracticeSession,
}) => {
  const [selectedProgression, setSelectedProgression] = useState<ProgressionData>(PROGRESSIONS_DATA[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState<number>(PROGRESSIONS_DATA[0].bpm);
  const [currentChordIndex, setCurrentChordIndex] = useState(0);
  const [currentBeat, setCurrentBeat] = useState(0); // 0, 1, 2, 3 in current bar
  const [totalBarsPlayed, setTotalBarsPlayed] = useState(0);
  const [autoSpeedUp, setAutoSpeedUp] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [practiceSeconds, setPracticeSeconds] = useState(0);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customChords, setCustomChords] = useState<Array<{ chordId: string; beats: number }>>([
    { chordId: 'c-major', beats: 4 },
    { chordId: 'g-major', beats: 4 },
    { chordId: 'a-minor', beats: 4 },
    { chordId: 'f-maj7', beats: 4 },
  ]);

  // Audio & Timer Refs
  const timerRef = useRef<number | null>(null);
  const practiceTimerRef = useRef<number | null>(null);
  const activeChordIndexRef = useRef(0);
  const activeBeatRef = useRef(0);
  const activeBpmRef = useRef(bpm);
  const barsCounterRef = useRef(0);

  // Keep refs updated
  useEffect(() => {
    activeBpmRef.current = bpm;
  }, [bpm]);

  const activeProgression = isCustomMode
    ? {
        ...selectedProgression,
        title: 'Custom Practice Progression',
        chords: customChords,
      }
    : selectedProgression;

  const chordsList = activeProgression.chords;
  const currentProgChord = chordsList[currentChordIndex] || chordsList[0];
  const nextProgChord = chordsList[(currentChordIndex + 1) % chordsList.length];

  const currentChordData = CHORDS_DATA.find(c => c.id === currentProgChord?.chordId) || CHORDS_DATA[0];
  const nextChordData = CHORDS_DATA.find(c => c.id === nextProgChord?.chordId) || CHORDS_DATA[0];

  // Stop playback when unmounting or switching progression
  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopPlayback();
      if (practiceTimerRef.current) {
        window.clearInterval(practiceTimerRef.current);
      }
    };
  }, [stopPlayback]);

  // Practice session logger timer
  useEffect(() => {
    if (isPlaying) {
      practiceTimerRef.current = window.setInterval(() => {
        setPracticeSeconds(prev => {
          const nextSec = prev + 1;
          if (nextSec > 0 && nextSec % 60 === 0 && onLogPracticeSession) {
            onLogPracticeSession(1, `Progression: ${activeProgression.title}`);
          }
          return nextSec;
        });
      }, 1000);
    } else {
      if (practiceTimerRef.current) {
        window.clearInterval(practiceTimerRef.current);
        practiceTimerRef.current = null;
      }
    }
    return () => {
      if (practiceTimerRef.current) {
        window.clearInterval(practiceTimerRef.current);
      }
    };
  }, [isPlaying, activeProgression.title, onLogPracticeSession]);

  // Select a preset progression
  const handleSelectProgression = (prog: ProgressionData) => {
    stopPlayback();
    setSelectedProgression(prog);
    setBpm(prog.bpm);
    setCurrentChordIndex(0);
    setCurrentBeat(0);
    activeChordIndexRef.current = 0;
    activeBeatRef.current = 0;
    barsCounterRef.current = 0;
  };

  // Play / Pause toggle
  const togglePlay = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      setIsPlaying(true);
      startScheduler();
    }
  };

  const startScheduler = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    // Quarter note interval in ms
    const intervalMs = (60 / activeBpmRef.current) * 1000;

    // Immediately trigger first beat
    tick();

    timerRef.current = window.setInterval(() => {
      tick();
    }, intervalMs);
  };

  // Metronome + Strum Tick
  const tick = () => {
    const chordList = activeProgression.chords;
    const cIdx = activeChordIndexRef.current;
    const bIdx = activeBeatRef.current;
    const currentChordObj = chordList[cIdx];
    if (!currentChordObj) return;

    const chordInfo = CHORDS_DATA.find(c => c.id === currentChordObj.chordId);

    // Audio Playback
    if (!isMuted && chordInfo) {
      if (bIdx === 0) {
        // Strong downstroke on beat 1
        guitarAudio.strumChord(chordInfo.frets, 'down', 0.03);
      } else if (bIdx % 2 === 0) {
        // Downstroke on beat 3
        guitarAudio.strumChord(chordInfo.frets, 'down', 0.035);
      } else {
        // Lighter upstroke on beats 2 & 4
        guitarAudio.strumChord(chordInfo.frets, 'up', 0.03);
      }
    }

    // Update UI state
    setCurrentBeat(bIdx);
    setCurrentChordIndex(cIdx);

    // Advance beat
    const nextBeat = bIdx + 1;
    if (nextBeat >= currentChordObj.beats) {
      // Advance to next chord
      activeBeatRef.current = 0;
      const nextChordIdx = (cIdx + 1) % chordList.length;
      activeChordIndexRef.current = nextChordIdx;

      // Track bars for auto speed-up
      barsCounterRef.current += 1;
      setTotalBarsPlayed(barsCounterRef.current);

      if (autoSpeedUp && barsCounterRef.current % 4 === 0) {
        setBpm(prev => {
          const newBpm = Math.min(180, prev + 2);
          activeBpmRef.current = newBpm;
          // Restart timer with new interval
          if (timerRef.current) {
            window.clearInterval(timerRef.current);
            const newInterval = (60 / newBpm) * 1000;
            timerRef.current = window.setInterval(tick, newInterval);
          }
          return newBpm;
        });
      }
    } else {
      activeBeatRef.current = nextBeat;
    }
  };

  // Reset to beginning
  const resetPlayback = () => {
    stopPlayback();
    setCurrentChordIndex(0);
    setCurrentBeat(0);
    activeChordIndexRef.current = 0;
    activeBeatRef.current = 0;
    barsCounterRef.current = 0;
    setTotalBarsPlayed(0);
  };

  // Add custom chord to custom list
  const handleAddCustomChord = (chordId: string) => {
    setCustomChords(prev => [...prev, { chordId, beats: 4 }]);
  };

  const handleRemoveCustomChord = (index: number) => {
    if (customChords.length <= 1) return;
    setCustomChords(prev => prev.filter((_, i) => i !== index));
    if (currentChordIndex >= customChords.length - 1) {
      setCurrentChordIndex(0);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Control Section */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
                <Music className="w-5 h-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
                Daily Practice Engine
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {activeProgression.title}
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              {activeProgression.description}
            </p>
          </div>

          {/* Practice Timer & Quick Stats */}
          <div className="flex items-center gap-3 self-start lg:self-auto">
            <div className="bg-slate-950/80 border border-slate-800 px-4 py-2.5 rounded-2xl flex items-center gap-3 font-mono">
              <Clock className="w-4 h-4 text-sky-400" />
              <div>
                <div className="text-[10px] text-slate-500 uppercase font-semibold">Practice Time</div>
                <div className="text-base font-bold text-white">
                  {Math.floor(practiceSeconds / 60)}m {practiceSeconds % 60}s
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsCustomMode(!isCustomMode)}
              className={`px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all flex items-center gap-2 ${
                isCustomMode
                  ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-lg'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>{isCustomMode ? 'Custom Builder (Active)' : 'Build Custom Loop'}</span>
            </button>
          </div>
        </div>

        {/* Famous Songs Tag if available */}
        {activeProgression.famousSongs && activeProgression.famousSongs.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500 font-semibold">Heard in:</span>
            {activeProgression.famousSongs.map((song, sIdx) => (
              <span
                key={sIdx}
                className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/50 text-slate-300 font-medium"
              >
                ♪ {song}
              </span>
            ))}
          </div>
        )}

        {/* Main Transport & Playback Control Bar */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Play / Pause / Reset Buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-center">
            <button
              onClick={togglePlay}
              className={`px-7 py-3.5 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl transition-all active:scale-95 ${
                isPlaying
                  ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20 animate-pulse'
                  : 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-sky-500/20'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5 fill-current" />
                  <span>Pause Loop</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current" />
                  <span>Start Practice Loop</span>
                </>
              )}
            </button>

            <button
              onClick={resetPlayback}
              title="Reset to Beat 1"
              className="p-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all active:scale-95"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              title={isMuted ? "Unmute Audio Strums" : "Mute Strums (Metronome Only)"}
              className={`p-3.5 rounded-2xl border transition-all ${
                isMuted
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>

          {/* Tempo (BPM) Slider & Controls */}
          <div className="flex-1 max-w-md w-full bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-400">Tempo:</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-extrabold text-sky-400 text-lg">
                  {bpm} <span className="text-xs font-normal text-slate-500">BPM</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setBpm(Math.max(40, bpm - 5))}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center text-sm"
              >
                -
              </button>
              <input
                type="range"
                min="40"
                max="180"
                value={bpm}
                onChange={e => setBpm(Number(e.target.value))}
                className="flex-1 accent-sky-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <button
                onClick={() => setBpm(Math.min(180, bpm + 5))}
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center text-sm"
              >
                +
              </button>
            </div>

            {/* Auto Speed-Up toggle */}
            <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-[11px]">
              <label className="flex items-center gap-2 text-slate-400 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={autoSpeedUp}
                  onChange={e => setAutoSpeedUp(e.target.checked)}
                  className="rounded accent-sky-500 w-3.5 h-3.5"
                />
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-sky-400" />
                  Speed Trainer: +2 BPM every 4 bars
                </span>
              </label>
              <span className="font-mono text-slate-500">
                Bars: {totalBarsPlayed}
              </span>
            </div>
          </div>
        </div>

        {/* Live Active Beat Visualizer & Strum Pattern */}
        <div className="mt-6 p-4 rounded-2xl bg-slate-950/90 border border-slate-800/90 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Active Strumming Rhythm:
            </div>
            <div className="text-sm font-semibold text-slate-200 font-mono">
              {activeProgression.strumPatternName}
            </div>
          </div>

          {/* Visual Beat Pulses (1 2 3 4) */}
          <div className="flex items-center gap-3">
            {Array.from({ length: currentProgChord?.beats || 4 }).map((_, beatIdx) => {
              const isActive = isPlaying && currentBeat === beatIdx;
              const isAccent = beatIdx === 0;

              return (
                <div
                  key={beatIdx}
                  className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center font-mono font-bold transition-all duration-75 ${
                    isActive
                      ? isAccent
                        ? 'bg-sky-400 text-slate-950 scale-110 shadow-lg shadow-sky-500/40 ring-4 ring-sky-500/30'
                        : 'bg-indigo-400 text-slate-950 scale-105 shadow-md shadow-indigo-500/30 ring-2 ring-indigo-400/30'
                      : 'bg-slate-900 border border-slate-800 text-slate-500'
                  }`}
                >
                  <span className="text-lg leading-none">{beatIdx + 1}</span>
                  <span className="text-[9px] font-medium opacity-80">
                    {isAccent ? 'ONE' : beatIdx === 2 ? 'THREE' : 'beat'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Active Chord + Next Chord Preview Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CURRENT CHORD (Big Focus) */}
        <div className="lg:col-span-7 bg-slate-900/80 border-2 border-sky-500/40 rounded-3xl p-5 sm:p-6 shadow-xl relative overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
              <Zap className="w-3.5 h-3.5 fill-sky-400" />
              Current Chord (Play Now)
            </span>
            <span className="text-xs font-mono text-slate-400">
              Bar {currentChordIndex + 1} of {chordsList.length}
            </span>
          </div>

          <div className="flex-1 flex justify-center items-center py-2">
            <ChordDiagram
              chord={currentChordData}
              isLeftHanded={isLeftHanded}
              size="lg"
            />
          </div>

          <div className="mt-3 p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs text-slate-400 text-center">
            <strong className="text-slate-200">Finger Tip:</strong> {currentChordData.transitionTips}
          </div>
        </div>

        {/* NEXT CHORD PREVIEW (Prepare Fingers!) */}
        <div className="lg:col-span-5 bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
                Next Chord (Get Ready!)
              </span>
            </div>

            <div className="flex justify-center items-center py-2">
              <ChordDiagram
                chord={nextChordData}
                isLeftHanded={isLeftHanded}
                size="md"
              />
            </div>
          </div>

          {/* Quick switch tip */}
          <div className="mt-4 p-3 bg-sky-500/10 border border-sky-500/20 rounded-xl text-xs text-sky-300/90 leading-relaxed">
            <strong>Switching {currentChordData.shortName} → {nextChordData.shortName}:</strong>
            <p className="mt-1 text-slate-300">{nextChordData.transitionTips}</p>
          </div>
        </div>
      </div>

      {/* Chord Sequence Timeline / Bar Progression */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          Progression Timeline (Click any chord to jump):
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
          {chordsList.map((progChord, idx) => {
            const chord = CHORDS_DATA.find(c => c.id === progChord.chordId);
            const isActive = currentChordIndex === idx;

            return (
              <div key={idx} className="relative group">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentChordIndex(idx);
                    activeChordIndexRef.current = idx;
                    activeBeatRef.current = 0;
                    setCurrentBeat(0);
                    if (chord) guitarAudio.strumChord(chord.frets);
                  }}
                  className={`w-full p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                    isActive
                      ? 'bg-sky-500 text-slate-950 border-sky-300 font-extrabold shadow-lg scale-105 ring-2 ring-sky-400/50'
                      : 'bg-slate-950 hover:bg-slate-800 text-slate-200 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs opacity-70 font-mono mb-0.5">Bar {idx + 1}</span>
                  <span className="text-xl font-bold font-mono">{chord?.shortName || '?'}</span>
                  <span className="text-[10px] opacity-75">{progChord.beats} Beats</span>
                </button>

                {isCustomMode && chordsList.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveCustomChord(idx);
                    }}
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-xs hover:bg-rose-600 shadow-md z-10"
                    title="Remove from custom progression"
                  >
                    ×
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Preset Progression Selector or Custom Progression Builder */}
      {!isCustomMode ? (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-400" />
            Explore Practice Progressions & Genres:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {PROGRESSIONS_DATA.map(prog => {
              const isSelected = selectedProgression.id === prog.id;

              return (
                <button
                  key={prog.id}
                  onClick={() => handleSelectProgression(prog)}
                  className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'bg-slate-800 border-sky-500/80 shadow-md ring-1 ring-sky-500/30'
                      : 'bg-slate-950/70 hover:bg-slate-900 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-semibold">
                        {prog.genre}
                      </span>
                      <span className="text-xs font-mono text-sky-400 font-bold">
                        {prog.bpm} BPM
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-1.5">{prog.title}</h4>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 flex-wrap">
                    {prog.chords.map((c, cIdx) => {
                      const chordData = CHORDS_DATA.find(cd => cd.id === c.chordId);
                      return (
                        <span
                          key={cIdx}
                          className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono font-bold"
                        >
                          {chordData?.shortName}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Custom Builder Drawer */
        <div className="bg-slate-900/90 border border-sky-500/30 rounded-2xl p-5 shadow-xl">
          <h3 className="text-sm font-bold text-sky-300 uppercase tracking-wider mb-2 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Chords to Your Custom Sequence:
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Click any chord below to add it as a new bar in your custom practice loop.
          </p>

          <div className="flex flex-wrap gap-2">
            {CHORDS_DATA.map(chord => (
              <button
                key={chord.id}
                onClick={() => handleAddCustomChord(chord.id)}
                className="px-3 py-2 bg-slate-950 hover:bg-sky-500 hover:text-slate-950 text-slate-200 border border-slate-800 rounded-xl text-xs font-mono font-bold flex items-center gap-1 transition-all active:scale-95"
              >
                <span>+</span>
                <span>{chord.shortName}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
