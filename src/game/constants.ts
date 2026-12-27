import { BossId, CitrusDef, CitrusType, SkinDef, SkinId } from './types';

export const TILE_SIZE = 48;
export const GRAVITY = 1520;
export const MAX_FALL_SPEED = 780;
export const BASE_RUN_SPEED = 295;
export const BASE_ACCEL = 2200;
export const BASE_AIR_ACCEL = 1550;
export const BASE_FRICTION = 2100;
export const BASE_JUMP_VY = -725;
export const JUMP_CUT_FACTOR = 0.45;
export const COYOTE_TIME = 0.11;
export const JUMP_BUFFER_TIME = 0.12;
export const ACTION_BUFFER_TIME = 0.12;
export const INVULN_DURATION = 1.45;
export const MAX_DT = 0.05;
export const HITSTOP_HEAVY = 0.055;
export const HITSTOP_KO = 0.04;
export const POWER_FLASH_DURATION = 1.2;

export const LAVA_SWIM_SPEED = 265;
export const LAVA_GRAVITY = 105;
export const LAVA_DRAG = 7.2;
export const LAVA_ESCAPE_STROKE_DURATION = 1.25;
export const LAVA_ESCAPE_KICK = -470;

export const PLAYER_W = 40;
export const PLAYER_H = 38;

export const STORAGE_BEST_KEY = 'super_capibara_best_v1';
export const STORAGE_UNLOCK_KEY = 'super_capibara_unlock_v2';
export const STORAGE_HIGHSCORES_KEY = 'super_capibara_highscores_v1';
export const STORAGE_UNLOCKED_SKINS_KEY = 'super_capibara_unlocked_skins_v1';
export const STORAGE_HAT_KEY = 'super_capibara_hat_v1';
export const STORAGE_CHEAT_KEY = 'super_capibara_cheat_v1';
export const CHEAT_CODE_UNLOCK_ALL = 'wujek';

export const FUNNY_HAT_DURATION_LEVELS = 3;
export const BRICK_HAT_DROP_CHANCE = 0.45;

export const STARTER_SKINS: SkinId[] = [
  'scarf',
  'dj',
  'bell',
  'sky',
  'sleepy',
  'kajtek',
  'papi',
  'leon',
  'unicorn',
];

export const FUNNY_HAT_LIST: Array<{ id: import('./types').FunnyHatId; name: string; color: string }> = [
  { id: 'party', name: 'Czapka imprezowa', color: '#FF5E99' },
  { id: 'propeller', name: 'Czapka ze śmigłem', color: '#4E9AF1' },
  { id: 'viking', name: 'Hełm wikinga', color: '#94A3B8' },
  { id: 'ducky', name: 'Kaczuszka', color: '#FFE047' },
  { id: 'sombrero', name: 'Sombrero', color: '#F4C760' },
  { id: 'tophat', name: 'Cylinder magika', color: '#2B283C' },
];

export const FUNNY_HATS = FUNNY_HAT_LIST.reduce(
  (acc, hat) => {
    acc[hat.id] = hat;
    return acc;
  },
  {} as Record<import('./types').FunnyHatId, { id: import('./types').FunnyHatId; name: string; color: string }>
);

export const PALETTE = {
  ink: '#2C1A12',
  inkSoft: '#5C3C2D',
  cream: '#FBF3D5',
  creamWarm: '#F5E7B8',
  fur: '#C69567',
  furDark: '#7D543A',
  furLight: '#DDB287',
  blush: '#E57E77',
  mint: '#82BFA8',
  sky: '#8AC7E5',
  coral: '#F07D6C',
  collar: '#D44E49',
  bell: '#F7D560',
  grass: '#73B35C',
  grassDark: '#4E823C',
  dirt: '#9B6B43',
  dirtDark: '#764D2D',
  lavaBright: '#FFBE3B',
  lavaMid: '#FF6A21',
  lavaDeep: '#C93018',
};

