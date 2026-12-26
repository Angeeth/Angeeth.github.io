import React from 'react';

export default function ProjectSchematic({ type = 'ecommerce', branchId = 'BR-01', compact = false }) {
  const heightClass = compact ? 'h-28' : 'h-44 sm:h-52';

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden border border-[#5a412a] bg-[#14100d]`}
      aria-hidden="true"
    >
      {/* Blueprint grid */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,166,35,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.16) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Corner reticles */}
      <span className="absolute left-2 top-2 font-mono-tva text-[10px] tracking-widest text-[#f5a623]/85">
        {branchId}
      </span>

      <svg
        viewBox="0 0 360 150"
        className="relative z-10 h-full w-full p-4"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {type === 'ecommerce' && (
          <>
            <rect x="20" y="34" width="96" height="84" rx="4" stroke="#f5a623" strokeWidth="1.8" fill="rgba(245,166,35,0.08)" />
            <rect x="32" y="48" width="72" height="10" rx="2" fill="#d9621a" fillOpacity="0.6" />
            <rect x="32" y="66" width="52" height="7" rx="2" fill="#efe5cc" fillOpacity="0.45" />
            <rect x="32" y="80" width="66" height="7" rx="2" fill="#efe5cc" fillOpacity="0.3" />
            <rect x="32" y="96" width="38" height="12" rx="2" stroke="#72c47a" strokeWidth="1.5" />
            <path d="M116 76H148" stroke="#f5a623" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="148" y="38" width="84" height="76" rx="4" stroke="#d9621a" strokeWidth="1.8" fill="rgba(217,98,26,0.08)" />
            <text x="190" y="64" textAnchor="middle" fill="#f5a623" fontSize="9" fontFamily="monospace">FASTAPI</text>
            <text x="190" y="80" textAnchor="middle" fill="#efe5cc" fontSize="8" fontFamily="monospace">ML MODELS</text>
            <text x="190" y="96" textAnchor="middle" fill="#72c47a" fontSize="7.5" fontFamily="monospace">FRAUD / REC</text>
            <path d="M232 76H260" stroke="#f5a623" strokeWidth="1.8" strokeDasharray="4 3" />
            <circle cx="300" cy="76" r="34" stroke="#72c47a" strokeWidth="1.8" fill="rgba(114,196,122,0.07)" />
            <path d="M282 88L294 74L304 82L320 60" stroke="#f5a623" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="300" y="124" textAnchor="middle" fill="#b7a48a" fontSize="7.5" fontFamily="monospace">ANALYTICS</text>
          </>
        )}

        {type === 'movie' && (
          <>
            <rect x="32" y="34" width="60" height="84" rx="4" stroke="#d9621a" strokeWidth="1.8" fill="rgba(217,98,26,0.1)" />
            <rect x="108" y="26" width="68" height="100" rx="4" stroke="#f5a623" strokeWidth="2.2" fill="rgba(245,166,35,0.12)" />
            <polygon points="134,62 134,90 156,76" fill="#f5a623" />
            <rect x="192" y="34" width="60" height="84" rx="4" stroke="#d9621a" strokeWidth="1.8" fill="rgba(217,98,26,0.1)" />
            <path d="M258 76H282" stroke="#f5a623" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="282" y="42" width="56" height="68" rx="4" stroke="#72c47a" strokeWidth="1.8" fill="rgba(114,196,122,0.08)" />
            <text x="310" y="70" textAnchor="middle" fill="#efe5cc" fontSize="8" fontFamily="monospace">COSINE</text>
            <text x="310" y="84" textAnchor="middle" fill="#72c47a" fontSize="7.5" fontFamily="monospace">TMDB API</text>
            <text x="142" y="139" textAnchor="middle" fill="#b7a48a" fontSize="7.5" fontFamily="monospace">STREAMLIT UI ENGINE</text>
          </>
        )}

        {type === 'rfid' && (
          <>
            <rect x="26" y="44" width="90" height="64" rx="6" stroke="#f5a623" strokeWidth="2" fill="rgba(245,166,35,0.09)" />
            <rect x="40" y="60" width="24" height="20" rx="2" stroke="#d9621a" strokeWidth="1.8" fill="rgba(217,98,26,0.22)" />
            <text x="72" y="96" textAnchor="middle" fill="#efe5cc" fontSize="8" fontFamily="monospace">RFID TAG</text>
            <path d="M128 60A24 24 0 0 1 128 92" stroke="#72c47a" strokeWidth="2" strokeLinecap="round" />
            <path d="M140 50A38 38 0 0 1 140 102" stroke="#f5a623" strokeWidth="2" strokeLinecap="round" />
            <path d="M152 42A50 50 0 0 1 152 110" stroke="#d9621a" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
            <rect x="184" y="40" width="66" height="72" rx="6" stroke="#efe5cc" strokeWidth="1.8" fill="rgba(239,229,204,0.07)" />
            <text x="217" y="72" textAnchor="middle" fill="#72c47a" fontSize="8" fontFamily="monospace">ANDROID</text>
            <text x="217" y="86" textAnchor="middle" fill="#b7a48a" fontSize="7" fontFamily="monospace">JAVA APP</text>
            <path d="M250 76H276" stroke="#f5a623" strokeWidth="1.8" strokeDasharray="3 3" />
            <ellipse cx="308" cy="56" rx="28" ry="9" stroke="#f5a623" strokeWidth="1.8" />
            <path d="M280 56V96C280 101 336 101 336 96V56" stroke="#f5a623" strokeWidth="1.8" />
            <text x="308" y="82" textAnchor="middle" fill="#efe5cc" fontSize="7.5" fontFamily="monospace">MySQL</text>
          </>
        )}

        {type === 'chat' && (
          <>
            <rect x="30" y="34" width="128" height="44" rx="8" stroke="#f5a623" strokeWidth="1.8" fill="rgba(245,166,35,0.1)" />
            <rect x="46" y="48" width="64" height="6" rx="2" fill="#efe5cc" fillOpacity="0.6" />
            <rect x="46" y="60" width="46" height="6" rx="2" fill="#72c47a" fillOpacity="0.65" />
            <rect x="200" y="74" width="130" height="44" rx="8" stroke="#d9621a" strokeWidth="1.8" fill="rgba(217,98,26,0.12)" />
            <rect x="216" y="88" width="84" height="6" rx="2" fill="#efe5cc" fillOpacity="0.6" />
            <rect x="216" y="100" width="52" height="6" rx="2" fill="#f5a623" fillOpacity="0.65" />
            <path d="M158 56L200 96" stroke="#72c47a" strokeWidth="1.8" strokeDasharray="4 4" />
            <circle cx="179" cy="76" r="14" fill="#14100d" stroke="#72c47a" strokeWidth="1.8" />
            <text x="179" y="79" textAnchor="middle" fill="#72c47a" fontSize="7" fontFamily="monospace">ENC</text>
            <text x="90" y="128" textAnchor="middle" fill="#b7a48a" fontSize="7.5" fontFamily="monospace">LAN + AUTO-EXPIRE</text>
          </>
        )}

        {type === 'food' && (
          <>
            <path d="M52 46V32H68M152 32H168V46M168 106V120H152M68 120H52V106" stroke="#f5a623" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="110" cy="76" r="32" stroke="#d9621a" strokeWidth="2" fill="rgba(217,98,26,0.12)" />
            <circle cx="110" cy="76" r="16" stroke="#72c47a" strokeWidth="1.8" strokeDasharray="4 3" />
            <path d="M178 76H208" stroke="#f5a623" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="208" y="36" width="122" height="80" rx="4" stroke="#f5a623" strokeWidth="1.8" fill="rgba(245,166,35,0.08)" />
            <text x="269" y="58" textAnchor="middle" fill="#f5a623" fontSize="8" fontFamily="monospace">MOBILENET V2</text>
            <text x="269" y="74" textAnchor="middle" fill="#efe5cc" fontSize="8" fontFamily="monospace">EFFICIENTNET</text>
            <text x="269" y="90" textAnchor="middle" fill="#72c47a" fontSize="8" fontFamily="monospace">OPENCV VISION</text>
            <rect x="224" y="100" width="90" height="6" rx="2" fill="#d9621a" fillOpacity="0.65" />
          </>
        )}

        {type === 'cloudide' && (
          <>
            <rect x="20" y="28" width="142" height="94" rx="4" stroke="#f5a623" strokeWidth="1.8" fill="rgba(245,166,35,0.08)" />
            <rect x="20" y="28" width="142" height="16" rx="2" fill="#d9621a" fillOpacity="0.4" />
            <circle cx="30" cy="36" r="2.5" fill="#f5a623" />
            <circle cx="39" cy="36" r="2.5" fill="#efe5cc" fillOpacity="0.6" />
            <circle cx="48" cy="36" r="2.5" fill="#72c47a" />
            <rect x="30" y="54" width="76" height="6" rx="2" fill="#f5a623" fillOpacity="0.7" />
            <rect x="38" y="66" width="96" height="6" rx="2" fill="#efe5cc" fillOpacity="0.45" />
            <rect x="38" y="78" width="64" height="6" rx="2" fill="#72c47a" fillOpacity="0.6" />
            <rect x="30" y="96" width="122" height="16" rx="2" stroke="#d9621a" strokeWidth="1.2" fill="rgba(0,0,0,0.35)" />
            <text x="38" y="107" fill="#72c47a" fontSize="7.5" fontFamily="monospace">$ python main.py</text>
            <path d="M162 74H198" stroke="#f5a623" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="198" y="34" width="68" height="36" rx="4" stroke="#72c47a" strokeWidth="1.8" fill="rgba(114,196,122,0.08)" />
            <text x="232" y="51" textAnchor="middle" fill="#72c47a" fontSize="8" fontFamily="monospace">DOCKER</text>
            <text x="232" y="62" textAnchor="middle" fill="#efe5cc" fontSize="6.8" fontFamily="monospace">SANDBOX</text>
            <rect x="198" y="80" width="68" height="36" rx="4" stroke="#d9621a" strokeWidth="1.8" fill="rgba(217,98,26,0.1)" />
            <text x="232" y="97" textAnchor="middle" fill="#f5a623" fontSize="8" fontFamily="monospace">WS + REDIS</text>
            <text x="232" y="108" textAnchor="middle" fill="#efe5cc" fontSize="6.8" fontFamily="monospace">LIVE SYNC</text>
            <path d="M266 52H286M266 98H286" stroke="#f5a623" strokeWidth="1.5" strokeDasharray="3 3" />
            <rect x="286" y="42" width="54" height="66" rx="4" stroke="#f5a623" strokeWidth="1.8" fill="rgba(245,166,35,0.07)" />
            <text x="313" y="72" textAnchor="middle" fill="#efe5cc" fontSize="7.5" fontFamily="monospace">FAST</text>
            <text x="313" y="84" textAnchor="middle" fill="#f5a623" fontSize="7.5" fontFamily="monospace">API</text>
            <text x="91" y="137" textAnchor="middle" fill="#b7a48a" fontSize="7.5" fontFamily="monospace">MONACO CLOUD EDITOR</text>
          </>
        )}

        {type === 'game' && (
          <>
            <rect x="50" y="38" width="260" height="78" rx="34" stroke="#f5a623" strokeWidth="2" fill="rgba(245,166,35,0.08)" />
            <path d="M114 60V94M97 77H131" stroke="#efe5cc" strokeWidth="5" strokeLinecap="round" />
            <circle cx="228" cy="68" r="8" fill="#d9621a" />
            <circle cx="252" cy="84" r="8" fill="#72c47a" />
            <text x="180" y="136" textAnchor="middle" fill="#b7a48a" fontSize="7.5" fontFamily="monospace">JAVA 2D OOP ENGINE // SURVIVAL LOOP</text>
          </>
        )}
      </svg>
    </div>
  );
}
