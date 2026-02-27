import { useState } from 'react';
import { getFingering } from './data/fingerings';
import NoteSelector from './components/NoteSelector';
import FluteDiagram from './components/FluteDiagram';
import FingeringText from './components/FingeringText';

function App() {
  const [selectedNote, setSelectedNote] = useState('C');
  const [selectedOctave, setSelectedOctave] = useState(4);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentFingering = getFingering(selectedNote, selectedOctave);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-slate-200 flex flex-col">
      <header className="relative overflow-hidden bg-gradient-to-r from-violet-600 via-fuchsia-600 to-violet-600 py-8 px-4 text-center">
        <div className="absolute inset-0 bg-black/20">
          <div className="absolute top-0 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10">
          <div className="text-4xl mb-2">🎵</div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            Flute Fingering Guide
          </h1>
          <p className="text-violet-100 text-lg">Pick a note, find your grip ✨</p>
        </div>
      </header>

      <main className="flex-1 px-4 py-8 max-w-4xl mx-auto w-full">
        <NoteSelector
          selectedNote={selectedNote}
          selectedOctave={selectedOctave}
          onNoteChange={setSelectedNote}
          onOctaveChange={setSelectedOctave}
          onPlayingChange={setIsPlaying}
        />

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <FluteDiagram fingering={currentFingering} isPlaying={isPlaying} />
          <FingeringText fingering={currentFingering} isPlaying={isPlaying} />
        </div>

        {!currentFingering && (
          <div className="text-center py-12 text-slate-400">
            <div className="text-4xl mb-4">🎶</div>
            <p className="text-lg">Fingering not available for this note.</p>
            <p className="text-slate-500">Try selecting C4-D7 range</p>
          </div>
        )}
      </main>

      <footer className="bg-slate-900/50 backdrop-blur-sm border-t border-white/10 py-4 text-center">
        <p className="text-slate-500 text-sm">🎼 Standard Boehm System Flute • Made with ❤️</p>
      </footer>
    </div>
  );
}

export default App;