export const SKIN_LIST: SkinDef[] = [
  {
    id: 'scarf',
    species: 'capybara',
    name: 'Dalia',
    tagline: 'Miętowy szalik z rysunku',
    fur: '#C69567',
    furDark: '#7D543A',
    accent: '#82BFA8',
    accentSecondary: '#5A9B83',
    speedBonus: 1.04,
    jumpBonus: 1.0,
    perkLabel: 'Szybki trucht',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'papi',
    species: 'frenchBulldog',
    name: 'Papi',
    tagline: 'Szary buldog francuski',
    fur: '#899199',
    furDark: '#3F4851',
    accent: '#82BFA8',
    accentSecondary: '#5A9B83',
    speedBonus: 1,
    jumpBonus: 1,
    perkLabel: 'Bez zmiany mechaniki',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'leon',
    species: 'cat',
    name: 'Leon',
    tagline: 'Rudy kot',
    fur: '#F28A2E',
    furDark: '#B85A23',
    accent: '#F3C95E',
    accentSecondary: '#B95C2B',
    speedBonus: 1,
    jumpBonus: 1,
    perkLabel: 'Bez zmiany mechaniki',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'dj',
    species: 'capybara',
    name: 'Dawid',
    tagline: 'Błękitne słuchawki i pompon',
    fur: '#C69567',
    furDark: '#7D543A',
    accent: '#8AC7E5',
    accentSecondary: '#F07D6C',
    speedBonus: 1.0,
    jumpBonus: 1.04,
    perkLabel: 'Sprężysty skok',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'bell',
    species: 'capybara',
    name: 'Oli',
    tagline: 'Czerwona obróżka ze złotym dzwonkiem',
    fur: '#C8986B',
    furDark: '#7D543A',
    accent: '#D44E49',
    accentSecondary: '#F7D560',
    speedBonus: 1.02,
    jumpBonus: 1.02,
    perkLabel: 'Zbalansowana',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'sleepy',
    species: 'capybara',
    name: 'Nadia',
    tagline: 'Klasyczna zrelaksowana kapibara',
    fur: '#C49164',
    furDark: '#7A5138',
    accent: '#F5E7B8',
    accentSecondary: '#E57E77',
    speedBonus: 0.98,
    jumpBonus: 1.06,
    perkLabel: 'Miękkie lądowanie',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'yuzu',
    species: 'capybara',
    name: 'Kuba',
    tagline: 'Kąpielowa z mandarynką na głowie',
    fur: '#D09F70',
    furDark: '#7F563C',
    accent: '#F48C25',
    accentSecondary: '#FFFFFF',
    speedBonus: 1.02,
    jumpBonus: 1.03,
    perkLabel: 'Mistrz term',
    unlockLevelIndex: 3,
    unlockLabel: '1-4',
  },
  {
    id: 'sky',
    species: 'capybara',
    name: 'Pola',
    tagline: 'Błękitna czapka pilota i gogle',
    fur: '#C99B6E',
    furDark: '#7D543A',
    accent: '#5C94FC',
    accentSecondary: '#FFE76B',
    speedBonus: 1.02,
    jumpBonus: 1.06,
    perkLabel: 'Podniebny lot',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'bamboo',
    species: 'capybara',
    name: 'Tosia',
    tagline: 'Bambusowa opaska i leśny liść',
    fur: '#B88B61',
    furDark: '#69442E',
    accent: '#4F9E54',
    accentSecondary: '#9CE077',
    speedBonus: 1.06,
    jumpBonus: 1.02,
    perkLabel: 'Zwinny bieg',
    unlockLevelIndex: 5,
    unlockLabel: '2-1',
  },
  {
    id: 'cactus',
    species: 'capybara',
    name: 'Milo',
    tagline: 'Pustynny kapelusz i chusta',
    fur: '#CE9B6B',
    furDark: '#7D5034',
    accent: '#D98C45',
    accentSecondary: '#E55A4E',
    speedBonus: 1.03,
    jumpBonus: 1.03,
    perkLabel: 'Twardy skok',
    unlockLevelIndex: 6,
    unlockLabel: '2-2',
  },
  {
    id: 'lava',
    species: 'capybara',
    name: 'Koko',
    tagline: 'Rozgrzana korona z płomykiem',
    fur: '#BA7250',
    furDark: '#6B3422',
    accent: '#FF622E',
    accentSecondary: '#FFD15C',
    speedBonus: 1.04,
    jumpBonus: 1.04,
    perkLabel: 'Żar wulkanu',
    unlockLevelIndex: 7,
    unlockLabel: '2-3',
  },
  {
    id: 'knight',
    species: 'capybara',
    name: 'Borys',
    tagline: 'Srebrny hełm z niebieską kitą',
    fur: '#C69567',
    furDark: '#6E4B36',
    accent: '#A9C2D9',
    accentSecondary: '#5C94FC',
    speedBonus: 1.02,
    jumpBonus: 1.05,
    perkLabel: 'Odważny skok',
    unlockLevelIndex: 8,
    unlockLabel: '2-4',
  },
  {
    id: 'king',
    species: 'capybara',
    name: 'Luna',
    tagline: 'Złota korona i królewska peleryna',
    fur: '#D6A46E',
    furDark: '#7D543A',
    accent: '#F8D947',
    accentSecondary: '#D44E49',
    speedBonus: 1.05,
    jumpBonus: 1.06,
    perkLabel: 'Korona mistrza',
    unlockLevelIndex: 9,
    unlockLabel: '2-5',
  },
  {
    id: 'kajtek',
    species: 'capybara',
    name: 'Kajtek',
    tagline: 'Miodowa sierść i zielona muszka',
    fur: '#C18A58',
    furDark: '#754B30',
    accent: '#56A34B',
    accentSecondary: '#F7D560',
    speedBonus: 1,
    jumpBonus: 1,
    perkLabel: 'Bez zmiany mechaniki',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'unicorn',
    species: 'capybara',
    name: 'Tęcza',
    tagline: 'Jednorożec z tęczową grzywą i rogiem',
    fur: '#FFF2F9',
    furDark: '#CFA5C2',
    accent: '#FF70A6',
    accentSecondary: '#70E4EF',
    speedBonus: 1.04,
    jumpBonus: 1.09,
    perkLabel: 'Tęczowy skok',
    unlockLevelIndex: null,
    unlockLabel: 'Start',
  },
  {
    id: 'pirate',
    species: 'capybara',
    name: 'Kapitan',
    tagline: 'Trikorn z piórem i chusta pirata',
    fur: '#B68459',
    furDark: '#6A4229',
    accent: '#D63E3A',
    accentSecondary: '#F7D560',
    speedBonus: 1.05,
    jumpBonus: 1.03,
    perkLabel: 'Łowca skarbów',
    unlockLevelIndex: 10,
    unlockLabel: '3-1',
  },
  {
    id: 'ninja',
    species: 'capybara',
    name: 'Cień',
    tagline: 'Czerwona opaska i ciemna maska',
    fur: '#5C6178',
    furDark: '#2E3244',
    accent: '#E53E3E',
    accentSecondary: '#CBD5E1',
    speedBonus: 1.08,
    jumpBonus: 1.06,
    perkLabel: 'Szybki ninja',
    unlockLevelIndex: 15,
    unlockLabel: '4-1',
  },
  {
    id: 'wizard',
    species: 'capybara',
    name: 'Merlin',
    tagline: 'Gwiaździsta czapka i peleryna maga',
    fur: '#BFA08E',
    furDark: '#6E5048',
    accent: '#7B52D6',
    accentSecondary: '#FFE066',
    speedBonus: 1.02,
    jumpBonus: 1.07,
    perkLabel: 'Magiczny lot',
    unlockLevelIndex: 20,
    unlockLabel: '5-1',
  },
  {
    id: 'astronaut',
    species: 'capybara',
    name: 'Apollo',
    tagline: 'Kosmiczny skafander i szklany hełm',
    fur: '#D6CFC7',
    furDark: '#8B8179',
    accent: '#56CFE1',
    accentSecondary: '#F2F6FA',
    speedBonus: 1.02,
    jumpBonus: 1.08,
    perkLabel: 'Kosmiczna lekkość',
    unlockLevelIndex: 25,
    unlockLabel: '6-1',
  },
  {
    id: 'chef',
    species: 'capybara',
    name: 'Bąbel',
    tagline: 'Wysoka czapka kucharska i apaszka',
    fur: '#CE9B6B',
    furDark: '#7D543A',
    accent: '#FFFFFF',
    accentSecondary: '#D9413A',
    speedBonus: 1.04,
    jumpBonus: 1.04,
    perkLabel: 'Mistrz kuchni',
    unlockLevelIndex: 30,
    unlockLabel: '7-1',
  },
];

