import { ChevronLeft, ChevronRight, Lock, Play, Trophy, User, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BtDevice,
  BtRole,
  BtStatus,
  BtTransportKind,
} from '../game/bluetooth';
import { SKIN_LIST } from '../game/constants';
import { LEVELS, WORLDS } from '../game/levels';
import { getSkinName, getSkinPerk, Language, UI_TEXT } from '../game/i18n';
import { GameMode, LevelTheme, SkinId } from '../game/types';
import { BluetoothLobbyPanel } from './BluetoothLobbyPanel';
import { CapybaraFullPreview } from './CapybaraFullPreview';
import { TitleEmblem } from './Icons';
import { LanguageToggle } from './LanguageToggle';
import { PWAInstallButton } from './PWAInstallButton';
import { TitleBackdropFallback } from './AtlasMaps';
import { WORLD_BASE_THEME, WORLD_MAP_BY_ID, WorldMap } from './WorldMap';

interface TitleScreenProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  mode: GameMode;
  skinP1: SkinId;
  skinP2: SkinId;
  unlockedSkins: SkinId[];
  levelIndex: number;
  highestUnlocked: number;
  bestScore: number;
  onModeChange: (mode: GameMode) => void;
  onSkinChange: (playerId: 1 | 2, skin: SkinId) => void;
  onLevelChange: (index: number) => void;
  onOpenHighScores: () => void;
  onStart: () => void;
  btTransport: BtTransportKind;
  btStatus: BtStatus;
  btRole: BtRole | null;
  btPeerName: string;
  btErrorCode: string;
  btPairedDevices: BtDevice[];
  btShowDevicePicker: boolean;
  onBtHost: () => void;
  onBtToggleJoin: () => void;
  onBtRefreshDevices: () => void;
  onBtOpenSettings: () => void;
  onBtConnectDevice: (device: BtDevice) => void;
  onBtConnectWebBt: () => void;
  onBtDisconnect: () => void;
}

const PEDESTAL_THEME: Record<
  LevelTheme,
  { accent: string; accentDark: string; glow: string; vignette: string }
> = {
  meadow: {
    accent: '#7BD35E',
    accentDark: '#2F6F28',
    glow: 'rgba(123, 211, 94, 0.56)',
    vignette: 'rgba(18, 42, 16, 0.46)',
  },
  forest: {
    accent: '#44B970',
    accentDark: '#1C5732',
    glow: 'rgba(68, 185, 112, 0.56)',
    vignette: 'rgba(10, 36, 20, 0.5)',
  },
  desert: {
    accent: '#F7C14A',
    accentDark: '#9A6010',
    glow: 'rgba(247, 193, 74, 0.6)',
    vignette: 'rgba(54, 28, 6, 0.48)',
  },
  volcano: {
    accent: '#FF6B35',
    accentDark: '#872208',
    glow: 'rgba(255, 107, 53, 0.62)',
    vignette: 'rgba(38, 10, 6, 0.56)',
  },
  sky: {
    accent: '#62B6FF',
    accentDark: '#1F5C9E',
    glow: 'rgba(98, 182, 255, 0.58)',
    vignette: 'rgba(14, 34, 64, 0.4)',
  },
  fortress: {
    accent: '#C684B5',
    accentDark: '#592B4E',
    glow: 'rgba(198, 132, 181, 0.55)',
    vignette: 'rgba(28, 12, 26, 0.52)',
  },
  night: {
    accent: '#7892FF',
    accentDark: '#2A3B8F',
    glow: 'rgba(120, 146, 255, 0.58)',
    vignette: 'rgba(8, 12, 34, 0.56)',
  },
  ice: {
    accent: '#66E0FF',
    accentDark: '#197594',
    glow: 'rgba(102, 224, 255, 0.6)',
    vignette: 'rgba(8, 28, 48, 0.46)',
  },
  ocean: {
    accent: '#2EC4B6',
    accentDark: '#0D5E5C',
    glow: 'rgba(46, 196, 182, 0.6)',
    vignette: 'rgba(4, 28, 38, 0.48)',
  },
  factory: {
    accent: '#E09F3E',
    accentDark: '#7A470E',
    glow: 'rgba(224, 159, 62, 0.58)',
    vignette: 'rgba(36, 18, 8, 0.54)',
  },
  crystal: {
    accent: '#C77DFF',
    accentDark: '#5C1F8C',
    glow: 'rgba(199, 125, 255, 0.62)',
    vignette: 'rgba(20, 6, 38, 0.56)',
  },
  space: {
    accent: '#64DFDF',
    accentDark: '#185A75',
    glow: 'rgba(100, 223, 223, 0.6)',
    vignette: 'rgba(6, 8, 28, 0.54)',
  },
};

