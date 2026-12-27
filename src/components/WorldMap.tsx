import { Check, ChevronLeft, ChevronRight, Lock, Skull, Star } from 'lucide-react';
import { useState } from 'react';
import { BOSS_DEFS } from '../game/constants';
import { LEVELS, WORLDS } from '../game/levels';
import {
  getBossName,
  getLevelName,
  getWorldName,
  Language,
  THEME_LABELS,
  UI_TEXT,
} from '../game/i18n';
import { isLevelUnlocked } from '../game/rules';
import { LevelTheme } from '../game/types';
import { CartographicAtlasSvg } from './AtlasMaps';

interface WorldMapProps {
  lang: Language;
  levelIndex: number;
  highestUnlocked: number;
  onSelectLevel: (index: number) => void;
}

// Full-bleed scenic horizon illustrations used by TitleScreen backdrop
export const WORLD_MAP_BY_ID: Record<number, string | undefined> = {
  1: '/src/assets/images/map_meadow_1798243573738.jpg',
  2: '/src/assets/images/map_desert_1798243574191.jpg',
  3: '/src/assets/images/map_volcano_1798243574913.jpg',
  4: '/src/assets/images/map_sky_1798243576110.jpg',
  5: '/src/assets/images/map_night_1798243577269.jpg',
  6: '/src/assets/images/map_ice_1798243577001.jpg',
};

// Overhead top-down illustrated cartographic maps for the level selector
export const WORLD_CHART_BY_ID: Record<number, string | undefined> = {
  1: '/src/assets/images/chart_meadow_1798275915818.jpg',
  2: '/src/assets/images/chart_desert_1798275915104.jpg',
  3: '/src/assets/images/chart_volcano_1798275915132.jpg',
  6: '/src/assets/images/chart_ice_1798275915056.jpg',
  7: '/src/assets/images/chart_ocean_1798275918128.jpg',
};

export const WORLD_BASE_THEME: Record<number, LevelTheme> = {
  1: 'meadow',
  2: 'desert',
  3: 'volcano',
  4: 'sky',
  5: 'night',
  6: 'ice',
  7: 'ocean',
  8: 'factory',
  9: 'crystal',
  10: 'space',
};

interface MapPalette {
  skyTop: string;
  skyBottom: string;
  landA: string;
  landB: string;
  landC: string;
  pathUnlocked: string;
  pathLocked: string;
  accent: string;
  label: string;
}

