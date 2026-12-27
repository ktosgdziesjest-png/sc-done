import { BossId, CitrusType, FunnyHatId, LevelTheme, SkinId } from './types';

export type Language = 'pl' | 'en';

export const STORAGE_LANG_KEY = 'super_capibara_lang_v1';

export function loadLanguage(): Language {
  if (typeof window === 'undefined') return 'pl';
  try {
    const raw = window.localStorage.getItem(STORAGE_LANG_KEY);
    if (raw === 'en' || raw === 'pl') return raw;
  } catch {
    // ignore storage errors
  }
  return 'pl';
}

export function saveLanguage(lang: Language): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_LANG_KEY, lang);
  } catch {
    // ignore storage errors
  }
}

export interface UiStrings {
  languageSwitchAria: string;
  switchToPolish: string;
  switchToEnglish: string;

  title: {
    best: string;
    bestAria: string;
    gameMode: string;
    play: string;
    prevSkin: string;
    nextSkin: string;
    prevSkinP1: string;
    nextSkinP1: string;
    prevSkinP2: string;
    nextSkinP2: string;
    unlockLevel: (label: string) => string;
  };

  playerTag: (id: 1 | 2) => string;

  worldMap: {
    worldTitle: (id: number, name: string) => string;
    levelsProgress: (unlocked: number, total: number) => string;
    prevWorld: string;
    nextWorld: string;
    nextWorldLocked: string;
    nextWorldLockedHint: string;
    levelAria: (code: string, name: string) => string;
    levelLockedAria: (code: string) => string;
    mapAlt: (name: string) => string;
  };

  hud: {
    level: string;
    score: string;
    inBubble: string;
    ready: string;
    carryTurnip: (keyLabel: string) => string;
    hatTooltip: (hatName: string, left: number) => string;
    showTouch: string;
    hideTouch: string;
    musicOn: string;
    musicOff: string;
    mute: string;
    unmute: string;
    restartLevel: string;
    pause: string;
    bossFallback: string;
  };

  mobile: {
    left: string;
    down: string;
    right: string;
    action: string;
    jump: string;
  };

  status: {
    pause: string;
    victory: string;
    defeat: string;
    score: string;
    time: string;
    progress: string;
    record: string;
    newSkinUnlocked: string;
    equipped: string;
    equip: string;
    cheatActive: string;
    namePlaceholder: string;
    nameAria: string;
    defaultName: string;
    save: string;
    scoreSaved: string;
    resume: string;
    musicStatusOn: string;
    musicStatusOff: string;
    codePlaceholder: string;
    codeAria: string;
    codeOk: string;
    codeError: string;
    nextLevel: string;
    tryAgain: string;
    scores: string;
    restart: string;
    menu: string;
  };

  highScores: {
    title: string;
    subtitle: string;
    closeAria: string;
    empty: string;
    solo: string;
    coop: string;
    back: string;
  };

  pwa: {
    install: string;
    iosBtn: string;
    androidBtn: string;
    dialogAria: string;
    iosTitle: string;
    androidTitle: string;
    close: string;
    iosStep1Before: string;
    iosStep1Strong: string;
    iosStep1After: string;
    iosStep2Before: string;
    iosStep2Strong: string;
    iosStep2After: string;
    iosStep3Before: string;
    iosStep3Strong: string;
    iosStep3After: string;
    androidStep1Before: string;
    androidStep1After: string;
    androidStep2Before: string;
    androidStep2Strong1: string;
    androidStep2Mid: string;
    androidStep2Strong2: string;
    androidStep2After: string;
    androidStep3Mobile: string;
    androidStep3Desktop: string;
    understood: string;
  };

  engine: {
    defeatBossToOpen: (bossName: string) => string;
    zyzioWaiting: string;
    bricksCount: (broken: number) => string;
    hatDropped: (hatName: string) => string;
    hatExpired: string;
    cheatActivated: string;
    saved: string;
    turnip: string;
    coins5: string;
    heart1: string;
    zyzioFlies: string;
    hatPicked: (hatName: string) => string;
    shieldBroke: string;
    bubbleHelp: string;
  };

