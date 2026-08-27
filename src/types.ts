export type ChordCategory = 
  | 'open-major'
  | 'open-minor'
  | 'dominant-7th'
  | 'minor-7th'
  | 'major-7th'
  | 'suspended'
  | 'barre'
  | 'power-chords';

export type ChordDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ChordData {
  id: string;
  name: string;              // e.g. "C Major", "A Minor"
  shortName: string;         // e.g. "C", "Am", "G7"
  root: string;              // "C", "D", "E", "F", "G", "A", "B", "C#", "F#", etc.
  suffix: string;            // "maj", "m", "7", "m7", "maj7", "sus4", "sus2", "5"
  category: ChordCategory;
  difficulty: ChordDifficulty;
  
  // 6 strings from 6th (low E) to 1st (high e): [string6, string5, string4, string3, string2, string1]
  // -1: muted (X), 0: open (O), 1..n: fret number relative to fretOffset
  frets: [number, number, number, number, number, number];
  
  // Fingers corresponding to each string: 0 = none/open/muted, 1 = index, 2 = middle, 3 = ring, 4 = pinky, 'T' = thumb
  fingers: [number | 'T', number | 'T', number | 'T', number | 'T', number | 'T', number | 'T'];
  
  // Notes played on each string (or null if muted): e.g. ["X", "C", "E", "G", "C", "E"]
  notes: [string | null, string | null, string | null, string | null, string | null, string | null];
  
  // Starting fret offset if chord is higher up the neck (1 = open position / nut)
  baseFret: number;
  
  // Barre details if any
  barres?: Array<{
    fret: number;
    fromString: number; // 1-6 (1 is high e, 6 is low E)
    toString: number;
    finger: number;
  }>;
  
  description: string;
  fingerPlacementGuide: string[];
  transitionTips: string;
  commonTransitions: string[]; // Chord IDs that commonly pair with this
}

export interface ProgressionChord {
  chordId: string;
  beats: number; // usually 4 or 2 beats
}

export interface ProgressionData {
  id: string;
  title: string;
  genre: string;
  difficulty: ChordDifficulty;
  bpm: number;
  timeSignature: '4/4' | '3/4' | '2/4' | '6/8';
  strumPatternName: string;
  strumPattern: ('D' | 'U' | '.' | 'x')[]; // Down, Up, Rest, Mute per 8th note
  chords: ProgressionChord[];
  description: string;
  famousSongs?: string[];
}

export interface PracticeSession {
  date: string; // ISO date
  durationMinutes: number;
  type: 'progression' | 'chord-switching' | 'quiz' | 'tuner' | 'free-practice';
  details: string;
}

export interface SwitchScore {
  chordPair: string; // e.g. "C-G"
  chord1Id: string;
  chord2Id: string;
  count: number;
  date: string;
}

export interface UserProgress {
  masteredChords: string[]; // chord IDs
  learningChords: string[];
  wishlistChords: string[];
  dailyPracticeGoalMinutes: number;
  practiceTodayMinutes: number;
  totalPracticeMinutes: number;
  currentStreak: number;
  lastActiveDate: string;
  switchHighScores: Record<string, number>; // "chord1_chord2" -> score
  quizHighScore: number;
  practiceHistory: PracticeSession[];
}

export interface TuningPreset {
  id: string;
  name: string;
  description: string;
  strings: {
    stringNumber: number; // 6 to 1
    noteName: string;     // e.g. "E2"
    pitch: string;        // "E"
    octave: number;       // 2
    frequency: number;    // 82.41
  }[];
}

export type ScaleType =
  | 'major'
  | 'natural-minor'
  | 'minor-pentatonic'
  | 'major-pentatonic'
  | 'blues'
  | 'dorian'
  | 'mixolydian'
  | 'harmonic-minor'
  | 'phrygian'
  | 'lydian'
  | 'melodic-minor';

export interface ScaleDefinition {
  id: ScaleType;
  name: string;
  shortName: string;
  category: 'major-family' | 'minor-family' | 'pentatonic-blues' | 'modes';
  intervals: string[];       // e.g. ["1", "2", "3", "4", "5", "6", "7"] or ["1", "b3", "4", "b5", "5", "b7"]
  semitones: number[];       // e.g. [0, 2, 4, 5, 7, 9, 11]
  formula: string;           // "W - W - H - W - W - W - H"
  description: string;
  mood: string;
  bestUsedFor: string;
  famousExamples: string[];
}

export interface ScaleFretNote {
  stringIdx: number; // 0 (string 6 / low E) to 5 (string 1 / high E)
  fret: number;      // 0 to 15
  noteName: string;  // e.g. "A", "C", "D#"
  interval: string;  // e.g. "1", "b3", "5", "b7"
  isRoot: boolean;
  isBlueNote?: boolean;
  frequency: number;
}