const WORLD_MAP_PALETTES: Record<LevelTheme, MapPalette> = {
  meadow: {
    skyTop: '#56B4E9',
    skyBottom: '#D6F5C9',
    landA: '#7BD35E',
    landB: '#4E9E3C',
    landC: '#2F6F28',
    pathUnlocked: '#FFF9D6',
    pathLocked: 'rgba(255,255,255,0.42)',
    accent: '#7BD35E',
    label: 'Łąka',
  },
  forest: {
    skyTop: '#4DA17C',
    skyBottom: '#BCE8CB',
    landA: '#44B970',
    landB: '#206F3D',
    landC: '#154727',
    pathUnlocked: '#FEF08A',
    pathLocked: 'rgba(255,255,255,0.42)',
    accent: '#44B970',
    label: 'Las',
  },
  desert: {
    skyTop: '#F7C14A',
    skyBottom: '#FFF1C4',
    landA: '#EDC27D',
    landB: '#C78A40',
    landC: '#8C5821',
    pathUnlocked: '#FFF9DB',
    pathLocked: 'rgba(255,255,255,0.42)',
    accent: '#F7C14A',
    label: 'Pustynia',
  },
  volcano: {
    skyTop: '#5C2224',
    skyBottom: '#C94B24',
    landA: '#4F3436',
    landB: '#2B1B1D',
    landC: '#FF7B29',
    pathUnlocked: '#FFE08A',
    pathLocked: 'rgba(255,255,255,0.34)',
    accent: '#FF6B35',
    label: 'Wulkan',
  },
  sky: {
    skyTop: '#4E9FF5',
    skyBottom: '#E0F2FF',
    landA: '#FFFFFF',
    landB: '#C7E2FF',
    landC: '#89BEEB',
    pathUnlocked: '#FFF3B0',
    pathLocked: 'rgba(255,255,255,0.52)',
    accent: '#62B6FF',
    label: 'Chmury',
  },
  fortress: {
    skyTop: '#4A344D',
    skyBottom: '#936B8E',
    landA: '#6D5D66',
    landB: '#463842',
    landC: '#2D2229',
    pathUnlocked: '#FFE082',
    pathLocked: 'rgba(255,255,255,0.35)',
    accent: '#C684B5',
    label: 'Twierdza',
  },
  night: {
    skyTop: '#11183B',
    skyBottom: '#2F3D78',
    landA: '#2B3563',
    landB: '#1B2242',
    landC: '#11162E',
    pathUnlocked: '#FFE899',
    pathLocked: 'rgba(255,255,255,0.32)',
    accent: '#7892FF',
    label: 'Noc',
  },
  ice: {
    skyTop: '#2E6CB8',
    skyBottom: '#D6F3FF',
    landA: '#EBF8FF',
    landB: '#90CAF9',
    landC: '#4D9AD6',
    pathUnlocked: '#FFF3B0',
    pathLocked: 'rgba(255,255,255,0.48)',
    accent: '#66E0FF',
    label: 'Lodowiec',
  },
  ocean: {
    skyTop: '#06334F',
    skyBottom: '#1AA6BA',
    landA: '#136D82',
    landB: '#0B4659',
    landC: '#FF758F',
    pathUnlocked: '#C6F8FF',
    pathLocked: 'rgba(255,255,255,0.32)',
    accent: '#2EC4B6',
    label: 'Głębia',
  },
  factory: {
    skyTop: '#331D1A',
    skyBottom: '#99542C',
    landA: '#5E4134',
    landB: '#38251E',
    landC: '#E09F3E',
    pathUnlocked: '#FFE18A',
    pathLocked: 'rgba(255,255,255,0.32)',
    accent: '#E09F3E',
    label: 'Fabryka',
  },
  crystal: {
    skyTop: '#1B0C33',
    skyBottom: '#5B2A94',
    landA: '#3D1D66',
    landB: '#220F3D',
    landC: '#E0AAFF',
    pathUnlocked: '#F6D6FF',
    pathLocked: 'rgba(255,255,255,0.34)',
    accent: '#C77DFF',
    label: 'Kryształy',
  },
  space: {
    skyTop: '#07091C',
    skyBottom: '#1C225E',
    landA: '#2D3466',
    landB: '#181C40',
    landC: '#64DFDF',
    pathUnlocked: '#9BF6EE',
    pathLocked: 'rgba(255,255,255,0.32)',
    accent: '#64DFDF',
    label: 'Kosmos',
  },
};

// Winding adventure paths aligned cleanly to each world's painted chart road,
// keeping stage 1 clear of the bottom-left compass rose and stage 5 right on the upper-right landmark.
const DEFAULT_NODE_POS = [
  { x: 96, y: 124 },
  { x: 158, y: 86 },
  { x: 214, y: 118 },
  { x: 274, y: 82 },
  { x: 332, y: 54 },
] as const;

