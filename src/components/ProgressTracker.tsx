import React, { useState } from 'react';
import { UserProgress, ChordCategory } from '../types';
import { CHORDS_DATA, CHORD_CATEGORIES } from '../data/chordsData';
import { guitarAudio } from '../utils/guitarAudio';
import { 
  Trophy, 
  Flame, 
  Clock, 
  CheckCircle2, 
  Star, 
  TrendingUp, 
  Sparkles, 
  Calendar, 
  Target, 
  Award, 
  RotateCcw,
  Zap,
  BookOpen
} from 'lucide-react';

interface ProgressTrackerProps {
  userProgress: UserProgress;
  onToggleMastered: (chordId: string) => void;
  onToggleLearning: (chordId: string) => void;
  onSetDailyGoal: (minutes: number) => void;
  onResetProgress: () => void;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  userProgress,
  onToggleMastered,
  onToggleLearning,
  onSetDailyGoal,
  onResetProgress,
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  const totalChords = CHORDS_DATA.length;
  const masteredCount = userProgress.masteredChords.length;
  const learningCount = userProgress.learningChords.length;
  const masteryPercentage = Math.round((masteredCount / totalChords) * 100);

  const goalMinutes = userProgress.dailyPracticeGoalMinutes || 15;
  const practiceToday = userProgress.practiceTodayMinutes || 0;
  const dailyGoalPercent = Math.min(100, Math.round((practiceToday / goalMinutes) * 100));

  const filteredChords = activeCategoryFilter === 'all'
    ? CHORDS_DATA
    : CHORDS_DATA.filter(c => c.category === activeCategoryFilter);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-2 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400">
                <TrendingUp className="w-5 h-5" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
                Progress & Mastery Hub
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Your Guitar Learning Journey
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Track your daily practice minutes, streak consistency, mastered chord repertoire, and speed records over time.
            </p>
          </div>

