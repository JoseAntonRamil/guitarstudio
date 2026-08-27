import React, { useState, useEffect, useRef } from 'react';
import { ChordData, UserProgress } from '../types';
import { CHORDS_DATA } from '../data/chordsData';
import { ChordDiagram } from './ChordDiagram';
import { guitarAudio } from '../utils/guitarAudio';
import confetti from 'canvas-confetti';
import { 
  Zap, 
  Timer, 
  Trophy, 
  RotateCcw, 
  Play, 
  ArrowRightLeft, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Award,
  Flame,
  Volume2
} from 'lucide-react';

interface PracticeSpeedTrainerProps {
  userProgress: UserProgress;
  onSaveSwitchScore: (chordPairKey: string, score: number) => void;
  onSaveQuizScore: (score: number) => void;
  isLeftHanded: boolean;
}

const COMMON_CHORD_PAIRS = [
  { id: 'c-g', name: 'C Major ↔ G Major', chord1: 'c-major', chord2: 'g-major', tip: 'Move fingers 1 & 2 down one string set together.' },
  { id: 'g-d', name: 'G Major ↔ D Major', chord1: 'g-major', chord2: 'd-major', tip: 'Keep Ring finger anchored on 3rd fret B string if using 4-finger G.' },
  { id: 'c-am', name: 'C Major ↔ A Minor', chord1: 'c-major', chord2: 'a-minor', tip: 'Index & Middle fingers stay in place! Only move Ring finger.' },
  { id: 'd-a', name: 'D Major ↔ A Major', chord1: 'd-major', chord2: 'a-major', tip: 'Ring finger slides between 3rd fret (D) and 2nd fret (A).' },
  { id: 'em-c', name: 'E Minor ↔ C Major', chord1: 'e-minor', chord2: 'c-major', tip: 'Middle finger stays on 2nd fret D string as a pivot anchor.' },
  { id: 'am-fmaj7', name: 'A Minor ↔ Fmaj7', chord1: 'a-minor', chord2: 'f-maj7', tip: 'Index & Middle stay fixed! Ring finger jumps to 3rd fret D.' },
  { id: 'e-a', name: 'E Major ↔ A Major', chord1: 'e-major', chord2: 'a-major', tip: 'Slide the whole triad shape across strings cleanly.' },
  { id: 'f-c', name: 'F Barre ↔ C Major', chord1: 'f-major', chord2: 'c-major', tip: 'Release thumb pressure gently before reforming the C shape.' },
];