const WORLD_NODE_POS: Partial<Record<number, ReadonlyArray<{ x: number; y: number }>>> = {
  // 1: Meadow island — beach -> cottage bridge -> village -> hillside -> castle
  1: [
    { x: 112, y: 128 },
    { x: 162, y: 112 },
    { x: 210, y: 92 },
    { x: 266, y: 80 },
    { x: 294, y: 46 },
  ],
  // 2: Desert — oasis -> dune ridge -> canyon bridge -> ruins -> pyramid
  2: [
    { x: 100, y: 128 },
    { x: 154, y: 118 },
    { x: 196, y: 90 },
    { x: 268, y: 88 },
    { x: 328, y: 46 },
  ],
  // 3: Volcano — southwest stone bridge -> ash ridge -> central bridge -> plateau -> citadel
  3: [
    { x: 104, y: 120 },
    { x: 162, y: 126 },
    { x: 222, y: 98 },
    { x: 280, y: 92 },
    { x: 326, y: 50 },
  ],
  // 6: Ice — camp outpost -> frozen lake -> arch bridge -> glacier ridge -> ice palace
  6: [
    { x: 104, y: 114 },
    { x: 162, y: 96 },
    { x: 212, y: 104 },
    { x: 280, y: 78 },
    { x: 344, y: 46 },
  ],
  // 7: Ocean — sandy shoal -> coral path -> kelp clearing -> sunken arch -> pearl dome
  7: [
    { x: 108, y: 132 },
    { x: 166, y: 128 },
    { x: 234, y: 120 },
    { x: 280, y: 96 },
    { x: 326, y: 52 },
  ],
  // SVG Atlas worlds (4: sky, 5: night, 8: factory, 9: crystal, 10: space)
  4: [
    { x: 64, y: 124 },
    { x: 132, y: 84 },
    { x: 204, y: 122 },
    { x: 274, y: 84 },
    { x: 342, y: 58 },
  ],
  5: [
    { x: 68, y: 122 },
    { x: 124, y: 80 },
    { x: 198, y: 118 },
    { x: 268, y: 80 },
    { x: 344, y: 54 },
  ],
  8: [
    { x: 64, y: 116 },
    { x: 132, y: 78 },
    { x: 184, y: 104 },
    { x: 272, y: 80 },
    { x: 342, y: 58 },
  ],
  9: [
    { x: 68, y: 122 },
    { x: 132, y: 88 },
    { x: 204, y: 120 },
    { x: 274, y: 86 },
    { x: 342, y: 56 },
  ],
  10: [
    { x: 62, y: 126 },
    { x: 132, y: 86 },
    { x: 204, y: 122 },
    { x: 274, y: 84 },
    { x: 342, y: 62 },
  ],
};

