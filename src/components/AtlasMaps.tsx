import { LevelTheme } from '../game/types';

function CompassRose({
  x = 46,
  y = 142,
  color = '#F5DFAA',
  stroke = '#2C1A12',
}: {
  x?: number;
  y?: number;
  color?: string;
  stroke?: string;
}) {
  return (
    <g transform={`translate(${x},${y})`} opacity="0.88">
      <circle cx="0" cy="0" r="20" fill="none" stroke={color} strokeWidth="1.2" opacity="0.7" />
      <circle cx="0" cy="0" r="16" fill="none" stroke={color} strokeWidth="0.9" strokeDasharray="2 2.5" opacity="0.65" />
      <polygon points="0,-22 4.5,-4.5 22,0 4.5,4.5 0,22 -4.5,4.5 -22,0 -4.5,-4.5" fill={stroke} opacity="0.55" />
      <polygon points="0,-19 3.6,-3.6 0,0" fill={color} />
      <polygon points="0,-19 -3.6,-3.6 0,0" fill={color} opacity="0.58" />
      <polygon points="19,0 3.6,3.6 0,0" fill={color} />
      <polygon points="19,0 3.6,-3.6 0,0" fill={color} opacity="0.58" />
      <polygon points="0,19 -3.6,3.6 0,0" fill={color} />
      <polygon points="0,19 3.6,3.6 0,0" fill={color} opacity="0.58" />
      <polygon points="-19,0 -3.6,-3.6 0,0" fill={color} />
      <polygon points="-19,0 -3.6,3.6 0,0" fill={color} opacity="0.58" />
      <circle cx="0" cy="0" r="2.8" fill={color} stroke={stroke} strokeWidth="1" />
      <text
        x="0"
        y="-24"
        textAnchor="middle"
        fontSize="6.8"
        fontWeight="700"
        fill={color}
        fontFamily="serif"
      >
        N
      </text>
    </g>
  );
}

function MapBorderFrame({ color = '#F2DCAA' }: { color?: string }) {
  return (
    <g pointerEvents="none" opacity="0.55">
      <rect x="6" y="6" width="388" height="168" rx="6" fill="none" stroke={color} strokeWidth="1.2" />
      <rect x="9.5" y="9.5" width="381" height="161" rx="4" fill="none" stroke={color} strokeWidth="0.7" strokeDasharray="6 4" />
      {[
        [6, 6],
        [394, 6],
        [6, 174],
        [394, 174],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3" fill={color} />
      ))}
    </g>
  );
}

/**
 * Hand-crafted top-down cartographic overworld SVG maps for worlds without
 * a raster chart_* image (4: sky, 5: night, 8: factory, 9: crystal, 10: space).
 */
