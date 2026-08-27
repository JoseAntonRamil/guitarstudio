import { ChordData } from '../types';

export const CHORDS_DATA: ChordData[] = [
  // ==================== C CHORDS ====================
  {
    id: 'c-major',
    name: 'C Major',
    shortName: 'C',
    root: 'C',
    suffix: 'maj',
    category: 'open-major',
    difficulty: 'Beginner',
    frets: [-1, 3, 2, 0, 1, 0],
    fingers: [0, 3, 2, 0, 1, 0],
    notes: [null, 'C', 'E', 'G', 'C', 'E'],
    baseFret: 1,
    description: 'The foundation of modern acoustic music. Warm and bright with a strong C root on the 5th string.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, B string (2nd string)',
      'Middle (2): 2nd fret, D string (4th string)',
      'Ring (3): 3rd fret, A string (5th string)',
      'Mute the Low E (6th) string with your ring finger tip.'
    ],
    transitionTips: 'Keep Index finger anchored when switching to Am or Fmaj7.',
    commonTransitions: ['g-major', 'a-minor', 'f-major', 'd-minor', 'e-minor']
  },
  {
    id: 'c-minor',
    name: 'C Minor',
    shortName: 'Cm',
    root: 'C',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 3, 5, 5, 4, 3],
    fingers: [0, 1, 3, 4, 2, 1],
    notes: [null, 'C', 'G', 'C', 'D#', 'G'],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 1, toString: 5, finger: 1 }],
    description: 'A-minor shape barre chord rooted at the 3rd fret of the A string. Dramatic and emotional.',
    fingerPlacementGuide: [
      'Index (1): Barre fret 3 from string 5 to 1',
      'Middle (2): 4th fret, B string',
      'Ring (3): 5th fret, D string',
      'Pinky (4): 5th fret, G string'
    ],
    transitionTips: 'Slide cleanly between Bm (fret 2) and Cm (fret 3).',
    commonTransitions: ['f-minor', 'g-major', 'g7', 'a-sharp-major']
  },
  {
    id: 'c7',
    name: 'C Dominant 7th',
    shortName: 'C7',
    root: 'C',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Beginner',
    frets: [-1, 3, 2, 3, 1, 0],
    fingers: [0, 3, 2, 4, 1, 0],
    notes: [null, 'C', 'E', 'A#', 'C', 'E'],
    baseFret: 1,
    description: 'Open C major chord with Pinky added on the 3rd fret of the G string (B♭ / A# note).',
    fingerPlacementGuide: [
      'Form a standard C Major shape with fingers 1, 2, 3',
      'Add Pinky (4) on 3rd fret of the G string (3rd string)'
    ],
    transitionTips: 'Acts as the perfect resolution chord leading directly into F Major.',
    commonTransitions: ['f-major', 'f-maj7', 'g7', 'c-major']
  },
  {
    id: 'c-maj7',
    name: 'C Major 7th',
    shortName: 'Cmaj7',
    root: 'C',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Beginner',
    frets: [-1, 3, 2, 0, 0, 0],
    fingers: [0, 3, 2, 0, 0, 0],
    notes: [null, 'C', 'E', 'G', 'B', 'E'],
    baseFret: 1,
    description: 'Lush, dreamy, and nostalgic. Simply play C major without your index finger.',
    fingerPlacementGuide: [
      'Middle (2): 2nd fret, D string (4th string)',
      'Ring (3): 3rd fret, A string (5th string)',
      'Strings 3, 2, 1 ring open!'
    ],
    transitionTips: 'Effortless 2-finger switch into Fmaj7 or Am7.',
    commonTransitions: ['f-maj7', 'a-minor7', 'd-minor7', 'g-major']
  },
  {
    id: 'c-minor7',
    name: 'C Minor 7th',
    shortName: 'Cm7',
    root: 'C',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Intermediate',
    frets: [-1, 3, 5, 3, 4, 3],
    fingers: [0, 1, 3, 1, 2, 1],
    notes: [null, 'C', 'G', 'A#', 'D#', 'G'],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 1, toString: 5, finger: 1 }],
    description: 'Smooth jazz / soul chord rooted on the 5th string 3rd fret.',
    fingerPlacementGuide: [
      'Index (1): Barre fret 3 (strings 5 to 1)',
      'Middle (2): 4th fret, B string',
      'Ring (3): 5th fret, D string'
    ],
    transitionTips: 'Great for neo-soul, R&B, and jazz ii-V-I progressions.',
    commonTransitions: ['f7', 'a-sharp-maj7', 'g-minor7']
  },
  {
    id: 'c-add9',
    name: 'C Added 9th',
    shortName: 'Cadd9',
    root: 'C',
    suffix: 'add9',
    category: 'suspended',
    difficulty: 'Beginner',
    frets: [-1, 3, 2, 0, 3, 3],
    fingers: [0, 2, 1, 0, 3, 4],
    notes: [null, 'C', 'E', 'G', 'D', 'G'],
    baseFret: 1,
    description: 'The golden modern acoustic chord. Shares the 3rd fret anchor fingers with 4-finger G Major.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, D string',
      'Middle (2): 3rd fret, A string',
      'Ring (3): 3rd fret, B string',
      'Pinky (4): 3rd fret, High E string'
    ],
    transitionTips: 'Move fingers 1 & 2 up one string to instantly create G Major!',
    commonTransitions: ['g-major', 'd-major', 'e-minor7', 'd-sus4']
  },
  {
    id: 'c-sus4',
    name: 'C Suspended 4th',
    shortName: 'Csus4',
    root: 'C',
    suffix: 'sus4',
    category: 'suspended',
    difficulty: 'Beginner',
    frets: [-1, 3, 3, 0, 1, 1],
    fingers: [0, 3, 4, 0, 1, 1],
    notes: [null, 'C', 'F', 'G', 'C', 'F'],
    baseFret: 1,
    description: 'Suspended 4th creating floating tension that naturally resolves back to C Major.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, B and High E strings',
      'Ring (3): 3rd fret, A string',
      'Pinky (4): 3rd fret, D string'
    ],
    transitionTips: 'Release pinky to resolve into C Major.',
    commonTransitions: ['c-major', 'g-major', 'f-major']
  },
  {
    id: 'c5',
    name: 'C Power Chord',
    shortName: 'C5',
    root: 'C',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [-1, 3, 5, 5, -1, -1],
    fingers: [0, 1, 3, 4, 0, 0],
    notes: [null, 'C', 'G', 'C', null, null],
    baseFret: 3,
    description: 'Punchy rock power chord rooted on the 3rd fret of the A string.',
    fingerPlacementGuide: [
      'Index (1): 3rd fret, A string',
      'Ring (3): 5th fret, D string',
      'Pinky (4): 5th fret, G string'
    ],
    transitionTips: 'Keep this 2/3 finger shape locked and slide up/down the fretboard.',
    commonTransitions: ['g5', 'f5', 'd5', 'a5']
  },

  // ==================== C# / Db CHORDS ====================
  {
    id: 'c-sharp-major',
    name: 'C# Major (D♭)',
    shortName: 'C#',
    root: 'C#',
    suffix: 'maj',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 4, 6, 6, 6, 4],
    fingers: [0, 1, 2, 3, 4, 1],
    notes: [null, 'C#', 'G#', 'C#', 'F', 'G#'],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 5, finger: 1 }],
    description: 'A-shape barre chord rooted at the 4th fret of the A string.',
    fingerPlacementGuide: [
      'Index (1): Barre 4th fret from strings 5 to 1',
      'Ring (3) or fingers 2, 3, 4: 6th fret on strings D, G, B'
    ],
    transitionTips: 'Slide up 1 fret from C Major barre.',
    commonTransitions: ['f-sharp-major', 'g-sharp-major', 'a-sharp-minor']
  },
  {
    id: 'c-sharp-minor',
    name: 'C# Minor (D♭m)',
    shortName: 'C#m',
    root: 'C#',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 4, 6, 6, 5, 4],
    fingers: [0, 1, 3, 4, 2, 1],
    notes: [null, 'C#', 'G#', 'C#', 'E', 'G#'],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 5, finger: 1 }],
    description: 'Iconic minor barre chord at fret 4. Crucial for songs in E Major, A Major, and B Major.',
    fingerPlacementGuide: [
      'Index (1): Barre 4th fret (string 5 to 1)',
      'Middle (2): 5th fret, B string',
      'Ring (3): 6th fret, D string',
      'Pinky (4): 6th fret, G string'
    ],
    transitionTips: 'Key relative minor of E Major.',
    commonTransitions: ['a-major', 'b-major', 'e-major', 'f-sharp-minor']
  },
  {
    id: 'c-sharp7',
    name: 'C# Dominant 7th',
    shortName: 'C#7',
    root: 'C#',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Intermediate',
    frets: [-1, 4, 6, 4, 6, 4],
    fingers: [0, 1, 3, 1, 4, 1],
    notes: [null, 'C#', 'G#', 'B', 'F', 'G#'],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 5, finger: 1 }],
    description: 'Dominant 7th barre chord rooted at 4th fret of A string.',
    fingerPlacementGuide: [
      'Index (1): Barre 4th fret',
      'Ring (3): 6th fret, D string',
      'Pinky (4): 6th fret, B string'
    ],
    transitionTips: 'Resolves strongly into F# Major or F# Minor.',
    commonTransitions: ['f-sharp-major', 'f-sharp-minor', 'b-major']
  },
  {
    id: 'c-sharp-maj7',
    name: 'C# Major 7th (D♭maj7)',
    shortName: 'C#maj7',
    root: 'C#',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Intermediate',
    frets: [-1, 4, 6, 5, 6, 4],
    fingers: [0, 1, 3, 2, 4, 1],
    notes: [null, 'C#', 'G#', 'C', 'F', 'G#'],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 5, finger: 1 }],
    description: 'Lush neo-soul and jazz major 7th chord.',
    fingerPlacementGuide: [
      'Index (1): Barre 4th fret',
      'Middle (2): 5th fret, G string',
      'Ring (3): 6th fret, D string',
      'Pinky (4): 6th fret, B string'
    ],
    transitionTips: 'Smooth voice leading into F#maj7.',
    commonTransitions: ['f-sharp-maj7', 'd-sharp-minor7', 'g-sharp7']
  },
  {
    id: 'c-sharp5',
    name: 'C# Power Chord',
    shortName: 'C#5',
    root: 'C#',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [-1, 4, 6, 6, -1, -1],
    fingers: [0, 1, 3, 4, 0, 0],
    notes: [null, 'C#', 'G#', 'C#', null, null],
    baseFret: 4,
    description: 'Heavy rock/grunge power chord at the 4th fret.',
    fingerPlacementGuide: [
      'Index (1): 4th fret, A string',
      'Ring (3): 6th fret, D string',
      'Pinky (4): 6th fret, G string'
    ],
    transitionTips: 'Common in Nirvana, Foo Fighters, and metal riffs.',
    commonTransitions: ['a5', 'b5', 'e5', 'f-sharp5']
  },

  // ==================== D CHORDS ====================
  {
    id: 'd-major',
    name: 'D Major',
    shortName: 'D',
    root: 'D',
    suffix: 'maj',
    category: 'open-major',
    difficulty: 'Beginner',
    frets: [-1, -1, 0, 2, 3, 2],
    fingers: [0, 0, 0, 1, 3, 2],
    notes: [null, null, 'D', 'A', 'D', 'F#'],
    baseFret: 1,
    description: 'Crisp triangular open chord. Strum across the top 4 strings with open D root.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, G string',
      'Middle (2): 2nd fret, High E string',
      'Ring (3): 3rd fret, B string'
    ],
    transitionTips: 'Anchor your ring finger on fret 3 when moving to G Major.',
    commonTransitions: ['g-major', 'a-major', 'c-major', 'd-minor', 'e-minor']
  },
  {
    id: 'd-minor',
    name: 'D Minor',
    shortName: 'Dm',
    root: 'D',
    suffix: 'm',
    category: 'open-minor',
    difficulty: 'Beginner',
    frets: [-1, -1, 0, 2, 3, 1],
    fingers: [0, 0, 0, 2, 3, 1],
    notes: [null, null, 'D', 'A', 'D', 'F'],
    baseFret: 1,
    description: 'Often called "the saddest chord" in music. Tender and expressive.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, High E string',
      'Middle (2): 2nd fret, G string',
      'Ring (3): 3rd fret, B string'
    ],
    transitionTips: 'Keep Ring finger anchored when switching to F Major or Dm7.',
    commonTransitions: ['a-minor', 'g-major', 'c-major', 'f-major', 'a7']
  },
  {
    id: 'd7',
    name: 'D Dominant 7th',
    shortName: 'D7',
    root: 'D',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Beginner',
    frets: [-1, -1, 0, 2, 1, 2],
    fingers: [0, 0, 0, 2, 1, 3],
    notes: [null, null, 'D', 'A', 'C', 'F#'],
    baseFret: 1,
    description: 'Inverted triangle shape. The dominant 7th of G Major.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, B string',
      'Middle (2): 2nd fret, G string',
      'Ring (3): 2nd fret, High E string'
    ],
    transitionTips: 'Resolves effortlessly straight into G Major.',
    commonTransitions: ['g-major', 'c-major', 'a7', 'e-minor']
  },
  {
    id: 'd-maj7',
    name: 'D Major 7th',
    shortName: 'Dmaj7',
    root: 'D',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Beginner',
    frets: [-1, -1, 0, 2, 2, 2],
    fingers: [0, 0, 0, 1, 1, 1],
    notes: [null, null, 'D', 'A', 'C#', 'F#'],
    baseFret: 1,
    description: 'Smooth and dreamy. Barre the top 3 strings at the 2nd fret with one finger.',
    fingerPlacementGuide: [
      'Index (1): Mini-barre across strings 3, 2, and 1 on the 2nd fret'
    ],
    transitionTips: 'Slide finger up 2 frets to create Emaj7.',
    commonTransitions: ['g-maj7', 'e-minor7', 'a7', 'b-minor']
  },
  {
    id: 'd-minor7',
    name: 'D Minor 7th',
    shortName: 'Dm7',
    root: 'D',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Beginner',
    frets: [-1, -1, 0, 2, 1, 1],
    fingers: [0, 0, 0, 2, 1, 1],
    notes: [null, null, 'D', 'A', 'C', 'F'],
    baseFret: 1,
    description: 'The classic ii chord in C Major jazz and bossa nova progressions.',
    fingerPlacementGuide: [
      'Index (1): 1st fret flat across both B and High E strings',
      'Middle (2): 2nd fret, G string'
    ],
    transitionTips: 'Move directly into G7 and Cmaj7 for the famous ii-V-I jazz cadence.',
    commonTransitions: ['g7', 'c-major', 'c-maj7', 'a-minor7']
  },
  {
    id: 'd-sus4',
    name: 'D Suspended 4th',
    shortName: 'Dsus4',
    root: 'D',
    suffix: 'sus4',
    category: 'suspended',
    difficulty: 'Beginner',
    frets: [-1, -1, 0, 2, 3, 3],
    fingers: [0, 0, 0, 1, 2, 3],
    notes: [null, null, 'D', 'A', 'D', 'G'],
    baseFret: 1,
    description: 'Pop-rock staple. Add pinky to the 3rd fret of the high E string on a D chord.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, G string',
      'Ring (3): 3rd fret, B string',
      'Pinky (4): 3rd fret, High E string'
    ],
    transitionTips: 'Alternate between Dsus4, D Major, and Dsus2 for classic Pink Floyd / Tom Petty strumming.',
    commonTransitions: ['d-major', 'd-sus2', 'g-major', 'a-major']
  },
  {
    id: 'd-sus2',
    name: 'D Suspended 2nd',
    shortName: 'Dsus2',
    root: 'D',
    suffix: 'sus2',
    category: 'suspended',
    difficulty: 'Beginner',
    frets: [-1, -1, 0, 2, 3, 0],
    fingers: [0, 0, 0, 1, 3, 0],
    notes: [null, null, 'D', 'A', 'D', 'E'],
    baseFret: 1,
    description: 'Open, airy, and shimmering acoustic voicing.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, G string',
      'Ring (3): 3rd fret, B string',
      'High E string rings open!'
    ],
    transitionTips: 'Lift middle finger off D Major to create Dsus2.',
    commonTransitions: ['d-major', 'd-sus4', 'a-major', 'g-major']
  },
  {
    id: 'd5',
    name: 'D Power Chord',
    shortName: 'D5',
    root: 'D',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [-1, -1, 0, 2, 3, -1],
    fingers: [0, 0, 0, 1, 3, 0],
    notes: [null, null, 'D', 'A', 'D', null],
    baseFret: 1,
    description: 'Open D string power chord. Crisp and punchy.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, G string',
      'Ring (3): 3rd fret, B string',
      'Open D string (4th string)'
    ],
    transitionTips: 'Pairs naturally with A5 and G5.',
    commonTransitions: ['a5', 'g5', 'c5', 'e5']
  },

  // ==================== D# / Eb CHORDS ====================
  {
    id: 'd-sharp-major',
    name: 'D# Major (E♭)',
    shortName: 'D#',
    root: 'D#',
    suffix: 'maj',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 6, 8, 8, 8, 6],
    fingers: [0, 1, 2, 3, 4, 1],
    notes: [null, 'D#', 'A#', 'D#', 'G', 'A#'],
    baseFret: 6,
    barres: [{ fret: 6, fromString: 1, toString: 5, finger: 1 }],
    description: 'A-shape barre at 6th fret. Warm and majestic.',
    fingerPlacementGuide: [
      'Index (1): Barre 6th fret from string 5 to 1',
      'Ring (3) or fingers 2, 3, 4: 8th fret on strings D, G, B'
    ],
    transitionTips: 'Common in horn arrangements and soul music.',
    commonTransitions: ['g-sharp-major', 'a-sharp-major', 'c-minor']
  },
  {
    id: 'd-sharp-minor',
    name: 'D# Minor (E♭m)',
    shortName: 'D#m',
    root: 'D#',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 6, 8, 8, 7, 6],
    fingers: [0, 1, 3, 4, 2, 1],
    notes: [null, 'D#', 'A#', 'D#', 'F#', 'A#'],
    baseFret: 6,
    barres: [{ fret: 6, fromString: 1, toString: 5, finger: 1 }],
    description: 'Minor barre chord at the 6th fret of the A string.',
    fingerPlacementGuide: [
      'Index (1): Barre 6th fret',
      'Middle (2): 7th fret, B string',
      'Ring (3): 8th fret, D string',
      'Pinky (4): 8th fret, G string'
    ],
    transitionTips: 'Crucial for songs in B Major and F# Major.',
    commonTransitions: ['g-sharp-minor', 'a-sharp7', 'b-major']
  },
  {
    id: 'd-sharp7',
    name: 'D# Dominant 7th (E♭7)',
    shortName: 'D#7',
    root: 'D#',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Intermediate',
    frets: [-1, 6, 8, 6, 8, 6],
    fingers: [0, 1, 3, 1, 4, 1],
    notes: [null, 'D#', 'A#', 'C#', 'G', 'A#'],
    baseFret: 6,
    barres: [{ fret: 6, fromString: 1, toString: 5, finger: 1 }],
    description: 'Soulful dominant 7th barre chord.',
    fingerPlacementGuide: [
      'Index (1): Barre 6th fret',
      'Ring (3): 8th fret, D string',
      'Pinky (4): 8th fret, B string'
    ],
    transitionTips: 'Resolves cleanly into G# Major / A♭ Major.',
    commonTransitions: ['g-sharp-major', 'c-minor7']
  },
  {
    id: 'd-sharp-maj7',
    name: 'D# Major 7th (E♭maj7)',
    shortName: 'D#maj7',
    root: 'D#',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Intermediate',
    frets: [-1, 6, 8, 7, 8, 6],
    fingers: [0, 1, 3, 2, 4, 1],
    notes: [null, 'D#', 'A#', 'D', 'G', 'A#'],
    baseFret: 6,
    barres: [{ fret: 6, fromString: 1, toString: 5, finger: 1 }],
    description: 'Warm jazz & R&B chord.',
    fingerPlacementGuide: [
      'Index (1): Barre 6th fret',
      'Middle (2): 7th fret, G string',
      'Ring (3): 8th fret, D string',
      'Pinky (4): 8th fret, B string'
    ],
    transitionTips: 'Smooth voice leading.',
    commonTransitions: ['g-sharp-maj7', 'f-minor7', 'a-sharp7']
  },
  {
    id: 'd-sharp5',
    name: 'D# Power Chord',
    shortName: 'D#5',
    root: 'D#',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [-1, 6, 8, 8, -1, -1],
    fingers: [0, 1, 3, 4, 0, 0],
    notes: [null, 'D#', 'A#', 'D#', null, null],
    baseFret: 6,
    description: 'Heavy power chord at 6th fret.',
    fingerPlacementGuide: [
      'Index (1): 6th fret, A string',
      'Ring (3): 8th fret, D string',
      'Pinky (4): 8th fret, G string'
    ],
    transitionTips: 'Slide up 1 fret from D5 barre.',
    commonTransitions: ['a-sharp5', 'c5', 'g-sharp5']
  },

  // ==================== E CHORDS ====================
  {
    id: 'e-major',
    name: 'E Major',
    shortName: 'E',
    root: 'E',
    suffix: 'maj',
    category: 'open-major',
    difficulty: 'Beginner',
    frets: [0, 2, 2, 1, 0, 0],
    fingers: [0, 2, 3, 1, 0, 0],
    notes: ['E', 'B', 'E', 'G#', 'B', 'E'],
    baseFret: 1,
    description: 'Commanding and resonant with deep bottom end from two open E strings.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, G string',
      'Middle (2): 2nd fret, A string',
      'Ring (3): 2nd fret, D string',
      'Strum all 6 strings!'
    ],
    transitionTips: 'Lift your index finger to instantly convert to E Minor!',
    commonTransitions: ['a-major', 'b7', 'e-minor', 'a-minor', 'd-major']
  },
  {
    id: 'e-minor',
    name: 'E Minor',
    shortName: 'Em',
    root: 'E',
    suffix: 'm',
    category: 'open-minor',
    difficulty: 'Beginner',
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
    notes: ['E', 'B', 'E', 'G', 'B', 'E'],
    baseFret: 1,
    description: 'The easiest 2-finger chord on guitar. Rich, dark, and universally loved.',
    fingerPlacementGuide: [
      'Middle (2): 2nd fret, A string',
      'Ring (3): 2nd fret, D string',
      'All other 4 strings ring completely open!'
    ],
    transitionTips: 'Shift this two-finger block down one string set to play Am.',
    commonTransitions: ['g-major', 'c-major', 'd-major', 'a-minor', 'b7']
  },
  {
    id: 'e7',
    name: 'E Dominant 7th',
    shortName: 'E7',
    root: 'E',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Beginner',
    frets: [0, 2, 0, 1, 0, 0],
    fingers: [0, 2, 0, 1, 0, 0],
    notes: ['E', 'B', 'D', 'G#', 'B', 'E'],
    baseFret: 1,
    description: 'The king of blues chords. Simple 2-finger shape that powers classic blues shuffles.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, G string',
      'Middle (2): 2nd fret, A string'
    ],
    transitionTips: 'Lead chord for 12-bar blues in E.',
    commonTransitions: ['a7', 'b7', 'a-major', 'a-minor']
  },
  {
    id: 'e-maj7',
    name: 'E Major 7th',
    shortName: 'Emaj7',
    root: 'E',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Beginner',
    frets: [0, 2, 1, 1, 0, 0],
    fingers: [0, 3, 1, 2, 0, 0],
    notes: ['E', 'B', 'D#', 'G#', 'B', 'E'],
    baseFret: 1,
    description: 'Dreamy, ethereal open chord with rich major 7th shimmer.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, D string',
      'Middle (2): 1st fret, G string',
      'Ring (3): 2nd fret, A string'
    ],
    transitionTips: 'Move to Amaj7 for smooth indie/jazz loops.',
    commonTransitions: ['a-maj7', 'c-sharp-minor', 'f-sharp-minor7']
  },
  {
    id: 'e-minor7',
    name: 'E Minor 7th',
    shortName: 'Em7',
    root: 'E',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Beginner',
    frets: [0, 2, 2, 0, 3, 3],
    fingers: [0, 1, 2, 0, 3, 4],
    notes: ['E', 'B', 'E', 'G', 'D', 'G'],
    baseFret: 1,
    description: 'The Wonderwall chord. 4-finger open voicing that anchors perfectly with G and Cadd9.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, A string',
      'Middle (2): 2nd fret, D string',
      'Ring (3): 3rd fret, B string',
      'Pinky (4): 3rd fret, High E string'
    ],
    transitionTips: 'Keep fingers 3 and 4 glued to the 3rd fret when moving to G, Cadd9, and Dsus4.',
    commonTransitions: ['g-major', 'c-add9', 'd-sus4', 'a-sus4']
  },
  {
    id: 'e-sus4',
    name: 'E Suspended 4th',
    shortName: 'Esus4',
    root: 'E',
    suffix: 'sus4',
    category: 'suspended',
    difficulty: 'Beginner',
    frets: [0, 2, 2, 2, 0, 0],
    fingers: [0, 2, 3, 4, 0, 0],
    notes: ['E', 'B', 'E', 'A', 'B', 'E'],
    baseFret: 1,
    description: 'Tense, suspended harmonic cloud that resolves cleanly into E Major.',
    fingerPlacementGuide: [
      'Middle (2): 2nd fret, A string',
      'Ring (3): 2nd fret, D string',
      'Pinky (4): 2nd fret, G string'
    ],
    transitionTips: 'Release pinky to finger 1 on fret 1 for instant E Major resolution.',
    commonTransitions: ['e-major', 'a-major', 'b7']
  },
  {
    id: 'e5',
    name: 'E Power Chord',
    shortName: 'E5',
    root: 'E',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [0, 2, 2, -1, -1, -1],
    fingers: [0, 1, 2, 0, 0, 0],
    notes: ['E', 'B', 'E', null, null, null],
    baseFret: 1,
    description: 'The heavyweight of rock and metal. Massive root and fifth resonance on the bottom strings.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, A string',
      'Ring (3) or Middle (2): 2nd fret, D string',
      'Open Low E string'
    ],
    transitionTips: 'Palm mute with picking hand for punchy crunch.',
    commonTransitions: ['a5', 'd5', 'g5', 'c5']
  },

  // ==================== F CHORDS ====================
  {
    id: 'f-major',
    name: 'F Major',
    shortName: 'F',
    root: 'F',
    suffix: 'maj',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
    notes: ['F', 'C', 'F', 'A', 'C', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 6, finger: 1 }],
    description: 'The legendary beginner rite of passage. Full 6-string barre chord on the 1st fret.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at the 1st fret',
      'Middle (2): 2nd fret, G string',
      'Ring (3): 3rd fret, A string',
      'Pinky (4): 3rd fret, D string'
    ],
    transitionTips: 'Roll index finger slightly onto its bony side for clean string contact.',
    commonTransitions: ['c-major', 'g-major', 'a-minor', 'd-minor']
  },
  {
    id: 'f-maj7',
    name: 'F Major 7th',
    shortName: 'Fmaj7',
    root: 'F',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Beginner',
    frets: [-1, -1, 3, 2, 1, 0],
    fingers: [0, 0, 3, 2, 1, 0],
    notes: [null, null, 'F', 'A', 'C', 'E'],
    baseFret: 1,
    description: 'The beginner-friendly alternative to the full F barre chord. Beautiful open shimmer.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, B string',
      'Middle (2): 2nd fret, G string',
      'Ring (3): 3rd fret, D string',
      'High E string rings open!'
    ],
    transitionTips: 'Move ring finger up one string to switch smoothly to C Major.',
    commonTransitions: ['c-major', 'a-minor', 'g-major', 'e-minor']
  },
  {
    id: 'f-minor',
    name: 'F Minor',
    shortName: 'Fm',
    root: 'F',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [1, 3, 3, 1, 1, 1],
    fingers: [1, 3, 4, 1, 1, 1],
    notes: ['F', 'C', 'F', 'G#', 'C', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 6, finger: 1 }],
    description: 'E-minor shape barre chord at fret 1. Dark and melancholy.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at fret 1',
      'Ring (3): 3rd fret, A string',
      'Pinky (4): 3rd fret, D string'
    ],
    transitionTips: 'Common dramatic minor iv resolution in C Major.',
    commonTransitions: ['c-major', 'b-flat-major', 'c7']
  },
  {
    id: 'f7',
    name: 'F Dominant 7th',
    shortName: 'F7',
    root: 'F',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Intermediate',
    frets: [1, 3, 1, 2, 1, 1],
    fingers: [1, 3, 1, 2, 1, 1],
    notes: ['F', 'C', 'D#', 'A', 'C', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 6, finger: 1 }],
    description: 'Dominant 7th barre at fret 1.',
    fingerPlacementGuide: [
      'Index (1): Barre fret 1',
      'Middle (2): 2nd fret, G string',
      'Ring (3): 3rd fret, A string'
    ],
    transitionTips: 'Resolves strongly to B♭ / A# Major.',
    commonTransitions: ['a-sharp-major', 'c7', 'g-minor']
  },
  {
    id: 'f-minor7',
    name: 'F Minor 7th',
    shortName: 'Fm7',
    root: 'F',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Intermediate',
    frets: [1, 3, 1, 1, 1, 1],
    fingers: [1, 3, 1, 1, 1, 1],
    notes: ['F', 'C', 'D#', 'G#', 'C', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 6, finger: 1 }],
    description: 'Jazzy minor 7th barre chord.',
    fingerPlacementGuide: [
      'Index (1): Barre fret 1 across all 6 strings',
      'Ring (3): 3rd fret, A string'
    ],
    transitionTips: 'Smooth jazzy voice leading.',
    commonTransitions: ['a-sharp7', 'd-sharp-maj7', 'c-minor7']
  },
  {
    id: 'f5',
    name: 'F Power Chord',
    shortName: 'F5',
    root: 'F',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [1, 3, 3, -1, -1, -1],
    fingers: [1, 3, 4, 0, 0, 0],
    notes: ['F', 'C', 'F', null, null, null],
    baseFret: 1,
    description: 'Heavy punk/rock power chord at the 1st fret.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, Low E string',
      'Ring (3): 3rd fret, A string',
      'Pinky (4): 3rd fret, D string'
    ],
    transitionTips: 'Slide up 2 frets for G5, 4 frets for A5.',
    commonTransitions: ['c5', 'g5', 'a-sharp5', 'd5']
  },

  // ==================== F# / Gb CHORDS ====================
  {
    id: 'f-sharp-major',
    name: 'F# Major (G♭)',
    shortName: 'F#',
    root: 'F#',
    suffix: 'maj',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [2, 4, 4, 3, 2, 2],
    fingers: [1, 3, 4, 2, 1, 1],
    notes: ['F#', 'C#', 'F#', 'A#', 'C#', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 6, finger: 1 }],
    description: 'Full E-shape barre chord on the 2nd fret.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at fret 2',
      'Middle (2): 3rd fret, G string',
      'Ring (3): 4th fret, A string',
      'Pinky (4): 4th fret, D string'
    ],
    transitionTips: 'Slide up from F Major.',
    commonTransitions: ['b-major', 'c-sharp-major', 'd-sharp-minor']
  },
  {
    id: 'f-sharp-minor',
    name: 'F# Minor (G♭m)',
    shortName: 'F#m',
    root: 'F#',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [2, 4, 4, 2, 2, 2],
    fingers: [1, 3, 4, 1, 1, 1],
    notes: ['F#', 'C#', 'F#', 'A', 'C#', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 6, finger: 1 }],
    description: 'The key relative minor chord of A Major. Deep and melancholy.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at fret 2',
      'Ring (3): 4th fret, A string',
      'Pinky (4): 4th fret, D string'
    ],
    transitionTips: 'Essential for playing in A Major and D Major.',
    commonTransitions: ['a-major', 'd-major', 'e-major', 'b-minor']
  },
  {
    id: 'f-sharp7',
    name: 'F# Dominant 7th',
    shortName: 'F#7',
    root: 'F#',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Intermediate',
    frets: [2, 4, 2, 3, 2, 2],
    fingers: [1, 3, 1, 2, 1, 1],
    notes: ['F#', 'C#', 'E', 'A#', 'C#', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 6, finger: 1 }],
    description: 'Dominant 7th barre chord at fret 2. Resolves into B Major or B Minor.',
    fingerPlacementGuide: [
      'Index (1): Barre fret 2',
      'Middle (2): 3rd fret, G string',
      'Ring (3): 4th fret, A string'
    ],
    transitionTips: 'Lead into Bm or B Major.',
    commonTransitions: ['b-minor', 'b-major', 'e-minor']
  },
  {
    id: 'f-sharp-maj7',
    name: 'F# Major 7th (G♭maj7)',
    shortName: 'F#maj7',
    root: 'F#',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Intermediate',
    frets: [2, 4, 3, 3, 2, 2],
    fingers: [1, 4, 2, 3, 1, 1],
    notes: ['F#', 'C#', 'F', 'A#', 'C#', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 6, finger: 1 }],
    description: 'Sophisticated major 7th chord at 2nd fret.',
    fingerPlacementGuide: [
      'Index (1): Barre fret 2',
      'Middle (2): 3rd fret, D string',
      'Ring (3): 3rd fret, G string',
      'Pinky (4): 4th fret, A string'
    ],
    transitionTips: 'Lush jazz and pop ballad voicing.',
    commonTransitions: ['b-maj7', 'g-sharp-minor7', 'c-sharp7']
  },
  {
    id: 'f-sharp-minor7',
    name: 'F# Minor 7th',
    shortName: 'F#m7',
    root: 'F#',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Intermediate',
    frets: [2, 4, 2, 2, 2, 2],
    fingers: [1, 3, 1, 1, 1, 1],
    notes: ['F#', 'C#', 'E', 'A', 'C#', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 6, finger: 1 }],
    description: 'Smooth minor 7th chord at 2nd fret.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at fret 2',
      'Ring (3): 4th fret, A string'
    ],
    transitionTips: 'Very easy 2-finger barre shape.',
    commonTransitions: ['b7', 'e-maj7', 'a-major']
  },
  {
    id: 'f-sharp5',
    name: 'F# Power Chord',
    shortName: 'F#5',
    root: 'F#',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [2, 4, 4, -1, -1, -1],
    fingers: [1, 3, 4, 0, 0, 0],
    notes: ['F#', 'C#', 'F#', null, null, null],
    baseFret: 2,
    description: 'Heavy rock power chord at the 2nd fret.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, Low E string',
      'Ring (3): 4th fret, A string',
      'Pinky (4): 4th fret, D string'
    ],
    transitionTips: 'Common in metal, grunge, and hard rock.',
    commonTransitions: ['a5', 'b5', 'e5', 'd5']
  },

  // ==================== G CHORDS ====================
  {
    id: 'g-major',
    name: 'G Major',
    shortName: 'G',
    root: 'G',
    suffix: 'maj',
    category: 'open-major',
    difficulty: 'Beginner',
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
    notes: ['G', 'B', 'D', 'G', 'B', 'G'],
    baseFret: 1,
    description: 'The king of acoustic guitar chords. Resonant, full-bodied sound utilizing all 6 strings.',
    fingerPlacementGuide: [
      'Middle (2): 3rd fret, Low E string',
      'Index (1): 2nd fret, A string',
      'Ring (3): 3rd fret, High E string',
      'Strum all 6 strings cleanly.'
    ],
    transitionTips: 'Hop fingers 1 and 2 down one string set to switch rapidly to C Major.',
    commonTransitions: ['c-major', 'd-major', 'e-minor', 'a-minor', 'c-add9']
  },
  {
    id: 'g-minor',
    name: 'G Minor',
    shortName: 'Gm',
    root: 'G',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [3, 5, 5, 3, 3, 3],
    fingers: [1, 3, 4, 1, 1, 1],
    notes: ['G', 'D', 'G', 'A#', 'D', 'G'],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 1, toString: 6, finger: 1 }],
    description: 'E-minor shape barre chord at the 3rd fret. Rich and brooding.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at fret 3',
      'Ring (3): 5th fret, A string',
      'Pinky (4): 5th fret, D string'
    ],
    transitionTips: 'Slide up 2 frets from F Minor.',
    commonTransitions: ['c-minor', 'd7', 'a-sharp-major', 'f-major']
  },
  {
    id: 'g7',
    name: 'G Dominant 7th',
    shortName: 'G7',
    root: 'G',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Beginner',
    frets: [3, 2, 0, 0, 0, 1],
    fingers: [3, 2, 0, 0, 0, 1],
    notes: ['G', 'B', 'D', 'G', 'B', 'F'],
    baseFret: 1,
    description: 'Open dominant 7th chord. Creates classic tension resolving into C Major.',
    fingerPlacementGuide: [
      'Ring (3): 3rd fret, Low E string',
      'Middle (2): 2nd fret, A string',
      'Index (1): 1st fret, High E string'
    ],
    transitionTips: 'Resolves strongly into C Major.',
    commonTransitions: ['c-major', 'c-maj7', 'a-minor', 'e-minor']
  },
  {
    id: 'g-maj7',
    name: 'G Major 7th',
    shortName: 'Gmaj7',
    root: 'G',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Beginner',
    frets: [3, 2, 0, 0, 0, 2],
    fingers: [2, 1, 0, 0, 0, 3],
    notes: ['G', 'B', 'D', 'G', 'B', 'F#'],
    baseFret: 1,
    description: 'Sweet and shimmering open chord.',
    fingerPlacementGuide: [
      'Middle (2): 3rd fret, Low E string',
      'Index (1): 2nd fret, A string',
      'Ring (3): 2nd fret, High E string'
    ],
    transitionTips: 'Move to Cmaj7 for classic bossa nova / soft pop progressions.',
    commonTransitions: ['c-maj7', 'e-minor7', 'a-minor7', 'd7']
  },
  {
    id: 'g-minor7',
    name: 'G Minor 7th',
    shortName: 'Gm7',
    root: 'G',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Intermediate',
    frets: [3, 5, 3, 3, 3, 3],
    fingers: [1, 3, 1, 1, 1, 1],
    notes: ['G', 'D', 'F', 'A#', 'D', 'G'],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 1, toString: 6, finger: 1 }],
    description: 'Jazzy minor 7th barre chord at fret 3.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at fret 3',
      'Ring (3): 5th fret, A string'
    ],
    transitionTips: 'Common in funk, jazz, and soul.',
    commonTransitions: ['c7', 'f-maj7', 'd-minor7']
  },
  {
    id: 'g-sus4',
    name: 'G Suspended 4th',
    shortName: 'Gsus4',
    root: 'G',
    suffix: 'sus4',
    category: 'suspended',
    difficulty: 'Beginner',
    frets: [3, 2, 0, 0, 1, 3],
    fingers: [3, 2, 0, 0, 1, 4],
    notes: ['G', 'B', 'D', 'G', 'C', 'G'],
    baseFret: 1,
    description: 'Suspended 4th on G resolving into G Major.',
    fingerPlacementGuide: [
      'Ring (3): 3rd fret, Low E string',
      'Middle (2): 2nd fret, A string',
      'Index (1): 1st fret, B string',
      'Pinky (4): 3rd fret, High E string'
    ],
    transitionTips: 'Lift index finger to resolve into G Major.',
    commonTransitions: ['g-major', 'c-major', 'd-major']
  },
  {
    id: 'g5',
    name: 'G Power Chord',
    shortName: 'G5',
    root: 'G',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [3, 5, 5, -1, -1, -1],
    fingers: [1, 3, 4, 0, 0, 0],
    notes: ['G', 'D', 'G', null, null, null],
    baseFret: 3,
    description: 'Heavy power chord at 3rd fret of Low E string.',
    fingerPlacementGuide: [
      'Index (1): 3rd fret, Low E string',
      'Ring (3): 5th fret, A string',
      'Pinky (4): 5th fret, D string'
    ],
    transitionTips: 'Classic rock foundation.',
    commonTransitions: ['c5', 'd5', 'e5', 'a5']
  },

  // ==================== G# / Ab CHORDS ====================
  {
    id: 'g-sharp-major',
    name: 'G# Major (A♭)',
    shortName: 'G#',
    root: 'G#',
    suffix: 'maj',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [4, 6, 6, 5, 4, 4],
    fingers: [1, 3, 4, 2, 1, 1],
    notes: ['G#', 'D#', 'G#', 'C', 'D#', 'G#'],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 6, finger: 1 }],
    description: 'Full E-shape barre chord at 4th fret.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at fret 4',
      'Middle (2): 5th fret, G string',
      'Ring (3): 6th fret, A string',
      'Pinky (4): 6th fret, D string'
    ],
    transitionTips: 'Slide up 1 fret from G Major barre.',
    commonTransitions: ['c-sharp-major', 'd-sharp-major', 'f-minor']
  },
  {
    id: 'g-sharp-minor',
    name: 'G# Minor (A♭m)',
    shortName: 'G#m',
    root: 'G#',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [4, 6, 6, 4, 4, 4],
    fingers: [1, 3, 4, 1, 1, 1],
    notes: ['G#', 'D#', 'G#', 'B', 'D#', 'G#'],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 6, finger: 1 }],
    description: 'Relative minor of B Major. Rich and dramatic.',
    fingerPlacementGuide: [
      'Index (1): Barre all 6 strings at fret 4',
      'Ring (3): 6th fret, A string',
      'Pinky (4): 6th fret, D string'
    ],
    transitionTips: 'Key chord in songs written in B Major and E Major.',
    commonTransitions: ['b-major', 'e-major', 'c-sharp-minor']
  },
  {
    id: 'g-sharp7',
    name: 'G# Dominant 7th (A♭7)',
    shortName: 'G#7',
    root: 'G#',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Intermediate',
    frets: [4, 6, 4, 5, 4, 4],
    fingers: [1, 3, 1, 2, 1, 1],
    notes: ['G#', 'D#', 'F#', 'C', 'D#', 'G#'],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 6, finger: 1 }],
    description: 'Dominant 7th barre chord at fret 4. Resolves to C# / D♭.',
    fingerPlacementGuide: [
      'Index (1): Barre fret 4',
      'Middle (2): 5th fret, G string',
      'Ring (3): 6th fret, A string'
    ],
    transitionTips: 'Strong pull into C# Major or C# Minor.',
    commonTransitions: ['c-sharp-major', 'c-sharp-minor']
  },
  {
    id: 'g-sharp-maj7',
    name: 'G# Major 7th (A♭maj7)',
    shortName: 'G#maj7',
    root: 'G#',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Intermediate',
    frets: [4, 6, 5, 5, 4, 4],
    fingers: [1, 4, 2, 3, 1, 1],
    notes: ['G#', 'D#', 'G', 'C', 'D#', 'G#'],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 6, finger: 1 }],
    description: 'Lush major 7th barre chord at fret 4.',
    fingerPlacementGuide: [
      'Index (1): Barre fret 4',
      'Middle (2): 5th fret, D string',
      'Ring (3): 5th fret, G string',
      'Pinky (4): 6th fret, A string'
    ],
    transitionTips: 'Smooth jazzy voice leading.',
    commonTransitions: ['c-sharp-maj7', 'd-sharp7']
  },
  {
    id: 'g-sharp5',
    name: 'G# Power Chord',
    shortName: 'G#5',
    root: 'G#',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [4, 6, 6, -1, -1, -1],
    fingers: [1, 3, 4, 0, 0, 0],
    notes: ['G#', 'D#', 'G#', null, null, null],
    baseFret: 4,
    description: 'Heavy power chord at 4th fret.',
    fingerPlacementGuide: [
      'Index (1): 4th fret, Low E string',
      'Ring (3): 6th fret, A string',
      'Pinky (4): 6th fret, D string'
    ],
    transitionTips: 'Common in alternative rock and metal.',
    commonTransitions: ['c-sharp5', 'd-sharp5', 'e5']
  },

  // ==================== A CHORDS ====================
  {
    id: 'a-major',
    name: 'A Major',
    shortName: 'A',
    root: 'A',
    suffix: 'maj',
    category: 'open-major',
    difficulty: 'Beginner',
    frets: [-1, 0, 2, 2, 2, 0],
    fingers: [0, 0, 1, 2, 3, 0],
    notes: [null, 'A', 'E', 'A', 'C#', 'E'],
    baseFret: 1,
    description: 'Crisp, energetic open chord. Three fingers squeeze into the 2nd fret across D, G, B strings.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, D string',
      'Middle (2): 2nd fret, G string',
      'Ring (3): 2nd fret, B string',
      'Play strings 5 through 1.'
    ],
    transitionTips: 'Slide ring finger along the 2nd string to switch to D Major.',
    commonTransitions: ['d-major', 'e-major', 'f-sharp-minor', 'a-minor']
  },
  {
    id: 'a-minor',
    name: 'A Minor',
    shortName: 'Am',
    root: 'A',
    suffix: 'm',
    category: 'open-minor',
    difficulty: 'Beginner',
    frets: [-1, 0, 2, 2, 1, 0],
    fingers: [0, 0, 2, 3, 1, 0],
    notes: [null, 'A', 'E', 'A', 'C', 'E'],
    baseFret: 1,
    description: 'Warm, poetic, and melancholic. Same shape as E Major shifted down one string.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, B string',
      'Middle (2): 2nd fret, D string',
      'Ring (3): 2nd fret, G string'
    ],
    transitionTips: 'Move only your Ring finger to switch easily between Am and C Major.',
    commonTransitions: ['c-major', 'f-major', 'g-major', 'e-minor', 'd-minor']
  },
  {
    id: 'a7',
    name: 'A Dominant 7th',
    shortName: 'A7',
    root: 'A',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Beginner',
    frets: [-1, 0, 2, 0, 2, 0],
    fingers: [0, 0, 2, 0, 3, 0],
    notes: [null, 'A', 'E', 'G', 'C#', 'E'],
    baseFret: 1,
    description: 'Simple 2-finger open blues chord with open G note ringing through.',
    fingerPlacementGuide: [
      'Middle (2): 2nd fret, D string',
      'Ring (3): 2nd fret, B string',
      'Strings 5, 3, and 1 ring open!'
    ],
    transitionTips: 'Dominant 7th that resolves into D Major.',
    commonTransitions: ['d-major', 'e7', 'd7', 'a-major']
  },
  {
    id: 'a-maj7',
    name: 'A Major 7th',
    shortName: 'Amaj7',
    root: 'A',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Beginner',
    frets: [-1, 0, 2, 1, 2, 0],
    fingers: [0, 0, 2, 1, 3, 0],
    notes: [null, 'A', 'E', 'G#', 'C#', 'E'],
    baseFret: 1,
    description: 'Lush, warm, and romantic open major 7th chord.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, G string',
      'Middle (2): 2nd fret, D string',
      'Ring (3): 2nd fret, B string'
    ],
    transitionTips: 'Great for acoustic ballads and soft rock.',
    commonTransitions: ['d-maj7', 'e-major', 'f-sharp-minor7']
  },
  {
    id: 'a-minor7',
    name: 'A Minor 7th',
    shortName: 'Am7',
    root: 'A',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Beginner',
    frets: [-1, 0, 2, 0, 1, 0],
    fingers: [0, 0, 2, 0, 1, 0],
    notes: [null, 'A', 'E', 'G', 'C', 'E'],
    baseFret: 1,
    description: 'Simple 2-finger chord with rich jazzy resonance.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, B string',
      'Middle (2): 2nd fret, D string',
      'Open G (3rd) and High E (1st) strings'
    ],
    transitionTips: 'Lift ring finger off Am to instantly create Am7.',
    commonTransitions: ['d7', 'g-maj7', 'c-major', 'e-minor7']
  },
  {
    id: 'a-sus4',
    name: 'A Suspended 4th',
    shortName: 'Asus4',
    root: 'A',
    suffix: 'sus4',
    category: 'suspended',
    difficulty: 'Beginner',
    frets: [-1, 0, 2, 2, 3, 0],
    fingers: [0, 0, 1, 2, 4, 0],
    notes: [null, 'A', 'E', 'A', 'D', 'E'],
    baseFret: 1,
    description: 'Suspended 4th adding tension to A Major.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, D string',
      'Middle (2): 2nd fret, G string',
      'Pinky (4): 3rd fret, B string'
    ],
    transitionTips: 'Release pinky to finger 3 on fret 2 for A Major resolution.',
    commonTransitions: ['a-major', 'a-sus2', 'd-major', 'e-major']
  },
  {
    id: 'a-sus2',
    name: 'A Suspended 2nd',
    shortName: 'Asus2',
    root: 'A',
    suffix: 'sus2',
    category: 'suspended',
    difficulty: 'Beginner',
    frets: [-1, 0, 2, 2, 0, 0],
    fingers: [0, 0, 1, 2, 0, 0],
    notes: [null, 'A', 'E', 'A', 'B', 'E'],
    baseFret: 1,
    description: 'Shimmering open chord with open B string.',
    fingerPlacementGuide: [
      'Middle (2): 2nd fret, D string',
      'Ring (3): 2nd fret, G string',
      'B and High E strings ring open'
    ],
    transitionTips: 'Alternate Asus2 and A Major for classic rock/acoustic loops.',
    commonTransitions: ['a-major', 'd-major', 'e-minor']
  },
  {
    id: 'a5',
    name: 'A Power Chord',
    shortName: 'A5',
    root: 'A',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [-1, 0, 2, 2, -1, -1],
    fingers: [0, 0, 1, 2, 0, 0],
    notes: [null, 'A', 'E', 'A', null, null],
    baseFret: 1,
    description: 'Open A string power chord. Pure punchy rock sound.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, D string',
      'Ring (3) or Middle (2): 2nd fret, G string',
      'Open A string'
    ],
    transitionTips: 'Move between E5, A5, and D5 for classic rock riffs.',
    commonTransitions: ['e5', 'd5', 'g5']
  },

  // ==================== A# / Bb CHORDS ====================
  {
    id: 'a-sharp-major',
    name: 'A# Major (B♭)',
    shortName: 'A#',
    root: 'A#',
    suffix: 'maj',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 1, 3, 3, 3, 1],
    fingers: [0, 1, 2, 3, 4, 1],
    notes: [null, 'A#', 'F', 'A#', 'D', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 5, finger: 1 }],
    description: 'A-shape barre chord at the 1st fret of the A string.',
    fingerPlacementGuide: [
      'Index (1): Barre 1st fret (strings 5 to 1)',
      'Ring (3) or fingers 2, 3, 4: 3rd fret on strings D, G, B'
    ],
    transitionTips: 'Slide up 1 fret to B Major.',
    commonTransitions: ['f-major', 'd-sharp-major', 'c-minor', 'g-minor']
  },
  {
    id: 'a-sharp-minor',
    name: 'A# Minor (B♭m)',
    shortName: 'A#m',
    root: 'A#',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 1, 3, 3, 2, 1],
    fingers: [0, 1, 3, 4, 2, 1],
    notes: [null, 'A#', 'F', 'A#', 'C#', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 5, finger: 1 }],
    description: 'Minor barre chord at the 1st fret of the A string. Dark and soulful.',
    fingerPlacementGuide: [
      'Index (1): Barre 1st fret from string 5 to 1',
      'Middle (2): 2nd fret, B string',
      'Ring (3): 3rd fret, D string',
      'Pinky (4): 3rd fret, G string'
    ],
    transitionTips: 'Slide up 1 fret to Bm.',
    commonTransitions: ['f-sharp-major', 'c-sharp-major', 'd-sharp-minor']
  },
  {
    id: 'a-sharp7',
    name: 'A# Dominant 7th (B♭7)',
    shortName: 'A#7',
    root: 'A#',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Intermediate',
    frets: [-1, 1, 3, 1, 3, 1],
    fingers: [0, 1, 3, 1, 4, 1],
    notes: [null, 'A#', 'F', 'G#', 'D', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 5, finger: 1 }],
    description: 'Dominant 7th barre chord at 1st fret. Resolves to D# / E♭.',
    fingerPlacementGuide: [
      'Index (1): Barre 1st fret',
      'Ring (3): 3rd fret, D string',
      'Pinky (4): 3rd fret, B string'
    ],
    transitionTips: 'Dominant chord of E♭ / D# Major.',
    commonTransitions: ['d-sharp-major', 'f-minor7']
  },
  {
    id: 'a-sharp-maj7',
    name: 'A# Major 7th (B♭maj7)',
    shortName: 'A#maj7',
    root: 'A#',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Intermediate',
    frets: [-1, 1, 3, 2, 3, 1],
    fingers: [0, 1, 3, 2, 4, 1],
    notes: [null, 'A#', 'F', 'A', 'D', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 5, finger: 1 }],
    description: 'Lush neo-soul and jazz chord.',
    fingerPlacementGuide: [
      'Index (1): Barre 1st fret',
      'Middle (2): 2nd fret, G string',
      'Ring (3): 3rd fret, D string',
      'Pinky (4): 3rd fret, B string'
    ],
    transitionTips: 'Smooth voice leading.',
    commonTransitions: ['d-sharp-maj7', 'c-minor7', 'f7']
  },
  {
    id: 'a-sharp-minor7',
    name: 'A# Minor 7th (B♭m7)',
    shortName: 'A#m7',
    root: 'A#',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Intermediate',
    frets: [-1, 1, 3, 1, 2, 1],
    fingers: [0, 1, 3, 1, 2, 1],
    notes: [null, 'A#', 'F', 'G#', 'C#', 'F'],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 1, toString: 5, finger: 1 }],
    description: 'Smooth minor 7th barre at 1st fret of A string.',
    fingerPlacementGuide: [
      'Index (1): Barre 1st fret',
      'Middle (2): 2nd fret, B string',
      'Ring (3): 3rd fret, D string'
    ],
    transitionTips: 'Common jazz/R&B minor 7th.',
    commonTransitions: ['d-sharp7', 'g-sharp-maj7']
  },
  {
    id: 'a-sharp5',
    name: 'A# Power Chord (B♭5)',
    shortName: 'A#5',
    root: 'A#',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [-1, 1, 3, 3, -1, -1],
    fingers: [0, 1, 3, 4, 0, 0],
    notes: [null, 'A#', 'F', 'A#', null, null],
    baseFret: 1,
    description: 'Punchy power chord at the 1st fret of the A string.',
    fingerPlacementGuide: [
      'Index (1): 1st fret, A string',
      'Ring (3): 3rd fret, D string',
      'Pinky (4): 3rd fret, G string'
    ],
    transitionTips: 'Slide up to C5, D5.',
    commonTransitions: ['f5', 'c5', 'd-sharp5']
  },

  // ==================== B CHORDS ====================
  {
    id: 'b-major',
    name: 'B Major',
    shortName: 'B',
    root: 'B',
    suffix: 'maj',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 2, 4, 4, 4, 2],
    fingers: [0, 1, 2, 3, 4, 1],
    notes: [null, 'B', 'F#', 'B', 'D#', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 5, finger: 1 }],
    description: 'A-shape barre chord at the 2nd fret of the A string.',
    fingerPlacementGuide: [
      'Index (1): Barre 2nd fret from strings 5 to 1',
      'Ring (3) or fingers 2, 3, 4: 4th fret on strings D, G, B'
    ],
    transitionTips: 'Slide down 1 fret to B♭ or up 1 fret to C Major barre.',
    commonTransitions: ['e-major', 'f-sharp-major', 'g-sharp-minor', 'c-sharp-minor']
  },
  {
    id: 'b-minor',
    name: 'B Minor',
    shortName: 'Bm',
    root: 'B',
    suffix: 'm',
    category: 'barre',
    difficulty: 'Intermediate',
    frets: [-1, 2, 4, 4, 3, 2],
    fingers: [0, 1, 3, 4, 2, 1],
    notes: [null, 'B', 'F#', 'B', 'D', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 5, finger: 1 }],
    description: 'One of the most important barre chords in acoustic music. Relative minor of D Major.',
    fingerPlacementGuide: [
      'Index (1): Barre 2nd fret (strings 5 to 1)',
      'Middle (2): 3rd fret, B string',
      'Ring (3): 4th fret, D string',
      'Pinky (4): 4th fret, G string'
    ],
    transitionTips: 'Slide up one fret to Cm or down to Am open shape.',
    commonTransitions: ['d-major', 'g-major', 'a-major', 'e-minor', 'f-sharp7']
  },
  {
    id: 'b7',
    name: 'B Dominant 7th',
    shortName: 'B7',
    root: 'B',
    suffix: '7',
    category: 'dominant-7th',
    difficulty: 'Beginner',
    frets: [-1, 2, 1, 2, 0, 2],
    fingers: [0, 2, 1, 3, 0, 4],
    notes: [null, 'B', 'D#', 'A', 'B', 'F#'],
    baseFret: 1,
    description: 'Rich open 7th chord. Essential dominant resolution chord for E Major and E Minor.',
    fingerPlacementGuide: [
      'Middle (2): 2nd fret, A string',
      'Index (1): 1st fret, D string',
      'Ring (3): 2nd fret, G string',
      'Pinky (4): 2nd fret, High E string',
      'B string rings open!'
    ],
    transitionTips: 'Switch smoothly into E Major or E Minor.',
    commonTransitions: ['e-minor', 'e-major', 'a-minor', 'c-major']
  },
  {
    id: 'b-maj7',
    name: 'B Major 7th',
    shortName: 'Bmaj7',
    root: 'B',
    suffix: 'maj7',
    category: 'major-7th',
    difficulty: 'Intermediate',
    frets: [-1, 2, 4, 3, 4, 2],
    fingers: [0, 1, 3, 2, 4, 1],
    notes: [null, 'B', 'F#', 'A#', 'D#', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 5, finger: 1 }],
    description: 'Lush major 7th barre chord at the 2nd fret.',
    fingerPlacementGuide: [
      'Index (1): Barre 2nd fret',
      'Middle (2): 3rd fret, G string',
      'Ring (3): 4th fret, D string',
      'Pinky (4): 4th fret, B string'
    ],
    transitionTips: 'Smooth voice leading into Emaj7.',
    commonTransitions: ['e-maj7', 'g-sharp-minor7', 'c-sharp-minor7']
  },
  {
    id: 'b-minor7',
    name: 'B Minor 7th',
    shortName: 'Bm7',
    root: 'B',
    suffix: 'm7',
    category: 'minor-7th',
    difficulty: 'Intermediate',
    frets: [-1, 2, 4, 2, 3, 2],
    fingers: [0, 1, 3, 1, 2, 1],
    notes: [null, 'B', 'F#', 'A', 'D', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 5, finger: 1 }],
    description: 'Easy-to-play minor 7th barre at 2nd fret.',
    fingerPlacementGuide: [
      'Index (1): Barre 2nd fret from string 5 to 1',
      'Middle (2): 3rd fret, B string',
      'Ring (3): 4th fret, D string'
    ],
    transitionTips: 'Smooth neo-soul and jazz chord.',
    commonTransitions: ['e7', 'a-maj7', 'f-sharp-minor7']
  },
  {
    id: 'b-sus4',
    name: 'B Suspended 4th',
    shortName: 'Bsus4',
    root: 'B',
    suffix: 'sus4',
    category: 'suspended',
    difficulty: 'Intermediate',
    frets: [-1, 2, 4, 4, 5, 2],
    fingers: [0, 1, 2, 3, 4, 1],
    notes: [null, 'B', 'F#', 'B', 'E', 'F#'],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 5, finger: 1 }],
    description: 'Suspended 4th at 2nd fret.',
    fingerPlacementGuide: [
      'Index (1): Barre 2nd fret',
      'Middle (2): 4th fret, D string',
      'Ring (3): 4th fret, G string',
      'Pinky (4): 5th fret, B string'
    ],
    transitionTips: 'Release pinky to fret 4 to resolve to B Major.',
    commonTransitions: ['b-major', 'e-major']
  },
  {
    id: 'b5',
    name: 'B Power Chord',
    shortName: 'B5',
    root: 'B',
    suffix: '5',
    category: 'power-chords',
    difficulty: 'Beginner',
    frets: [-1, 2, 4, 4, -1, -1],
    fingers: [0, 1, 3, 4, 0, 0],
    notes: [null, 'B', 'F#', 'B', null, null],
    baseFret: 2,
    description: 'Punchy rock power chord at the 2nd fret of the A string.',
    fingerPlacementGuide: [
      'Index (1): 2nd fret, A string',
      'Ring (3): 4th fret, D string',
      'Pinky (4): 4th fret, G string'
    ],
    transitionTips: 'Slide up to C5, D5, E5.',
    commonTransitions: ['e5', 'a5', 'g5', 'f-sharp5']
  }
];

