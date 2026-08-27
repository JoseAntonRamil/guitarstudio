import { ScaleDefinition, ScaleFretNote, ScaleType } from '../types';

export const CHROMATIC_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export type ChromaticNote = typeof CHROMATIC_NOTES[number];

export const ROOT_DISPLAY_NAMES: Record<string, string> = {
  'C': 'C',
  'C#': 'C# / D♭',
  'D': 'D',
  'D#': 'D# / E♭',
  'E': 'E',
  'F': 'F',
  'F#': 'F# / G♭',
  'G': 'G',
  'G#': 'G# / A♭',
  'A': 'A',
  'A#': 'A# / B♭',
  'B': 'B'
};

export const SCALES_CATALOG: ScaleDefinition[] = [
  {
    id: 'minor-pentatonic',
    name: 'Minor Pentatonic Scale',
    shortName: 'm Pentatonic',
    category: 'pentatonic-blues',
    intervals: ['1', 'b3', '4', '5', 'b7'],
    semitones: [0, 3, 5, 7, 10],
    formula: '1 - ♭3 - 4 - 5 - ♭7 (3 - 2 - 2 - 3 - 2 semitones)',
    description: 'The undisputed holy grail of rock, blues, pop, and metal guitar solos. Simple 5-note structure with zero dissonant clash.',
    mood: 'Soulful, powerful, punchy, iconic',
    bestUsedFor: 'Rock solos, blues jams, indie melodies, hard rock riffs, funk licks',
    famousExamples: [
      'Led Zeppelin - Stairway to Heaven',
      'Pink Floyd - Comfortably Numb',
      'Guns N\' Roses - Sweet Child O\' Mine',
      'AC/DC - Back in Black'
    ]
  },
  {
    id: 'major-pentatonic',
    name: 'Major Pentatonic Scale',
    shortName: 'Maj Pentatonic',
    category: 'pentatonic-blues',
    intervals: ['1', '2', '3', '5', '6'],
    semitones: [0, 2, 4, 7, 9],
    formula: '1 - 2 - 3 - 5 - 6 (2 - 2 - 3 - 2 - 3 semitones)',
    description: 'Sweet, uplifting, melodic 5-note scale without half-step tension. The backbone of country, soul, southern rock, and BB King phrasing.',
    mood: 'Joyful, warm, uplifting, nostalgic',
    bestUsedFor: 'Country guitar runs, soulful southern blues, gospel, pop vocal melodies',
    famousExamples: [
      'The Temptations - My Girl (Intro Riff)',
      'Allman Brothers - Jessica',
      'B.B. King - Lucille licks',
      'Lynyrd Skynyrd - Sweet Home Alabama'
    ]
  },
  {
    id: 'blues',
    name: 'Blues Scale',
    shortName: 'Blues Scale',
    category: 'pentatonic-blues',
    intervals: ['1', 'b3', '4', 'b5', '5', 'b7'],
    semitones: [0, 3, 5, 6, 7, 10],
    formula: '1 - ♭3 - 4 - ♭5 (Blue Note) - 5 - ♭7',
    description: 'The minor pentatonic enhanced with the spicy "blue note" (diminished 5th / ♭5). Delivers irresistible tension and vintage grit.',
    mood: 'Gritty, gritty-sweet, soulful, emotional tension',
    bestUsedFor: '12-bar blues soloing, classic rock crunch, slow weeping bends',
    famousExamples: [
      'Stevie Ray Vaughan - Pride and Joy',
      'Jimi Hendrix - Voodoo Child',
      'Cream / Eric Clapton - Sunshine of Your Love',
      'Gary Moore - Still Got the Blues'
    ]
  },
  {
    id: 'major',
    name: 'Major Scale (Ionian Mode)',
    shortName: 'Major / Ionian',
    category: 'major-family',
    intervals: ['1', '2', '3', '4', '5', '6', '7'],
    semitones: [0, 2, 4, 5, 7, 9, 11],
    formula: 'W - W - H - W - W - W - H (1 - 2 - 3 - 4 - 5 - 6 - 7)',
    description: 'The foundation of all Western music theory and chord construction. Perfectly balanced diatonic harmony.',
    mood: 'Bright, heroic, triumphant, complete',
    bestUsedFor: 'Pop melodies, neoclassical runs, anthems, hymnody, acoustic ballads',
    famousExamples: [
      'The Beatles - Let It Be',
      'Queen - We Are The Champions',
      'Pachelbel - Canon in D',
      'Ode to Joy'
    ]
  },
  {
    id: 'natural-minor',
    name: 'Natural Minor Scale (Aeolian Mode)',
    shortName: 'Natural Minor',
    category: 'minor-family',
    intervals: ['1', '2', 'b3', '4', '5', 'b6', 'b7'],
    semitones: [0, 2, 3, 5, 7, 8, 10],
    formula: 'W - H - W - W - H - W - W (1 - 2 - ♭3 - 4 - 5 - ♭6 - ♭7)',
    description: 'The fundamental minor scale (relative minor of major). Full diatonic emotional range from melancholic beauty to driving drama.',
    mood: 'Somber, dramatic, emotional, brooding',
    bestUsedFor: 'Heavy metal, indie acoustic, cinematic soundtracks, emotional ballads',
    famousExamples: [
      'Eagles - Hotel California',
      'Metallica - Fade to Black',
      'Green Day - Boulevard of Broken Dreams',
      'Adele - Someone Like You'
    ]
  },
  {
    id: 'dorian',
    name: 'Dorian Mode',
    shortName: 'Dorian Mode',
    category: 'modes',
    intervals: ['1', '2', 'b3', '4', '5', '6', 'b7'],
    semitones: [0, 2, 3, 5, 7, 9, 10],
    formula: '1 - 2 - ♭3 - 4 - 5 - 6 (Natural 6) - ♭7',
    description: 'A minor scale with a bright raised 6th degree. Removes the gloom of natural minor, producing an exotic, jazzy, funky groove.',
    mood: 'Cool, jazzy, sophisticated, mystical',
    bestUsedFor: 'Funk jams, Carlos Santana solos, fusion, progressive rock, Pink Floyd jams',
    famousExamples: [
      'Santana - Oye Como Va / Evil Ways',
      'Pink Floyd - Breathe',
      'The Doors - Light My Fire (Solo)',
      'Miles Davis - So What'
    ]
  },
  {
    id: 'mixolydian',
    name: 'Mixolydian Mode',
    shortName: 'Mixolydian',
    category: 'modes',
    intervals: ['1', '2', '3', '4', '5', '6', 'b7'],
    semitones: [0, 2, 4, 5, 7, 9, 10],
    formula: '1 - 2 - 3 - 4 - 5 - 6 - ♭7 (Major with flat 7)',
    description: 'Major scale with a bluesy flat 7th. Perfect pairing over Dominant 7th chords, southern rock, and Grateful Dead modal jams.',
    mood: 'Rootsy, upbeat, laid-back, earthy rock',
    bestUsedFor: 'Classic rock, dominant 7th solos, southern jam bands, funk grooves',
    famousExamples: [
      'Grateful Dead - Fire on the Mountain',
      'Guns N\' Roses - Sweet Child O\' Mine (Chorus/Outro)',
      'The Beatles - Norwegian Wood',
      'Lord of the Rings (Hobbit theme)'
    ]
  },
  {
    id: 'harmonic-minor',
    name: 'Harmonic Minor Scale',
    shortName: 'Harmonic Minor',
    category: 'minor-family',
    intervals: ['1', '2', 'b3', '4', '5', 'b6', '7'],
    semitones: [0, 2, 3, 5, 7, 8, 11],
    formula: '1 - 2 - ♭3 - 4 - 5 - ♭6 - 7 (Major 7th tension)',
    description: 'Features an augmented 2nd step between ♭6 and natural 7. Creates unmistakable Spanish flamenco, Arabian, and neoclassical shred flavor.',
    mood: 'Exotic, dramatic, neoclassical, Spanish/Middle-Eastern',
    bestUsedFor: 'Yngwie Malmsteen neoclassical solos, flamenco guitar, heavy metal sweeps',
    famousExamples: [
      'Yngwie Malmsteen - Black Star',
      'Muse - Knights of Cydonia',
      'Al Di Meola - Mediterranean Sundance',
      'Slayer / Iron Maiden riffs'
    ]
  },
  {
    id: 'phrygian',
    name: 'Phrygian Mode',
    shortName: 'Phrygian Mode',
    category: 'modes',
    intervals: ['1', 'b2', 'b3', '4', '5', 'b6', 'b7'],
    semitones: [0, 1, 3, 5, 7, 8, 10],
    formula: '1 - ♭2 - ♭3 - 4 - 5 - ♭6 - ♭7 (Dark flat 2)',
    description: 'Characterized by the dark, dissonant ♭2 half-step right off the root. Highly prized in flamenco, thrash metal, and dark film scores.',
    mood: 'Dark, tense, Spanish flamenco, ominous',
    bestUsedFor: 'Heavy thrash riffs, flamenco rasgueados, progressive metal, suspense',
    famousExamples: [
      'Megadeth - Symphony of Destruction',
      'Metallica - Wherever I May Roam',
      'Flamenco Soleá / Bulerías',
      'Tool - Forty Six & 2'
    ]
  },
  {
    id: 'lydian',
    name: 'Lydian Mode',
    shortName: 'Lydian Mode',
    category: 'modes',
    intervals: ['1', '2', '3', '#4', '5', '6', '7'],
    semitones: [0, 2, 4, 6, 7, 9, 11],
    formula: '1 - 2 - 3 - ♯4 (Sharp 4) - 5 - 6 - 7',
    description: 'Major scale with a dreamy, floating ♯4 degree. Famous in Steve Vai, Joe Satriani instrumental guitar, and movie sci-fi wonder.',
    mood: 'Dreamy, ethereal, futuristic, mystical wonder',
    bestUsedFor: 'Instrumental guitar anthems, progressive rock, sci-fi themes',
    famousExamples: [
      'Joe Satriani - Flying in a Blue Dream',
      'Steve Vai - For the Love of God',
      'The Simpsons Theme',
      'John Williams - E.T. Flying Theme'
    ]
  }
];

