export function FeaturedBuildDiagramSVG() {
  return (
    <svg
      viewBox="0 0 420 260"
      className="w-full h-full block"
      role="img"
      aria-label="PulseGrid timing waveform and ring buffer schematic diagram"
    >
      <defs>
        <pattern id="cobaltGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="rgba(247,242,231,0.08)"
            strokeWidth="0.75"
          />
        </pattern>
      </defs>
      <rect width="420" height="260" fill="url(#cobaltGrid)" />

      {/* Top Spec Bar */}
      <text
        x="20"
        y="26"
        fill="#F7F2E7"
        fillOpacity="0.65"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="9"
        letterSpacing="1.2"
      >
        FIG 01.A — DMA RING BUFFER / 1µS CAPTURE
      </text>
      <line x1="20" y1="36" x2="400" y2="36" stroke="rgba(247,242,231,0.16)" strokeWidth="1" />

      {/* Waveform Channel 1 */}
      <text
        x="20"
        y="62"
        fill="#A3A8AC"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8.5"
      >
        CH0 · CLK
      </text>
      <polyline
        fill="none"
        stroke="#F7F2E7"
        strokeWidth="1.4"
        points="85,68 110,68 110,50 140,50 140,68 170,68 170,50 200,50 200,68 230,68 230,50 260,50 260,68 290,68 290,50 320,50 320,68 350,68 350,50 380,50 380,68 400,68"
      />

      {/* Waveform Channel 2 */}
      <text
        x="20"
        y="112"
        fill="#5CE0B3"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8.5"
      >
        CH1 · UART
      </text>
      <polyline
        fill="none"
        stroke="#1A9C74"
        strokeWidth="1.6"
        points="85,118 122,118 122,98 156,98 156,118 178,118 178,98 192,98 192,118 242,118 242,98 288,98 288,118 312,118 312,98 364,98 364,118 400,118"
      />

      {/* Jitter Marker */}
      <line
        x1="242"
        y1="44"
        x2="242"
        y2="150"
        stroke="#E2A03F"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <rect x="246" y="132" width="76" height="16" fill="#1C2023" stroke="#E2A03F" strokeWidth="0.9" />
      <text
        x="252"
        y="143"
        fill="#E2A03F"
        fontFamily="IBM Plex Mono, monospace"
        fontSize="8"
      >
        Δt = 1.04 µs
      </text>

      {/* Architecture Block Row */}
      <g transform="translate(20, 174)">
        <rect width="106" height="54" fill="rgba(28,32,35,0.75)" stroke="rgba(247,242,231,0.22)" />
        <text x="10" y="20" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="8">
          01 / MCU
        </text>
        <text x="10" y="38" fill="#F7F2E7" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="600">
          ESP32-S3 ISR
        </text>

        <line x1="106" y1="27" x2="136" y2="27" stroke="rgba(247,242,231,0.45)" strokeWidth="1" />
        <polygon points="136,24 142,27 136,30" fill="#F7F2E7" />

        <rect x="142" width="106" height="54" fill="rgba(28,32,35,0.75)" stroke="rgba(247,242,231,0.22)" />
        <text x="152" y="20" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="8">
          02 / FRAME
        </text>
        <text x="152" y="38" fill="#F7F2E7" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="600">
          12B + CRC-8
        </text>

        <line x1="248" y1="27" x2="278" y2="27" stroke="rgba(247,242,231,0.45)" strokeWidth="1" />
        <polygon points="278,24 284,27 278,30" fill="#F7F2E7" />

        <rect x="284" width="96" height="54" fill="rgba(28,32,35,0.85)" stroke="#1A9C74" strokeWidth="1" />
        <text x="294" y="20" fill="#5CE0B3" fontFamily="IBM Plex Mono, monospace" fontSize="8">
          03 / CLIENT
        </text>
        <text x="294" y="38" fill="#F7F2E7" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="600">
          WEB SERIAL
        </text>
      </g>
    </svg>
  );
}