export const CHORD_CATEGORIES = [
  { id: 'all', label: 'All Chords' },
  { id: 'open-major', label: 'Open Major' },
  { id: 'open-minor', label: 'Open Minor' },
  { id: 'dominant-7th', label: 'Dominant 7th' },
  { id: 'major-7th', label: 'Major 7th' },
  { id: 'minor-7th', label: 'Minor 7th' },
  { id: 'suspended', label: 'Suspended & Add' },
  { id: 'barre', label: 'Barre Chords' },
  { id: 'power-chords', label: 'Power Chords (5th)' },
] as const;

export const ROOT_NOTES = [
  'All',
  'A',
  'A#',
  'B',
  'C',
  'C#',
  'D',
  'D#',
  'E',
  'F',
  'F#',
  'G',
  'G#'
] as const;

export const TUNING_PRESETS = [
  {
    id: 'standard',
    name: 'Standard Tuning (E A D G B E)',
    description: 'The standard 6-string guitar tuning used in 95% of music.',
    strings: [
      { stringNumber: 6, noteName: 'E2', pitch: 'E', octave: 2, frequency: 82.41 },
      { stringNumber: 5, noteName: 'A2', pitch: 'A', octave: 2, frequency: 110.00 },
      { stringNumber: 4, noteName: 'D3', pitch: 'D', octave: 3, frequency: 146.83 },
      { stringNumber: 3, noteName: 'G3', pitch: 'G', octave: 3, frequency: 196.00 },
      { stringNumber: 2, noteName: 'B3', pitch: 'B', octave: 3, frequency: 246.94 },
      { stringNumber: 1, noteName: 'E4', pitch: 'E', octave: 4, frequency: 329.63 },
    ]
  },
  {
    id: 'drop-d',
    name: 'Drop D (D A D G B E)',
    description: 'Drop low 6th string down 1 step to D for heavy bass riffs.',
    strings: [
      { stringNumber: 6, noteName: 'D2', pitch: 'D', octave: 2, frequency: 73.42 },
      { stringNumber: 5, noteName: 'A2', pitch: 'A', octave: 2, frequency: 110.00 },
      { stringNumber: 4, noteName: 'D3', pitch: 'D', octave: 3, frequency: 146.83 },
      { stringNumber: 3, noteName: 'G3', pitch: 'G', octave: 3, frequency: 196.00 },
      { stringNumber: 2, noteName: 'B3', pitch: 'B', octave: 3, frequency: 246.94 },
      { stringNumber: 1, noteName: 'E4', pitch: 'E', octave: 4, frequency: 329.63 },
    ]
  },
  {
    id: 'half-step-down',
    name: 'Half Step Down (Eb Ab Db Gb Bb Eb)',
    description: 'Hendrix, SRV, Nirvana, and Guns N Roses warm blues tuning.',
    strings: [
      { stringNumber: 6, noteName: 'Eb2', pitch: 'Eb', octave: 2, frequency: 77.78 },
      { stringNumber: 5, noteName: 'Ab2', pitch: 'Ab', octave: 2, frequency: 103.83 },
      { stringNumber: 4, noteName: 'Db3', pitch: 'Db', octave: 3, frequency: 138.59 },
      { stringNumber: 3, noteName: 'Gb3', pitch: 'Gb', octave: 3, frequency: 185.00 },
      { stringNumber: 2, noteName: 'Bb3', pitch: 'Bb', octave: 3, frequency: 233.08 },
      { stringNumber: 1, noteName: 'Eb4', pitch: 'Eb', octave: 4, frequency: 311.13 },
    ]
  },
  {
    id: 'dadgad',
    name: 'DADGAD (Celtic / Folk)',
    description: 'Modal tuning with mystical open drone resonance for acoustic fingerstyle.',
    strings: [
      { stringNumber: 6, noteName: 'D2', pitch: 'D', octave: 2, frequency: 73.42 },
      { stringNumber: 5, noteName: 'A2', pitch: 'A', octave: 2, frequency: 110.00 },
      { stringNumber: 4, noteName: 'D3', pitch: 'D', octave: 3, frequency: 146.83 },
      { stringNumber: 3, noteName: 'G3', pitch: 'G', octave: 3, frequency: 196.00 },
      { stringNumber: 2, noteName: 'A3', pitch: 'A', octave: 3, frequency: 220.00 },
      { stringNumber: 1, noteName: 'D4', pitch: 'D', octave: 4, frequency: 293.66 },
    ]
  }
];