          {/* Daily Goal Quick Setter */}
          <div className="flex items-center gap-2 bg-slate-950 p-2 rounded-2xl border border-slate-800 self-start sm:self-auto">
            <span className="text-xs text-slate-400 font-mono pl-2">Daily Goal:</span>
            {[10, 15, 30].map(mins => (
              <button
                key={mins}
                onClick={() => onSetDailyGoal(mins)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all ${
                  goalMinutes === mins
                    ? 'bg-sky-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4 Core Metric Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Daily Goal */}
        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Today's Practice
            </span>
            <span className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
              <Target className="w-4 h-4" />
            </span>
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold font-mono text-white">
              {practiceToday} <span className="text-sm font-normal text-slate-500">/ {goalMinutes} min</span>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden mt-2 border border-slate-800">
              <div
                className="h-full bg-sky-400 rounded-full transition-all duration-500"
                style={{ width: `${dailyGoalPercent}%` }}
              />
            </div>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            {dailyGoalPercent >= 100 ? '🎉 Daily goal reached!' : `${goalMinutes - practiceToday}m left to complete goal`}
          </span>
        </div>

        {/* Metric 2: Streak */}
        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Daily Streak
            </span>
            <span className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
              <Flame className="w-4 h-4 fill-sky-400" />
            </span>
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold font-mono text-white">
              {userProgress.currentStreak}{' '}
              <span className="text-sm font-normal text-slate-500">Days</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {userProgress.currentStreak > 0
                ? 'Keep the momentum burning!'
                : 'Practice today to begin your streak!'}
            </p>
          </div>
          <span className="text-[11px] text-sky-400/80 font-medium">
            ⚡ Daily consistency beats long sporadic sessions
          </span>
        </div>

        {/* Metric 3: Mastered Chords */}
        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Chords Mastered
            </span>
            <span className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold font-mono text-white">
              {masteredCount}{' '}
              <span className="text-sm font-normal text-slate-500">/ {totalChords}</span>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden mt-2 border border-slate-800">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${masteryPercentage}%` }}
              />
            </div>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            {masteryPercentage}% of essential chord catalog
          </span>
        </div>

        {/* Metric 4: Total Time */}
        <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-3xl shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
              Lifetime Practice
            </span>
            <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Clock className="w-4 h-4" />
            </span>
          </div>
          <div className="my-3">
            <div className="text-3xl font-extrabold font-mono text-white">
              {Math.floor(userProgress.totalPracticeMinutes / 60)}h{' '}
              <span className="text-lg text-slate-400">{userProgress.totalPracticeMinutes % 60}m</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Logged across progression & speed sessions
            </p>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">
            Active tracking stored locally
          </span>
        </div>
      </div>

      {/* Chord Mastery Matrix Checklist */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sky-400" />
              Chord Mastery Repertoire Matrix
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Click any chord to mark it as Learning (⭐) or Mastered (✓). Click the chord name to strum it.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {CHORD_CATEGORIES.slice(0, 6).map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all shrink-0 ${
                  activeCategoryFilter === cat.id
                    ? 'bg-slate-200 text-slate-950 font-bold shadow-sm'
                    : 'bg-slate-950 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredChords.map(chord => {
            const isMastered = userProgress.masteredChords.includes(chord.id);
            const isLearning = userProgress.learningChords.includes(chord.id);

            return (
              <div
                key={chord.id}
                className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                  isMastered
                    ? 'bg-emerald-500/10 border-emerald-500/40 ring-1 ring-emerald-500/20'
                    : isLearning
                    ? 'bg-sky-500/10 border-sky-500/40'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Chord Info + Strum Play Trigger */}
                <button
                  onClick={() => guitarAudio.strumChord(chord.frets)}
                  className="text-left flex-1 group"
                  title="Click to strum chord"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-lg text-white group-hover:text-sky-400 transition-colors">
                      {chord.shortName}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                      {chord.difficulty}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 truncate max-w-[130px]">
                    {chord.name}
                  </div>
                </button>

                {/* Mastery Status Toggles */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    onClick={() => onToggleLearning(chord.id)}
                    title={isLearning ? "Learning active" : "Mark as Learning"}
                    className={`p-1.5 rounded-xl border transition-all ${
                      isLearning
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                        : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${isLearning ? 'fill-sky-400 text-sky-400' : ''}`} />
                  </button>

                  <button
                    onClick={() => onToggleMastered(chord.id)}
                    title={isMastered ? "Mastered!" : "Mark as Mastered"}
                    className={`p-1.5 rounded-xl border transition-all ${
                      isMastered
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-md'
                        : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Speed Challenge High Scores & Practice History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* High Scores Board */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-sky-400" />
              60-Second Switch Personal Records
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Your highest recorded switches per minute:
            </p>

            {Object.keys(userProgress.switchHighScores).length === 0 ? (
              <div className="p-6 text-center bg-slate-950/80 rounded-2xl border border-slate-800 text-xs text-slate-500">
                No switch test scores recorded yet. Head over to the Switch Speed Trainer to set your first record!
              </div>
            ) : (
              <div className="space-y-2">
                {Object.entries(userProgress.switchHighScores).map(([pairKey, score]) => (
                  <div
                    key={pairKey}
                    className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center justify-between"
                  >
                    <span className="text-xs font-mono font-bold text-slate-200 uppercase">
                      {pairKey.replace('-', ' ↔ ')}
                    </span>
                    <span className="text-sm font-mono font-extrabold text-sky-400">
                      {score} <span className="text-xs font-normal text-slate-500">switches/min</span>
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Practice History */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-1 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-400" />
              Recent Practice History
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Automatically logged sessions:
            </p>

            {userProgress.practiceHistory.length === 0 ? (
              <div className="p-6 text-center bg-slate-950/80 rounded-2xl border border-slate-800 text-xs text-slate-500">
                Play progressions or metronome loops to log practice time automatically.
              </div>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {userProgress.practiceHistory.slice(-5).reverse().map((hist, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-slate-200">{hist.details}</div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {new Date(hist.date).toLocaleDateString()} at {new Date(hist.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    <span className="font-mono font-bold text-sky-400 px-2 py-1 bg-slate-900 rounded-lg">
                      +{hist.durationMinutes}m
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reset progress button */}
          <div className="pt-4 border-t border-slate-800/80 flex justify-end">
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to reset all tracked progress and high scores?')) {
                  onResetProgress();
                }
              }}
              className="text-[11px] text-slate-500 hover:text-rose-400 flex items-center gap-1 transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Practice Stats</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
