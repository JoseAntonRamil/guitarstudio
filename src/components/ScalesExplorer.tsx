import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Square, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Music, 
  Layers, 
  Radio, 
  Sliders, 
  Info, 
  RotateCw, 
  HelpCircle,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { ScaleDefinition, ScaleFretNote, ScaleType } from '../types';
import { 
  SCALES_CATALOG, 
  CHROMATIC_NOTES, 
  ROOT_DISPLAY_NAMES, 
  ChromaticNote, 
  generateScaleFretboardNotes, 
  getScaleAudioSequence,
  OPEN_STRING_BASE_FREQS
} from '../data/scalesData';
import { guitarAudio } from '../utils/guitarAudio';

interface ScalesExplorerProps {
  isLeftHanded?: boolean;
}

export const ScalesExplorer: React.FC<ScalesExplorerProps> = ({ isLeftHanded: initialLeftHanded = false }) => {
  const [selectedRoot, setSelectedRoot] = useState<ChromaticNote>('A');
  const [selectedScaleId, setSelectedScaleId] = useState<ScaleType>('minor-pentatonic');
  const [displayMode, setDisplayMode] = useState<'notes' | 'intervals'>('notes');
  const [fretRange, setFretRange] = useState<'all' | 'box1' | 'box2' | 'box3' | 'box4' | 'box5'>('all');
  const [isLeftHanded, setIsLeftHanded] = useState<boolean>(initialLeftHanded);
  const [isRootDroneActive, setIsRootDroneActive] = useState<boolean>(false);
  const [isPlayingSequence, setIsPlayingSequence] = useState<boolean>(false);
  const [activeFretNote, setActiveFretNote] = useState<ScaleFretNote | null>(null);
  const [playbackSpeedBpm, setPlaybackSpeedBpm] = useState<number>(100);
  const [hoveredNote, setHoveredNote] = useState<ScaleFretNote | null>(null);

  const sequenceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const currentScale = useMemo(() => {
    return SCALES_CATALOG.find(s => s.id === selectedScaleId) || SCALES_CATALOG[0];
  }, [selectedScaleId]);

  // Compute fret range min/max
  const rangeConfig = useMemo(() => {
    switch (fretRange) {
      case 'box1': return { min: 0, max: 4, name: 'Open / Box 1 (Frets 0-4)' };
      case 'box2': return { min: 3, max: 7, name: 'Box 2 (Frets 3-7)' };
      case 'box3': return { min: 6, max: 10, name: 'Box 3 (Frets 6-10)' };
      case 'box4': return { min: 9, max: 13, name: 'Box 4 (Frets 9-13)' };
      case 'box5': return { min: 12, max: 15, name: 'Box 5 (Frets 12-15)' };
      default: return { min: 0, max: 15, name: 'Full Fretboard (Frets 0-15)' };
    }
  }, [fretRange]);

  const maxFret = 15;
  const allScaleNotes = useMemo(() => {
    return generateScaleFretboardNotes(selectedRoot, currentScale, maxFret);
  }, [selectedRoot, currentScale]);

  const displayedNotes = useMemo(() => {
    return allScaleNotes.filter(n => n.fret >= rangeConfig.min && n.fret <= rangeConfig.max);
  }, [allScaleNotes, rangeConfig]);

  // Cleanup audio when unmounting or changing root
  useEffect(() => {
    return () => {
      guitarAudio.stopDrone('scale-drone');
      if (sequenceTimeoutRef.current) {
        clearTimeout(sequenceTimeoutRef.current);
      }
    };
  }, []);

  // Update drone when root changes if drone is playing
  useEffect(() => {
    if (isRootDroneActive) {
      const rootIndex = CHROMATIC_NOTES.indexOf(selectedRoot);
      const rootFreq = 55 * Math.pow(2, (rootIndex + 3) / 12); // Base low A=55Hz
      guitarAudio.playDrone(rootFreq, 'scale-drone');
    }
  }, [selectedRoot, isRootDroneActive]);

  const toggleRootDrone = () => {
    if (isRootDroneActive) {
      guitarAudio.stopDrone('scale-drone');
      setIsRootDroneActive(false);
    } else {
      const rootIndex = CHROMATIC_NOTES.indexOf(selectedRoot);
      const rootFreq = 55 * Math.pow(2, (rootIndex + 3) / 12);
      guitarAudio.playDrone(rootFreq, 'scale-drone');
      setIsRootDroneActive(true);
    }
  };

  const handleNoteClick = (note: ScaleFretNote) => {
    guitarAudio.pluckString(note.stringIdx, note.fret, note.frequency);
    setActiveFretNote(note);
    setTimeout(() => {
      setActiveFretNote(curr => (curr === note ? null : curr));
    }, 450);
  };

  const playScaleSequence = () => {
    if (isPlayingSequence) {
      if (sequenceTimeoutRef.current) clearTimeout(sequenceTimeoutRef.current);
      setIsPlayingSequence(false);
      setActiveFretNote(null);
      return;
    }

    const sequence = getScaleAudioSequence(selectedRoot, currentScale);
    if (!sequence.length) return;

    setIsPlayingSequence(true);
    const delayMs = (60 / playbackSpeedBpm) * 500; // 8th note speed

    sequence.forEach((note, idx) => {
      const timeout = setTimeout(() => {
        guitarAudio.pluckString(note.stringIdx, note.fret, note.frequency);
        setActiveFretNote(note);

        if (idx === sequence.length - 1) {
          setTimeout(() => {
            setIsPlayingSequence(false);
            setActiveFretNote(null);
          }, delayMs);
        }
      }, idx * delayMs);

      if (idx === 0) sequenceTimeoutRef.current = timeout;
    });
  };

  const stringNames = ['E', 'A', 'D', 'G', 'B', 'e'];
  const fretMarkerNumbers = [3, 5, 7, 9, 12, 15];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-5 md:p-6 backdrop-blur-sm shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
                  <span>Interactive Guitar Scales</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-950 text-sky-300 border border-sky-800 font-mono">
                    All 12 Keys & Modes
                  </span>
                </h1>
                <p className="text-sm text-slate-400 mt-0.5">
                  Explore notes, interval degrees, scale formulas, and jam with continuous acoustic backing drones.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              id="btn-play-scale-audio"
              onClick={playScaleSequence}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all shadow-md ${
                isPlayingSequence
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 hover:bg-rose-500/30'
                  : 'bg-sky-500 text-slate-950 font-semibold hover:bg-sky-400 shadow-sky-500/20'
              }`}
            >
              {isPlayingSequence ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>Stop Scale Audio</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play Ascending Run</span>
                </>
              )}
            </button>

            <button
              id="btn-scale-drone-toggle"
              onClick={toggleRootDrone}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                isRootDroneActive
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-lg shadow-amber-500/10 animate-pulse'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white'
              }`}
              title="Continuous acoustic root drone pad for soloing practice"
            >
              {isRootDroneActive ? (
                <>
                  <Volume2 className="w-4 h-4 text-amber-400" />
                  <span>Root Drone: ON ({selectedRoot})</span>
                </>
              ) : (
                <>
                  <Radio className="w-4 h-4 text-slate-400" />
                  <span>Soloing Drone Pad</span>
                </>
              )}
            </button>

            <button
              id="btn-mirror-fretboard"
              onClick={() => setIsLeftHanded(!isLeftHanded)}
              className={`p-2.5 rounded-xl text-sm font-medium border transition-all ${
                isLeftHanded
                  ? 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                  : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
              title={isLeftHanded ? 'Left-Handed Mirror (Active)' : 'Switch to Left-Handed View'}
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 1. Root Selection Bar (All 12 Roots) */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              1. Select Root Key (12 Chromatic Notes):
            </span>
            <span className="text-xs text-sky-400 font-mono">
              Selected: <strong className="text-slate-100">{ROOT_DISPLAY_NAMES[selectedRoot]}</strong>
            </span>
          </div>
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
            {CHROMATIC_NOTES.map(note => {
              const isSelected = selectedRoot === note;
              return (
                <button
                  key={note}
                  id={`scale-root-btn-${note.replace('#', 's')}`}
                  onClick={() => setSelectedRoot(note)}
                  className={`py-2 px-1 rounded-xl text-center font-bold text-sm transition-all ${
                    isSelected
                      ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/25 scale-105'
                      : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/60'
                  }`}
                >
                  {note}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Scale Type Selection Tabs */}
        <div className="mt-5 pt-4 border-t border-slate-800/80">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">
            2. Choose Scale / Mode Archetype:
          </span>
          <div className="flex flex-wrap gap-2">
            {SCALES_CATALOG.map(scale => {
              const isSelected = selectedScaleId === scale.id;
              const isPentOrBlues = scale.category === 'pentatonic-blues';
              return (
                <button
                  key={scale.id}
                  id={`scale-type-btn-${scale.id}`}
                  onClick={() => setSelectedScaleId(scale.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-slate-950 font-bold shadow-lg shadow-sky-500/20'
                      : isPentOrBlues
                      ? 'bg-slate-800/80 text-slate-200 hover:bg-slate-800 border border-slate-700'
                      : 'bg-slate-900/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {scale.id === 'blues' && <Sparkles className="w-3.5 h-3.5 text-amber-400" />}
                  {scale.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Fretboard Visualizer */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-5 md:p-6 backdrop-blur-sm shadow-xl space-y-4">
        {/* Controls Toolbar above fretboard */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <span className="text-sky-400">{selectedRoot}</span> {currentScale.name}
            </h2>
            <span className="hidden sm:inline-block text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-mono">
              {displayedNotes.length} notes active
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
            {/* Note vs Degree Toggle */}
            <div className="bg-slate-800/80 p-1 rounded-xl border border-slate-700 flex items-center">
              <button
                id="btn-display-notes"
                onClick={() => setDisplayMode('notes')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  displayMode === 'notes' ? 'bg-sky-500 text-slate-950 font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Note Names
              </button>
              <button
                id="btn-display-intervals"
                onClick={() => setDisplayMode('intervals')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  displayMode === 'intervals' ? 'bg-sky-500 text-slate-950 font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Degrees (1, ♭3, 5)
              </button>
            </div>

            {/* Fret Range Filter */}
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-2 py-1 rounded-xl border border-slate-700">
              <Layers className="w-3.5 h-3.5 text-slate-400 ml-1" />
              <select
                id="scale-box-range-select"
                value={fretRange}
                onChange={(e) => setFretRange(e.target.value as any)}
                className="bg-transparent text-slate-200 text-xs font-medium focus:outline-none pr-2 cursor-pointer"
              >
                <option value="all" className="bg-slate-900 text-slate-200">Full Neck (0-15)</option>
                <option value="box1" className="bg-slate-900 text-slate-200">Box 1 (Frets 0-4)</option>
                <option value="box2" className="bg-slate-900 text-slate-200">Box 2 (Frets 3-7)</option>
                <option value="box3" className="bg-slate-900 text-slate-200">Box 3 (Frets 6-10)</option>
                <option value="box4" className="bg-slate-900 text-slate-200">Box 4 (Frets 9-13)</option>
                <option value="box5" className="bg-slate-900 text-slate-200">Box 5 (Frets 12-15)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 py-1">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-sky-500 border border-white shadow-sm inline-block"></span>
            <span className="text-slate-300 font-medium">Root Note (1)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-slate-700 border border-slate-500 inline-block"></span>
            <span>Scale Tones</span>
          </div>
          {currentScale.id === 'blues' && (
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-amber-500 border border-white shadow-sm inline-block"></span>
              <span className="text-amber-300 font-medium">Blue Note (♭5)</span>
            </div>
          )}
          <div className="text-slate-500 ml-auto hidden md:block">
            * Click any note to pluck acoustic string
          </div>
        </div>

        {/* Interactive Fretboard Surface */}
        <div className="overflow-x-auto pb-4 pt-2 -mx-2 px-2 scrollbar-thin">
          <div className="min-w-[780px] bg-stone-950/90 rounded-2xl border-2 border-stone-800 p-4 relative shadow-inner">
            {/* Nut and Frets Container */}
            <div className="relative">
              {/* Fret number markers header */}
              <div className="flex text-center text-xs font-mono text-slate-500 font-bold mb-2 pl-12">
                <div className="w-12 text-center text-slate-400">Nut (0)</div>
                {Array.from({ length: maxFret }, (_, i) => i + 1).map(fretNum => (
                  <div 
                    key={fretNum} 
                    className={`flex-1 text-center ${
                      fretMarkerNumbers.includes(fretNum) ? 'text-sky-400 font-black' : 'text-slate-600'
                    }`}
                  >
                    {fretNum}
                  </div>
                ))}
              </div>

              {/* 6 Guitar Strings (from 1 / High E to 6 / Low E) */}
              <div className="relative space-y-5 py-2">
                {[5, 4, 3, 2, 1, 0].map((stringIdx) => {
                  const stringLabel = stringNames[stringIdx];
                  // Gauge styling: Low strings are thicker wound brass/nickel
                  const stringThickness = stringIdx === 0 ? 'h-[4.5px] bg-amber-700/80 shadow-md' :
                                         stringIdx === 1 ? 'h-[3.8px] bg-amber-600/80' :
                                         stringIdx === 2 ? 'h-[3.2px] bg-stone-400' :
                                         stringIdx === 3 ? 'h-[2.4px] bg-stone-300' :
                                         stringIdx === 4 ? 'h-[1.8px] bg-stone-200' :
                                         'h-[1.2px] bg-stone-100';

                  return (
                    <div key={stringIdx} className="relative flex items-center">
                      {/* String Name Label on Headstock */}
                      <div className="w-12 flex-shrink-0 flex items-center justify-center font-bold text-slate-300 text-xs font-mono">
                        <span className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shadow-sm">
                          {stringLabel}
                        </span>
                      </div>

                      {/* Fretboard track for this string */}
                      <div className="flex-1 relative flex items-center h-8">
                        {/* Horizontal metal string wire */}
                        <div className={`absolute left-0 right-0 ${stringThickness} z-0 rounded-full`} />

                        {/* Nut marker (fret 0) */}
                        <div className="w-12 flex-shrink-0 flex items-center justify-center relative z-10">
                          {/* Nut bar divider */}
                          <div className="absolute right-0 top-[-10px] bottom-[-10px] w-2 bg-amber-200/90 rounded-sm shadow-md" />
                          
                          {/* Note on open string if in scale */}
                          {(() => {
                            const openNote = displayedNotes.find(n => n.stringIdx === stringIdx && n.fret === 0);
                            if (!openNote) return null;
                            const isActive = activeFretNote?.stringIdx === stringIdx && activeFretNote?.fret === 0;
                            return (
                              <button
                                onClick={() => handleNoteClick(openNote)}
                                onMouseEnter={() => setHoveredNote(openNote)}
                                onMouseLeave={() => setHoveredNote(null)}
                                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all transform hover:scale-125 cursor-pointer shadow-lg ${
                                  isActive
                                    ? 'ring-4 ring-white bg-white text-slate-950 scale-125'
                                    : openNote.isRoot
                                    ? 'bg-sky-500 text-slate-950 border-2 border-white ring-2 ring-sky-400'
                                    : openNote.isBlueNote
                                    ? 'bg-amber-500 text-slate-950 border-2 border-white'
                                    : 'bg-slate-700 text-slate-100 border border-slate-500 hover:bg-slate-600'
                                }`}
                              >
                                {displayMode === 'notes' ? openNote.noteName : openNote.interval}
                              </button>
                            );
                          })()}
                        </div>

                        {/* Frets 1 through maxFret */}
                        {Array.from({ length: maxFret }, (_, i) => i + 1).map((fretNum) => {
                          const note = displayedNotes.find(n => n.stringIdx === stringIdx && n.fret === fretNum);
                          const isActive = activeFretNote?.stringIdx === stringIdx && activeFretNote?.fret === fretNum;
                          const isMarkerFret = [3, 5, 7, 9, 15].includes(fretNum);
                          const isDoubleMarker = fretNum === 12;

                          return (
                            <div
                              key={fretNum}
                              className="flex-1 flex items-center justify-center relative z-10 h-full border-r-2 border-stone-700"
                            >
                              {/* Inlay dots in wood */}
                              {stringIdx === 3 && isMarkerFret && (
                                <div className="absolute inset-y-0 my-auto w-3.5 h-3.5 rounded-full bg-stone-700/60 pointer-events-none -z-10" />
                              )}
                              {stringIdx === 2 && isDoubleMarker && (
                                <div className="absolute top-1 w-3 h-3 rounded-full bg-stone-700/70 pointer-events-none -z-10" />
                              )}
                              {stringIdx === 4 && isDoubleMarker && (
                                <div className="absolute bottom-1 w-3 h-3 rounded-full bg-stone-700/70 pointer-events-none -z-10" />
                              )}

                              {/* Scale note badge */}
                              {note && (
                                <button
                                  onClick={() => handleNoteClick(note)}
                                  onMouseEnter={() => setHoveredNote(note)}
                                  onMouseLeave={() => setHoveredNote(null)}
                                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all transform hover:scale-125 cursor-pointer shadow-lg ${
                                    isActive
                                      ? 'ring-4 ring-white bg-white text-slate-950 scale-125 animate-bounce'
                                      : note.isRoot
                                      ? 'bg-sky-500 text-slate-950 border-2 border-white ring-2 ring-sky-400 font-black'
                                      : note.isBlueNote
                                      ? 'bg-amber-500 text-slate-950 border-2 border-white font-black ring-2 ring-amber-400'
                                      : 'bg-slate-800 text-slate-200 border border-slate-600 hover:bg-slate-700'
                                  }`}
                                  title={`String ${stringIdx + 1} (${stringNames[stringIdx]}), Fret ${fretNum}: ${note.noteName} (${note.interval})`}
                                >
                                  {displayMode === 'notes' ? note.noteName : note.interval}
                                </button>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Hovered / Active Note Inspection Bar */}
        <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-sky-400" />
            {hoveredNote || activeFretNote ? (
              <span className="text-slate-200">
                Playing Note: <strong className="text-sky-400 text-sm font-mono">{(hoveredNote || activeFretNote)?.noteName}</strong> &nbsp;|&nbsp;
                Degree: <strong className="text-amber-300">{(hoveredNote || activeFretNote)?.interval}</strong> &nbsp;|&nbsp;
                String {(hoveredNote || activeFretNote)!.stringIdx + 1} ({stringNames[(hoveredNote || activeFretNote)!.stringIdx]}), Fret {(hoveredNote || activeFretNote)?.fret} &nbsp;|&nbsp;
                Pitch: <span className="font-mono text-slate-400">{Math.round((hoveredNote || activeFretNote)?.frequency || 0)} Hz</span>
              </span>
            ) : (
              <span className="text-slate-400">
                Click any note badge to play sound or hover to inspect fretboard theory.
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <span>Playback Speed:</span>
            <input
              type="range"
              min="60"
              max="180"
              value={playbackSpeedBpm}
              onChange={(e) => setPlaybackSpeedBpm(Number(e.target.value))}
              className="w-20 accent-sky-500"
            />
            <span className="font-mono text-slate-200 w-12">{playbackSpeedBpm} BPM</span>
          </div>
        </div>
      </div>

      {/* Scale Theory, Soloing Tips & Famous Solos Guide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Scale Structure & Formula */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm space-y-3">
          <div className="flex items-center gap-2 text-sky-400">
            <Music className="w-4 h-4" />
            <h3 className="font-bold text-slate-100 text-sm">Scale Formula & Intervals</h3>
          </div>
          <div className="p-3 bg-slate-950/70 rounded-xl border border-slate-800/80 font-mono text-xs text-sky-300">
            {currentScale.formula}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentScale.description}
          </p>
          <div className="pt-2 border-t border-slate-800/80 text-xs">
            <span className="text-slate-400 font-medium">Emotional Mood: </span>
            <span className="text-amber-300 font-semibold">{currentScale.mood}</span>
          </div>
        </div>

        {/* Card 2: Best Applications */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm space-y-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <Sliders className="w-4 h-4" />
            <h3 className="font-bold text-slate-100 text-sm">How to Solo & Improvise</h3>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentScale.bestUsedFor}
          </p>
          <div className="bg-slate-950/70 rounded-xl p-3 border border-slate-800/80 space-y-1.5 text-xs">
            <div className="font-semibold text-slate-200">Soloing Practice Recipe:</div>
            <ul className="text-slate-400 space-y-1 list-disc list-inside">
              <li>Turn ON the Root Drone ({selectedRoot}) above</li>
              <li>Start and end phrases on the highlighted Root (blue note)</li>
              <li>Try 2-note bends on the 3rd and 5th scale degrees</li>
            </ul>
          </div>
        </div>

        {/* Card 3: Famous Guitar Solos */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 backdrop-blur-sm space-y-3">
          <div className="flex items-center gap-2 text-emerald-400">
            <Sparkles className="w-4 h-4" />
            <h3 className="font-bold text-slate-100 text-sm">Famous Solos in This Scale</h3>
          </div>
          <ul className="space-y-2 text-xs">
            {currentScale.famousExamples.map((song, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <span>{song}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