export function CartographicAtlasSvg({
  worldId,
  theme,
}: {
  worldId: number;
  theme: LevelTheme;
}) {
  return (
    <svg
      viewBox="0 0 400 180"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`atlasVignette-${worldId}`} cx="50%" cy="50%" r="70%">
          <stop offset="68%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(16,10,6,0.22)" />
        </radialGradient>
        <linearGradient id="skySea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8FD0F7" />
          <stop offset="55%" stopColor="#65ACE8" />
          <stop offset="100%" stopColor="#B8E4FA" />
        </linearGradient>
        <radialGradient id="nightVellum" cx="56%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#2E3B75" />
          <stop offset="70%" stopColor="#1B224D" />
          <stop offset="100%" stopColor="#111533" />
        </radialGradient>
        <radialGradient id="factoryParchment" cx="50%" cy="50%" r="72%">
          <stop offset="0%" stopColor="#C9A26B" />
          <stop offset="68%" stopColor="#966A3E" />
          <stop offset="100%" stopColor="#5C3B22" />
        </radialGradient>
        <radialGradient id="crystalCavern" cx="58%" cy="42%" r="70%">
          <stop offset="0%" stopColor="#4F2487" />
          <stop offset="62%" stopColor="#2B1252" />
          <stop offset="100%" stopColor="#16082E" />
        </radialGradient>
        <radialGradient id="spaceChart" cx="62%" cy="38%" r="75%">
          <stop offset="0%" stopColor="#1F2B6B" />
          <stop offset="60%" stopColor="#0E143B" />
          <stop offset="100%" stopColor="#070A21" />
        </radialGradient>
      </defs>

      {theme === 'sky' && (
        <g>
          {/* Aerial cloud-sea nautical chart */}
          <rect x="0" y="0" width="400" height="180" fill="url(#skySea)" />
          {/* Wind latitude arcs */}
          <g fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="0.9" strokeDasharray="4 5">
            <path d="M-10 42 Q180 18 410 46" />
            <path d="M-10 96 Q200 72 410 98" />
            <path d="M-10 148 Q200 124 410 148" />
          </g>
          {/* Swirling cartographic cloud puffs */}
          {[
            [42, 34, 24], [64, 30, 18], [156, 26, 22], [244, 152, 26],
            [274, 148, 19], [362, 134, 24], [116, 154, 20], [34, 92, 17],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="rgba(255,255,255,0.46)" />
          ))}
          {/* Swirling breeze glyphs */}
          <g fill="none" stroke="#FFFDF5" strokeWidth="1.4" strokeLinecap="round" opacity="0.65">
            <path d="M98 48 C118 40, 132 54, 142 46" />
            <path d="M294 128 C312 120, 326 132, 336 122" />
            <path d="M168 144 C188 136, 198 148, 212 140" />
          </g>
          {/* 5 Top-down floating sky islands with cloud bases & grassy crowns */}
          {[
            { x: 56, y: 126, rx: 32, ry: 20 },
            { x: 132, y: 84, rx: 34, ry: 21 },
            { x: 204, y: 122, rx: 30, ry: 19 },
            { x: 274, y: 84, rx: 28, ry: 18 },
            { x: 344, y: 64, rx: 40, ry: 24 },
          ].map((isl, idx) => (
            <g key={idx}>
              {/* Underside cloud cushion */}
              <ellipse cx={isl.x} cy={isl.y + 7} rx={isl.rx + 4} ry={isl.ry * 0.72} fill="#FFFDF5" stroke="#365E8A" strokeWidth="1.5" />
              <ellipse cx={isl.x - 10} cy={isl.y + 11} rx={isl.rx * 0.5} ry={9} fill="#E6F3FF" />
              {/* Cliff rim */}
              <ellipse cx={isl.x} cy={isl.y + 2} rx={isl.rx} ry={isl.ry} fill="#C49A6C" stroke="#2C1A12" strokeWidth="1.8" />
              {/* Sunlit grass crown */}
              <ellipse cx={isl.x} cy={isl.y - 1.5} rx={isl.rx - 2} ry={isl.ry - 3.5} fill="#88D96C" stroke="#2F6F28" strokeWidth="1.2" />
              <ellipse cx={isl.x - 6} cy={isl.y - 5} rx={isl.rx * 0.45} ry={isl.ry * 0.35} fill="#B8F092" opacity="0.7" />
            </g>
          ))}
          {/* Miniature wooden arch bridges connecting sky islands */}
          <g fill="none" stroke="#8C5A2B" strokeWidth="4.5" strokeLinecap="round">
            <path d="M84 114 Q98 92 108 94" />
            <path d="M158 94 Q172 114 182 116" />
            <path d="M228 112 Q242 92 254 92" />
            <path d="M298 78 Q312 68 320 68" />
          </g>
          {/* Mini trees & windmill */}
          {[
            [40, 118], [48, 112], [116, 76], [190, 116], [262, 76],
          ].map(([tx, ty], i) => (
            <g key={i}>
              <circle cx={tx} cy={ty} r="4.5" fill="#469E3C" stroke="#2C1A12" strokeWidth="1" />
              <circle cx={tx - 1.2} cy={ty - 1.2} r="1.8" fill="#A0EA7C" />
            </g>
          ))}
          {/* Grand Sky Citadel in upper right */}
          <g transform="translate(342, 46)">
            <rect x="-18" y="-2" width="36" height="16" rx="2" fill="#FFFDF5" stroke="#2C1A12" strokeWidth="1.6" />
            <rect x="-22" y="-12" width="10" height="26" fill="#E9F2FC" stroke="#2C1A12" strokeWidth="1.5" />
            <rect x="12" y="-12" width="10" height="26" fill="#E9F2FC" stroke="#2C1A12" strokeWidth="1.5" />
            <rect x="-7" y="-20" width="14" height="28" fill="#FFFDF5" stroke="#2C1A12" strokeWidth="1.6" />
            <polygon points="-24,-12 -17,-25 -10,-12" fill="#4E9AF1" stroke="#2C1A12" strokeWidth="1.4" />
            <polygon points="10,-12 17,-25 24,-12" fill="#4E9AF1" stroke="#2C1A12" strokeWidth="1.4" />
            <polygon points="-9,-20 0,-34 9,-20" fill="#F7C948" stroke="#2C1A12" strokeWidth="1.5" />
            <path d="M0 -34 L0 -41 L8 -38 L0 -35" fill="#F07D6C" stroke="#2C1A12" strokeWidth="1" />
          </g>
          <CompassRose x={46} y={146} color="#FFF8DE" stroke="#27476E" />
          <MapBorderFrame color="#FFF5D6" />
        </g>
      )}

      {theme === 'night' && (
        <g>
          {/* Moonlit twilight parchment island map */}
          <rect x="0" y="0" width="400" height="180" fill="url(#nightVellum)" />
          {/* Star-chart rhumb lines */}
          <g stroke="rgba(220,230,255,0.16)" strokeWidth="0.8">
            <line x1="0" y1="90" x2="400" y2="90" />
            <line x1="200" y1="0" x2="200" y2="180" />
            <circle cx="200" cy="90" r="68" fill="none" strokeDasharray="3 5" />
          </g>
          {/* Crescent moon medallion top-left */}
          <circle cx="48" cy="36" r="16" fill="#FFE899" opacity="0.92" />
          <circle cx="54" cy="31" r="14" fill="#1E2754" />
          {/* Twinkling stars */}
          {[
            [92, 22, 1.5], [136, 36, 1.8], [182, 18, 1.3], [228, 30, 1.7],
            [274, 20, 1.4], [380, 148, 1.5], [148, 158, 1.6], [308, 152, 1.8],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF5C2" opacity="0.85" />
          ))}
          {/* Main moonlit island silhouette & elevation contours */}
          <path
            d="M18 134 C24 92, 76 58, 134 56 C188 54, 232 68, 266 50 C306 28, 376 34, 384 74 C390 112, 342 134, 290 132 C240 130, 198 158, 140 152 C78 146, 12 162, 18 134 Z"
            fill="#2E3B6E"
            stroke="#0F1430"
            strokeWidth="2.4"
          />
          <path
            d="M36 126 C46 98, 92 70, 138 68 C184 66, 228 80, 272 60 C310 42, 364 46, 368 78 C372 104, 326 118, 280 116 C228 114, 188 140, 138 136 C86 132, 30 144, 36 126 Z"
            fill="#3D4C87"
            stroke="#6C82CC"
            strokeWidth="1"
            opacity="0.78"
          />
          {/* Shimmering dark-teal twilight lake */}
          <ellipse cx="144" cy="120" rx="28" ry="14" fill="#1E517A" stroke="#7BA4E8" strokeWidth="1.2" />
          <path d="M132 117 Q144 114 156 117" stroke="#A8D0FF" strokeWidth="1" fill="none" opacity="0.65" />
          {/* Dark pine forest clusters */}
          {[
            [72, 92], [84, 86], [94, 96], [166, 86], [178, 82], [188, 92],
            [236, 108], [248, 114], [262, 104], [296, 98], [312, 104],
          ].map(([tx, ty], i) => (
            <polygon key={i} points={`${tx},${ty - 10} ${tx - 5},${ty + 2} ${tx + 5},${ty + 2}`} fill="#192145" stroke="#0B0F26" strokeWidth="0.9" />
          ))}
          {/* Warm lantern glow dots marking cottages along road */}
          {[
            [62, 118], [116, 78], [198, 114], [268, 78],
          ].map(([lx, ly], i) => (
            <g key={i}>
              <circle cx={lx} cy={ly} r="8" fill="#FFB703" opacity="0.22" />
              <rect x={lx - 3} y={ly - 3} width="6" height="5" fill="#1E1826" stroke="#2C1A12" strokeWidth="0.8" />
              <circle cx={lx} cy={ly} r="1.4" fill="#FFE066" />
            </g>
          ))}
          {/* Gothic Vampire Castle in upper right */}
          <g transform="translate(344, 52)">
            <rect x="-18" y="-4" width="36" height="20" fill="#2A2442" stroke="#0D0A1A" strokeWidth="1.6" />
            <rect x="-21" y="-14" width="9" height="30" fill="#211C38" stroke="#0D0A1A" strokeWidth="1.5" />
            <rect x="12" y="-14" width="9" height="30" fill="#211C38" stroke="#0D0A1A" strokeWidth="1.5" />
            <rect x="-6" y="-22" width="12" height="30" fill="#322B4D" stroke="#0D0A1A" strokeWidth="1.6" />
            <polygon points="-23,-14 -16.5,-28 -10,-14" fill="#5A2A5E" stroke="#0D0A1A" strokeWidth="1.4" />
            <polygon points="10,-14 16.5,-28 23,-14" fill="#5A2A5E" stroke="#0D0A1A" strokeWidth="1.4" />
            <polygon points="-8,-22 0,-38 8,-22" fill="#7B2F68" stroke="#0D0A1A" strokeWidth="1.5" />
            <rect x="-2" y="-12" width="4" height="6" rx="1.5" fill="#FFE066" />
            <rect x="-18" y="-4" width="3" height="5" rx="1" fill="#FFE066" />
            <rect x="15" y="-4" width="3" height="5" rx="1" fill="#FFE066" />
          </g>
          <CompassRose x={46} y={146} color="#E6DCFF" stroke="#111533" />
          <MapBorderFrame color="#B9C8FF" />
        </g>
      )}

      {theme === 'factory' && (
        <g>
          {/* Vintage draftsman sepia-brass industrial map */}
          <rect x="0" y="0" width="400" height="180" fill="url(#factoryParchment)" />
          {/* Drafting blueprint grid */}
          <g stroke="rgba(44,26,18,0.16)" strokeWidth="0.7">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((gx) => (
              <line key={gx} x1={gx} y1="0" x2={gx} y2="180" />
            ))}
            {[36, 72, 108, 144].map((gy) => (
              <line key={gy} x1="0" y1={gy} x2="400" y2={gy} />
            ))}
          </g>
          {/* Canal river crossing factory floor */}
          <path
            d="M170 -5 C160 40, 198 66, 178 106 C160 140, 206 164, 194 190"
            fill="none"
            stroke="#3B5C66"
            strokeWidth="20"
          />
          <path
            d="M170 -5 C160 40, 198 66, 178 106 C160 140, 206 164, 194 190"
            fill="none"
            stroke="#6AA3B0"
            strokeWidth="12"
            opacity="0.45"
          />
          {/* Giant interlocking brass gears etched into the map */}
          {[
            { cx: 88, cy: 76, r: 30, fill: '#B87B32' },
            { cx: 136, cy: 118, r: 22, fill: '#D99E48' },
            { cx: 256, cy: 122, r: 28, fill: '#A86E2D' },
            { cx: 308, cy: 96, r: 20, fill: '#D99E48' },
          ].map((g, i) => (
            <g key={i}>
              <circle cx={g.cx} cy={g.cy} r={g.r} fill={g.fill} stroke="#2C1A12" strokeWidth="5.5" strokeDasharray="7 5" opacity="0.72" />
              <circle cx={g.cx} cy={g.cy} r={g.r * 0.62} fill="#704B28" stroke="#2C1A12" strokeWidth="1.6" opacity="0.85" />
              <circle cx={g.cx} cy={g.cy} r={g.r * 0.28} fill="#FFE08A" stroke="#2C1A12" strokeWidth="1.4" />
            </g>
          ))}
          {/* Iron rail / conveyor bridge across canal */}
          <rect x="160" y="96" width="44" height="14" rx="2" fill="#5C4030" stroke="#2C1A12" strokeWidth="1.8" />
          <line x1="164" y1="100" x2="200" y2="100" stroke="#FFE08A" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="164" y1="106" x2="200" y2="106" stroke="#FFE08A" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Foundry workshops & smokestacks */}
          {[
            [52, 114], [128, 70], [272, 74],
          ].map(([fx, fy], i) => (
            <g key={i} transform={`translate(${fx},${fy})`}>
              <rect x="-12" y="-6" width="24" height="14" fill="#6E4432" stroke="#2C1A12" strokeWidth="1.5" />
              <rect x="-9" y="-14" width="5" height="9" fill="#3B251E" stroke="#2C1A12" strokeWidth="1.2" />
              <circle cx="-6" cy="-20" r="4" fill="#FFF3DC" opacity="0.45" />
              <rect x="-4" y="-2" width="4" height="5" fill="#FFD166" />
              <rect x="3" y="-2" width="4" height="5" fill="#FFD166" />
            </g>
          ))}
          {/* Clockwork Boss Citadel upper right */}
          <g transform="translate(342, 54)">
            <rect x="-22" y="-6" width="44" height="22" fill="#593524" stroke="#2C1A12" strokeWidth="1.8" />
            <rect x="-16" y="-26" width="9" height="24" fill="#3B241A" stroke="#2C1A12" strokeWidth="1.5" />
            <rect x="8" y="-22" width="8" height="20" fill="#3B241A" stroke="#2C1A12" strokeWidth="1.5" />
            <circle cx="0" cy="-12" r="11" fill="#F2B84B" stroke="#2C1A12" strokeWidth="1.8" />
            <circle cx="0" cy="-12" r="7" fill="#FFF5D6" stroke="#2C1A12" strokeWidth="1.2" />
            <line x1="0" y1="-12" x2="0" y2="-17" stroke="#2C1A12" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="0" y1="-12" x2="4" y2="-11" stroke="#2C1A12" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="-12" cy="-32" r="5" fill="#FFF3DC" opacity="0.52" />
            <circle cx="-5" cy="-39" r="7" fill="#FFF3DC" opacity="0.38" />
          </g>
          <CompassRose x={46} y={146} color="#FFF0C4" stroke="#2C1A12" />
          <MapBorderFrame color="#FFE49E" />
        </g>
      )}

      {theme === 'crystal' && (
        <g>
          {/* Arcane subterranean amethyst cavern map */}
          <rect x="0" y="0" width="400" height="180" fill="url(#crystalCavern)" />
          {/* Topographic cavern contour rings */}
          <g fill="none" stroke="#C77DFF" strokeWidth="1" opacity="0.28">
            <ellipse cx="200" cy="96" rx="184" ry="82" />
            <ellipse cx="204" cy="94" rx="154" ry="66" />
            <ellipse cx="212" cy="92" rx="116" ry="48" strokeDasharray="5 4" />
          </g>
          {/* Bioluminescent subterranean crystal lake */}
          <path
            d="M84 114 C96 86, 152 84, 178 106 C198 124, 166 150, 128 144 C94 138, 72 138, 84 114 Z"
            fill="#1D788F"
            stroke="#72EFDD"
            strokeWidth="1.6"
          />
          <ellipse cx="132" cy="116" rx="22" ry="8" fill="#80FFDB" opacity="0.24" />
          {/* Glowing crystal geode clusters around map */}
          {[
            { x: 40, y: 72, s: 1.0, c: '#E0AAFF' },
            { x: 86, y: 44, s: 0.9, c: '#72EFDD' },
            { x: 184, y: 48, s: 1.1, c: '#FF8AD4' },
            { x: 256, y: 136, s: 1.15, c: '#C77DFF' },
            { x: 316, y: 142, s: 0.85, c: '#72EFDD' },
            { x: 368, y: 112, s: 0.95, c: '#E0AAFF' },
            { x: 36, y: 122, s: 0.85, c: '#FF8AD4' },
          ].map((cr, i) => (
            <g key={i} transform={`translate(${cr.x},${cr.y}) scale(${cr.s})`}>
              <polygon points="-8,10 -12,-6 -4,-10 2,10" fill={cr.c} stroke="#1B0A33" strokeWidth="1.3" opacity="0.88" />
              <polygon points="0,12 0,-18 8,-10 6,12" fill={cr.c} stroke="#1B0A33" strokeWidth="1.4" />
              <polygon points="0,-18 4,-10 2,12 0,12" fill="#FFFFFF" opacity="0.38" />
              <polygon points="5,10 12,-4 15,2 9,10" fill={cr.c} stroke="#1B0A33" strokeWidth="1.2" opacity="0.82" />
            </g>
          ))}
          {/* Radiant Crystal Sanctum spire upper right */}
          <g transform="translate(342, 54)">
            <circle cx="0" cy="-6" r="32" fill="#C77DFF" opacity="0.22" />
            <polygon points="-20,16 -12,-14 -4,16" fill="#9D4EDD" stroke="#16082E" strokeWidth="1.5" />
            <polygon points="4,16 12,-14 20,16" fill="#9D4EDD" stroke="#16082E" strokeWidth="1.5" />
            <polygon points="-11,16 0,-32 11,16" fill="#F3C4FB" stroke="#16082E" strokeWidth="1.8" />
            <polygon points="0,-32 11,16 2,16" fill="#C77DFF" opacity="0.8" />
            <circle cx="0" cy="-35" r="4" fill="#FFFFFF" />
          </g>
          {/* Floating crystal dust sparkles */}
          {[
            [118, 62], [156, 32], [224, 72], [278, 36], [308, 64], [198, 152],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r="2" fill="#FFF0FF" opacity="0.85" />
          ))}
          <CompassRose x={46} y={146} color="#F3C4FB" stroke="#16082E" />
          <MapBorderFrame color="#D8A7FF" />
        </g>
      )}

      {theme === 'space' && (
        <g>
          {/* Celestial orbital navigation star-chart */}
          <rect x="0" y="0" width="400" height="180" fill="url(#spaceChart)" />
          {/* Soft painted nebula ink bands */}
          <ellipse cx="140" cy="82" rx="120" ry="44" transform="rotate(-14 140 82)" fill="#7B2CBF" opacity="0.24" />
          <ellipse cx="290" cy="96" rx="108" ry="40" transform="rotate(18 290 96)" fill="#2EC4B6" opacity="0.2" />
          {/* Golden orbital latitude arcs */}
          <g fill="none" stroke="rgba(128,255,219,0.25)" strokeWidth="0.95">
            <ellipse cx="344" cy="64" rx="88" ry="42" />
            <ellipse cx="344" cy="64" rx="156" ry="76" strokeDasharray="4 6" />
            <ellipse cx="344" cy="64" rx="236" ry="118" strokeDasharray="2 5" />
          </g>
          {/* Constellation star web */}
          <g stroke="rgba(255,235,165,0.26)" strokeWidth="0.8">
            <polyline points="28,36 74,24 114,52 162,26" fill="none" />
            <polyline points="222,148 268,132 308,154 358,138" fill="none" />
          </g>
          {/* Starfield */}
          {[
            [28, 36, 1.8], [74, 24, 1.5], [114, 52, 2.0], [162, 26, 1.6],
            [208, 22, 1.8], [262, 42, 1.3], [222, 148, 1.7], [268, 132, 2.0],
            [308, 154, 1.5], [358, 138, 1.9], [382, 34, 1.6], [88, 156, 1.4],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity="0.9" />
          ))}
          {/* Ringed gas planet upper-left */}
          <g transform="translate(86, 48)">
            <ellipse cx="0" cy="0" rx="34" ry="8.5" transform="rotate(-18)" fill="none" stroke="#64DFDF" strokeWidth="4.2" opacity="0.7" />
            <circle cx="0" cy="0" r="17" fill="#5390D9" stroke="#0B1130" strokeWidth="1.6" />
            <path d="M-15 -4 Q0 -1 15 -6" stroke="#80FFDB" strokeWidth="3.2" fill="none" opacity="0.55" />
            <path d="M-14 6 Q0 9 14 4" stroke="#B583FF" strokeWidth="2.6" fill="none" opacity="0.5" />
            <path d="M-32 10 A34 8.5 -18 0 0 32 -10" fill="none" stroke="#9BF6EE" strokeWidth="2.2" opacity="0.88" />
          </g>
          {/* Floating asteroid / moon stepping-stones for each stage */}
          {[
            { x: 56, y: 126, r: 17, col: '#5E6899' },
            { x: 132, y: 86, r: 18, col: '#6974A8' },
            { x: 204, y: 122, r: 16, col: '#5A6494' },
            { x: 274, y: 84, r: 15, col: '#7480B5' },
          ].map((m, i) => (
            <g key={i}>
              <circle cx={m.x} cy={m.y} r={m.r} fill={m.col} stroke="#111633" strokeWidth="1.8" />
              <circle cx={m.x - 4} cy={m.y - 4} r={m.r * 0.45} fill="#8FA0D9" opacity="0.45" />
              <circle cx={m.x + 5} cy={m.y + 4} r={3.5} fill="#363E69" />
              <circle cx={m.x - 6} cy={m.y + 5} r="2.2" fill="#363E69" />
            </g>
          ))}
          {/* Glowing Orbital Star Station upper right */}
          <g transform="translate(342, 62)">
            <circle cx="0" cy="0" r="28" fill="#64DFDF" opacity="0.2" />
            <rect x="-32" y="-3" width="64" height="6" rx="2" fill="#9BF6EE" stroke="#0B1130" strokeWidth="1.4" />
            <rect x="-29" y="-9" width="12" height="18" rx="1.5" fill="#4361EE" stroke="#0B1130" strokeWidth="1.2" />
            <rect x="17" y="-9" width="12" height="18" rx="1.5" fill="#4361EE" stroke="#0B1130" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="15" fill="#CBD5F5" stroke="#0B1130" strokeWidth="1.8" />
            <circle cx="0" cy="-1" r="9" fill="#64DFDF" stroke="#0B1130" strokeWidth="1.3" />
            <circle cx="-3" cy="-4" r="3" fill="#FFFFFF" opacity="0.7" />
          </g>
          <CompassRose x={46} y={146} color="#9BF6EE" stroke="#070A21" />
          <MapBorderFrame color="#80FFDB" />
        </g>
      )}

      {/* Lightweight soft cartographic edge vignette */}
      <rect x="0" y="0" width="400" height="180" fill={`url(#atlasVignette-${worldId})`} pointerEvents="none" />
    </svg>
  );
}

