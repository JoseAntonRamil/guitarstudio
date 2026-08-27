import React, { useState } from 'react';
import { ChordData } from '../types';
import { guitarAudio } from '../utils/guitarAudio';
import { Play, Volume2, ArrowDown, ArrowUp, Music, HelpCircle, Check, Star, RotateCcw } from 'lucide-react';

interface ChordDiagramProps {
  chord: ChordData;
  isLeftHanded?: boolean;
  isMastered?: boolean;
  isLearning?: boolean;
  onToggleMastered?: () => void;
  onToggleLearning?: () => void;
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg';
  displayMode?: 'fingers' | 'notes' | 'intervals';
  onDisplayModeChange?: (mode: 'fingers' | 'notes' | 'intervals') => void;
}

export const ChordDiagram: React.FC<ChordDiagramProps> = ({
  chord,
  isLeftHanded = false,
  isMastered = false,
  isLearning = false,
  onToggleMastered,
  onToggleLearning,
  interactive = true,
  size = 'md',
  displayMode: controlledDisplayMode,
  onDisplayModeChange,
}) => {
  const [internalDisplayMode, setInternalDisplayMode] = useState<'fingers' | 'notes' | 'intervals'>('fingers');
  const [pluckedStringIndex, setPluckedStringIndex] = useState<number | null>(null);
  const [isStrumming, setIsStrumming] = useState(false);

  const displayMode = controlledDisplayMode || internalDisplayMode;
  const setMode = onDisplayModeChange || setInternalDisplayMode;

  // 6 strings: standard index 0 = 6th string (Low E), 5 = 1st string (High e)
  const stringNamesStandard = ['E', 'A', 'D', 'G', 'B', 'e'];
  const stringGauges = [3.8, 3.2, 2.6, 2.0, 1.5, 1.1]; // Line thickness for realistic guitar strings

  // Calculate fret dimensions
  const numFrets = 4;
  const baseFret = chord.baseFret || 1;
  const isNutVisible = baseFret === 1;

  // SVG Dimension constants based on size
  const scale = size === 'sm' ? 0.75 : size === 'lg' ? 1.2 : 1.0;
  const width = 240 * scale;
  const height = 290 * scale;
  const paddingX = 38 * scale;
  const paddingTop = 50 * scale;
  const paddingBottom = 30 * scale;

  const neckWidth = width - paddingX * 2;
  const neckHeight = height - paddingTop - paddingBottom;
  const stringSpacing = neckWidth / 5;
  const fretSpacing = neckHeight / numFrets;

  // Helper for string X coordinate (handles left-handed inversion)
  const getStringX = (strIdx: number): number => {
    const visualIndex = isLeftHanded ? 5 - strIdx : strIdx;
    return paddingX + visualIndex * stringSpacing;
  };

  // Helper for fret Y coordinate
  const getFretY = (fretNum: number): number => {
    // fretNum is 1..numFrets relative to baseFret
    return paddingTop + (fretNum - 0.5) * fretSpacing;
  };

  const handlePluck = (strIdx: number) => {
    const fret = chord.frets[strIdx];
    if (fret < 0) return;
    setPluckedStringIndex(strIdx);
    guitarAudio.pluckString(strIdx, fret);
    setTimeout(() => {
      setPluckedStringIndex(null);
    }, 450);
  };

  const handleStrum = (type: 'down' | 'up' | 'arpeggio') => {
    setIsStrumming(true);
    guitarAudio.strumChord(chord.frets, type);
    setTimeout(() => {
      setIsStrumming(false);
    }, 700);
  };

  // Compute interval names
  const getInterval = (strIdx: number): string => {
    const note = chord.notes[strIdx];
    if (!note) return '';
    if (note === chord.root) return 'R';
    // Simplified interval logic
    return note;
  };

  const getMarkerLabel = (strIdx: number): string => {
    if (displayMode === 'notes') {
      return chord.notes[strIdx] || '';
    }
    if (displayMode === 'intervals') {
      return getInterval(strIdx);
    }
    // Default: fingers
    const finger = chord.fingers[strIdx];
    return finger === 0 ? '' : String(finger);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col items-center select-none shadow-xl transition-all hover:border-slate-700/80 group">
      {/* Header with Chord Name, Category Badge & Mastery controls */}
      <div className="w-full flex items-start justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
              {chord.shortName}
            </h3>
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium tracking-wide uppercase ${
              chord.difficulty === 'Beginner' 
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                : chord.difficulty === 'Intermediate'
                ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
                : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
            }`}>
              {chord.difficulty}
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium mt-0.5">{chord.name}</p>
        </div>

        {/* Action toggles */}
        <div className="flex items-center gap-1.5">
          {onToggleLearning && (
            <button
              onClick={onToggleLearning}
              title={isLearning ? "Currently Learning" : "Mark as Learning"}
              className={`p-1.5 rounded-lg border text-xs transition-colors flex items-center gap-1 ${
                isLearning
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                  : 'bg-slate-800/60 text-slate-400 border-slate-700/50 hover:text-slate-200'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${isLearning ? 'fill-sky-400 text-sky-400' : ''}`} />
            </button>
          )}

          {onToggleMastered && (
            <button
              onClick={onToggleMastered}
              title={isMastered ? "Mastered Chord!" : "Mark as Mastered"}
              className={`p-1.5 rounded-lg border text-xs transition-colors flex items-center gap-1 ${
                isMastered
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 font-semibold'
                  : 'bg-slate-800/60 text-slate-400 border-slate-700/50 hover:text-slate-200'
              }`}
            >
              <Check className={`w-3.5 h-3.5 ${isMastered ? 'stroke-[2.5]' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Display Modes */}
      <div className="w-full flex items-center justify-between gap-1 text-[11px] bg-slate-950/70 p-1 rounded-xl border border-slate-800/80 mb-3">
        <button
          onClick={() => setMode('fingers')}
          className={`flex-1 py-1 px-2 rounded-lg font-medium transition-all ${
            displayMode === 'fingers' 
              ? 'bg-sky-500 text-slate-950 font-bold shadow-sm' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Fingers (1-4)
        </button>
        <button
          onClick={() => setMode('notes')}
          className={`flex-1 py-1 px-2 rounded-lg font-medium transition-all ${
            displayMode === 'notes' 
              ? 'bg-sky-500 text-slate-950 font-bold shadow-sm' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Notes (C, E, G)
        </button>
        <button
          onClick={() => setMode('intervals')}
          className={`flex-1 py-1 px-2 rounded-lg font-medium transition-all ${
            displayMode === 'intervals' 
              ? 'bg-sky-500 text-slate-950 font-bold shadow-sm' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Intervals (R)
        </button>
      </div>

      {/* SVG Guitar Fretboard & Chord Diagram */}
      <div className="relative flex justify-center items-center">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="overflow-visible"
        >
          <defs>
            {/* Wood fretboard gradient */}
            <linearGradient id="fretboardGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            {/* Nut gradient */}
            <linearGradient id="nutGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>

            {/* Brass fret wire glow */}
            <linearGradient id="fretWire" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#64748b" />
            </linearGradient>
          </defs>

          {/* Fretboard Background */}
          <rect
            x={paddingX}
            y={paddingTop}
            width={neckWidth}
            height={neckHeight}
            fill="url(#fretboardGrad)"
            rx="4"
            className="stroke-slate-700/50"
            strokeWidth="1"
          />

          {/* Fret Inlay Position Markers (Dots on fret 3 or 5) */}
          {baseFret <= 3 && baseFret + numFrets - 1 >= 3 && (
            <circle
              cx={paddingX + neckWidth / 2}
              cy={paddingTop + (3 - baseFret + 0.5) * fretSpacing}
              r={4 * scale}
              fill="#475569"
              opacity="0.7"
            />
          )}

          {/* Horizontal Frets */}
          {Array.from({ length: numFrets + 1 }).map((_, i) => {
            const y = paddingTop + i * fretSpacing;
            return (
              <line
                key={`fret-${i}`}
                x1={paddingX - 1}
                y1={y}
                x2={paddingX + neckWidth + 1}
                y2={y}
                stroke="url(#fretWire)"
                strokeWidth={i === 0 && isNutVisible ? 6 * scale : 2 * scale}
                strokeLinecap="round"
              />
            );
          })}

          {/* Nut or Base Fret Marker Indicator */}
          {!isNutVisible && (
            <text
              x={paddingX - 12 * scale}
              y={paddingTop + fretSpacing * 0.5 + 4 * scale}
              fill="#38bdf8"
              fontSize={11 * scale}
              fontWeight="bold"
              fontFamily="monospace"
              textAnchor="end"
            >
              {baseFret}fr
            </text>
          )}

          {/* Vertical Guitar Strings */}
          {Array.from({ length: 6 }).map((_, strIdx) => {
            const x = getStringX(strIdx);
            const isPlucked = pluckedStringIndex === strIdx;
            const isMuted = chord.frets[strIdx] < 0;
            const isOpen = chord.frets[strIdx] === 0;

            return (
              <g
                key={`string-${strIdx}`}
                className="cursor-pointer group/str"
                onClick={() => handlePluck(strIdx)}
              >
                {/* Invisible wider hit area for easy mobile tapping */}
                <line
                  x1={x}
                  y1={paddingTop - 25 * scale}
                  x2={x}
                  y2={paddingTop + neckHeight + 15 * scale}
                  stroke="transparent"
                  strokeWidth={20 * scale}
                />

                {/* Visible Guitar Wire */}
                <line
                  x1={x}
                  y1={paddingTop}
                  x2={x}
                  y2={paddingTop + neckHeight}
                  stroke={
                    isPlucked
                      ? '#38bdf8'
                      : isMuted
                      ? '#475569'
                      : isOpen
                      ? '#94a3b8'
                      : '#e2e8f0'
                  }
                  strokeWidth={stringGauges[strIdx] * scale}
                  className="transition-colors duration-150"
                />

                {/* Top indicator (Above Nut): X (Muted), O (Open), or Dot */}
                {isMuted ? (
                  <g transform={`translate(${x}, ${paddingTop - 14 * scale})`}>
                    <line
                      x1={-4 * scale}
                      y1={-4 * scale}
                      x2={4 * scale}
                      y2={4 * scale}
                      stroke="#f43f5e"
                      strokeWidth={2 * scale}
                    />
                    <line
                      x1={4 * scale}
                      y1={-4 * scale}
                      x2={-4 * scale}
                      y2={4 * scale}
                      stroke="#f43f5e"
                      strokeWidth={2 * scale}
                    />
                  </g>
                ) : isOpen ? (
                  <circle
                    cx={x}
                    cy={paddingTop - 14 * scale}
                    r={6 * scale}
                    fill="none"
                    stroke={isPlucked ? '#38bdf8' : '#10b981'}
                    strokeWidth={2 * scale}
                  />
                ) : null}

                {/* Bottom String Label (E A D G B e) */}
                <text
                  x={x}
                  y={height - 8 * scale}
                  fill={isPlucked ? '#38bdf8' : '#64748b'}
                  fontSize={10 * scale}
                  fontWeight="600"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {stringNamesStandard[strIdx]}
                </text>
              </g>
            );
          })}

          {/* Barre Lines */}
          {chord.barres?.map((barre, bIdx) => {
            const fretRelative = barre.fret - baseFret + 1;
            if (fretRelative < 1 || fretRelative > numFrets) return null;

            const y = getFretY(fretRelative);
            const x1 = getStringX(barre.fromString - 1);
            const x2 = getStringX(barre.toString - 1);
            const minX = Math.min(x1, x2);
            const maxX = Math.max(x1, x2);
            const barreWidth = maxX - minX;

            return (
              <g key={`barre-${bIdx}`}>
                {/* Barre background pill */}
                <rect
                  x={minX - 10 * scale}
                  y={y - 10 * scale}
                  width={barreWidth + 20 * scale}
                  height={20 * scale}
                  rx={10 * scale}
                  fill="#0284c7"
                  opacity="0.9"
                  className="shadow-md"
                />
                {/* Finger label on the barre */}
                <text
                  x={minX + barreWidth / 2}
                  y={y + 4 * scale}
                  fill="#ffffff"
                  fontSize={11 * scale}
                  fontWeight="800"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {displayMode === 'fingers' ? barre.finger : 'Barre'}
                </text>
              </g>
            );
          })}

          {/* Finger Dots on Frets */}
          {chord.frets.map((fret, strIdx) => {
            if (fret <= 0) return null; // 0 is open, -1 is muted
            const fretRelative = fret - baseFret + 1;
            if (fretRelative < 1 || fretRelative > numFrets) return null;

            // Check if covered by a barre
            const isCoveredByBarre = chord.barres?.some(
              b => b.fret === fret &&
                (strIdx + 1) >= Math.min(b.fromString, b.toString) &&
                (strIdx + 1) <= Math.max(b.fromString, b.toString) &&
                chord.fingers[strIdx] === b.finger
            );

            if (isCoveredByBarre) return null; // Already rendered as barre pill

            const x = getStringX(strIdx);
            const y = getFretY(fretRelative);
            const isRoot = chord.notes[strIdx] === chord.root;
            const isPlucked = pluckedStringIndex === strIdx;

            return (
              <g
                key={`finger-dot-${strIdx}`}
                className="cursor-pointer transition-transform duration-100"
                onClick={() => handlePluck(strIdx)}
              >
                {/* Shadow */}
                <circle
                  cx={x}
                  cy={y + 1}
                  r={10 * scale}
                  fill="#000000"
                  opacity="0.5"
                />
                {/* Marker Circle */}
                <circle
                  cx={x}
                  cy={y}
                  r={10 * scale}
                  fill={isPlucked ? '#38bdf8' : isRoot ? '#0284c7' : '#6366f1'}
                  stroke={isRoot ? '#e0f2fe' : '#c7d2fe'}
                  strokeWidth={1.5 * scale}
                />
                {/* Marker Text */}
                <text
                  x={x}
                  y={y + 3.5 * scale}
                  fill={isPlucked ? '#0f172a' : '#ffffff'}
                  fontSize={10 * scale}
                  fontWeight="bold"
                  fontFamily="monospace"
                  textAnchor="middle"
                >
                  {getMarkerLabel(strIdx)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Strum & Playback Controls Bar */}
      {interactive && (
        <div className="w-full mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-1.5">
          <button
            onClick={() => handleStrum('down')}
            disabled={isStrumming}
            className="flex-1 py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all active:scale-95 disabled:opacity-50"
            title="Strum Down (Strings 6 to 1)"
          >
            <ArrowDown className="w-3.5 h-3.5 text-sky-400" />
            <span>Down</span>
          </button>

          <button
            onClick={() => handleStrum('up')}
            disabled={isStrumming}
            className="flex-1 py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-100 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all active:scale-95 disabled:opacity-50"
            title="Strum Up (Strings 1 to 6)"
          >
            <ArrowUp className="w-3.5 h-3.5 text-sky-400" />
            <span>Up</span>
          </button>

          <button
            onClick={() => handleStrum('arpeggio')}
            disabled={isStrumming}
            className="flex-1 py-1.5 px-2 bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all active:scale-95 disabled:opacity-50"
            title="Pluck notes individually in sequence"
          >
            <Music className="w-3.5 h-3.5 text-sky-400" />
            <span>Pick</span>
          </button>
        </div>
      )}

      {/* String Tuning Breakdown Pills */}
      <div className="w-full mt-3 flex items-center justify-between text-[10px] text-slate-400 font-mono bg-slate-950/50 px-2.5 py-1.5 rounded-lg border border-slate-800/40">
        <span className="text-slate-500">Strings:</span>
        <div className="flex gap-1.5">
          {chord.notes.map((note, idx) => (
            <span
              key={idx}
              className={`px-1 rounded ${
                note ? 'text-slate-200 bg-slate-800' : 'text-rose-400/70'
              }`}
            >
              {note || 'X'}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