export function WorldMap({ lang, levelIndex, highestUnlocked, onSelectLevel }: WorldMapProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const t = UI_TEXT[lang];

  const safeIdx = Math.max(0, Math.min(LEVELS.length - 1, levelIndex));
  const currentWorldIdx = Math.floor(safeIdx / 5);
  const currentWorld = WORLDS[currentWorldIdx] ?? WORLDS[0];
  const currentWorldName = getWorldName(currentWorld.id, currentWorld.name, lang);
  const currentLevel = LEVELS[safeIdx];
  const currentLevelName = getLevelName(currentLevel.name, lang);
  const baseTheme = WORLD_BASE_THEME[currentWorld.id] ?? currentLevel.theme;
  const palette = WORLD_MAP_PALETTES[baseTheme];
  const chartSrc = WORLD_CHART_BY_ID[currentWorld.id];
  const showChart = Boolean(chartSrc && !failedSrcs[chartSrc]);
  const nodePositions = WORLD_NODE_POS[currentWorld.id] ?? DEFAULT_NODE_POS;

  const maxUnlockedWorldIdx = Math.floor(
    Math.max(0, Math.min(LEVELS.length - 1, highestUnlocked)) / 5
  );
  const canGoPrevWorld = currentWorldIdx > 0;
  const canGoNextWorld = currentWorldIdx < maxUnlockedWorldIdx;
  const hasNextLockedWorld = currentWorldIdx < WORLDS.length - 1 && !canGoNextWorld;

  const bossDef = currentLevel.hasBoss
    ? BOSS_DEFS[currentLevel.bossId ?? 'vampire']
    : null;

  const goWorld = (dir: -1 | 1) => {
    const nextWorldIdx = currentWorldIdx + dir;
    if (nextWorldIdx < 0 || nextWorldIdx > maxUnlockedWorldIdx) return;
    const targetWorld = WORLDS[nextWorldIdx];
    const frontierInWorld = Math.min(targetWorld.startIndex + 4, highestUnlocked);
    onSelectLevel(Math.max(targetWorld.startIndex, frontierInWorld));
  };

  return (
    <div className="w-full flex flex-col gap-2 [@media(max-height:520px)]:gap-1.5">
      {/* Frameless floating world stepper directly over the live scene */}
      <div className="flex items-center justify-between gap-2 px-1">
        <button
          type="button"
          onClick={() => goWorld(-1)}
          disabled={!canGoPrevWorld}
          aria-label={t.worldMap.prevWorld}
          className="shrink-0 w-9 h-9 [@media(max-height:520px)]:w-7 [@media(max-height:520px)]:h-7 rounded-full bg-[#1F1510]/72 hover:bg-[#FFD84D] hover:text-[#2C1A12] border border-[#FFF3C4]/45 shadow-[0_4px_12px_rgba(0,0,0,0.42)] flex items-center justify-center text-[#FFF8E1] cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={19} strokeWidth={2.8} />
        </button>

        <div className="flex-1 min-w-0 flex flex-col items-center leading-tight">
          <span className="font-display text-base sm:text-lg [@media(max-height:520px)]:text-sm font-bold text-[#FFFDF5] drop-shadow-[0_2px_4px_rgba(12,8,4,0.88)] truncate max-w-full">
            {t.worldMap.worldTitle(currentWorld.id, currentWorldName)}
          </span>
          <span className="text-[11px] font-bold text-[#FFE899] drop-shadow-[0_2px_4px_rgba(12,8,4,0.88)] tabular-nums">
            {t.worldMap.levelsProgress(highestUnlocked + 1, LEVELS.length)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goWorld(1)}
          disabled={!canGoNextWorld}
          aria-label={hasNextLockedWorld ? t.worldMap.nextWorldLocked : t.worldMap.nextWorld}
          title={hasNextLockedWorld ? t.worldMap.nextWorldLockedHint : t.worldMap.nextWorld}
          className="shrink-0 w-9 h-9 [@media(max-height:520px)]:w-7 [@media(max-height:520px)]:h-7 rounded-full bg-[#1F1510]/72 hover:bg-[#FFD84D] hover:text-[#2C1A12] border border-[#FFF3C4]/45 shadow-[0_4px_12px_rgba(0,0,0,0.42)] flex items-center justify-center text-[#FFF8E1] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
        >
          {hasNextLockedWorld ? (
            <Lock size={14} strokeWidth={2.6} />
          ) : (
            <ChevronRight size={19} strokeWidth={2.8} />
          )}
        </button>
      </div>

      {/* Frameless overhead cartographic adventure map */}
      <div
        className="relative w-full h-[182px] sm:h-[214px] md:h-[268px] [@media(max-height:520px)]:h-[168px] rounded-[24px] overflow-hidden select-none"
        style={{
          boxShadow:
            '0 18px 40px rgba(10, 6, 4, 0.58), inset 0 1px 0 rgba(255,248,220,0.38)',
        }}
      >
        {showChart && chartSrc ? (
          <img
            src={chartSrc}
            alt={t.worldMap.mapAlt(currentWorldName)}
            referrerPolicy="no-referrer"
            onError={() => setFailedSrcs((prev) => ({ ...prev, [chartSrc]: true }))}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
        ) : (
          <CartographicAtlasSvg worldId={currentWorld.id} theme={baseTheme} />
        )}

        {/* Gentle bottom scrim for crisp selected-stage caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/70 via-black/28 to-transparent"
        />

        {/* Winding trail overlay SVG */}
        <svg
          viewBox="0 0 400 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {nodePositions.slice(0, 4).map((from, i) => {
            const to = nodePositions[i + 1];
            const toLevelIdx = currentWorld.startIndex + i + 1;
            const unlockedSeg = isLevelUnlocked(toLevelIdx, highestUnlocked);
            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2 + (i % 2 === 0 ? -12 : 14);
            return (
              <g key={i}>
                <path
                  d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                  fill="none"
                  stroke="rgba(44,26,18,0.58)"
                  strokeWidth={unlockedSeg ? 8.5 : 5.5}
                  strokeDasharray={unlockedSeg ? '7 8' : '4 9'}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`}
                  fill="none"
                  stroke={unlockedSeg ? palette.pathUnlocked : palette.pathLocked}
                  strokeWidth={unlockedSeg ? 4.8 : 2.8}
                  strokeDasharray={unlockedSeg ? '7 8' : '4 9'}
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </svg>

        {/* Interactive Stage Nodes (5 per world) */}
        {nodePositions.map((pos, stageIdx) => {
          const targetIdx = currentWorld.startIndex + stageIdx;
          const stageLevel = LEVELS[targetIdx];
          const unlocked = isLevelUnlocked(targetIdx, highestUnlocked);
          const completed = targetIdx < highestUnlocked;
          const isFrontier = targetIdx === highestUnlocked;
          const isSelected = targetIdx === safeIdx;
          const isBoss = stageLevel?.hasBoss ?? stageIdx === 4;

          return (
            <button
              key={targetIdx}
              type="button"
              disabled={!unlocked}
              onClick={() => unlocked && onSelectLevel(targetIdx)}
              aria-label={
                unlocked
                  ? t.worldMap.levelAria(stageLevel.code, getLevelName(stageLevel.name, lang))
                  : t.worldMap.levelLockedAria(stageLevel.code)
              }
              aria-pressed={isSelected}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] flex flex-col items-center justify-center transition-transform ${
                isBoss
                  ? 'w-12 h-12 sm:w-13 sm:h-13 [@media(max-height:520px)]:w-10 [@media(max-height:520px)]:h-10'
                  : 'w-10 h-10 sm:w-11 sm:h-11 [@media(max-height:520px)]:w-9 [@media(max-height:520px)]:h-9'
              } ${
                !unlocked
                  ? 'bg-[#1B1210]/70 border-white/45 text-white/75 cursor-not-allowed scale-90 shadow-[0_3px_10px_rgba(0,0,0,0.45)]'
                  : isSelected
                  ? 'border-[#2C1A12] text-[#2C1A12] scale-115 z-10 cursor-pointer shadow-[0_0_0_4px_#FFD84D,0_5px_14px_rgba(0,0,0,0.5)]'
                  : completed
                  ? 'border-[#2C1A12] text-[#2C1A12] cursor-pointer hover:scale-110 shadow-[0_4px_10px_rgba(0,0,0,0.45)]'
                  : isFrontier
                  ? 'border-[#2C1A12] text-[#2C1A12] cursor-pointer hover:scale-110 shadow-[0_0_0_3px_rgba(255,216,77,0.9),0_4px_12px_rgba(0,0,0,0.48)]'
                  : 'border-[#2C1A12] text-[#2C1A12] cursor-pointer hover:scale-110 shadow-[0_4px_10px_rgba(0,0,0,0.45)]'
              }`}
              style={{
                left: `${(pos.x / 400) * 100}%`,
                top: `${(pos.y / 180) * 100}%`,
                backgroundColor: !unlocked
                  ? undefined
                  : completed
                  ? '#6FE38B'
                  : isBoss
                  ? '#FF7B54'
                  : '#FFE066',
              }}
            >
              {!unlocked ? (
                <Lock size={14} strokeWidth={2.6} />
              ) : isBoss ? (
                <Skull size={17} strokeWidth={2.5} />
              ) : (
                <span className="font-display text-sm sm:text-base [@media(max-height:520px)]:text-xs font-bold leading-none tabular-nums">
                  {stageIdx + 1}
                </span>
              )}

              {completed && unlocked && (
                <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-[#FFD84D] border-2 border-[#2C1A12] flex items-center justify-center">
                  <Check size={9} strokeWidth={3.5} />
                </span>
              )}
              {isFrontier && !completed && unlocked && (
                <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#F48C25] border-2 border-[#2C1A12] flex items-center justify-center text-[#FFFDF5]">
                  <Star size={10} fill="#FFFDF5" strokeWidth={2} />
                </span>
              )}
            </button>
          );
        })}

        {/* Selected level caption resting cleanly on the bottom scrim */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 pb-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center gap-2 text-[#FFFDF5]">
            <span className="font-display text-xs sm:text-sm font-bold text-[#FFD84D] tabular-nums shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              {currentLevel.code}
            </span>
            <span className="font-display text-xs sm:text-sm font-bold truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              {currentLevelName}
            </span>
          </div>
          {bossDef ? (
            <span className="shrink-0 inline-flex items-center gap-1 font-display text-[11px] font-bold text-[#FFD84D] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              <Skull size={12} strokeWidth={2.5} />
              <span>{getBossName(currentLevel.bossId ?? 'vampire', bossDef.name, lang)}</span>
            </span>
          ) : (
            <span className="shrink-0 text-[11px] font-bold text-[#FFF8E1]/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              {THEME_LABELS[lang][baseTheme]}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
