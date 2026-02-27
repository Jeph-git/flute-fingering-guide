let audioContext = null;
let oscillator = null;
let gainNode = null;

const NOTE_FREQUENCIES = {
  'C': 261.63,
  'C#': 277.18,
  'D': 293.66,
  'D#': 311.13,
  'E': 329.63,
  'F': 349.23,
  'F#': 369.99,
  'G': 392.00,
  'G#': 415.30,
  'A': 440.00,
  'A#': 466.16,
  'B': 493.88,
};

const OCTAVE_MULTIPLIERS = {
  3: 0.5,
  4: 1,
  5: 2,
  6: 4,
  7: 8,
};

function getFrequency(note, octave) {
  const baseFreq = NOTE_FREQUENCIES[note] || 440;
  const multiplier = OCTAVE_MULTIPLIERS[octave] || 1;
  return baseFreq * multiplier;
}

function initAudio() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
}

export function startTone(note, octave) {
  initAudio();
  
  if (oscillator) {
    stopTone();
  }

  const frequency = getFrequency(note, octave);
  
  oscillator = audioContext.createOscillator();
  gainNode = audioContext.createGain();
  
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.start();
}

export function stopTone() {
  if (oscillator) {
    oscillator.stop();
    oscillator.disconnect();
    oscillator = null;
  }
  if (gainNode) {
    gainNode.disconnect();
    gainNode = null;
  }
}
