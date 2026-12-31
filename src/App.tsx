import { useCallback, useEffect, useRef, useState } from 'react';
import { HighScoreModal } from './components/HighScoreModal';
import { Hud } from './components/Hud';
import { MobileControls } from './components/MobileControls';
import { StatusModal } from './components/StatusModal';
import { TitleScreen } from './components/TitleScreen';
import {
  BluetoothMultiplayerService,
  BtDevice,
  BtRole,
  BtStatus,
  getBtTransportKind,
} from './game/bluetooth';
import { STARTER_SKINS } from './game/constants';
import { GameEngine } from './game/engine';
import {
  insertHighScore,
  isHighScoreCandidate,
  loadHighScores,
  saveHighScores,
} from './game/highscores';
import { Language, loadLanguage, saveLanguage, UI_TEXT } from './game/i18n';
import { LEVELS } from './game/levels';
import { clampLevelIndex } from './game/rules';
import { GameMode, HighScoreEntry, HudSnapshot, SkinId } from './game/types';

const INITIAL_HUD: HudSnapshot = {
  phase: 'title',
  mode: '1p',
  levelIndex: 0,
  levelCode: '1-1',
  levelName: 'Słoneczna Łąka',
  theme: 'meadow',
  elapsed: 0,
  totalScore: 0,
  totalCoins: 0,
  totalCherries: 0,
  bestScore: 0,
  progressPct: 0,
  bossName: null,
  bossHp: 0,
  bossMaxHp: 0,
  damageTaken: 0,
  players: [
    {
      id: 1,
      skin: 'scarf',
      hp: 3,
      maxHp: 3,
      activePower: null,
      powerTimer: 0,
      powerMaxDuration: 0,
      shieldActive: false,
      carrying: false,
      coins: 0,
      score: 0,
      bubble: false,
      alive: true,
      combo: 0,
      hatId: null,
      hatLevelsLeft: 0,
    },
  ],
  muted: false,
  musicEnabled: true,
  highestUnlocked: 0,
  unlockedSkins: [...STARTER_SKINS],
  newlyUnlockedSkin: null,
  toastText: '',
  cheatMode: false,
};

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [hud, setHud] = useState<HudSnapshot>(INITIAL_HUD);
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [mode, setMode] = useState<GameMode>('1p');
  const [skinP1, setSkinP1] = useState<SkinId>('scarf');
  const [skinP2, setSkinP2] = useState<SkinId>('dj');
  const [levelIndex, setLevelIndex] = useState<number>(0);
  const [highScores, setHighScores] = useState<HighScoreEntry[]>(() => loadHighScores());
  const [showHighScores, setShowHighScores] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);
  const [showTouchControls, setShowTouchControls] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('touch') === '1') return true;
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    return isCoarse || navigator.maxTouchPoints > 0 || window.innerWidth <= 900;
  });

  // Bluetooth 2P multiplayer state
  const btServiceRef = useRef<BluetoothMultiplayerService | null>(null);
  const [btTransport] = useState(() => getBtTransportKind());
  const [btStatus, setBtStatus] = useState<BtStatus>('idle');
  const [btRole, setBtRole] = useState<BtRole | null>(null);
  const [btPeerName, setBtPeerName] = useState('');
  const [btErrorCode, setBtErrorCode] = useState('');
  const [btPairedDevices, setBtPairedDevices] = useState<BtDevice[]>([]);
  const [btShowDevicePicker, setBtShowDevicePicker] = useState(false);

  const prevPhaseRef = useRef(hud.phase);
  const langRef = useRef(lang);
  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    if (
      (hud.phase === 'victory' || hud.phase === 'defeat') &&
      prevPhaseRef.current !== hud.phase
    ) {
      setScoreSaved(false);
    }
    prevPhaseRef.current = hud.phase;
  }, [hud.phase]);

  useEffect(() => {
    engineRef.current?.setModalOpen(showHighScores);
  }, [showHighScores]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    engineRef.current?.setLanguage(lang);
  }, [lang]);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
    saveLanguage(nextLang);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('touch') === '1') return;
    const onResize = () => {
      const isCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
      setShowTouchControls(isCoarse || navigator.maxTouchPoints > 0 || window.innerWidth <= 900);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new GameEngine(canvas, (snapshot) => {
      setHud(snapshot);
    });
    engineRef.current = engine;
    engine.setLanguage(loadLanguage());
    engine.startLoop();

    // Support ?autostart=1 and optional ?level=N / ?mode=2p / ?scores=1 / ?lang=en
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'pl' || paramLang === 'en') {
      setLang(paramLang);
      saveLanguage(paramLang);
      engine.setLanguage(paramLang);
    }
    if (params.get('scores') === '1') {
      setShowHighScores(true);
      engine.setModalOpen(true);
    }
    const paramMode = params.get('mode');
    if (paramMode === '2p') {
      setMode('2p');
      engine.setMode('2p');
    }
    const paramLevel = params.get('level');
    let parsedLevelIdx = 0;
    if (paramLevel !== null && paramLevel.trim() !== '') {
      const raw = Number(paramLevel);
      if (Number.isFinite(raw)) {
        parsedLevelIdx = clampLevelIndex(raw, LEVELS.length);
        setLevelIndex(parsedLevelIdx);
        engine.selectLevel(parsedLevelIdx, true);
      }
    }
    if (params.get('autostart') === '1') {
      engine.startGame(parsedLevelIdx, paramLevel !== null && paramLevel.trim() !== '');
    }

    const btService = new BluetoothMultiplayerService({
      onStatus: (status, role, peerName, error) => {
        setBtStatus(status);
        setBtRole(role);
        setBtPeerName(peerName);
        setBtErrorCode(error ?? '');
        if (status === 'connected' && role) {
          setBtShowDevicePicker(false);
          engine.setBluetoothSession(role, (pkt) => btService.send(pkt));
        } else if (status === 'idle' || status === 'error') {
          engine.setBluetoothSession(null, null);
        }
      },
      onPacket: (pkt) => {
        if (pkt.t === 'bye') {
          void btService.disconnect(false);
          engine.setBluetoothSession(null, null);
          setBtErrorCode(UI_TEXT[langRef.current].bt.peerDisconnected);
          engine.goToTitle();
          return;
        }
        const res = engine.handleBluetoothPacket(pkt);
        if (pkt.t === 'start') {
          setLevelIndex(pkt.levelIndex);
          setSkinP1(pkt.skinP1);
          setSkinP2(pkt.skinP2);
        }
        if (res?.lobby) {
          setLevelIndex(res.lobby.levelIndex);
          setSkinP1(res.lobby.skinP1);
          setSkinP2(res.lobby.skinP2);
        }
        if (res?.skin) {
          if (res.skin.playerId === 1) setSkinP1(res.skin.skin);
          else setSkinP2(res.skin.skin);
        }
      },
      onDisconnect: () => {
        engine.setBluetoothSession(null, null);
        setBtErrorCode(UI_TEXT[langRef.current].bt.peerDisconnected);
        if (prevPhaseRef.current === 'playing' || prevPhaseRef.current === 'paused') {
          engine.goToTitle();
        }
      },
    });
    btServiceRef.current = btService;

    return () => {
      void btService.destroy();
      btServiceRef.current = null;
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const handleModeChange = (nextMode: GameMode) => {
    setMode(nextMode);
    if (nextMode === '1p' && btStatus !== 'idle') {
      void btServiceRef.current?.disconnect(true);
      setBtShowDevicePicker(false);
      setBtErrorCode('');
    }
    engineRef.current?.setMode(nextMode);
  };

  const handleBtHost = useCallback(() => {
    setBtShowDevicePicker(false);
    setBtErrorCode('');
    void btServiceRef.current?.startHost();
  }, []);

  const handleBtRefreshDevices = useCallback(async () => {
    const svc = btServiceRef.current;
    if (!svc) return;
    await svc.requestPermissions();
    const list = await svc.getPairedDevices();
    setBtPairedDevices(list);
  }, []);

  const handleBtToggleJoin = useCallback(() => {
    setBtShowDevicePicker((prev) => {
      const next = !prev;
      if (next) {
        void handleBtRefreshDevices();
      }
      return next;
    });
  }, [handleBtRefreshDevices]);

  const handleBtOpenSettings = useCallback(() => {
    void btServiceRef.current?.openSettings();
  }, []);

  const handleBtConnectDevice = useCallback((device: BtDevice) => {
    setBtErrorCode('');
    void btServiceRef.current?.connectNative(device);
  }, []);

  const handleBtConnectWebBt = useCallback(() => {
    setBtErrorCode('');
    void btServiceRef.current?.connectWebBluetooth();
  }, []);

  const handleBtDisconnect = useCallback(() => {
    setBtShowDevicePicker(false);
    setBtErrorCode('');
    void btServiceRef.current?.disconnect(true);
    engineRef.current?.setBluetoothSession(null, null);
  }, []);

  const handleSkinChange = (playerId: 1 | 2, skin: SkinId) => {
    if (!hud.unlockedSkins.includes(skin)) return;
    if (playerId === 1) setSkinP1(skin);
    else setSkinP2(skin);
    engineRef.current?.setSkin(playerId, skin);
  };

  const handleLevelChange = (idx: number) => {
    if (idx > hud.highestUnlocked) return;
    setLevelIndex(idx);
    engineRef.current?.selectLevel(idx);
  };

  const handleStart = () => {
    if (mode === '2p' && (btStatus !== 'connected' || btRole !== 'host')) {
      return;
    }
    setShowHighScores(false);
    engineRef.current?.startGame(levelIndex);
  };

  const handleTouchInput = useCallback(
    (control: 'left' | 'right' | 'down' | 'jump' | 'action', pressed: boolean) => {
      engineRef.current?.setVirtualInput(control, pressed);
    },
    []
  );
  const handleToggleTouch = useCallback(() => setShowTouchControls((v) => !v), []);
  const handleToggleMusic = useCallback(() => engineRef.current?.toggleMusic(), []);
  const handleToggleMute = useCallback(() => engineRef.current?.toggleMute(), []);
  const handleRestart = useCallback(() => engineRef.current?.restartLevel(), []);
  const handlePauseToggle = useCallback(() => {
    engineRef.current?.setPaused(prevPhaseRef.current === 'playing');
  }, []);

  const handleSaveScore = (name: string) => {
    if (hud.cheatMode || scoreSaved || !isHighScoreCandidate(highScores, hud.totalScore)) return;
    const next = insertHighScore(highScores, {
      name,
      score: hud.totalScore,
      coins: hud.totalCoins,
      levelCode: hud.levelCode,
      mode: hud.mode,
      skin: hud.players[0]?.skin ?? skinP1,
      outcome: hud.phase === 'victory' ? 'victory' : 'defeat',
    });
    setHighScores(next);
    saveHighScores(next);
    setScoreSaved(true);
  };

  const boardBest = highScores[0]?.score ?? 0;
  const displayBest = Math.max(hud.bestScore, boardBest);
  const canSaveScore =
    !hud.cheatMode &&
    (hud.phase === 'victory' || hud.phase === 'defeat') &&
    isHighScoreCandidate(highScores, hud.totalScore);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#5C94FC]">
      <canvas
        ref={canvasRef}
        data-testid="game-canvas"
        tabIndex={0}
        className="block w-full h-full outline-none"
      />

      {hud.phase === 'title' && (
        <TitleScreen
          lang={lang}
          onLanguageChange={handleLanguageChange}
          mode={mode}
          skinP1={skinP1}
          skinP2={skinP2}
          unlockedSkins={hud.unlockedSkins}
          levelIndex={levelIndex}
          highestUnlocked={hud.highestUnlocked}
          bestScore={displayBest}
          onModeChange={handleModeChange}
          onSkinChange={handleSkinChange}
          onLevelChange={handleLevelChange}
          onOpenHighScores={() => setShowHighScores(true)}
          onStart={handleStart}
          btTransport={btTransport}
          btStatus={btStatus}
          btRole={btRole}
          btPeerName={btPeerName}
          btErrorCode={btErrorCode}
          btPairedDevices={btPairedDevices}
          btShowDevicePicker={btShowDevicePicker}
          onBtHost={handleBtHost}
          onBtToggleJoin={handleBtToggleJoin}
          onBtRefreshDevices={handleBtRefreshDevices}
          onBtOpenSettings={handleBtOpenSettings}
          onBtConnectDevice={handleBtConnectDevice}
          onBtConnectWebBt={handleBtConnectWebBt}
          onBtDisconnect={handleBtDisconnect}
        />
      )}

      {hud.phase !== 'title' && (
        <Hud
          lang={lang}
          hud={hud}
          showTouchControls={showTouchControls}
          onToggleTouchControls={handleToggleTouch}
          onToggleMusic={handleToggleMusic}
          onToggleMute={handleToggleMute}
          onPause={handlePauseToggle}
          onRestart={handleRestart}
        />
      )}

      {hud.phase === 'playing' && showTouchControls && (
        <MobileControls lang={lang} onInput={handleTouchInput} />
      )}

      {(hud.phase === 'paused' || hud.phase === 'victory' || hud.phase === 'defeat') && (
        <StatusModal
          lang={lang}
          onLanguageChange={handleLanguageChange}
          hud={{ ...hud, bestScore: displayBest }}
          canSaveScore={canSaveScore}
          scoreSaved={scoreSaved}
          onSaveScore={handleSaveScore}
          onOpenHighScores={() => setShowHighScores(true)}
          onEquipSkin={(skin) => handleSkinChange(1, skin)}
          onToggleMusic={() => engineRef.current?.toggleMusic()}
          onRedeemCode={(code) => engineRef.current?.redeemCode(code) ?? false}
          onResume={() => engineRef.current?.setPaused(false)}
          onRestart={() => engineRef.current?.restartLevel()}
          onNextLevel={() => engineRef.current?.nextLevel()}
          onTitle={() => engineRef.current?.goToTitle()}
          isBtGuest={btRole === 'guest' && btStatus === 'connected'}
        />
      )}

      {showHighScores && (
        <HighScoreModal
          lang={lang}
          entries={highScores}
          onClose={() => setShowHighScores(false)}
        />
      )}
    </div>
  );
}