// Open string base chromatic offsets (Standard Tuning: E, A, D, G, B, E)
// String index 0 = Low E (note 4 = E)
// String index 1 = A (note 9 = A)
// String index 2 = D (note 2 = D)
// String index 3 = G (note 7 = G)
// String index 4 = B (note 11 = B)
// String index 5 = High E (note 4 = E)
export const OPEN_STRING_SEMITONES = [4, 9, 2, 7, 11, 4];
export const OPEN_STRING_BASE_FREQS = [82.41, 110.00, 146.83, 196.00, 246.94, 329.63];

/**
 * Computes all scale notes across 6 strings and up to maxFret (default 15)
 */
export function generateScaleFretboardNotes(
  root: ChromaticNote,
  scale: ScaleDefinition,
  maxFret: number = 15
): ScaleFretNote[] {
  const rootIndex = CHROMATIC_NOTES.indexOf(root);
  if (rootIndex === -1) return [];

  const notes: ScaleFretNote[] = [];

  for (let stringIdx = 0; stringIdx < 6; stringIdx++) {
    const openNoteIndex = OPEN_STRING_SEMITONES[stringIdx];
    const baseFreq = OPEN_STRING_BASE_FREQS[stringIdx];

    for (let fret = 0; fret <= maxFret; fret++) {
      const currentNoteIndex = (openNoteIndex + fret) % 12;
      const intervalFromRoot = (currentNoteIndex - rootIndex + 12) % 12;

      // Check if this interval is in scale
      const scaleDegreeIndex = scale.semitones.indexOf(intervalFromRoot);
      if (scaleDegreeIndex !== -1) {
        const intervalName = scale.intervals[scaleDegreeIndex];
        const isRoot = intervalFromRoot === 0;
        const isBlueNote = scale.id === 'blues' && intervalName === 'b5';
        const noteName = CHROMATIC_NOTES[currentNoteIndex];
        const frequency = baseFreq * Math.pow(2, fret / 12);

        notes.push({
          stringIdx,
          fret,
          noteName,
          interval: intervalName,
          isRoot,
          isBlueNote,
          frequency
        });
      }
    }
  }

  return notes;
}

/**
 * Returns ascending sequence of scale notes for playback (e.g. 2 octaves)
 */
export function getScaleAudioSequence(root: ChromaticNote, scale: ScaleDefinition): ScaleFretNote[] {
  const allNotes = generateScaleFretboardNotes(root, scale, 12);
  
  // Sort notes by frequency ascending and pick distinct pitches in order
  const sorted = [...allNotes].sort((a, b) => a.frequency - b.frequency);
  const sequence: ScaleFretNote[] = [];

  let lastFreq = 0;
  for (const n of sorted) {
    // Keep notes spaced at least 3% in frequency to avoid duplicates on same pitch
    if (n.frequency > lastFreq * 1.03) {
      sequence.push(n);
      lastFreq = n.frequency;
      if (sequence.length >= 15) break; // ~2 octaves
    }
  }

  return sequence;
}