export const SKINS: Record<SkinId, SkinDef> = SKIN_LIST.reduce(
  (acc, skin) => {
    acc[skin.id] = skin;
    return acc;
  },
  {} as Record<SkinId, SkinDef>
);

export const BOSS_DEFS: Record<BossId, { name: string; attack: string; defeatText: string }> = {
  patchwork: { name: 'Zszywaniec', attack: 'szarża potwora', defeatText: 'Zszywaniec pokonany! Wejdź do bramy!' },
  pharaoh: { name: 'Faraon Bandażnik', attack: 'salwa bandaży', defeatText: 'Faraon Bandażnik pokonany! Wejdź do bramy!' },
  pumpkin: { name: 'Dyniowy Demon', attack: 'ognisty wachlarz', defeatText: 'Dyniowy Demon pokonany! Wejdź do bramy!' },
  gargoyle: { name: 'Gargulec Burzowy', attack: 'pioruny z nieba', defeatText: 'Gargulec Burzowy pokonany! Wejdź do bramy!' },
  vampire: { name: 'Hrabia Wampir', attack: 'krwista kula', defeatText: 'Hrabia Wampir pokonany! Wejdź do bramy!' },
  frostKing: { name: 'Mroźny Król', attack: 'salwa sopli', defeatText: 'Mroźny Król pokonany! Wejdź do lodowej bramy!' },
  kraken: { name: 'Kraken Głębin', attack: 'atramentowe bańki', defeatText: 'Kraken Głębin pokonany! Wejdź do koralowej bramy!' },
  megaBot: { name: 'Mega-Mechanik', attack: 'kule plazmy', defeatText: 'Mega-Mechanik pokonany! Wejdź do śluzy!' },
  crystalQueen: { name: 'Królowa Pryzmatów', attack: 'deszcz kryształów', defeatText: 'Królowa Pryzmatów pokonana! Wejdź do portalu!' },
  starLord: { name: 'Gwiezdny Imperator', attack: 'wiązki laserów', defeatText: 'Gwiezdny Imperator pokonany! Wejdź do wrót!' },
};