  bt: {
    title: string;
    hostBtn: string;
    joinBtn: string;
    webJoinBtn: string;
    refreshBtn: string;
    settingsBtn: string;
    disconnectBtn: string;
    waitingHost: string;
    connecting: string;
    connectedHost: (peer: string) => string;
    connectedGuest: (peer: string) => string;
    guestWaitStart: string;
    connectToPlay: string;
    pairedDevices: string;
    noPairedDevices: string;
    browserNotice: string;
    unsupportedNotice: string;
    peerDisconnected: string;
    errHostAndroid: string;
    errPermission: string;
    errDisabled: string;
    errUnsupported: string;
    errConnectFailed: string;
    errHostFailed: string;
    hostTag: string;
    guestTag: string;
    guestControlsNote: string;
  };
}

export const UI_TEXT: Record<Language, UiStrings> = {
  pl: {
    languageSwitchAria: 'Wybór języka',
    switchToPolish: 'Polski',
    switchToEnglish: 'English (Angielski)',

    title: {
      best: 'Najlepszy',
      bestAria: 'Najlepszy wynik',
      gameMode: 'Tryb gry',
      play: 'Graj!',
      prevSkin: 'Poprzednia skórka',
      nextSkin: 'Następna skórka',
      prevSkinP1: 'Poprzednia skórka 1G',
      nextSkinP1: 'Następna skórka 1G',
      prevSkinP2: 'Poprzednia skórka 2G',
      nextSkinP2: 'Następna skórka 2G',
      unlockLevel: (label) => `Odblokuj: poziom ${label}`,
    },

    playerTag: (id) => `${id}G`,

    worldMap: {
      worldTitle: (id, name) => `Świat ${id}: ${name}`,
      levelsProgress: (unlocked, total) => `${unlocked}/${total} poziomów`,
      prevWorld: 'Poprzedni świat',
      nextWorld: 'Następny świat',
      nextWorldLocked: 'Następny świat zablokowany',
      nextWorldLockedHint: 'Przejdź wszystkie poziomy tego świata, aby odblokować kolejny',
      levelAria: (code, name) => `Poziom ${code}: ${name}`,
      levelLockedAria: (code) => `Poziom ${code} zablokowany`,
      mapAlt: (name) => `Mapa świata ${name}`,
    },

    hud: {
      level: 'Poziom',
      score: 'Wynik',
      inBubble: 'W bańce!',
      ready: 'Gotowy',
      carryTurnip: (k) => `Niesiesz rzepę [${k}]`,
      hatTooltip: (hatName, left) => `${hatName} (zostało poziomów: ${left})`,
      showTouch: 'Pokaż przyciski dotykowe',
      hideTouch: 'Ukryj przyciski dotykowe',
      musicOn: 'Wyłącz muzykę',
      musicOff: 'Włącz muzykę',
      mute: 'Wycisz dźwięk',
      unmute: 'Włącz dźwięk',
      restartLevel: 'Restart poziomu',
      pause: 'Pauza',
      bossFallback: 'Boss',
    },

    mobile: {
      left: 'W lewo',
      down: 'W dół',
      right: 'W prawo',
      action: 'xD - akcja i strzał ananasem',
      jump: 'Skok',
    },

    status: {
      pause: 'Pauza',
      victory: 'Poziom ukończony!',
      defeat: 'Koniec przygody',
      score: 'Wynik',
      time: 'Czas',
      progress: 'Postęp',
      record: 'Rekord',
      newSkinUnlocked: 'Nowa skórka odblokowana!',
      equipped: 'Założona!',
      equip: 'Ubierz!',
      cheatActive: 'Tryb kodu aktywny — wyniki nie są zapisywane',
      namePlaceholder: 'Twoje imię na tablicę...',
      nameAria: 'Twoje imię do tablicy wyników',
      defaultName: 'Kapibara',
      save: 'Zapisz',
      scoreSaved: 'Wynik zapisany na tablicy wyników!',
      resume: 'Wznów grę',
      musicStatusOn: 'Muzyka: Włączona',
      musicStatusOff: 'Muzyka: Wyłączona',
      codePlaceholder: 'Wpisz kod...',
      codeAria: 'Kod odblokowujący',
      codeOk: 'Odblokowano wszystkie awatary i poziomy!',
      codeError: 'Nieprawidłowy kod',
      nextLevel: 'Następny poziom',
      tryAgain: 'Spróbuj ponownie',
      scores: 'Wyniki',
      restart: 'Restart',
      menu: 'Menu',
    },

    highScores: {
      title: 'Tablica wyników',
      subtitle: 'Najlepsze 10 przygód kapibar',
      closeAria: 'Zamknij tablicę wyników',
      empty: 'Brak zapisanych wyników. Zagraj i ustanów pierwszy rekord!',
      solo: '1G',
      coop: '2G Co-op',
      back: 'Wróć',
    },

    pwa: {
      install: 'Zainstaluj',
      iosBtn: 'Na iPhone',
      androidBtn: 'Android',
      dialogAria: 'Instalacja gry na telefonie',
      iosTitle: 'Zainstaluj na iPhone / iPad',
      androidTitle: 'Zainstaluj na Androidzie',
      close: 'Zamknij',
      iosStep1Before: 'Stuknij przycisk ',
      iosStep1Strong: 'Udostępnij',
      iosStep1After: ' w pasku Safari.',
      iosStep2Before: 'Wybierz opcję ',
      iosStep2Strong: 'Do ekranu początkowego',
      iosStep2After: '.',
      iosStep3Before: 'Uruchom grę ikonką ',
      iosStep3Strong: 'Capibara',
      iosStep3After: ' na pełnym ekranie!',
      androidStep1Before: 'Otwórz menu przeglądarki Chrome (',
      androidStep1After: ' w prawym górnym rogu).',
      androidStep2Before: 'Wybierz ',
      androidStep2Strong1: 'Zainstaluj aplikację',
      androidStep2Mid: ' lub ',
      androidStep2Strong2: 'Dodaj do ekranu głównego',
      androidStep2After: '.',
      androidStep3Mobile:
        'Obróć telefon poziomo — gra uruchomi się na pełnym ekranie i działa też offline!',
      androidStep3Desktop:
        'Po instalacji na Androidzie gra działa na pełnym ekranie z przyciskami dotykowymi i offline!',
      understood: 'Rozumiem',
    },

    engine: {
      defeatBossToOpen: (bossName) => `Pokonaj ${bossName}, aby otworzyć bramę!`,
      zyzioWaiting: 'Zyzio czeka — zbierz ptaka!',
      bricksCount: (broken) => `Cegły: ${broken}/3`,
      hatDropped: (hatName) => `Wypadła czapka: ${hatName}!`,
      hatExpired: 'Czapka zniknęła po 3 poziomach!',
      cheatActivated: 'Kod aktywny! Odblokowano wszystko (bez zapisu wyników).',
      saved: 'Uratowany!',
      turnip: 'Rzepa!',
      coins5: '+5 Monet',
      heart1: '+1 Serce',
      zyzioFlies: 'Zyzio leci!',
      hatPicked: (hatName) => `${hatName}! (3 poz.)`,
      shieldBroke: 'Tarcza pękła!',
      bubbleHelp: 'Bańka! Dotknij mnie!',
    },

    bt: {
      title: 'Bluetooth 2G',
      hostBtn: 'Hostuj (1G)',
      joinBtn: 'Dołącz (2G)',
      webJoinBtn: 'Połącz (Web BT)',
      refreshBtn: 'Odśwież',
      settingsBtn: 'Ustawienia BT',
      disconnectBtn: 'Rozłącz',
      waitingHost: 'Czekam na drugiego gracza…',
      connecting: 'Łączenie przez Bluetooth…',
      connectedHost: (peer) => `Połączono z: ${peer} (jesteś 1G)`,
      connectedGuest: (peer) => `Połączono z: ${peer} (jesteś 2G)`,
      guestWaitStart: 'Czekam, aż Host uruchomi grę…',
      connectToPlay: 'Połącz przez Bluetooth',
      pairedDevices: 'Sparowane urządzenia',
      noPairedDevices: 'Brak sparowanych urządzeń. Sparuj telefony w ustawieniach Androida.',
      browserNotice:
        'Tworzenie hosta Bluetooth wymaga zainstalowanej aplikacji na Androidzie. W przeglądarce możesz dołączyć przez Web Bluetooth (jeśli jest obsługiwany).',
      unsupportedNotice:
        'Ta przeglądarka nie obsługuje Bluetooth. Aby grać we dwoje przez Bluetooth, zainstaluj aplikację na obu telefonach z Androidem i sparuj je.',
      peerDisconnected: 'Rozłączono połączenie Bluetooth.',
      errHostAndroid: 'Hostowanie gry Bluetooth wymaga aplikacji Android.',
      errPermission: 'Brak uprawnień do Bluetooth. Zezwól w ustawieniach.',
      errDisabled: 'Bluetooth jest wyłączony. Włącz go na telefonie.',
      errUnsupported: 'To urządzenie lub przeglądarka nie obsługuje Bluetooth.',
      errConnectFailed: 'Nie udało się połączyć. Sprawdź, czy host czeka i telefony są sparowane.',
      errHostFailed: 'Nie udało się uruchomić hosta Bluetooth.',
      hostTag: 'Host 1G',
      guestTag: 'Gość 2G',
      guestControlsNote: 'Host steruje poziomem i pauzą.',
    },
  },

  en: {
    languageSwitchAria: 'Language selector',
    switchToPolish: 'Polski (Polish)',
    switchToEnglish: 'English',

    title: {
      best: 'Best',
      bestAria: 'Best score',
      gameMode: 'Game mode',
      play: 'Play!',
      prevSkin: 'Previous skin',
      nextSkin: 'Next skin',
      prevSkinP1: 'Previous 1P skin',
      nextSkinP1: 'Next 1P skin',
      prevSkinP2: 'Previous 2P skin',
      nextSkinP2: 'Next 2P skin',
      unlockLevel: (label) => `Unlock: stage ${label}`,
    },

    playerTag: (id) => `${id}P`,

    worldMap: {
      worldTitle: (id, name) => `World ${id}: ${name}`,
      levelsProgress: (unlocked, total) => `${unlocked}/${total} levels`,
      prevWorld: 'Previous world',
      nextWorld: 'Next world',
      nextWorldLocked: 'Next world locked',
      nextWorldLockedHint: 'Complete all levels in this world to unlock the next one',
      levelAria: (code, name) => `Level ${code}: ${name}`,
      levelLockedAria: (code) => `Level ${code} locked`,
      mapAlt: (name) => `World map: ${name}`,
    },

    hud: {
      level: 'Level',
      score: 'Score',
      inBubble: 'Bubbled!',
      ready: 'Ready',
      carryTurnip: (k) => `Holding turnip [${k}]`,
      hatTooltip: (hatName, left) => `${hatName} (levels left: ${left})`,
      showTouch: 'Show touch controls',
      hideTouch: 'Hide touch controls',
      musicOn: 'Disable music',
      musicOff: 'Enable music',
      mute: 'Mute sound',
      unmute: 'Unmute sound',
      restartLevel: 'Restart level',
      pause: 'Pause',
      bossFallback: 'Boss',
    },

    mobile: {
      left: 'Left',
      down: 'Down',
      right: 'Right',
      action: 'xD - action & pineapple shot',
      jump: 'Jump',
    },

    status: {
      pause: 'Pause',
      victory: 'Level Complete!',
      defeat: 'Adventure Over',
      score: 'Score',
      time: 'Time',
      progress: 'Progress',
      record: 'Best',
      newSkinUnlocked: 'New skin unlocked!',
      equipped: 'Equipped!',
      equip: 'Equip!',
      cheatActive: 'Cheat code active — scores are not saved',
      namePlaceholder: 'Your name for the board...',
      nameAria: 'Your name for the leaderboard',
      defaultName: 'Capybara',
      save: 'Save',
      scoreSaved: 'Score saved to the leaderboard!',
      resume: 'Resume',
      musicStatusOn: 'Music: On',
      musicStatusOff: 'Music: Off',
      codePlaceholder: 'Enter code...',
      codeAria: 'Unlock code',
      codeOk: 'All avatars and levels unlocked!',
      codeError: 'Invalid code',
      nextLevel: 'Next level',
      tryAgain: 'Try again',
      scores: 'Scores',
      restart: 'Restart',
      menu: 'Menu',
    },

    highScores: {
      title: 'Leaderboard',
      subtitle: 'Top 10 capybara adventures',
      closeAria: 'Close leaderboard',
      empty: 'No saved scores yet. Play and set the first record!',
      solo: '1P',
      coop: '2P Co-op',
      back: 'Back',
    },

    pwa: {
      install: 'Install',
      iosBtn: 'iPhone',
      androidBtn: 'Android',
      dialogAria: 'Install the game on your phone',
      iosTitle: 'Install on iPhone / iPad',
      androidTitle: 'Install on Android',
      close: 'Close',
      iosStep1Before: 'Tap the ',
      iosStep1Strong: 'Share',
      iosStep1After: ' button in Safari.',
      iosStep2Before: 'Choose ',
      iosStep2Strong: 'Add to Home Screen',
      iosStep2After: '.',
      iosStep3Before: 'Launch the game using the ',
      iosStep3Strong: 'Capibara',
      iosStep3After: ' icon in fullscreen!',
      androidStep1Before: 'Open the Chrome menu (',
      androidStep1After: ' in the top-right corner).',
      androidStep2Before: 'Tap ',
      androidStep2Strong1: 'Install app',
      androidStep2Mid: ' or ',
      androidStep2Strong2: 'Add to Home screen',
      androidStep2After: '.',
      androidStep3Mobile:
        'Rotate your phone horizontally — the game launches fullscreen and works offline too!',
      androidStep3Desktop:
        'Once installed on Android, the game runs fullscreen with touch controls and offline!',
      understood: 'Got it',
    },

    engine: {
      defeatBossToOpen: (bossName) => `Defeat ${bossName} to open the gate!`,
      zyzioWaiting: 'Zyzio is waiting — grab the bird!',
      bricksCount: (broken) => `Bricks: ${broken}/3`,
      hatDropped: (hatName) => `Hat dropped: ${hatName}!`,
      hatExpired: 'Your hat vanished after 3 levels!',
      cheatActivated: 'Code active! Everything unlocked (scores disabled).',
      saved: 'Saved!',
      turnip: 'Turnip!',
      coins5: '+5 Coins',
      heart1: '+1 Heart',
      zyzioFlies: 'Zyzio away!',
      hatPicked: (hatName) => `${hatName}! (3 lvls)`,
      shieldBroke: 'Shield broke!',
      bubbleHelp: 'Bubbled! Touch me!',
    },

    bt: {
      title: 'Bluetooth 2P',
      hostBtn: 'Host (1P)',
      joinBtn: 'Join (2P)',
      webJoinBtn: 'Connect (Web BT)',
      refreshBtn: 'Refresh',
      settingsBtn: 'BT Settings',
      disconnectBtn: 'Disconnect',
      waitingHost: 'Waiting for player 2…',
      connecting: 'Connecting via Bluetooth…',
      connectedHost: (peer) => `Connected to: ${peer} (you are 1P)`,
      connectedGuest: (peer) => `Connected to: ${peer} (you are 2P)`,
      guestWaitStart: 'Waiting for Host to start…',
      connectToPlay: 'Connect via Bluetooth',
      pairedDevices: 'Paired devices',
      noPairedDevices: 'No paired devices. Pair both phones in Android Bluetooth settings.',
      browserNotice:
        'Hosting a Bluetooth game requires the installed Android app. In a browser you can only join via Web Bluetooth (when supported).',
      unsupportedNotice:
        'This browser does not support Bluetooth. To play 2P over Bluetooth, install the app on two Android phones and pair them.',
      peerDisconnected: 'Bluetooth peer disconnected.',
      errHostAndroid: 'Hosting a Bluetooth game requires the Android app.',
      errPermission: 'Bluetooth permission denied. Allow it in settings.',
      errDisabled: 'Bluetooth is turned off. Please enable it.',
      errUnsupported: 'This device or browser does not support Bluetooth.',
      errConnectFailed: 'Could not connect. Ensure host is waiting and phones are paired.',
      errHostFailed: 'Failed to start Bluetooth host.',
      hostTag: 'Host 1P',
      guestTag: 'Guest 2P',
      guestControlsNote: 'Host controls the level and pause.',
    },
  },
};