export const PracticeSpeedTrainer: React.FC<PracticeSpeedTrainerProps> = ({
  userProgress,
  onSaveSwitchScore,
  onSaveQuizScore,
  isLeftHanded,
}) => {
  const [activeTab, setActiveTab] = useState<'switch-test' | 'quiz'>('switch-test');

  // Switch Test State
  const [selectedPairIndex, setSelectedPairIndex] = useState(0);
  const [testState, setTestState] = useState<'idle' | 'running' | 'finished'>('idle');
  const [timeLeft, setTimeLeft] = useState(60);
  const [switchCount, setSwitchCount] = useState(0);
  const [currentChordToggle, setCurrentChordToggle] = useState<1 | 2>(1);

  // Quiz State
  const [quizQuestionIndex, setQuizQuestionIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState<string | null>(null);
  const [quizTargetChord, setQuizTargetChord] = useState<ChordData>(CHORDS_DATA[0]);
  const [quizOptions, setQuizOptions] = useState<ChordData[]>([]);

  const selectedPair = COMMON_CHORD_PAIRS[selectedPairIndex];
  const chord1 = CHORDS_DATA.find(c => c.id === selectedPair.chord1) || CHORDS_DATA[0];
  const chord2 = CHORDS_DATA.find(c => c.id === selectedPair.chord2) || CHORDS_DATA[1];

  const currentHighScore = userProgress.switchHighScores[selectedPair.id] || 0;

  // Timer loop for 60s test
  useEffect(() => {
    let interval: number | null = null;
    if (testState === 'running') {
      interval = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // Test finished!
            setTestState('finished');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [testState]);

  // When test finishes, check and save high score
  useEffect(() => {
    if (testState === 'finished') {
      onSaveSwitchScore(selectedPair.id, switchCount);
      if (switchCount > currentHighScore && switchCount > 15) {
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch {
          // ignore
        }
      }
    }
  }, [testState, selectedPair.id, switchCount, currentHighScore, onSaveSwitchScore]);

  // Handle Keydown (Spacebar) to record switch during active test
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (testState === 'running' && e.code === 'Space') {
        e.preventDefault();
        handleSwitchIncrement();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [testState, currentChordToggle]);

  const startTest = () => {
    setSwitchCount(0);
    setTimeLeft(60);
    setCurrentChordToggle(1);
    setTestState('running');
    guitarAudio.strumChord(chord1.frets);
  };

  const handleSwitchIncrement = () => {
    if (testState !== 'running') return;
    setSwitchCount(prev => prev + 1);
    const nextToggle = currentChordToggle === 1 ? 2 : 1;
    setCurrentChordToggle(nextToggle);

    // Audio click and strum preview
    const activeChord = nextToggle === 1 ? chord1 : chord2;
    guitarAudio.strumChord(activeChord.frets, 'down', 0.02);
  };

  const resetTest = () => {
    setTestState('idle');
    setTimeLeft(60);
    setSwitchCount(0);
    setCurrentChordToggle(1);
  };

  // Generate Quiz Question
  const generateNewQuizQuestion = () => {
    const randomTarget = CHORDS_DATA[Math.floor(Math.random() * CHORDS_DATA.length)];
    const otherChords = CHORDS_DATA.filter(c => c.id !== randomTarget.id);
    const shuffledOthers = [...otherChords].sort(() => 0.5 - Math.random()).slice(0, 3);
    const options = [randomTarget, ...shuffledOthers].sort(() => 0.5 - Math.random());

    setQuizTargetChord(randomTarget);
    setQuizOptions(options);
    setQuizAnswered(null);
  };

  useEffect(() => {
    generateNewQuizQuestion();
  }, []);

  const handleSelectQuizAnswer = (chosenChord: ChordData) => {
    if (quizAnswered) return;
    setQuizAnswered(chosenChord.id);

    const isCorrect = chosenChord.id === quizTargetChord.id;
    if (isCorrect) {
      setQuizScore(prev => {
        const nextScore = prev + 1;
        onSaveQuizScore(nextScore);
        return nextScore;
      });
      setQuizStreak(prev => prev + 1);
      guitarAudio.strumChord(quizTargetChord.frets);
      if ((quizStreak + 1) % 5 === 0) {
        try {
          confetti({ particleCount: 40, spread: 60 });
        } catch {
          // ignore
        }
      }
    } else {
      setQuizStreak(0);
      guitarAudio.playMetronomeTick(0, true, 'beep');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switcher */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
                <Zap className="w-5 h-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
                Skill & Speed Acceleration
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Switch Speed & Chord Knowledge Trainer
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Build lightning-fast muscle memory with the 60-second chord change challenge and test your recognition with interactive chord flashcards.
            </p>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('switch-test')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'switch-test'
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Timer className="w-4 h-4" />
              <span>60s Switch Test</span>
            </button>

            <button
              onClick={() => setActiveTab('quiz')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'quiz'
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>Chord Flashcard Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'switch-test' ? (
        /* ================= 60-SECOND CHORD SWITCH TEST ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main 60s Arena */}
          <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col items-center justify-between">
            {/* Top Bar: Timer & High Score */}
            <div className="w-full flex items-center justify-between pb-4 border-b border-slate-800/80">
              <div className="flex items-center gap-2 font-mono">
                <Timer className={`w-5 h-5 ${timeLeft <= 10 && testState === 'running' ? 'text-rose-400 animate-ping' : 'text-sky-400'}`} />
                <span className="text-2xl font-black text-white">{timeLeft}s</span>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-slate-400 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800">
                <Trophy className="w-4 h-4 text-sky-400" />
                <span>Personal Best: <strong className="text-sky-400">{currentHighScore}</strong> switches</span>
              </div>
            </div>

            {/* Middle Stage: Current Target Chord */}
            <div className="my-6 w-full flex flex-col items-center">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                {testState === 'running' ? 'Current Target Chord:' : 'Selected Chord Pair:'}
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-8 w-full max-w-lg items-center justify-center">
                {/* Chord 1 Card */}
                <div className={`p-4 rounded-3xl border text-center transition-all flex flex-col items-center ${
                  testState === 'running' && currentChordToggle === 1
                    ? 'bg-sky-500/15 border-sky-400 ring-4 ring-sky-400/30 scale-105 shadow-xl shadow-sky-500/20'
                    : 'bg-slate-950/80 border-slate-800 opacity-70'
                }`}>
                  <div className="text-xs font-mono text-slate-500 mb-1">Chord 1</div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white mb-2">
                    {chord1.shortName}
                  </div>
                  <ChordDiagram chord={chord1} isLeftHanded={isLeftHanded} size="sm" interactive={false} />
                </div>

                {/* Chord 2 Card */}
                <div className={`p-4 rounded-3xl border text-center transition-all flex flex-col items-center ${
                  testState === 'running' && currentChordToggle === 2
                    ? 'bg-indigo-500/15 border-indigo-400 ring-4 ring-indigo-400/30 scale-105 shadow-xl shadow-indigo-500/20'
                    : 'bg-slate-950/80 border-slate-800 opacity-70'
                }`}>
                  <div className="text-xs font-mono text-slate-500 mb-1">Chord 2</div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white mb-2">
                    {chord2.shortName}
                  </div>
                  <ChordDiagram chord={chord2} isLeftHanded={isLeftHanded} size="sm" interactive={false} />
                </div>
              </div>

              {/* Big Live Count */}
              <div className="mt-6 text-center">
                <div className="text-6xl sm:text-7xl font-black font-mono text-white tracking-tight">
                  {switchCount}
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-slate-500 mt-1">
                  Clean Chord Switches
                </div>
              </div>
            </div>

            {/* Bottom Actions & Spacebar trigger */}
            <div className="w-full space-y-3">
              {testState === 'idle' && (
                <button
                  onClick={startTest}
                  className="w-full py-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2.5 shadow-xl shadow-sky-500/20 transition-all active:scale-98"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Start 60-Second Challenge</span>
                </button>
              )}

              {testState === 'running' && (
                <div className="space-y-2">
                  <button
                    onClick={handleSwitchIncrement}
                    className="w-full py-6 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xl flex flex-col items-center justify-center shadow-2xl shadow-sky-500/30 transition-all active:scale-95"
                  >
                    <span>TAP ON EVERY CLEAN SWITCH!</span>
                    <span className="text-xs font-mono font-bold opacity-80 mt-1">
                      (or press SPACEBAR on keyboard)
                    </span>
                  </button>
                  <button
                    onClick={resetTest}
                    className="w-full py-2 text-xs text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    Cancel Challenge
                  </button>
                </div>
              )}

              {testState === 'finished' && (
                <div className="space-y-3 text-center">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                    <h3 className="text-lg font-bold text-white mb-1">
                      {switchCount >= 45 ? '⚡ Lightning Fast Master!' : switchCount >= 30 ? '🔥 Great Muscle Memory!' : '🌱 Solid Practice Session!'}
                    </h3>
                    <p className="text-xs text-slate-400">
                      You completed <strong>{switchCount} switches</strong> in 1 minute.
                      {switchCount > currentHighScore && ' 🎉 New Personal Best Record!'}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={startTest}
                      className="flex-1 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Try Again</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Chord Pair Selector & Pro Tips */}
          <div className="lg:col-span-4 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
                <ArrowRightLeft className="w-4 h-4 text-sky-400" />
                Select Chord Pair:
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Choose essential beginner transition pairs to train:
              </p>

              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {COMMON_CHORD_PAIRS.map((pair, pIdx) => {
                  const isSelected = selectedPairIndex === pIdx;
                  const score = userProgress.switchHighScores[pair.id] || 0;

                  return (
                    <button
                      key={pair.id}
                      onClick={() => {
                        if (testState === 'running') return;
                        setSelectedPairIndex(pIdx);
                        resetTest();
                      }}
                      className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-sky-500/15 border-sky-500/80 shadow-md ring-1 ring-sky-500/30'
                          : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-white font-mono">{pair.name}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{pair.tip}</div>
                      </div>

                      {score > 0 && (
                        <div className="text-xs font-mono font-bold text-sky-400 shrink-0 ml-2">
                          {score} PB
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Benchmarks */}
            <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 text-xs space-y-2 font-mono">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                1-Minute Speed Benchmarks:
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Beginner Target:</span>
                <span className="text-slate-200">20+ switches/min</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Song-Ready Flow:</span>
                <span className="text-sky-400">35+ switches/min</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Guitar Master:</span>
                <span className="text-emerald-400">50+ switches/min</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ================= CHORD FLASHCARD QUIZ ================= */
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-3xl mx-auto flex flex-col items-center">
          {/* Top Quiz Stats */}
          <div className="w-full flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
            <div className="flex items-center gap-2 font-mono text-sm text-slate-300">
              <Award className="w-4 h-4 text-sky-400" />
              <span>Score: <strong className="text-white">{quizScore}</strong></span>
            </div>

            <div className="flex items-center gap-2 font-mono text-sm text-sky-400 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/30">
              <Flame className="w-4 h-4 fill-sky-400" />
              <span>{quizStreak} Streak!</span>
            </div>
          </div>

          <h3 className="text-lg font-bold text-white text-center mb-1">
            Which 6-string guitar chord is this?
          </h3>
          <p className="text-xs text-slate-400 text-center mb-6">
            Inspect the finger placements, fretboard nut, and string markers:
          </p>

          {/* Interactive Target Chord Diagram */}
          <div className="mb-8">
            <ChordDiagram
              chord={quizTargetChord}
              isLeftHanded={isLeftHanded}
              size="md"
              interactive={true}
            />
          </div>

          {/* 4 Multiple Choice Options */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-md">
            {quizOptions.map((opt) => {
              const isSelected = quizAnswered === opt.id;
              const isCorrect = opt.id === quizTargetChord.id;

              let btnStyle = 'bg-slate-950 hover:bg-slate-800 text-slate-100 border-slate-800';
              if (quizAnswered) {
                if (isCorrect) {
                  btnStyle = 'bg-emerald-500 text-slate-950 border-emerald-400 font-extrabold shadow-lg';
                } else if (isSelected) {
                  btnStyle = 'bg-rose-500/20 text-rose-300 border-rose-500 font-bold';
                } else {
                  btnStyle = 'bg-slate-950/40 text-slate-600 border-slate-900';
                }
              }

              return (
                <button
                  key={opt.id}
                  disabled={quizAnswered !== null}
                  onClick={() => handleSelectQuizAnswer(opt)}
                  className={`py-4 px-5 rounded-2xl border text-center font-mono text-lg font-bold transition-all active:scale-95 ${btnStyle}`}
                >
                  {opt.shortName} <span className="text-xs opacity-75 block font-sans font-normal">{opt.name}</span>
                </button>
              );
            })}
          </div>

          {/* Next Question Button */}
          {quizAnswered && (
            <div className="mt-6 w-full max-w-md animate-in fade-in">
              <button
                onClick={generateNewQuizQuestion}
                className="w-full py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-sky-500/20"
              >
                <span>Next Chord Question</span>
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