export const CITRUS_DEFS: Record<CitrusType, CitrusDef> = {
  lava: {
    id: 'lava',
    name: 'Mandarynka Lawy',
    shortLabel: 'Pływanie w lawie',
    effectLabel: 'Nurkuj i pływaj w lawie bez obrażeń',
    color: '#FF622E',
    highlight: '#FFD15C',
    leafColor: '#56A34B',
    duration: 28,
  },
  pineapple: {
    id: 'pineapple',
    name: 'Cytryna Ananasowa',
    shortLabel: 'Strzelanie ananasami',
    effectLabel: 'Wystrzeliwuj wirujące ananasy [Akcja]',
    color: '#F8D947',
    highlight: '#FFF6B0',
    leafColor: '#4E9C45',
    duration: 26,
  },
  jump: {
    id: 'jump',
    name: 'Pomarańcza Skoku',
    shortLabel: 'Podwójny skok',
    effectLabel: 'Podwójny skok i szybowanie w powietrzu',
    color: '#F48C25',
    highlight: '#FFD08A',
    leafColor: '#58A84D',
    duration: 25,
  },
  shield: {
    id: 'shield',
    name: 'Grejpfrut Tarczy',
    shortLabel: 'Tarcza cytrusowa',
    effectLabel: 'Chroni przed 1 ciosem i przyspiesza bieg',
    color: '#F4728C',
    highlight: '#FFC4D0',
    leafColor: '#56A34B',
    duration: 30,
  },
};