export const THEME_LABELS: Record<Language, Record<LevelTheme, string>> = {
  pl: {
    meadow: 'Łąka',
    forest: 'Las',
    desert: 'Pustynia',
    volcano: 'Wulkan',
    sky: 'Chmury',
    fortress: 'Twierdza',
    night: 'Noc',
    ice: 'Lodowiec',
    ocean: 'Głębia',
    factory: 'Fabryka',
    crystal: 'Kryształy',
    space: 'Kosmos',
  },
  en: {
    meadow: 'Meadow',
    forest: 'Forest',
    desert: 'Desert',
    volcano: 'Volcano',
    sky: 'Clouds',
    fortress: 'Fortress',
    night: 'Night',
    ice: 'Glacier',
    ocean: 'Ocean',
    factory: 'Factory',
    crystal: 'Crystals',
    space: 'Space',
  },
};

export const WORLD_NAMES_EN: Record<number, string> = {
  1: 'Sunny Meadow',
  2: 'Golden Dunes',
  3: 'Volcanic Ember',
  4: 'Sky Citadel',
  5: 'Shadow Night',
  6: 'Frozen Realm',
  7: 'Coral Depths',
  8: 'Gearwork Factory',
  9: 'Crystal Caverns',
  10: 'Space Station',
};

export const LEVEL_NAMES_EN: Record<string, string> = {
  'Słoneczna Łąka': 'Sunny Meadow',
  'Cytrusowa Pustynia': 'Citrus Desert',
  'Wulkaniczne Termy': 'Volcanic Springs',
  'Zamek Ananasowego Króla': "Pineapple King's Castle",
  'Błękitne Chmury': 'Azure Clouds',
  'Bambusowy Las': 'Bamboo Forest',
  'Kaktusowy Kanion': 'Cactus Canyon',
  'Gorące Źródła': 'Hot Springs',
  'Podniebna Cytadela': 'Sky Citadel',
  'Tron Cytrusowego Króla': "Citrus King's Throne",
  'Zielony Zagajnik': 'Green Grove',
  'Poranna Polana': 'Morning Glade',
  'Oaza Cieni': 'Oasis of Shadows',
  'Wydmy Skorpiona': 'Scorpion Dunes',
  'Grobowiec Faraona': "Pharaoh's Tomb",
  'Most nad Magmą': 'Bridge over Magma',
  'Krater Dyni': 'Pumpkin Crater',
  'Twierdza Popiołów': 'Fortress of Ash',
  'Burzowe Tarasy': 'Storm Terraces',
  'Wieża Nietoperzy': 'Bat Tower',
  'Nocna Polana': 'Moonlit Glade',
  'Las Cieni': 'Forest of Shadows',
  'Stary Cmentarz': 'Old Graveyard',
  'Krucza Wieża': 'Raven Tower',
  'Zamek Północy': 'Midnight Castle',
  'Śnieżna Dolina': 'Snowy Valley',
  'Zamarznięta Rzeka': 'Frozen River',
  'Szronowe Mosty': 'Frost Bridges',
  'Jaskinia Sopli': 'Icicle Cavern',
  'Lodowy Pałac': 'Ice Palace',
  'Słoneczna Rafa': 'Sunlit Reef',
  'Las Wodorostów': 'Kelp Forest',
  'Wrak Żaglowca': 'Sunken Galleon',
  'Perłowy Rów': 'Pearl Trench',
  'Legowisko Krakena': "Kraken's Lair",
  'Hala Zębatek': 'Gear Hall',
  'Taśmociąg Pary': 'Steam Conveyor',
  'Odlewnia Miedzi': 'Copper Foundry',
  'Wieża Zegarowa': 'Clock Tower',
  'Główny Reaktor': 'Main Reactor',
  'Ametystowy Próg': 'Amethyst Threshold',
  'Grota Świetlików': 'Firefly Grotto',
  'Podziemny Kanion': 'Underground Canyon',
  'Sala Luster': 'Hall of Mirrors',
  'Serce Geody': 'Heart of the Geode',
  'Księżycowy Pokład': 'Lunar Deck',
  'Pas Asteroid': 'Asteroid Belt',
  'Laboratorium Gwiazd': 'Star Lab',
  'Obserwatorium Orbite': 'Orbital Observatory',
  'Mostek Imperatora': "Emperor's Bridge",
};

