import { Music, Sparkles, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SKINS } from '../game/constants';
import {
  getLevelName,
  getSkinName,
  getSkinPerk,
  Language,
  UI_TEXT,
} from '../game/i18n';
import { HudSnapshot, SkinId } from '../game/types';
import { CapybaraAvatar } from './Icons';
import { LanguageToggle } from './LanguageToggle';

interface StatusModalProps {
  lang: Language;
  onLanguageChange?: (lang: Language) => void;
  hud: HudSnapshot;
  canSaveScore: boolean;
  scoreSaved: boolean;
  onSaveScore: (name: string) => void;
  onOpenHighScores: () => void;
  onEquipSkin?: (skin: SkinId) => void;
  onToggleMusic?: () => void;
  onRedeemCode?: (code: string) => boolean;
  onResume: () => void;
  onRestart: () => void;
  onNextLevel: () => void;
  onTitle: () => void;
  isBtGuest?: boolean;
}

export function StatusModal({
  lang,
  onLanguageChange,
  hud,
  canSaveScore,
  scoreSaved,
  onSaveScore,
  onOpenHighScores,
  onEquipSkin,
  onToggleMusic,
  onRedeemCode,
  onResume,
  onRestart,
  onNextLevel,
  onTitle,
  isBtGuest = false,
}: StatusModalProps) {
  const t = UI_TEXT[lang];
  const [nameInput, setNameInput] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [codeStatus, setCodeStatus] = useState<'idle' | 'ok' | 'error'>('idle');
  const [equipped, setEquipped] = useState(false);
  const isPause = hud.phase === 'paused';
  const isVictory = hud.phase === 'victory';
  const mainSkin = hud.players[0]?.skin ?? 'scarf';
  const unlockedSkinDef =
    isVictory && hud.newlyUnlockedSkin ? SKINS[hud.newlyUnlockedSkin] : null;

  useEffect(() => {
    setEquipped(false);
    setCodeStatus('idle');
  }, [hud.newlyUnlockedSkin, hud.phase]);

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onRedeemCode || !codeInput.trim()) return;
    const ok = onRedeemCode(codeInput);
    if (ok) {
      setCodeInput('');
      setCodeStatus('ok');
    } else {
      setCodeStatus('error');
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveScore(nameInput.trim() || t.status.defaultName);
  };

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center p-2 sm:p-4 bg-[#2C1A12]/45">
      <div
        role="dialog"
        aria-modal="true"
        className="card-ink relative rounded-3xl w-full max-w-[420px] max-h-[94dvh] overflow-y-auto p-4 sm:p-6 [@media(max-height:520px)]:p-3 flex flex-col items-center gap-2.5 sm:gap-3.5 [@media(max-height:520px)]:gap-1.5 text-center"
      >
        {isPause && onLanguageChange && (
          <div className="absolute top-3 right-3 [@media(max-height:520px)]:top-2 [@media(max-height:520px)]:right-2">
            <LanguageToggle lang={lang} onChange={onLanguageChange} variant="card" />
          </div>
        )}

        <div className="[@media(max-height:520px)]:scale-75 [@media(max-height:520px)]:-my-2">
          <CapybaraAvatar skin={mainSkin} size={60} />
        </div>

        <div>
          <h2 className="font-display text-2xl sm:text-3xl [@media(max-height:520px)]:text-xl font-bold text-[#2C1A12]">
            {isPause
              ? t.status.pause
              : isVictory
              ? t.status.victory
              : t.status.defeat}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-[#5C3C2D] mt-0.5 [@media(max-height:520px)]:mt-0">
            {hud.levelCode} · {getLevelName(hud.levelName, lang)}
          </p>
        </div>

        <div className="w-full grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-[#FFF9E6] border-2 border-[#2C1A12] py-1.5 sm:py-2 [@media(max-height:520px)]:py-1 px-1">
            <div className="text-[10px] font-bold text-[#5C3C2D] uppercase">
              {t.status.score}
            </div>
            <div className="font-display text-lg font-bold text-[#2C1A12] tabular-nums">
              {hud.totalScore}
            </div>
          </div>

          <div className="rounded-xl bg-[#FFF9E6] border-2 border-[#2C1A12] py-1.5 sm:py-2 [@media(max-height:520px)]:py-1 px-1">
            <div className="text-[10px] font-bold text-[#5C3C2D] uppercase">
              {isVictory ? t.status.time : t.status.progress}
            </div>
            <div className="font-display text-lg font-bold text-[#2C1A12] tabular-nums">
              {isVictory
                ? `${Math.round(hud.elapsed)}s`
                : `${hud.progressPct}%`}
            </div>
          </div>

          <div className="rounded-xl bg-[#FFF9E6] border-2 border-[#2C1A12] py-1.5 sm:py-2 [@media(max-height:520px)]:py-1 px-1">
            <div className="text-[10px] font-bold text-[#5C3C2D] uppercase">
              {t.status.record}
            </div>
            <div className="font-display text-lg font-bold text-[#2C1A12] tabular-nums">
              {hud.bestScore}
            </div>
          </div>
        </div>

        {unlockedSkinDef && (
          <div className="w-full rounded-2xl bg-[#FFE99E] border-2 border-[#2C1A12] px-3 py-2 flex items-center justify-between gap-2 text-left">
            <div className="flex items-center gap-2 min-w-0">
              <div className="shrink-0 rounded-xl bg-[#FFFDF5] border-2 border-[#2C1A12] p-0.5">
                <CapybaraAvatar skin={unlockedSkinDef.id} size={40} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#8A4A12]">
                  <Sparkles size={11} />
                  <span>{t.status.newSkinUnlocked}</span>
                </div>
                <div className="font-display text-sm font-bold text-[#2C1A12] truncate">
                  {getSkinName(unlockedSkinDef.id, unlockedSkinDef.name, lang)}
                </div>
                <div className="text-[11px] font-semibold text-[#5C3C2D] truncate">
                  {getSkinPerk(unlockedSkinDef.id, unlockedSkinDef.perkLabel, lang)}
                </div>
              </div>
            </div>
            {onEquipSkin && (
              <button
                type="button"
                disabled={equipped}
                onClick={() => {
                  onEquipSkin(unlockedSkinDef.id);
                  setEquipped(true);
                }}
                className={`btn-ink shrink-0 rounded-xl px-3 py-1.5 font-display text-xs font-bold text-[#2C1A12] whitespace-nowrap ${
                  equipped
                    ? 'bg-[#82BFA8] cursor-default'
                    : 'bg-[#F48C25] hover:bg-[#FF9C38] cursor-pointer'
                }`}
              >
                {equipped ? t.status.equipped : t.status.equip}
              </button>
            )}
          </div>
        )}

        {hud.cheatMode && (
          <div className="w-full rounded-xl bg-[#FFF3CD] border-2 border-[#B37313] px-3 py-1.5 text-xs font-display font-bold text-[#6E450A]">
            {t.status.cheatActive}
          </div>
        )}

        {!isPause && !hud.cheatMode && canSaveScore && !scoreSaved && (
          <form onSubmit={handleSave} className="w-full flex items-center gap-2">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              maxLength={16}
              placeholder={t.status.namePlaceholder}
              aria-label={t.status.nameAria}
              className="flex-1 min-w-0 rounded-xl bg-[#FFFDF5] border-2 border-[#2C1A12] px-3 py-1.5 font-display text-sm font-semibold text-[#2C1A12] outline-none focus:border-[#F48C25]"
            />
            <button
              type="submit"
              className="btn-ink rounded-xl bg-[#F7D560] hover:bg-[#FFE07D] px-3.5 py-1.5 font-display text-sm font-bold text-[#2C1A12] cursor-pointer whitespace-nowrap"
            >
              {t.status.save}
            </button>
          </form>
        )}

        {!isPause && !hud.cheatMode && scoreSaved && (
          <div className="text-xs font-display font-bold text-[#2F7A4D]">
            {t.status.scoreSaved}
          </div>
        )}

        <div className="w-full flex flex-col gap-2 [@media(max-height:520px)]:gap-1.5 pt-1 [@media(max-height:520px)]:pt-0">
          {isBtGuest && (
            <div className="w-full rounded-xl bg-[#1B2B40]/90 border-2 border-[#62B6FF]/60 px-3 py-1.5 text-xs font-display font-bold text-[#CFEAFF]">
              {t.bt.guestControlsNote}
            </div>
          )}

          {isPause ? (
            <>
              {!isBtGuest && (
                <button
                  type="button"
                  onClick={onResume}
                  className="btn-ink w-full rounded-xl bg-[#82BFA8] hover:bg-[#93CEB8] py-2.5 [@media(max-height:520px)]:py-1.5 font-display text-lg [@media(max-height:520px)]:text-base font-bold text-[#2C1A12] cursor-pointer"
                >
                  {t.status.resume}
                </button>
              )}
              {onToggleMusic && (
                <button
                  type="button"
                  onClick={onToggleMusic}
                  aria-pressed={hud.musicEnabled}
                  className={`btn-ink w-full rounded-xl py-1.5 font-display text-sm font-bold text-[#2C1A12] cursor-pointer flex items-center justify-center gap-1.5 ${
                    hud.musicEnabled ? 'bg-[#FFE59E]' : 'bg-[#E7D8B4]'
                  }`}
                >
                  <Music size={15} />
                  <span>{hud.musicEnabled ? t.status.musicStatusOn : t.status.musicStatusOff}</span>
                </button>
              )}
              {!isBtGuest && onRedeemCode && (
                <div className="w-full flex flex-col gap-1 pt-0.5">
                  <form onSubmit={handleCodeSubmit} className="w-full flex items-center gap-2">
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => {
                        setCodeInput(e.target.value);
                        if (codeStatus !== 'idle') setCodeStatus('idle');
                      }}
                      maxLength={24}
                      placeholder={t.status.codePlaceholder}
                      aria-label={t.status.codeAria}
                      autoComplete="off"
                      className="flex-1 min-w-0 rounded-xl bg-[#FFFDF5] border-2 border-[#2C1A12] px-3 py-1.5 font-display text-sm font-semibold text-[#2C1A12] outline-none focus:border-[#F48C25]"
                    />
                    <button
                      type="submit"
                      className="btn-ink shrink-0 rounded-xl bg-[#F7D560] hover:bg-[#FFE07D] px-3.5 py-1.5 font-display text-sm font-bold text-[#2C1A12] cursor-pointer whitespace-nowrap"
                    >
                      OK
                    </button>
                  </form>
                  {codeStatus === 'ok' && (
                    <div className="text-[11px] font-display font-bold text-[#2F7A4D]">
                      {t.status.codeOk}
                    </div>
                  )}
                  {codeStatus === 'error' && (
                    <div className="text-[11px] font-display font-bold text-[#B83227]">
                      {t.status.codeError}
                    </div>
                  )}
                </div>
              )}
            </>
          ) : isBtGuest ? null : isVictory ? (
            <button
              type="button"
              data-start="true"
              onClick={onNextLevel}
              className="btn-ink w-full rounded-xl bg-[#F48C25] hover:bg-[#FF9C38] py-2.5 font-display text-lg font-bold text-[#2C1A12] cursor-pointer"
            >
              {t.status.nextLevel}
            </button>
          ) : (
            <button
              type="button"
              data-start="true"
              onClick={onRestart}
              className="btn-ink w-full rounded-xl bg-[#F48C25] hover:bg-[#FF9C38] py-2.5 font-display text-lg font-bold text-[#2C1A12] cursor-pointer"
            >
              {t.status.tryAgain}
            </button>
          )}

          <div className={`grid ${isBtGuest ? 'grid-cols-2' : 'grid-cols-3'} gap-2`}>
            <button
              type="button"
              onClick={onOpenHighScores}
              className="btn-ink rounded-xl bg-[#F7D560] hover:bg-[#FFE07D] py-2 font-display text-xs font-bold text-[#2C1A12] cursor-pointer flex items-center justify-center gap-1"
            >
              <Trophy size={14} />
              <span>{t.status.scores}</span>
            </button>
            {!isBtGuest && (
              <button
                type="button"
                onClick={onRestart}
                className="btn-ink rounded-xl bg-[#FBF3D5] hover:bg-[#F5E7B8] py-2 font-display text-xs font-bold text-[#2C1A12] cursor-pointer"
              >
                {t.status.restart}
              </button>
            )}
            <button
              type="button"
              onClick={onTitle}
              className="btn-ink rounded-xl bg-[#FBF3D5] hover:bg-[#F5E7B8] py-2 font-display text-xs font-bold text-[#2C1A12] cursor-pointer"
            >
              {t.status.menu}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
