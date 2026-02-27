export const fingerings = {
  // LOW REGISTER (C4 - B4)
  C4: {
    name: 'C',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4'],
    description: 'All fingers down',
    tips: 'All keys closed - lowest note on flute'
  },
  'C#4': {
    name: 'C#',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4', 'D#'],
    description: 'All keys + D#',
    tips: 'All keys pressed'
  },
  D4: {
    name: 'D',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1', 'R2', 'R3'],
    description: 'Left: Thumb+1,2,3 | Right: 1,2,3',
    tips: 'All except right pinky'
  },
  'D#4': {
    name: 'D#',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1', 'R2', 'R3', 'D#'],
    description: 'Left: Thumb+1,2,3 | Right: 1,2,3 + D#',
    tips: 'Right pinky on D# key'
  },
  E4: {
    name: 'E',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1'],
    description: 'Left: Thumb+1,2,3 | Right: 1',
    tips: 'Left thumb and first 3 fingers, right index'
  },
  F4: {
    name: 'F',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1', 'L2', 'L3'],
    description: 'Left: Thumb+1,2,3 | Right: none',
    tips: 'Left hand only, all 3 fingers down'
  },
  'F#4': {
    name: 'F#',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1', 'L2'],
    description: 'Left: Thumb+1,2 | Right: none',
    tips: 'Left thumb + first 2 fingers only'
  },
  G4: {
    name: 'G',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1'],
    description: 'Left: Thumb+Index only',
    tips: 'Only left thumb and index finger down'
  },
  'G#4': {
    name: 'G#',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L1', 'L4'],
    description: 'Left: Thumb+1,4',
    tips: 'Left thumb, index, and pinky'
  },
  A4: {
    name: 'A',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb'],
    description: 'Left thumb only',
    tips: 'Only left thumb pressed'
  },
  'A#4': {
    name: 'A#',
    octave: 4,
    register: 'Low',
    fingers: ['LHThumb', 'L4'],
    description: 'Left: Thumb+4',
    tips: 'Left thumb and pinky (G# key)'
  },
  B4: {
    name: 'B',
    octave: 4,
    register: 'Low',
    fingers: [],
    description: 'All fingers up (open)',
    tips: 'Open note - no keys pressed!'
  },

  // MIDDLE REGISTER (C5 - B5)
  C5: {
    name: 'C',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4'],
    description: 'All fingers down',
    tips: 'All keys closed - same as low C with different embouchure'
  },
  'C#5': {
    name: 'C#',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4', 'D#'],
    description: 'All keys + D#',
    tips: 'All keys pressed'
  },
  D5: {
    name: 'D',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1', 'R2', 'R3'],
    description: 'Left: Thumb+1,2,3 | Right: 1,2,3',
    tips: 'All except right pinky'
  },
  'D#5': {
    name: 'D#',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1', 'R2', 'R3', 'D#'],
    description: 'Left: Thumb+1,2,3 | Right: 1,2,3 + D#',
    tips: 'Right pinky on D# key'
  },
  E5: {
    name: 'E',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1'],
    description: 'Left: Thumb+1,2,3 | Right: 1',
    tips: 'Left hand 4 fingers, right index'
  },
  F5: {
    name: 'F',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1', 'L2', 'L3'],
    description: 'Left: Thumb+1,2,3 | Right: none',
    tips: 'Left hand only'
  },
  'F#5': {
    name: 'F#',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1', 'L2'],
    description: 'Left: Thumb+1,2',
    tips: 'Left thumb + first 2 fingers'
  },
  G5: {
    name: 'G',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1'],
    description: 'Left: Thumb+Index',
    tips: 'Only left thumb and index'
  },
  'G#5': {
    name: 'G#',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L1', 'L4'],
    description: 'Left: Thumb+1,4',
    tips: 'Left thumb, index, and pinky'
  },
  A5: {
    name: 'A',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb'],
    description: 'Left thumb only',
    tips: 'Open tone - only thumb pressed'
  },
  'A#5': {
    name: 'A#',
    octave: 5,
    register: 'Middle',
    fingers: ['LHThumb', 'L4'],
    description: 'Left: Thumb+4',
    tips: 'Left thumb and pinky'
  },
  B5: {
    name: 'B',
    octave: 5,
    register: 'Middle',
    fingers: [],
    description: 'All fingers up (open)',
    tips: 'Open note - no keys pressed!'
  },

  // HIGH REGISTER (C6 - B6)
  C6: {
    name: 'C',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4'],
    description: 'All fingers down',
    tips: 'All keys closed - tighter embouchure needed'
  },
  'C#6': {
    name: 'C#',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4', 'D#'],
    description: 'All keys + D#',
    tips: 'All keys pressed'
  },
  D6: {
    name: 'D',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1', 'R2', 'R3'],
    description: 'Left: Thumb+1,2,3 | Right: 1,2,3',
    tips: 'Tighter lip opening'
  },
  'D#6': {
    name: 'D#',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1', 'R2', 'R3', 'D#'],
    description: 'Left: Thumb+1,2,3 | Right: 1,2,3 + D#',
    tips: 'Use D# key'
  },
  E6: {
    name: 'E',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1'],
    description: 'Left: Thumb+1,2,3 | Right: 1',
    tips: 'Higher position requires faster air'
  },
  F6: {
    name: 'F',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1', 'L2', 'L3'],
    description: 'Left: Thumb+1,2,3 | Right: none',
    tips: 'Left hand only - very fast air needed'
  },
  'F#6': {
    name: 'F#',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1', 'L2'],
    description: 'Left: Thumb+1,2',
    tips: 'Very high - extreme technique required'
  },
  G6: {
    name: 'G',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1'],
    description: 'Left: Thumb+Index',
    tips: 'Requires very tight embouchure'
  },
  'G#6': {
    name: 'G#',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L1', 'L4'],
    description: 'Left: Thumb+1,4',
    tips: 'Use G# key'
  },
  A6: {
    name: 'A',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb'],
    description: 'Left thumb only',
    tips: 'High A - requires altissimo technique'
  },
  'A#6': {
    name: 'A#',
    octave: 6,
    register: 'High',
    fingers: ['LHThumb', 'L4'],
    description: 'Left: Thumb+4',
    tips: 'Requires altissimo fingering'
  },
  B6: {
    name: 'B',
    octave: 6,
    register: 'High',
    fingers: [],
    description: 'All fingers up (open)',
    tips: 'Altissimo B - open note'
  },

  // EXTENDED HIGH REGISTER (C7+)
  C7: {
    name: 'C',
    octave: 7,
    register: 'Altissimo',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4'],
    description: 'All fingers down',
    tips: 'Altissimo C - requires specialized technique'
  },
  'C#7': {
    name: 'C#',
    octave: 7,
    register: 'Altissimo',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4', 'D#'],
    description: 'All keys + D#',
    tips: 'Altissimo C#'
  },
  D7: {
    name: 'D',
    octave: 7,
    register: 'Altissimo',
    fingers: ['LHThumb', 'L1', 'L2', 'L3', 'R1', 'R2', 'R3'],
    description: 'Left: Thumb+1,2,3 | Right: 1,2,3',
    tips: 'Altissimo D'
  },
};

export const noteNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const octaves = [4, 5, 6, 7];
export const registerGroups = [
  { name: 'Low Register', range: 'C4 - B4', octaves: [4] },
  { name: 'Middle Register', range: 'C5 - B5', octaves: [5] },
  { name: 'High Register', range: 'C6 - B6', octaves: [6] },
  { name: 'Altissimo', range: 'C7+', octaves: [7] },
];

export const getFingering = (note, octave) => {
  const key = `${note}${octave}`;
  return fingerings[key] || null;
};