export function TitleScreen({
  lang,
  onLanguageChange,
  mode,
  skinP1,
  skinP2,
  unlockedSkins,
  levelIndex,
  highestUnlocked,
  bestScore,
  onModeChange,
  onSkinChange,
  onLevelChange,
  onOpenHighScores,
  onStart,
  btTransport,
  btStatus,
  btRole,
  btPeerName,
  btErrorCode,
  btPairedDevices,
  btShowDevicePicker,
  onBtHost,
  onBtToggleJoin,
  onBtRefreshDevices,
  onBtOpenSettings,
  onBtConnectDevice,
  onBtConnectWebBt,
  onBtDisconnect,
}: TitleScreenProps) {
  const t = UI_TEXT[lang];
  const initialSkinIdx = Math.max(
    0,
    SKIN_LIST.findIndex((s) => s.id === skinP1)
  );
  const initialSkinP2Idx = Math.max(
    0,
    SKIN_LIST.findIndex((s) => s.id === skinP2)
  );
  const [previewIdx, setPreviewIdx] = useState(initialSkinIdx);
  const [previewIdxP2, setPreviewIdxP2] = useState(initialSkinP2Idx);
  const [failedBackdrops, setFailedBackdrops] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const idx = SKIN_LIST.findIndex((s) => s.id === skinP1);
    if (idx >= 0 && SKIN_LIST[previewIdx]?.id !== skinP1) {
      if (unlockedSkins.includes(SKIN_LIST[previewIdx]?.id ?? 'scarf')) {
        setPreviewIdx(idx);
      }
    }
  }, [skinP1, unlockedSkins, previewIdx]);

  useEffect(() => {
    const idx = SKIN_LIST.findIndex((s) => s.id === skinP2);
    if (idx >= 0 && SKIN_LIST[previewIdxP2]?.id !== skinP2) {
      if (unlockedSkins.includes(SKIN_LIST[previewIdxP2]?.id ?? 'scarf')) {
        setPreviewIdxP2(idx);
      }
    }
  }, [skinP2, unlockedSkins, previewIdxP2]);

  const safeLevelIdx = Math.max(0, Math.min(LEVELS.length - 1, levelIndex));
  const currentWorldIdx = Math.floor(safeLevelIdx / 5);
  const currentWorld = WORLDS[currentWorldIdx] ?? WORLDS[0];
  const baseTheme = WORLD_BASE_THEME[currentWorld.id] ?? LEVELS[safeLevelIdx].theme;
  const pedestal = PEDESTAL_THEME[baseTheme];
  const backdropSrc = WORLD_MAP_BY_ID[currentWorld.id];

  const currentSkin = SKIN_LIST[previewIdx] ?? SKIN_LIST[0];
  const isSkinUnlocked = unlockedSkins.includes(currentSkin.id);

  const currentSkinP2 = SKIN_LIST[previewIdxP2] ?? SKIN_LIST[0];
  const isSkinP2Unlocked = unlockedSkins.includes(currentSkinP2.id);

  const stepSkin = (dir: -1 | 1) => {
    const nextIdx = (previewIdx + dir + SKIN_LIST.length) % SKIN_LIST.length;
    setPreviewIdx(nextIdx);
    const nextSkin = SKIN_LIST[nextIdx];
    if (unlockedSkins.includes(nextSkin.id)) {
      onSkinChange(1, nextSkin.id);
    }
  };

  const stepP2Skin = (dir: -1 | 1) => {
    const nextIdx = (previewIdxP2 + dir + SKIN_LIST.length) % SKIN_LIST.length;
    setPreviewIdxP2(nextIdx);
    const nextSkin = SKIN_LIST[nextIdx];
    if (unlockedSkins.includes(nextSkin.id)) {
      onSkinChange(2, nextSkin.id);
    }
  };

  const isTwoPlayer = mode === '2p';
  const btConnected = btStatus === 'connected';
  const canStart = !isTwoPlayer || (btConnected && btRole === 'host');
  const isGuestWaiting = isTwoPlayer && btConnected && btRole === 'guest';

  const renderPedestal = (opts: {
    playerLabel?: string;
    accentBorder: string;
    labelBg: string;
    labelText: string;
    skin: typeof currentSkin;
    skinIndex: number;
    unlocked: boolean;
    onStep: (dir: -1 | 1) => void;
    prevAriaLabel: string;
    nextAriaLabel: string;
    compact: boolean;
  }) => {
    const {
      playerLabel,
      accentBorder,
      labelBg,
      labelText,
      skin,
      skinIndex,
      unlocked,
      onStep,
      prevAriaLabel,
      nextAriaLabel,
      compact,
    } = opts;

    return (
      <div className={`flex flex-col items-center ${compact ? 'min-w-0' : ''}`}>
        {playerLabel && (
          <span
            className="mb-0.5 rounded-lg px-2 py-0.5 font-display text-[11px] font-bold leading-none border border-[#2C1A12]/60 shadow-sm"
            style={{ backgroundColor: labelBg, color: labelText }}
          >
            {playerLabel}
          </span>
        )}

        <div className={`flex items-center justify-center ${compact ? 'gap-1 sm:gap-1.5' : 'gap-2 sm:gap-4'}`}>
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label={prevAriaLabel}
            className={`shrink-0 ${
              compact
                ? 'w-8 h-8 sm:w-9 sm:h-9 [@media(max-height:520px)]:w-7 [@media(max-height:520px)]:h-7'
                : 'w-10 h-10 sm:w-11 sm:h-11 [@media(max-height:520px)]:w-9 [@media(max-height:520px)]:h-9'
            } rounded-full bg-[#1F1510]/74 hover:bg-[#FFD84D] hover:text-[#2C1A12] border border-[#FFF3C4]/45 shadow-[0_6px_16px_rgba(0,0,0,0.45)] flex items-center justify-center text-[#FFF8E1] cursor-pointer transition-colors active:scale-95`}
          >
            <ChevronLeft size={compact ? 18 : 23} strokeWidth={2.8} />
          </button>

          <div className="relative flex flex-col items-center">
            {/* Luminous storybook radial ground glow & pedestal */}
            <div
              aria-hidden="true"
              className={`absolute ${
                compact
                  ? 'bottom-7 [@media(max-height:520px)]:bottom-6 w-28 h-8 sm:w-32 sm:h-10 [@media(max-height:520px)]:w-24 [@media(max-height:520px)]:h-7'
                  : 'bottom-7 [@media(max-height:520px)]:bottom-5 w-44 h-12 sm:w-52 sm:h-14 [@media(max-height:520px)]:w-36 [@media(max-height:520px)]:h-9'
              } rounded-full`}
              style={{
                background: `radial-gradient(ellipse at 50% 42%, #FFFDF5 0%, ${pedestal.accent} 48%, ${pedestal.accentDark} 88%, transparent 100%)`,
                boxShadow: `0 0 ${compact ? '24px' : '38px'} ${pedestal.glow}, 0 8px 18px rgba(0,0,0,0.42)`,
                border: `2px solid ${accentBorder}`,
              }}
            />

            {!unlocked && (
              <div className="absolute -top-1 right-0 z-10 flex items-center gap-0.5 rounded-xl bg-[#1F1510]/88 border border-[#FFD84D]/75 px-1.5 py-0.5 text-[9px] font-display font-bold text-[#FFD84D] shadow-md">
                <Lock size={9} strokeWidth={2.6} />
                <span>{skin.unlockLabel}</span>
              </div>
            )}

            <div
              className={`relative z-[2] ${
                compact
                  ? '-mb-2.5 [@media(max-height:520px)]:scale-[0.82] [@media(max-height:520px)]:-my-4'
                  : '-mb-3 [@media(max-height:520px)]:scale-[0.84] [@media(max-height:520px)]:-my-3'
              } drop-shadow-[0_10px_14px_rgba(0,0,0,0.42)]`}
            >
              <CapybaraFullPreview
                skin={skin.id}
                width={compact ? 116 : 176}
                height={compact ? 94 : 132}
                scale={compact ? 1.48 : 2.0}
                locked={!unlocked}
              />
            </div>

            {/* Character Name & Perk */}
            <div className="relative z-[3] flex flex-col items-center mb-1 [@media(max-height:520px)]:mb-0">
              <div
                className={`rounded-xl bg-[#1F1510]/86 border ${
                  compact ? 'px-2.5 py-0.5' : 'px-3.5 py-0.5'
                } shadow-[0_4px_12px_rgba(0,0,0,0.45)] flex items-center gap-1`}
                style={{ borderColor: accentBorder }}
              >
                <span
                  className={`font-display ${
                    compact
                      ? 'text-xs sm:text-sm [@media(max-height:520px)]:text-[11px]'
                      : 'text-sm sm:text-base [@media(max-height:520px)]:text-xs'
                  } font-bold text-[#FFFDF5] whitespace-nowrap`}
                >
                  {getSkinName(skin.id, skin.name, lang)}
                </span>
                <span className="text-[10px] font-bold text-[#FFD84D] tabular-nums">
                  {skinIndex + 1}/{SKIN_LIST.length}
                </span>
              </div>
              <span
                className={`mt-1 font-display ${
                  compact ? 'text-[10px] max-w-[140px]' : 'text-[11px] sm:text-xs max-w-[230px]'
                } font-bold text-[#FFF8E1] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] text-center leading-tight`}
              >
                {unlocked
                  ? getSkinPerk(skin.id, skin.perkLabel, lang)
                  : t.title.unlockLevel(skin.unlockLabel)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label={nextAriaLabel}
            className={`shrink-0 ${
              compact
                ? 'w-8 h-8 sm:w-9 sm:h-9 [@media(max-height:520px)]:w-7 [@media(max-height:520px)]:h-7'
                : 'w-10 h-10 sm:w-11 sm:h-11 [@media(max-height:520px)]:w-9 [@media(max-height:520px)]:h-9'
            } rounded-full bg-[#1F1510]/74 hover:bg-[#FFD84D] hover:text-[#2C1A12] border border-[#FFF3C4]/45 shadow-[0_6px_16px_rgba(0,0,0,0.45)] flex items-center justify-center text-[#FFF8E1] cursor-pointer transition-colors active:scale-95`}
          >
            <ChevronRight size={compact ? 18 : 23} strokeWidth={2.8} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-10 flex flex-col justify-between overflow-hidden"
      style={{
        paddingTop: 'max(12px, env(safe-area-inset-top))',
        paddingLeft: 'max(14px, env(safe-area-inset-left))',
        paddingRight: 'max(14px, env(safe-area-inset-right))',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Full-bleed illustrated storybook backdrop synced to active world */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#18120E]" aria-hidden="true">
        {backdropSrc && !failedBackdrops[backdropSrc] ? (
          <img
            key={backdropSrc}
            src={backdropSrc}
            alt=""
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedBackdrops((prev) => ({ ...prev, [backdropSrc]: true }))
            }
            className="w-full h-full object-cover scale-[1.03] opacity-90 transition-opacity duration-500"
            draggable={false}
          />
        ) : (
          <TitleBackdropFallback theme={baseTheme} />
        )}
        {/* Rich atmospheric color-matched vignette so hero, emblem & map pop crisply */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0.08) 0%, ${pedestal.vignette} 72%, rgba(10,6,4,0.72) 100%)`,
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background: 'linear-gradient(to top, rgba(12, 8, 5, 0.68) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Top Floating Corner Controls — harmonized storybook warm-obsidian style */}
      <div className="flex items-center justify-between gap-2 w-full max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenHighScores}
            aria-label={t.title.bestAria}
            className="rounded-2xl bg-[#1F1510]/78 hover:bg-[#2C1E16]/90 border border-[#FFD84D]/55 px-3 sm:px-3.5 py-2 [@media(max-height:520px)]:py-1.5 font-display text-sm font-bold text-[#FFE885] shadow-[0_4px_14px_rgba(0,0,0,0.42)] cursor-pointer flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <Trophy size={17} strokeWidth={2.5} className="text-[#FFD84D]" />
            <span className="hidden sm:inline">{t.title.best}</span>
            {bestScore > 0 && (
              <span className="rounded-lg bg-[#FFD84D] text-[#2C1A12] px-1.5 py-0.5 text-[11px] leading-none font-bold tabular-nums">
                {bestScore}
              </span>
            )}
          </button>

          <LanguageToggle lang={lang} onChange={onLanguageChange} variant="floating" />
          <PWAInstallButton lang={lang} />
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1 p-1 rounded-2xl bg-[#1F1510]/78 border border-[#FFF3C4]/35 shadow-[0_4px_14px_rgba(0,0,0,0.38)]"
            role="group"
            aria-label={t.title.gameMode}
          >
            <button
              type="button"
              onClick={() => onModeChange('1p')}
              aria-pressed={mode === '1p'}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 [@media(max-height:520px)]:py-1 rounded-xl font-display text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                mode === '1p'
                  ? 'bg-[#80ED99] text-[#1A2E20]'
                  : 'text-[#FBF3D5]/85 hover:text-white'
              }`}
            >
              <User size={14} strokeWidth={2.6} />
              <span>{t.playerTag(1)}</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('2p')}
              aria-pressed={mode === '2p'}
              className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 [@media(max-height:520px)]:py-1 rounded-xl font-display text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                mode === '2p'
                  ? 'bg-[#FF856E] text-[#2C1A12]'
                  : 'text-[#FBF3D5]/85 hover:text-white'
              }`}
            >
              <Users size={14} strokeWidth={2.6} />
              <span>{t.playerTag(2)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Showcase Area: balanced landscape split on desktop & mobile landscape */}
      <div className="flex-1 min-h-0 flex flex-col md:flex-row [@media(max-height:520px)]:flex-row items-center justify-center md:justify-between [@media(max-height:520px)]:justify-between gap-2 sm:gap-4 md:gap-8 [@media(max-height:520px)]:gap-5 w-full max-w-[1160px] mx-auto px-1 sm:px-3">
        {/* Left Column: Hand-painted Logo + Live Hero Pedestal(s) */}
        <div className="flex flex-col items-center justify-center gap-1 md:gap-2 [@media(max-height:520px)]:gap-0.5 md:flex-1 [@media(max-height:520px)]:flex-1">
          <div
            className={
              isTwoPlayer
                ? 'w-[195px] sm:w-[245px] md:w-[300px] [@media(max-height:520px)]:w-[160px]'
                : 'w-[225px] sm:w-[290px] md:w-[375px] [@media(max-height:520px)]:w-[198px]'
            }
          >
            <TitleEmblem />
          </div>

          {isTwoPlayer ? (
            <div className="flex items-start justify-center gap-2 sm:gap-4 md:gap-5 [@media(max-height:520px)]:gap-2 mt-1 [@media(max-height:520px)]:mt-0">
              {renderPedestal({
                playerLabel: t.playerTag(1),
                accentBorder: 'rgba(128, 237, 153, 0.8)',
                labelBg: '#80ED99',
                labelText: '#1A2E20',
                skin: currentSkin,
                skinIndex: previewIdx,
                unlocked: isSkinUnlocked,
                onStep: stepSkin,
                prevAriaLabel: t.title.prevSkinP1,
                nextAriaLabel: t.title.nextSkinP1,
                compact: true,
              })}
              {renderPedestal({
                playerLabel: t.playerTag(2),
                accentBorder: 'rgba(255, 133, 110, 0.85)',
                labelBg: '#FF856E',
                labelText: '#2C1A12',
                skin: currentSkinP2,
                skinIndex: previewIdxP2,
                unlocked: isSkinP2Unlocked,
                onStep: stepP2Skin,
                prevAriaLabel: t.title.prevSkinP2,
                nextAriaLabel: t.title.nextSkinP2,
                compact: true,
              })}
            </div>
          ) : (
            <div className="mt-1 [@media(max-height:520px)]:mt-0">
              {renderPedestal({
                accentBorder: 'rgba(255, 243, 196, 0.5)',
                labelBg: '#80ED99',
                labelText: '#1A2E20',
                skin: currentSkin,
                skinIndex: previewIdx,
                unlocked: isSkinUnlocked,
                onStep: stepSkin,
                prevAriaLabel: t.title.prevSkin,
                nextAriaLabel: t.title.nextSkin,
                compact: false,
              })}
            </div>
          )}
        </div>

        {/* Right Column: Frameless Cartographic Overworld Map + Bluetooth Lobby (2P) + Luminous Play CTA */}
        <div
          className={`w-full max-w-[490px] md:max-w-[540px] [@media(max-height:520px)]:max-w-[410px] flex flex-col items-center ${
            isTwoPlayer ? 'gap-2 md:gap-2.5 [@media(max-height:520px)]:gap-1' : 'gap-3 md:gap-4 [@media(max-height:520px)]:gap-2'
          } md:flex-1`}
        >
          <div className={isTwoPlayer ? 'w-full max-w-[420px] [@media(max-height:520px)]:max-w-[275px]' : 'w-full'}>
            <WorldMap
              lang={lang}
              levelIndex={safeLevelIdx}
              highestUnlocked={isGuestWaiting ? safeLevelIdx : highestUnlocked}
              onSelectLevel={isGuestWaiting ? () => {} : onLevelChange}
            />
          </div>

          {isTwoPlayer && (
            <BluetoothLobbyPanel
              lang={lang}
              transport={btTransport}
              status={btStatus}
              role={btRole}
              peerName={btPeerName}
              errorCode={btErrorCode}
              pairedDevices={btPairedDevices}
              showDevicePicker={btShowDevicePicker}
              onHost={onBtHost}
              onToggleJoin={onBtToggleJoin}
              onRefreshDevices={onBtRefreshDevices}
              onOpenSettings={onBtOpenSettings}
              onConnectDevice={onBtConnectDevice}
              onConnectWebBt={onBtConnectWebBt}
              onDisconnect={onBtDisconnect}
            />
          )}

          <button
            type="button"
            data-start="true"
            disabled={!canStart}
            onClick={onStart}
            className={`w-full max-w-[300px] [@media(max-height:520px)]:max-w-[240px] rounded-2xl ${
              isTwoPlayer ? 'py-2.5 sm:py-3 [@media(max-height:520px)]:py-1.5' : 'py-3 sm:py-3.5 [@media(max-height:520px)]:py-2'
            } px-5 font-display ${
              canStart
                ? 'btn-play-android text-2xl [@media(max-height:520px)]:text-lg text-[#2C1A12] cursor-pointer'
                : 'bg-[#3B3028]/90 border-2 border-[#FFF3C4]/25 text-[#E6DEC8]/85 text-sm [@media(max-height:520px)]:text-xs cursor-not-allowed'
            } font-bold flex items-center justify-center gap-2 tracking-wide`}
            style={
              canStart
                ? {
                    boxShadow:
                      '0 10px 26px rgba(242, 123, 29, 0.45), 0 5px 0 #2C1A12, inset 0 3px 0 rgba(255,255,255,0.65)',
                  }
                : undefined
            }
          >
            {canStart && <Play size={22} fill="#2C1A12" strokeWidth={2.5} />}
            <span>
              {canStart
                ? t.title.play
                : isGuestWaiting
                ? t.bt.guestWaitStart
                : t.bt.connectToPlay}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
