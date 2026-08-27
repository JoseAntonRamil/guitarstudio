import React, { useState, useMemo } from 'react';
import { ChordData, ChordCategory, ChordDifficulty, UserProgress } from '../types';
import { CHORDS_DATA, CHORD_CATEGORIES, ROOT_NOTES } from '../data/chordsData';
import { ChordDiagram } from './ChordDiagram';
import { guitarAudio } from '../utils/guitarAudio';
import { 
  Search, 
  Filter, 
  Volume2, 
  Check, 
  Star, 
  BookOpen, 
  Sparkles, 
  ArrowRight,
  SlidersHorizontal,
  HandMetal,
  Info,
  X,
  Play
} from 'lucide-react';

interface ChordLibraryProps {
  userProgress: UserProgress;
  onToggleMastered: (chordId: string) => void;
  onToggleLearning: (chordId: string) => void;
  isLeftHanded: boolean;
  onToggleLeftHanded: () => void;
  onSelectProgressionWithChord?: (chordId: string) => void;
}

export const ChordLibrary: React.FC<ChordLibraryProps> = ({
  userProgress,
  onToggleMastered,
  onToggleLearning,
  isLeftHanded,
  onToggleLeftHanded,
  onSelectProgressionWithChord,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoot, setSelectedRoot] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [activeChordDetail, setActiveChordDetail] = useState<ChordData | null>(null);
  const [globalDisplayMode, setGlobalDisplayMode] = useState<'fingers' | 'notes' | 'intervals'>('fingers');

  // Filtered Chords
  const filteredChords = useMemo(() => {
    return CHORDS_DATA.filter(chord => {
      // Search text
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = chord.name.toLowerCase().includes(q);
        const matchesShort = chord.shortName.toLowerCase().includes(q);
        const matchesRoot = chord.root.toLowerCase().includes(q);
        if (!matchesName && !matchesShort && !matchesRoot) return false;
      }

      // Root note filter
      if (selectedRoot !== 'All' && chord.root !== selectedRoot) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && chord.category !== selectedCategory) {
        return false;
      }

      // Difficulty filter
      if (selectedDifficulty !== 'all' && chord.difficulty !== selectedDifficulty) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedRoot, selectedCategory, selectedDifficulty]);

  const masteredCount = userProgress.masteredChords.length;
  const learningCount = userProgress.learningChords.length;

  return (
    <div className="space-y-6">
      {/* Top Header & Overview Bar */}
      <div className="bg-slate-900/80 border border-slate-800/90 rounded-2xl p-4 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="p-2 bg-sky-500/10 border border-sky-500/30 rounded-xl text-sky-400">
                <BookOpen className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                6-String Chord Library
              </h2>
            </div>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Master essential open chords, blues 7ths, lush major 7ths, and barre chord voicings. Click any string to pluck it or strum to hear the chord.
            </p>
          </div>

          {/* Quick stats & Left Hand toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onToggleLeftHanded}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-all ${
                isLeftHanded
                  ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md font-bold'
                  : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-slate-600'
              }`}
            >
              <HandMetal className="w-4 h-4" />
              <span>{isLeftHanded ? 'Left-Handed Mode' : 'Right-Handed'}</span>
            </button>

            <div className="flex items-center gap-2 text-xs font-mono bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800">
              <span className="text-emerald-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <strong>{masteredCount}</strong> Mastered
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-sky-400 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-sky-400 text-sky-400" />
                <strong>{learningCount}</strong> Learning
              </span>
            </div>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-5 pt-5 border-t border-slate-800/80 space-y-4">
          {/* Search bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search chords (e.g., C Major, Am, G7, Dsus4, Barre)..."
                className="w-full bg-slate-950/90 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500/80 focus:ring-1 focus:ring-sky-500/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Display Mode Switcher (Global) */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start">
              <button
                onClick={() => setGlobalDisplayMode('fingers')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  globalDisplayMode === 'fingers'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Fingers
              </button>
              <button
                onClick={() => setGlobalDisplayMode('notes')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  globalDisplayMode === 'notes'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Notes
              </button>
              <button
                onClick={() => setGlobalDisplayMode('intervals')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  globalDisplayMode === 'intervals'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Intervals
              </button>
            </div>
          </div>

          {/* Root Note Quick Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider mr-1">
              Root:
            </span>
            {ROOT_NOTES.map(root => (
              <button
                key={root}
                onClick={() => setSelectedRoot(root)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all shrink-0 ${
                  selectedRoot === root
                    ? 'bg-sky-500 text-slate-950 shadow-sm'
                    : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-700/40'
                }`}
              >
                {root}
              </button>
            ))}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider mr-1">
              Type:
            </span>
            {CHORD_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-slate-200 text-slate-950 font-bold shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Chord Cards */}
      {filteredChords.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-800/80 flex items-center justify-center mx-auto mb-3 text-slate-500">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-200">No chords found</h3>
          <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
            Try adjusting your search query, root note, or category filter to discover more chords.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedRoot('All');
              setSelectedCategory('all');
              setSelectedDifficulty('all');
            }}
            className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition-all"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredChords.map(chord => {
            const isMastered = userProgress.masteredChords.includes(chord.id);
            const isLearning = userProgress.learningChords.includes(chord.id);

            return (
              <div key={chord.id} className="relative flex flex-col">
                <ChordDiagram
                  chord={chord}
                  isLeftHanded={isLeftHanded}
                  isMastered={isMastered}
                  isLearning={isLearning}
                  onToggleMastered={() => onToggleMastered(chord.id)}
                  onToggleLearning={() => onToggleLearning(chord.id)}
                  displayMode={globalDisplayMode}
                  onDisplayModeChange={setGlobalDisplayMode}
                />

                {/* Details Button */}
                <button
                  onClick={() => setActiveChordDetail(chord)}
                  className="mt-2 w-full py-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs text-slate-300 hover:text-sky-400 font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>Tips & Transitions</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Deep-Dive Chord Detail Modal */}
      {activeChordDetail && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            {/* Close button */}
            <button
              onClick={() => setActiveChordDetail(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Diagram */}
              <div className="shrink-0 mx-auto sm:mx-0">
                <ChordDiagram
                  chord={activeChordDetail}
                  isLeftHanded={isLeftHanded}
                  isMastered={userProgress.masteredChords.includes(activeChordDetail.id)}
                  isLearning={userProgress.learningChords.includes(activeChordDetail.id)}
                  onToggleMastered={() => onToggleMastered(activeChordDetail.id)}
                  onToggleLearning={() => onToggleLearning(activeChordDetail.id)}
                  displayMode={globalDisplayMode}
                  size="md"
                />
              </div>

              {/* Theory, Finger Guide & Transitions */}
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl font-extrabold text-white font-mono">
                      {activeChordDetail.shortName}
                    </h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30 font-semibold">
                      {activeChordDetail.difficulty}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-300 mt-0.5">
                    {activeChordDetail.name}
                  </p>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {activeChordDetail.description}
                  </p>
                </div>

                {/* Finger Placement Guide */}
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                  <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Finger Placement Guide
                  </h4>
                  <ul className="text-xs text-slate-300 space-y-1 pl-1">
                    {activeChordDetail.fingerPlacementGuide.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-1.5">
                        <span className="text-sky-500 font-bold">•</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Transition Tips */}
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                  <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 mb-1">
                    <HandMetal className="w-3.5 h-3.5" /> Smooth Switching Pro-Tip
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeChordDetail.transitionTips}
                  </p>
                </div>

                {/* Common Chord Transitions */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Common Next Chords to Practice:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeChordDetail.commonTransitions.map(transId => {
                      const transChord = CHORDS_DATA.find(c => c.id === transId);
                      if (!transChord) return null;
                      return (
                        <button
                          key={transId}
                          onClick={() => {
                            guitarAudio.strumChord(transChord.frets);
                          }}
                          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all active:scale-95"
                          title={`Strum ${transChord.name}`}
                        >
                          <Play className="w-3 h-3 text-sky-400 fill-sky-400" />
                          <span>{transChord.shortName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
