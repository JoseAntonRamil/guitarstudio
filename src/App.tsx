import React, { useState, useEffect } from 'react';
import { UserProgress, ChordData } from './types';
import { CHORDS_DATA } from './data/chordsData';
import { Navbar, ActiveTab } from './components/Navbar';
import { ChordLibrary } from './components/ChordLibrary';
import { ProgressionPlayer } from './components/ProgressionPlayer';
import { Tuner } from './components/Tuner';
import { Metronome } from './components/Metronome';
import { PracticeSpeedTrainer } from './components/PracticeSpeedTrainer';
import { ProgressTracker } from './components/ProgressTracker';
import { ScalesExplorer } from './components/ScalesExplorer';
import { PixelGuitarIcon } from './components/PixelGuitarIcon';

const STORAGE_KEY = '6_string_guitar_studio_progress_v1';
const LEFT_HANDED_KEY = '6_string_guitar_left_handed';

const INITIAL_PROGRESS: UserProgress = {
  masteredChords: ['c-major', 'g-major', 'e-minor', 'a-minor', 'd-major'],
  learningChords: ['f-major', 'b-minor', 'c7', 'd-sus4'],
  wishlistChords: [],
  dailyPracticeGoalMinutes: 15,
  practiceTodayMinutes: 0,
  totalPracticeMinutes: 35,
  currentStreak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  switchHighScores: {
    'c-g': 28,
    'g-d': 32,
    'c-am': 36,
  },
  quizHighScore: 8,
  practiceHistory: [
    {
      date: new Date(Date.now() - 86400000).toISOString(),
      durationMinutes: 15,
      type: 'progression',
      details: 'Pop Anthem Progression (C - G - Am - Fmaj7)',
    },
    {
      date: new Date().toISOString(),
      durationMinutes: 20,
      type: 'chord-switching',
      details: '60s Switch Challenge & Open Chords',
    },
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('library');
  const [isLeftHanded, setIsLeftHanded] = useState<boolean>(() => {
    return localStorage.getItem(LEFT_HANDED_KEY) === 'true';
  });

  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Check date for daily reset
        const todayStr = new Date().toISOString().split('T')[0];
        if (parsed.lastActiveDate !== todayStr) {
          // Check streak continuity
          const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
          const isYesterday = parsed.lastActiveDate === yesterday;
          return {
            ...parsed,
            practiceTodayMinutes: 0,
            currentStreak: isYesterday ? parsed.currentStreak : 0,
            lastActiveDate: todayStr,
          };
        }
        return parsed;
      }
    } catch {
      // Fallback
    }
    return INITIAL_PROGRESS;
  });

  // Save progress changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userProgress));
    } catch {
      // Ignore
    }
  }, [userProgress]);

  // Save left-handed preference
  const toggleLeftHanded = () => {
    setIsLeftHanded(prev => {
      const next = !prev;
      localStorage.setItem(LEFT_HANDED_KEY, String(next));
      return next;
    });
  };

  // Toggle Mastered Chord
  const handleToggleMastered = (chordId: string) => {
    setUserProgress(prev => {
      const isMastered = prev.masteredChords.includes(chordId);
      const newMastered = isMastered
        ? prev.masteredChords.filter(id => id !== chordId)
        : [...prev.masteredChords, chordId];

      const newLearning = prev.learningChords.filter(id => id !== chordId);

      return {
        ...prev,
        masteredChords: newMastered,
        learningChords: newLearning,
      };
    });
  };

  // Toggle Learning Chord
  const handleToggleLearning = (chordId: string) => {
    setUserProgress(prev => {
      const isLearning = prev.learningChords.includes(chordId);
      const newLearning = isLearning
        ? prev.learningChords.filter(id => id !== chordId)
        : [...prev.learningChords, chordId];

      const newMastered = prev.masteredChords.filter(id => id !== chordId);

      return {
        ...prev,
        learningChords: newLearning,
        masteredChords: newMastered,
      };
    });
  };

  // Log practice time
  const handleLogPracticeSession = (minutes: number, activity: string) => {
    setUserProgress(prev => {
      const todayStr = new Date().toISOString().split('T')[0];
      const nextTodayMinutes = prev.practiceTodayMinutes + minutes;
      const nextTotalMinutes = prev.totalPracticeMinutes + minutes;

      // Update streak if first practice of today
      let nextStreak = prev.currentStreak;
      if (prev.practiceTodayMinutes === 0 && minutes > 0) {
        nextStreak = (prev.currentStreak || 0) + 1;
      }

      return {
        ...prev,
        practiceTodayMinutes: nextTodayMinutes,
        totalPracticeMinutes: nextTotalMinutes,
        currentStreak: nextStreak,
        lastActiveDate: todayStr,
        practiceHistory: [
          ...prev.practiceHistory,
          {
            date: new Date().toISOString(),
            durationMinutes: minutes,
            type: 'progression',
            details: activity,
          },
        ],
      };
    });
  };

  // Save 60s switch test high score
  const handleSaveSwitchScore = (pairKey: string, score: number) => {
    setUserProgress(prev => {
      const currentPB = prev.switchHighScores[pairKey] || 0;
      if (score > currentPB) {
        return {
          ...prev,
          switchHighScores: {
            ...prev.switchHighScores,
            [pairKey]: score,
          },
        };
      }
      return prev;
    });
  };

  // Save quiz score
  const handleSaveQuizScore = (score: number) => {
    setUserProgress(prev => {
      if (score > prev.quizHighScore) {
        return {
          ...prev,
          quizHighScore: score,
        };
      }
      return prev;
    });
  };

  // Daily goal setter
  const handleSetDailyGoal = (minutes: number) => {
    setUserProgress(prev => ({
      ...prev,
      dailyPracticeGoalMinutes: minutes,
    }));
  };

  // Reset progress
  const handleResetProgress = () => {
    setUserProgress({
      masteredChords: [],
      learningChords: [],
      wishlistChords: [],
      dailyPracticeGoalMinutes: 15,
      practiceTodayMinutes: 0,
      totalPracticeMinutes: 0,
      currentStreak: 0,
      lastActiveDate: new Date().toISOString().split('T')[0],
      switchHighScores: {},
      quizHighScore: 0,
      practiceHistory: [],
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-100 flex flex-col font-sans pb-20 lg:pb-8 selection:bg-sky-500/30 selection:text-sky-200">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isLeftHanded={isLeftHanded}
        onToggleLeftHanded={toggleLeftHanded}
        streakCount={userProgress.currentStreak}
      />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'library' && (
          <ChordLibrary
            userProgress={userProgress}
            onToggleMastered={handleToggleMastered}
            onToggleLearning={handleToggleLearning}
            isLeftHanded={isLeftHanded}
            onToggleLeftHanded={toggleLeftHanded}
          />
        )}

        {activeTab === 'scales' && (
          <ScalesExplorer isLeftHanded={isLeftHanded} />
        )}

        {activeTab === 'progression' && (
          <ProgressionPlayer
            isLeftHanded={isLeftHanded}
            onLogPracticeSession={handleLogPracticeSession}
          />
        )}

        {activeTab === 'tuner' && <Tuner />}

        {activeTab === 'metronome' && <Metronome />}

        {activeTab === 'trainer' && (
          <PracticeSpeedTrainer
            userProgress={userProgress}
            onSaveSwitchScore={handleSaveSwitchScore}
            onSaveQuizScore={handleSaveQuizScore}
            isLeftHanded={isLeftHanded}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressTracker
            userProgress={userProgress}
            onToggleMastered={handleToggleMastered}
            onToggleLearning={handleToggleLearning}
            onSetDailyGoal={handleSetDailyGoal}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-[#0A0A0B]/90 py-6 px-4 sm:px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center">
              <PixelGuitarIcon className="w-3.5 h-3.5" size={14} />
            </div>
            <p>© 6-String Guitar Chords Studio • Built for guitarists across Desktop, iOS & Android</p>
          </div>
          <div className="flex items-center gap-4 text-slate-500 font-mono text-[11px]">
            <span>Karplus-Strong Web Audio</span>
            <span>•</span>
            <span>Real-time YIN Pitch Tuner</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
