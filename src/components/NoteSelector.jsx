import { noteNames, octaves } from '../data/fingerings';
import { startTone, stopTone } from '../utils/audioPlayer';

function NoteSelector({ selectedNote, selectedOctave, onNoteChange, onOctaveChange, onPlayingChange }) {
  const handleMouseDown = () => {
    if (onPlayingChange) onPlayingChange(true);
    startTone(selectedNote, selectedOctave);
  };

  const handleMouseUp = () => {
    stopTone();
    if (onPlayingChange) onPlayingChange(false);
  };

  const handleMouseLeave = () => {
    stopTone();
    if (onPlayingChange) onPlayingChange(false);
  };

  return (
    <div className="flex flex-wrap justify-center items-end gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor="note-select" className="text-slate-400 text-sm font-medium flex items-center gap-2">
          <span>🎹</span> Note
        </label>
        <select
          id="note-select"
          value={selectedNote}
          onChange={(e) => onNoteChange(e.target.value)}
          className="px-5 py-3 text-lg bg-slate-800/80 border-2 border-violet-500/50 rounded-xl text-white cursor-pointer transition-all duration-300 hover:border-violet-400 hover:bg-slate-700/80 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-400 min-w-[120px] shadow-lg shadow-violet-500/10"
        >
          {noteNames.map((note) => (
            <option key={note} value={note} className="bg-slate-800">
              {note}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="octave-select" className="text-slate-400 text-sm font-medium flex items-center gap-2">
          <span>🔢</span> Octave
        </label>
        <select
          id="octave-select"
          value={selectedOctave}
          onChange={(e) => onOctaveChange(Number(e.target.value))}
          className="px-5 py-3 text-lg bg-slate-800/80 border-2 border-fuchsia-500/50 rounded-xl text-white cursor-pointer transition-all duration-300 hover:border-fuchsia-400 hover:bg-slate-700/80 focus:outline-none focus:ring-2 focus:ring-fuchsia-500/50 focus:border-fuchsia-400 min-w-[120px] shadow-lg shadow-fuchsia-500/10"
        >
          {octaves.map((octave) => (
            <option key={octave} value={octave} className="bg-slate-800">
              {octave}
            </option>
          ))}
        </select>
      </div>

      <button
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        onContextMenu={(e) => e.preventDefault()}
        className="px-6 py-3 text-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/30 active:scale-95 select-none"
      >
        🔊 Play
      </button>
    </div>
  );
}

export default NoteSelector;