/**
 * Rich scenic full-bleed SVG backdrop for worlds 7–10 (ocean, factory, crystal, space)
 * whose painted horizon images are not on disk, ensuring zero broken <img> tags.
 */
export function TitleBackdropFallback({ theme }: { theme: LevelTheme }) {
  return (
    <svg
      viewBox="0 0 1280 720"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bgOcean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#083B5E" />
          <stop offset="48%" stopColor="#137C94" />
          <stop offset="100%" stopColor="#052638" />
        </linearGradient>
        <linearGradient id="bgFactory" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2B1612" />
          <stop offset="56%" stopColor="#944B24" />
          <stop offset="100%" stopColor="#2E1B14" />
        </linearGradient>
        <linearGradient id="bgCrystal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#180930" />
          <stop offset="55%" stopColor="#4F2185" />
          <stop offset="100%" stopColor="#1A0B33" />
        </linearGradient>
        <linearGradient id="bgSpace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06081A" />
          <stop offset="55%" stopColor="#1A225C" />
          <stop offset="100%" stopColor="#0C1030" />
        </linearGradient>
      </defs>

      {theme === 'ocean' && (
        <g>
          <rect width="1280" height="720" fill="url(#bgOcean)" />
          <polygon points="180,0 380,0 160,720 -20,720" fill="rgba(180,250,255,0.09)" />
          <polygon points="560,0 790,0 600,720 350,720" fill="rgba(180,250,255,0.07)" />
          <polygon points="940,0 1120,0 1050,720 820,720" fill="rgba(180,250,255,0.08)" />
          <path d="M0 470 Q240 380 490 480 Q780 390 1040 470 Q1170 420 1280 460 L1280 720 L0 720 Z" fill="#0B5063" />
          <path d="M0 560 Q320 490 660 570 Q980 490 1280 550 L1280 720 L0 720 Z" fill="#073442" />
          {/* Distant coral silhouettes */}
          <path d="M120 640 Q90 540 60 500 M120 640 Q130 520 140 485 M120 640 Q160 550 190 515" stroke="#FF758F" strokeWidth="22" strokeLinecap="round" fill="none" opacity="0.45" />
          <path d="M1110 650 Q1070 540 1040 500 M1110 650 Q1125 510 1135 470 M1110 650 Q1165 550 1200 515" stroke="#FFB703" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.4" />
          {[
            [210, 220, 12], [250, 150, 7], [880, 180, 11], [930, 120, 6], [620, 280, 9],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.38)" strokeWidth="2" />
          ))}
        </g>
      )}

      {theme === 'factory' && (
        <g>
          <rect width="1280" height="720" fill="url(#bgFactory)" />
          <g fill="none" stroke="#E09F3E" strokeWidth="22" strokeDasharray="34 18" opacity="0.24">
            <circle cx="240" cy="360" r="140" />
            <circle cx="1060" cy="310" r="165" />
          </g>
          <rect x="80" y="210" width="90" height="360" fill="#21120E" opacity="0.7" />
          <rect x="1080" y="160" width="110" height="410" fill="#1F100C" opacity="0.72" />
          <circle cx="125" cy="145" r="56" fill="rgba(255,230,190,0.12)" />
          <circle cx="1135" cy="105" r="64" fill="rgba(255,230,190,0.1)" />
          <path d="M0 500 L220 430 L480 510 L760 410 L1020 490 L1280 420 L1280 720 L0 720 Z" fill="#3B231B" />
          <path d="M0 580 Q320 530 680 595 Q1000 530 1280 575 L1280 720 L0 720 Z" fill="#241510" />
        </g>
      )}

      {theme === 'crystal' && (
        <g>
          <rect width="1280" height="720" fill="url(#bgCrystal)" />
          <polygon points="80,720 170,220 260,720" fill="#9D4EDD" opacity="0.45" />
          <polygon points="170,220 260,720 205,720" fill="#F3C4FB" opacity="0.28" />
          <polygon points="940,720 1050,150 1160,720" fill="#7B2CBF" opacity="0.5" />
          <polygon points="1050,150 1160,720 1095,720" fill="#E0AAFF" opacity="0.32" />
          <polygon points="480,720 570,340 660,720" fill="#5A189A" opacity="0.4" />
          <path d="M0 540 Q320 460 660 550 Q980 460 1280 530 L1280 720 L0 720 Z" fill="#251042" />
          {[
            [320, 180, 6], [460, 110, 4], [790, 160, 6], [880, 260, 4.5], [1160, 140, 5],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF0FF" opacity="0.72" />
          ))}
        </g>
      )}

      {theme === 'space' && (
        <g>
          <rect width="1280" height="720" fill="url(#bgSpace)" />
          <ellipse cx="420" cy="300" rx="440" ry="160" transform="rotate(-14 420 300)" fill="#7B2CBF" opacity="0.2" />
          <ellipse cx="900" cy="380" rx="380" ry="150" transform="rotate(16 900 380)" fill="#2EC4B6" opacity="0.16" />
          <ellipse cx="1040" cy="210" rx="180" ry="44" transform="rotate(-16 1040 210)" fill="none" stroke="#64DFDF" strokeWidth="14" opacity="0.45" />
          <circle cx="1040" cy="210" r="86" fill="#5390D9" opacity="0.7" />
          {[
            [90, 90, 3], [220, 190, 2.5], [380, 110, 3.2], [540, 210, 2],
            [680, 95, 3], [830, 170, 2.4], [1180, 140, 2.8], [160, 370, 2.2],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFFFFF" opacity="0.82" />
          ))}
          <path d="M0 530 Q300 440 620 535 Q960 440 1280 515 L1280 720 L0 720 Z" fill="#1C224F" />
          <path d="M0 600 Q340 540 720 610 Q1040 540 1280 595 L1280 720 L0 720 Z" fill="#111536" />
        </g>
      )}
    </svg>
  );
}
