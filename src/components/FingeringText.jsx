function FingeringText({ fingering, isPlaying }) {
  if (!fingering) return null;

  const { name, octave, register, description, tips } = fingering;

  const fingerDetails = fingering.fingers.map((f) => {
    const descriptions = {
      L1: '👆 Left Index',
      L2: '👆 Left Middle',
      L3: '💍 Left Ring',
      L4: '🔔 Left Pinky (G# key)',
      R1: '👆 Right Index',
      R2: '👆 Right Middle',
      R3: '💍 Right Ring',
      R4: '🔔 Right Pinky',
      LHThumb: '👍 Left Thumb (Bb key)',
      'D#': '🔔 D# Trill Key (right pinky)',
    };
    return descriptions[f] || f;
  });

  const getRegisterEmoji = (reg) => {
    const emojis = {
      'Low': '🌡️',
      'Middle': '🌤️',
      'High': '🔥',
      'Altissimo': '⚡',
    };
    return emojis[reg] || '🎵';
  };

  return (
    <div className="bg-slate-800/60 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl shadow-fuchsia-500/10">
      <div className="flex items-center gap-4 mb-6 pb-4 border-b border-white/10">
        <span className="text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
          {name}<sub className="text-3xl">{octave}</sub>
        </span>
        <div className="flex flex-col gap-2">
          <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-medium flex items-center gap-2">
            {getRegisterEmoji(register)} {register}
          </span>
          {isPlaying && (
            <span className="px-4 py-1 rounded-full bg-cyan-600 text-white text-xs font-medium flex items-center gap-1 animate-pulse">
              🔊 Playing
            </span>
          )}
        </div>
      </div>

      <div className="mb-5">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
          <span>🎹</span> Fingering
        </h3>
        <p className="text-xl font-semibold text-white">{description}</p>
      </div>

      <div className="mb-5">
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
          <span>🖐️</span> Fingers to Press
        </h3>
        {fingerDetails.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {fingerDetails.map((detail, index) => (
              <li key={index} className="px-3 py-2 bg-slate-700/60 rounded-lg text-sm text-slate-200 border border-white/5">
                {detail}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500 italic flex items-center gap-2">
            <span>🌬️</span> All fingers up (open) - no keys pressed
          </p>
        )}
      </div>

      <div>
        <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-2">
          <span>💡</span> Pro Tips
        </h3>
        <p className="text-slate-300 leading-relaxed bg-slate-700/30 rounded-xl p-4 border border-white/5">
          ✨ {tips}
        </p>
      </div>
    </div>
  );
}

export default FingeringText;