export function GraphicSlideArtwork({ type, imageUrl }) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt=""
        className="w-full h-full block object-cover bg-[#202529]"
      />
    );
  }

  switch (type) {
    case 'identity-cover':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#202529]">
          <defs>
            <pattern id="idGrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="rgba(247,242,231,0.12)" />
            </pattern>
          </defs>
          <rect width="640" height="400" fill="url(#idGrid)" />
          <rect x="48" y="48" width="544" height="304" fill="none" stroke="rgba(247,242,231,0.16)" />
          <line x1="48" y1="92" x2="592" y2="92" stroke="rgba(247,242,231,0.12)" />
          <text x="68" y="75" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5">
            ZEEZ — BRAND IDENTITY GUIDELINES / V1.0
          </text>
          <text x="518" y="75" fill="#1A9C74" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            SPEC 01
          </text>
          {/* Wordmark construction */}
          <line x1="160" y1="150" x2="480" y2="150" stroke="rgba(26,156,116,0.35)" strokeDasharray="4 4" />
          <line x1="160" y1="256" x2="480" y2="256" stroke="rgba(26,156,116,0.55)" />
          <text
            x="184"
            y="256"
            fill="#F7F2E7"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="108"
            fontWeight="600"
            letterSpacing="-3"
          >
            Zeez
          </text>
          <rect x="434" y="238" width="18" height="18" fill="#1A9C74" />
          <text x="434" y="280" fill="#1A9C74" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            0.14× MARK
          </text>
          <text x="68" y="330" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            TRACKING −0.02EM · CLEAR SPACE 1 UNIT
          </text>
        </svg>
      );

    case 'identity-color':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#1C2023]">
          <text x="44" y="54" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5">
            02 / COLOR PALETTE & CONTRAST MATRIX
          </text>
          {[
            { name: 'CHARCOAL', hex: '#1C2023', fill: '#1C2023', stroke: 'rgba(247,242,231,0.3)', x: 44 },
            { name: 'OFF-WHITE', hex: '#F7F2E7', fill: '#F7F2E7', stroke: 'none', x: 158 },
            { name: 'EMERALD', hex: '#1A9C74', fill: '#1A9C74', stroke: 'none', x: 272 },
            { name: 'COBALT', hex: '#2451C4', fill: '#2451C4', stroke: 'none', x: 386 },
            { name: 'AMBER', hex: '#E2A03F', fill: '#E2A03F', stroke: 'none', x: 500 },
          ].map((c) => (
            <g key={c.name} transform={`translate(${c.x}, 84)`}>
              <rect width="96" height="170" fill={c.fill} stroke={c.stroke} />
              <text x="0" y="194" fill="#F7F2E7" fontFamily="IBM Plex Mono, monospace" fontSize="10">
                {c.name}
              </text>
              <text x="0" y="212" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="10">
                {c.hex}
              </text>
            </g>
          ))}
          <line x1="44" y1="330" x2="596" y2="330" stroke="rgba(247,242,231,0.14)" />
          <text x="44" y="356" fill="#F7F2E7" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            #F7F2E7 ON #1C2023 — 14.69:1 (AAA) · #E2A03F ON #1C2023 — 7.29:1 (AAA)
          </text>
        </svg>
      );

    case 'identity-type':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#202529]">
          <text x="48" y="54" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5">
            03 / TYPOGRAPHIC HIERARCHY
          </text>
          <line x1="48" y1="72" x2="592" y2="72" stroke="rgba(247,242,231,0.14)" />
          <text x="48" y="128" fill="#F7F2E7" fontFamily="Space Grotesk, sans-serif" fontSize="42" fontWeight="600" letterSpacing="-1">
            Building with intent.
          </text>
          <text x="48" y="152" fill="#1A9C74" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            DISPLAY · SPACE GROTESK 600 · −0.02EM
          </text>
          <line x1="48" y1="178" x2="592" y2="178" stroke="rgba(247,242,231,0.1)" />
          <text x="48" y="220" fill="#F7F2E7" fontFamily="Inter, sans-serif" fontSize="18">
            Curious, knowledgeable, quietly confident.
          </text>
          <text x="48" y="246" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            BODY · INTER 400 · 16/26 LINE-HEIGHT · RAGGED-RIGHT
          </text>
          <line x1="48" y1="274" x2="592" y2="274" stroke="rgba(247,242,231,0.1)" />
          <text x="48" y="318" fill="#E2A03F" fontFamily="IBM Plex Mono, monospace" fontSize="16" letterSpacing="2">
            FIELD NOTES — 018 · NOV 2026
          </text>
          <text x="48" y="344" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            TECHNICAL · IBM PLEX MONO 500 · +0.08EM UPPERCASE
          </text>
        </svg>
      );

    case 'identity-subbrands':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#1C2023]">
          <text x="48" y="54" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5">
            04 / SUB-BRAND LOCKUP ARCHITECTURE
          </text>
          {['LABS', 'SYSTEMS', 'STUDIO'].map((sub, idx) => (
            <g key={sub} transform={`translate(48, ${102 + idx * 86})`}>
              <rect width="544" height="64" fill="#262B2F" stroke="rgba(247,242,231,0.12)" />
              <text x="28" y="42" fill="#F7F2E7" fontFamily="Space Grotesk, sans-serif" fontSize="28" fontWeight="600">
                Zeez
              </text>
              <rect x="94" y="36" width="5" height="5" fill="#1A9C74" />
              <line x1="120" y1="18" x2="120" y2="46" stroke="rgba(247,242,231,0.25)" />
              <text x="140" y="37" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="13" letterSpacing="2.4">
                {sub}
              </text>
              <text x="468" y="36" fill="#1A9C74" fontFamily="IBM Plex Mono, monospace" fontSize="10">
                0{idx + 1} / LOCKUP
              </text>
            </g>
          ))}
        </svg>
      );

    case 'poster-wave':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#202529]">
          <rect x="190" y="24" width="260" height="352" fill="#1C2023" stroke="rgba(247,242,231,0.22)" />
          <text x="212" y="56" fill="#E2A03F" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1.5">
            LECTURE 01 · ACOUSTIC RESONANCE
          </text>
          <line x1="212" y1="68" x2="428" y2="68" stroke="rgba(247,242,231,0.16)" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              d={`M 212 ${170 + i * 14} Q 266 ${110 + i * 10}, 320 ${170 + i * 14} T 428 ${170 + i * 14}`}
              fill="none"
              stroke={i === 3 ? '#1A9C74' : 'rgba(247,242,231,0.35)'}
              strokeWidth={i === 3 ? '2' : '1'}
            />
          ))}
          <text x="212" y="324" fill="#F7F2E7" fontFamily="Space Grotesk, sans-serif" fontSize="24" fontWeight="600">
            Standing Waves
          </text>
          <text x="212" y="348" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="9">
            A2 PRINT · 420 × 594 MM · GRID 12
          </text>
        </svg>
      );

    case 'poster-phase':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#202529]">
          <rect x="190" y="24" width="260" height="352" fill="#1C2023" stroke="rgba(247,242,231,0.22)" />
          <text x="212" y="56" fill="#5CE0B3" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="1.5">
            LECTURE 02 · PHASE INTERFERENCE
          </text>
          {[28, 48, 68, 88].map((r, i) => (
            <circle
              key={r}
              cx={300 + i * 8}
              cy="196"
              r={r}
              fill="none"
              stroke={i === 2 ? '#2451C4' : 'rgba(247,242,231,0.3)'}
              strokeWidth={i === 2 ? '2' : '1'}
            />
          ))}
          <line x1="212" y1="196" x2="428" y2="196" stroke="#1A9C74" strokeDasharray="3 3" />
          <text x="212" y="328" fill="#F7F2E7" fontFamily="Space Grotesk, sans-serif" fontSize="22" fontWeight="600">
            Phase Geometry
          </text>
          <text x="212" y="348" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="9">
            SERIES 02 / 03 · ZEEZ STUDIO
          </text>
        </svg>
      );

    case 'poster-grid':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#1C2023]">
          <text x="48" y="48" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            CONSTRUCTION GRID · 12-COL MODULAR PROPORTIONS
          </text>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect
              key={i}
              x={48 + i * 46}
              y="72"
              width="36"
              height="280"
              fill="rgba(26,156,116,0.08)"
              stroke="rgba(26,156,116,0.28)"
              strokeWidth="0.8"
            />
          ))}
          <line x1="48" y1="164" x2="592" y2="164" stroke="#E2A03F" strokeWidth="1" />
          <line x1="48" y1="264" x2="592" y2="264" stroke="rgba(247,242,231,0.3)" strokeDasharray="4 4" />
        </svg>
      );

    case 'editorial-spread':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#202529]">
          <rect x="52" y="44" width="268" height="312" fill="#1C2023" stroke="rgba(247,242,231,0.2)" />
          <rect x="320" y="44" width="268" height="312" fill="#1C2023" stroke="rgba(247,242,231,0.2)" />
          <text x="76" y="84" fill="#1A9C74" fontFamily="IBM Plex Mono, monospace" fontSize="9">
            MONOGRAPH 04
          </text>
          <text x="76" y="122" fill="#F7F2E7" fontFamily="Space Grotesk, sans-serif" fontSize="24" fontWeight="600">
            Field Notes
          </text>
          <rect x="76" y="148" width="180" height="4" fill="rgba(247,242,231,0.35)" />
          <rect x="76" y="162" width="210" height="4" fill="rgba(247,242,231,0.2)" />
          <rect x="76" y="176" width="196" height="4" fill="rgba(247,242,231,0.2)" />
          <rect x="76" y="190" width="160" height="4" fill="rgba(247,242,231,0.2)" />
          {/* Right page */}
          <rect x="344" y="76" width="150" height="110" fill="#262B2F" stroke="rgba(247,242,231,0.16)" />
          <polyline points="356,154 388,120 420,140 452,96 482,118" fill="none" stroke="#1A9C74" strokeWidth="1.5" />
          <text x="506" y="92" fill="#E2A03F" fontFamily="IBM Plex Mono, monospace" fontSize="8">
            FIG 4.2
          </text>
          <rect x="506" y="102" width="58" height="3" fill="rgba(247,242,231,0.25)" />
          <rect x="506" y="112" width="44" height="3" fill="rgba(247,242,231,0.25)" />
          <rect x="344" y="212" width="210" height="4" fill="rgba(247,242,231,0.25)" />
          <rect x="344" y="226" width="190" height="4" fill="rgba(247,242,231,0.18)" />
          <rect x="344" y="240" width="204" height="4" fill="rgba(247,242,231,0.18)" />
        </svg>
      );

    case 'editorial-diagram':
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#1C2023]">
          <rect x="64" y="56" width="512" height="288" fill="#202529" stroke="rgba(247,242,231,0.14)" />
          <text x="88" y="88" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            PLATE 09 — SIGNAL ISOLATION TOPOLOGY
          </text>
          <circle cx="180" cy="210" r="44" fill="none" stroke="#F7F2E7" strokeWidth="1.2" />
          <circle cx="320" cy="210" r="44" fill="none" stroke="#1A9C74" strokeWidth="1.5" />
          <circle cx="460" cy="210" r="44" fill="none" stroke="#E2A03F" strokeWidth="1.2" />
          <line x1="224" y1="210" x2="276" y2="210" stroke="rgba(247,242,231,0.4)" />
          <line x1="364" y1="210" x2="416" y2="210" stroke="rgba(247,242,231,0.4)" />
          <text x="160" y="214" fill="#F7F2E7" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            INPUT
          </text>
          <text x="296" y="214" fill="#5CE0B3" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            FILTER
          </text>
          <text x="440" y="214" fill="#E2A03F" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            SINK
          </text>
        </svg>
      );

    case 'diagram-nodes':
    default:
      return (
        <svg viewBox="0 0 640 400" className="w-full h-full block bg-[#202529]">
          <text x="48" y="52" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.5">
            MERIDIAN — 1.25PX SCHEMATIC PRIMITIVES
          </text>
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => (
              <g key={`${col}-${row}`} transform={`translate(${48 + col * 140}, ${84 + row * 136})`}>
                <rect width="120" height="112" fill="#1C2023" stroke="rgba(247,242,231,0.14)" />
                <rect
                  x="36"
                  y="30"
                  width="48"
                  height="32"
                  fill="none"
                  stroke={col === 1 && row === 0 ? '#1A9C74' : '#F7F2E7'}
                  strokeWidth="1.25"
                />
                <circle cx="36" cy="46" r="3" fill="#E2A03F" />
                <circle cx="84" cy="46" r="3" fill="#1A9C74" />
                <text x="14" y="96" fill="#A3A8AC" fontFamily="IBM Plex Mono, monospace" fontSize="9">
                  NODE 0{col + row * 4 + 1}
                </text>
              </g>
            ))
          )}
        </svg>
      );
  }
}
