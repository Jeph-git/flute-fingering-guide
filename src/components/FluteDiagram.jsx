function FluteDiagram({ fingering, isPlaying }) {
  if (!fingering) return null;

  const { fingers } = fingering;

  const isPressed = (key) => fingers.includes(key);

  const keys = [
    { id: 'L1', y: 70, label: 'L1', finger: 'Index' },
    { id: 'L2', y: 105, label: 'L2', finger: 'Middle' },
    { id: 'L3', y: 140, label: 'L3', finger: 'Ring' },
    { id: 'L4', y: 175, label: 'L4', finger: 'Pinky' },
    { id: 'LHThumb', y: 210, label: 'TH', finger: 'Thumb' },
    { id: 'R1', y: 245, label: 'R1', finger: 'Index' },
    { id: 'R2', y: 280, label: 'R2', finger: 'Middle' },
    { id: 'R3', y: 315, label: 'R3', finger: 'Ring' },
    { id: 'R4', y: 350, label: 'R4', finger: 'Pinky' },
    { id: 'D#', y: 400, label: 'D#', finger: 'Pinky' },
  ];

  return (
    <div className="bg-slate-800/60 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl shadow-purple-500/10">
      <svg viewBox="0 0 120 440" className="w-full h-auto max-w-[100px] mx-auto">
        <defs>
          <linearGradient id="fluteMetalV" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="20%" stopColor="#e2e8f0" />
            <stop offset="40%" stopColor="#f8fafc" />
            <stop offset="60%" stopColor="#cbd5e1" />
            <stop offset="80%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          
          <linearGradient id="keyCapV" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>

          <linearGradient id="keyPressedV" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#0891b2" />
          </linearGradient>

          <filter id="glowV" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feFlood floodColor="#22d3ee" floodOpacity="0.9"/>
            <feComposite in2="blur" operator="in"/>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <filter id="keyShadowV" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="1" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Head joint cap */}
        <ellipse cx="60" cy="25" rx="25" ry="18" fill="url(#fluteMetalV)" stroke="#475569" strokeWidth="1"/>
        
        {/* Main tube */}
        <rect x="25" y="20" width="70" height="390" rx="6" fill="url(#fluteMetalV)" stroke="#475569" strokeWidth="1"/>

        {/* Embouchure hole */}
        <ellipse cx="60" cy="30" rx="12" ry="8" fill="#1e293b" stroke="#475569" strokeWidth="1"/>
        <ellipse cx="60" cy="30" rx="8" ry="5" fill="#0f172a"/>

        {/* Keys - stacked vertically */}
        {keys.map((key) => (
          <g key={key.id}>
            <circle
              cx="60"
              cy={key.y}
              r="10"
              fill={isPressed(key.id) ? "url(#keyPressedV)" : "url(#keyCapV)"}
              stroke={isPressed(key.id) ? "#06b6d4" : "#64748b"}
              strokeWidth="1.5"
              filter={isPressed(key.id) ? "url(#glowV)" : "url(#keyShadowV)"}
            />
            <text
              x="85"
              y={key.y + 3}
              textAnchor="start"
              className="text-[7px] font-bold fill-slate-300"
            >
              {key.label}
            </text>
          </g>
        ))}

        {/* Foot joint */}
        <ellipse cx="60" cy="420" rx="25" ry="15" fill="url(#fluteMetalV)" stroke="#475569" strokeWidth="1"/>

      {/* Section labels */}
      <text x="60" y="12" textAnchor="middle" className="fill-violet-400 text-[6px] font-bold">🎺 HEAD</text>
      <text x="60" y="432" textAnchor="middle" className="fill-cyan-400 text-[6px] font-bold">👣 FOOT</text>

      {isPlaying && (
        <g>
          <circle cx="60" cy="50" r="20" fill="#22d3ee" opacity="0.3">
            <animate attributeName="r" values="20;25;20" dur="0.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.3;0.1;0.3" dur="0.5s" repeatCount="indefinite"/>
          </circle>
          <text x="60" y="55" textAnchor="middle" className="fill-cyan-400 text-[8px] font-bold">🔊</text>
        </g>
      )}
    </svg>

      <div className="flex justify-center gap-4 mt-2 pt-2 border-t border-white/10">
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="w-3 h-3 rounded-full bg-cyan-400 border border-cyan-300 shadow shadow-cyan-400/50"></span>
          <span>Press</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span className="w-3 h-3 rounded-full bg-slate-300 border border-slate-400"></span>
          <span>Open</span>
        </div>
      </div>
    </div>
  );
}

export default FluteDiagram;