export const SKIN_TEXT_EN: Record<SkinId, { name: string; perkLabel: string }> = {
  scarf: { name: 'Dalia', perkLabel: 'Quick trot' },
  papi: { name: 'Papi', perkLabel: 'Classic feel' },
  leon: { name: 'Leon', perkLabel: 'Classic feel' },
  dj: { name: 'Dawid', perkLabel: 'Bouncy jump' },
  bell: { name: 'Oli', perkLabel: 'Balanced' },
  sleepy: { name: 'Nadia', perkLabel: 'Soft landing' },
  yuzu: { name: 'Kuba', perkLabel: 'Hot-spring pro' },
  sky: { name: 'Pola', perkLabel: 'Sky glider' },
  bamboo: { name: 'Tosia', perkLabel: 'Agile runner' },
  cactus: { name: 'Milo', perkLabel: 'Sturdy leap' },
  lava: { name: 'Koko', perkLabel: 'Volcano heat' },
  knight: { name: 'Borys', perkLabel: 'Brave leap' },
  king: { name: 'Luna', perkLabel: "Master's crown" },
  kajtek: { name: 'Kajtek', perkLabel: 'Classic feel' },
  unicorn: { name: 'Rainbow', perkLabel: 'Rainbow jump' },
  pirate: { name: 'Captain', perkLabel: 'Treasure hunter' },
  ninja: { name: 'Shadow', perkLabel: 'Swift ninja' },
  wizard: { name: 'Merlin', perkLabel: 'Magic flight' },
  astronaut: { name: 'Apollo', perkLabel: 'Zero-G bounce' },
  chef: { name: 'Bubble', perkLabel: 'Kitchen master' },
};

export const HAT_NAMES_EN: Record<FunnyHatId, string> = {
  party: 'Party hat',
  propeller: 'Propeller cap',
  viking: 'Viking helmet',
  ducky: 'Rubber ducky',
  sombrero: 'Sombrero',
  tophat: "Magician's top hat",
};

export const BOSS_TEXT_EN: Record<BossId, { name: string; defeatText: string }> = {
  patchwork: { name: 'Patchwork', defeatText: 'Patchwork defeated! Enter the gate!' },
  pharaoh: { name: 'Pharaoh Wrap', defeatText: 'Pharaoh Wrap defeated! Enter the gate!' },
  pumpkin: { name: 'Pumpkin Fiend', defeatText: 'Pumpkin Fiend defeated! Enter the gate!' },
  gargoyle: { name: 'Storm Gargoyle', defeatText: 'Storm Gargoyle defeated! Enter the gate!' },
  vampire: { name: 'Count Vampire', defeatText: 'Count Vampire defeated! Enter the gate!' },
  frostKing: { name: 'Frost King', defeatText: 'Frost King defeated! Enter the ice gate!' },
  kraken: { name: 'Abyss Kraken', defeatText: 'Abyss Kraken defeated! Enter the coral gate!' },
  megaBot: { name: 'Mega-Mechanic', defeatText: 'Mega-Mechanic defeated! Enter the airlock!' },
  crystalQueen: { name: 'Prism Queen', defeatText: 'Prism Queen defeated! Enter the portal!' },
  starLord: { name: 'Star Emperor', defeatText: 'Star Emperor defeated! Enter the gateway!' },
};

export const CITRUS_SHORT_EN: Record<CitrusType, string> = {
  lava: 'Lava swim',
  pineapple: 'Pineapple shot',
  jump: 'Double jump',
  shield: 'Citrus shield',
};

export function getWorldName(worldId: number, fallbackPl: string, lang: Language): string {
  return lang === 'en' ? WORLD_NAMES_EN[worldId] ?? fallbackPl : fallbackPl;
}

export function getLevelName(namePl: string, lang: Language): string {
  return lang === 'en' ? LEVEL_NAMES_EN[namePl] ?? namePl : namePl;
}

export function getSkinName(id: SkinId, fallbackPl: string, lang: Language): string {
  return lang === 'en' ? SKIN_TEXT_EN[id]?.name ?? fallbackPl : fallbackPl;
}

export function getSkinPerk(id: SkinId, fallbackPl: string, lang: Language): string {
  return lang === 'en' ? SKIN_TEXT_EN[id]?.perkLabel ?? fallbackPl : fallbackPl;
}

export function getHatName(id: FunnyHatId, fallbackPl: string, lang: Language): string {
  return lang === 'en' ? HAT_NAMES_EN[id] ?? fallbackPl : fallbackPl;
}

export function getBossName(id: BossId, fallbackPl: string, lang: Language): string {
  return lang === 'en' ? BOSS_TEXT_EN[id]?.name ?? fallbackPl : fallbackPl;
}

export function getBossDefeatText(id: BossId, fallbackPl: string, lang: Language): string {
  return lang === 'en' ? BOSS_TEXT_EN[id]?.defeatText ?? fallbackPl : fallbackPl;
}

export function getCitrusShortLabel(id: CitrusType, fallbackPl: string, lang: Language): string {
  return lang === 'en' ? CITRUS_SHORT_EN[id] ?? fallbackPl : fallbackPl;
}
