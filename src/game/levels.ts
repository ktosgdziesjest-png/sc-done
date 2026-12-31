import { BossId, LevelDef, TileType } from './types';

function makeGrid(cols: number, rows: number): TileType[][] {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => 'empty' as TileType));
}

function fillRect(
  tiles: TileType[][],
  c1: number,
  r1: number,
  c2: number,
  r2: number,
  tile: TileType
) {
  for (let r = Math.max(0, r1); r <= Math.min(tiles.length - 1, r2); r++) {
    for (let c = Math.max(0, c1); c <= Math.min(tiles[0].length - 1, c2); c++) {
      tiles[r][c] = tile;
    }
  }
}

function buildMeadowLevel(): LevelDef {
  const cols = 96;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  // Main rolling meadow ground (row 12 top, 13..15 dirt)
  fillRect(tiles, 0, 12, 24, 12, 'ground');
  fillRect(tiles, 0, 13, 24, 15, 'dirt');

  // Gap of 2 tiles (25-26)
  fillRect(tiles, 27, 12, 46, 12, 'ground');
  fillRect(tiles, 27, 13, 46, 15, 'dirt');

  // Elevated step meadow
  fillRect(tiles, 40, 10, 46, 10, 'ground');
  fillRect(tiles, 40, 11, 46, 11, 'dirt');

  // Calm shallow stream pond for playful splash (47..51)
  fillRect(tiles, 47, 13, 51, 15, 'water');
  fillRect(tiles, 47, 12, 51, 12, 'empty');
  fillRect(tiles, 48, 10, 50, 10, 'platform');

  // Continue meadow
  fillRect(tiles, 52, 12, 72, 12, 'ground');
  fillRect(tiles, 52, 13, 72, 15, 'dirt');

  // Gap with moving log bridge (73..78)
  fillRect(tiles, 79, 12, 95, 12, 'ground');
  fillRect(tiles, 79, 13, 95, 15, 'dirt');

  // Floating brick + citrus power-up blocks
  tiles[8][9] = 'brick';
  tiles[8][10] = 'citrusBlock';
  tiles[8][11] = 'brick';

  tiles[8][17] = 'citrusBlock';
  tiles[7][22] = 'platform';
  tiles[7][23] = 'platform';
  tiles[7][24] = 'platform';

  // Mid arena crates & POW block
  tiles[11][31] = 'crate';
  tiles[10][31] = 'crate';
  tiles[11][32] = 'crate';
  tiles[8][34] = 'brick';
  tiles[8][35] = 'pow';
  tiles[8][36] = 'citrusBlock';
  tiles[8][37] = 'brick';

  // High bonus canopy
  fillRect(tiles, 55, 8, 60, 8, 'platform');
  tiles[5][57] = 'citrusBlock';
  tiles[5][58] = 'brick';

  // Small stone arch pillar before goal
  fillRect(tiles, 82, 10, 82, 11, 'brick');
  tiles[9][66] = 'citrusBlock';

  // Left & right invisible border walls made of low decorative cliffs
  fillRect(tiles, 0, 0, 0, 15, 'stone');
  fillRect(tiles, 95, 0, 95, 11, 'stone');

  const coins: LevelDef['coins'] = [];
  for (let c = 13; c <= 16; c++) coins.push({ col: c, row: 10 });
  coins.push({ col: 25, row: 9, kind: 'cherry' });
  coins.push({ col: 26, row: 9, kind: 'cherry' });
  for (let c = 28; c <= 30; c++) coins.push({ col: c, row: 10 });
  for (let c = 41; c <= 45; c++) coins.push({ col: c, row: 8 });
  coins.push({ col: 49, row: 8, kind: 'cherry' });
  for (let c = 56; c <= 59; c++) coins.push({ col: c, row: 6 });
  for (let c = 74; c <= 77; c++) coins.push({ col: c, row: 9 });
  coins.push({ col: 84, row: 10, kind: 'cherry' });

  return {
    id: 0,
    code: '1-1',
    name: 'Słoneczna Łąka',
    theme: 'meadow',
    description: 'Zrywaj rzepy z trawy, wypróbuj ananasowe strzały i poznaj świat kapibar.',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 10 },
    spawnP2: { col: 5, row: 10 },
    goal: { col: 90, row: 10 },
    tufts: [
      { col: 7, row: 11, content: 'turnip' },
      { col: 15, row: 11, content: 'pineapple' },
      { col: 21, row: 11, content: 'coin' },
      { col: 29, row: 11, content: 'turnip' },
      { col: 38, row: 11, content: 'jump' },
      { col: 44, row: 9, content: 'heart' },
      { col: 54, row: 11, content: 'turnip' },
      { col: 62, row: 11, content: 'shield' },
      { col: 69, row: 11, content: 'pineapple' },
      { col: 81, row: 11, content: 'turnip' },
    ],
    rewards: [
      { col: 10, row: 8, content: 'pineapple' },
      { col: 17, row: 8, content: 'jump' },
      { col: 36, row: 8, content: 'shield' },
      { col: 57, row: 5, content: 'heart' },
      { col: 66, row: 9, content: 'pineapple' },
    ],
    coins,
    pickups: [{ col: 12, row: 11, kind: 'pineapple' }],
    enemies: [
      { kind: 'burbaczek', col: 16, row: 11, patrolRange: 3 },
      { kind: 'burbaczek', col: 21, row: 11, patrolRange: 2.5 },
      { kind: 'hopper', col: 34, row: 11, patrolRange: 3 },
      { kind: 'burbaczek', col: 43, row: 9, patrolRange: 2.5 },
      { kind: 'swooper', col: 50, row: 7, patrolRange: 5 },
      { kind: 'burbaczek', col: 58, row: 11, patrolRange: 4 },
      { kind: 'spitter', col: 68, row: 11, patrolRange: 2 },
      { kind: 'hopper', col: 85, row: 11, patrolRange: 3 },
    ],
    movingPlatforms: [
      { col: 73, row: 11, endCol: 76, endRow: 10, widthTiles: 2.5, speed: 1.6 },
    ],
    hasBoss: false,
  };
}

function buildDesertLevel(): LevelDef {
  const cols = 100;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  // Opening desert dune
  fillRect(tiles, 0, 12, 20, 12, 'sand');
  fillRect(tiles, 0, 13, 20, 15, 'dirt');

  // Stepped sandstone ruins
  fillRect(tiles, 22, 11, 32, 15, 'sand');
  fillRect(tiles, 26, 9, 30, 9, 'platform');

  // Shallow canyon with mini lava oasis (introduces Lava Tangerine!)
  fillRect(tiles, 33, 13, 45, 15, 'lava');
  fillRect(tiles, 36, 10, 38, 10, 'platform');
  fillRect(tiles, 41, 10, 43, 10, 'platform');

  // Sandstone pyramid ridge
  fillRect(tiles, 46, 12, 66, 15, 'sand');
  fillRect(tiles, 52, 10, 60, 11, 'sand');
  fillRect(tiles, 55, 8, 57, 9, 'brick');

  // Pillar jump stretch
  fillRect(tiles, 69, 11, 71, 15, 'sand');
  fillRect(tiles, 74, 9, 76, 15, 'sand');
  fillRect(tiles, 79, 11, 82, 15, 'sand');

  // Final desert fortress approach
  fillRect(tiles, 84, 12, 99, 12, 'sand');
  fillRect(tiles, 84, 13, 99, 15, 'dirt');

  // Bonus blocks & POW
  tiles[8][10] = 'citrusBlock';
  tiles[8][11] = 'brick';
  tiles[8][12] = 'citrusBlock';
  tiles[6][28] = 'pow';
  tiles[5][56] = 'citrusBlock';
  tiles[8][87] = 'citrusBlock';

  // Crates to blast with pineapples
  fillRect(tiles, 16, 10, 17, 11, 'crate');
  fillRect(tiles, 63, 10, 64, 11, 'crate');

  // Border walls
  fillRect(tiles, 0, 0, 0, 15, 'stone');
  fillRect(tiles, 99, 0, 99, 11, 'stone');

  const coins: LevelDef['coins'] = [];
  for (let c = 13; c <= 15; c++) coins.push({ col: c, row: 10 });
  coins.push({ col: 28, row: 8, kind: 'cherry' });
  // Sunken lava coins for players with Mandarynka Lawy!
  for (let c = 35; c <= 43; c += 2) coins.push({ col: c, row: 13 });
  for (let c = 53; c <= 59; c++) coins.push({ col: c, row: 6 });
  coins.push({ col: 70, row: 9, kind: 'cherry' });
  coins.push({ col: 75, row: 7, kind: 'cherry' });
  coins.push({ col: 80, row: 9, kind: 'cherry' });

  return {
    id: 1,
    code: '1-2',
    name: 'Cytrusowa Pustynia',
    theme: 'desert',
    description: 'Ciepłe wydmy, lawowa oaza i strzelce pestkowe. Idealne miejsce na testy cytrusów!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 10 },
    spawnP2: { col: 5, row: 10 },
    goal: { col: 94, row: 10 },
    tufts: [
      { col: 8, row: 11, content: 'turnip' },
      { col: 19, row: 11, content: 'pineapple' },
      { col: 24, row: 10, content: 'turnip' },
      { col: 31, row: 10, content: 'lava' },
      { col: 48, row: 11, content: 'jump' },
      { col: 56, row: 7, content: 'heart' },
      { col: 65, row: 11, content: 'shield' },
      { col: 86, row: 11, content: 'pineapple' },
    ],
    rewards: [
      { col: 10, row: 8, content: 'jump' },
      { col: 12, row: 8, content: 'pineapple' },
      { col: 56, row: 5, content: 'shield' },
      { col: 87, row: 8, content: 'heart' },
    ],
    coins,
    pickups: [{ col: 32, row: 9, kind: 'lava' }],
    enemies: [
      { kind: 'burbaczek', col: 13, row: 11, patrolRange: 3 },
      { kind: 'spitter', col: 29, row: 10, patrolRange: 2 },
      { kind: 'swooper', col: 39, row: 7, patrolRange: 5 },
      { kind: 'lavaFrog', col: 42, row: 12, patrolRange: 2 },
      { kind: 'hopper', col: 50, row: 11, patrolRange: 3 },
      { kind: 'spitter', col: 58, row: 9, patrolRange: 2 },
      { kind: 'swooper', col: 73, row: 7, patrolRange: 6 },
      { kind: 'burbaczek', col: 89, row: 11, patrolRange: 3 },
    ],
    movingPlatforms: [
      { col: 66, row: 10, endCol: 68, endRow: 10, widthTiles: 2, speed: 1.5 },
    ],
    hasBoss: false,
  };
}

function buildVolcanoLevel(): LevelDef {
  const cols = 104;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  // Starting hot-spring stone ledge with guaranteed Lava Tangerine right ahead!
  fillRect(tiles, 0, 11, 14, 15, 'stone');

  // Grand Lava Onsen Lake 1 (swim right through it!)
  fillRect(tiles, 15, 11, 44, 15, 'lava');
  // Optional upper stepping stones for jumping or resting
  fillRect(tiles, 19, 8, 22, 8, 'platform');
  fillRect(tiles, 28, 7, 32, 7, 'platform');
  fillRect(tiles, 37, 8, 40, 8, 'platform');

  // Mid magma island with citrus refresh & POW block
  fillRect(tiles, 45, 10, 56, 15, 'stone');
  tiles[7][49] = 'citrusBlock';
  tiles[7][51] = 'pow';
  tiles[7][53] = 'citrusBlock';

  // Deep Lava Cavern Lake 2 (huge fun swimming zone with sunken treasure & lava frogs!)
  fillRect(tiles, 57, 10, 85, 15, 'lava');
  // Suspended rock pillars / arches above lava
  fillRect(tiles, 62, 8, 65, 8, 'stone');
  fillRect(tiles, 71, 6, 74, 6, 'platform');
  fillRect(tiles, 78, 8, 81, 8, 'stone');

  // Safe hot-spring finish shrine
  fillRect(tiles, 86, 10, 103, 15, 'stone');

  // Crates & secret blocks
  tiles[7][9] = 'citrusBlock';
  tiles[7][11] = 'citrusBlock';
  tiles[5][63] = 'brick';
  tiles[5][64] = 'citrusBlock';
  tiles[9][92] = 'crate';
  tiles[8][92] = 'crate';

  // Boundary walls
  fillRect(tiles, 0, 0, 0, 15, 'stone');
  fillRect(tiles, 103, 0, 103, 10, 'stone');

  const coins: LevelDef['coins'] = [];
  // Sunken lava coin trails inviting players to swim!
  for (let c = 17; c <= 42; c += 2) {
    coins.push({ col: c, row: c % 4 === 1 ? 12 : 13 });
  }
  coins.push({ col: 30, row: 5, kind: 'cherry' });
  for (let c = 59; c <= 83; c += 2) {
    coins.push({ col: c, row: 12 + (c % 2) });
  }
  coins.push({ col: 64, row: 4, kind: 'cherry' });
  coins.push({ col: 72, row: 4, kind: 'cherry' });
  coins.push({ col: 79, row: 6, kind: 'cherry' });
  coins.push({ col: 94, row: 8, kind: 'cherry' });

  return {
    id: 2,
    code: '1-3',
    name: 'Wulkaniczne Termy',
    theme: 'volcano',
    description: 'Zjedz Mandarynkę Lawy i zanurkuj prosto w gorące termy pełne skarbów!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 9 },
    spawnP2: { col: 5, row: 9 },
    goal: { col: 98, row: 8 },
    tufts: [
      { col: 7, row: 10, content: 'lava' },
      { col: 12, row: 10, content: 'pineapple' },
      { col: 47, row: 9, content: 'lava' },
      { col: 54, row: 9, content: 'heart' },
      { col: 88, row: 9, content: 'shield' },
    ],
    rewards: [
      { col: 9, row: 7, content: 'lava' },
      { col: 11, row: 7, content: 'pineapple' },
      { col: 49, row: 7, content: 'lava' },
      { col: 53, row: 7, content: 'jump' },
      { col: 64, row: 5, content: 'heart' },
    ],
    coins,
    // Always place visible Lava Tangerines right in front of the lava lakes!
    pickups: [
      { col: 10, row: 10, kind: 'lava' },
      { col: 13, row: 10, kind: 'lava' },
      { col: 50, row: 9, kind: 'lava' },
    ],
    enemies: [
      { kind: 'lavaFrog', col: 21, row: 10, patrolRange: 3 },
      { kind: 'swooper', col: 29, row: 7, patrolRange: 5 },
      { kind: 'lavaFrog', col: 36, row: 10, patrolRange: 4 },
      { kind: 'burbaczek', col: 48, row: 9, patrolRange: 2.5 },
      { kind: 'lavaFrog', col: 62, row: 10, patrolRange: 4 },
      { kind: 'lavaFrog', col: 72, row: 10, patrolRange: 4 },
      { kind: 'spitter', col: 80, row: 7, patrolRange: 1.5 },
      { kind: 'hopper', col: 90, row: 9, patrolRange: 3 },
    ],
    movingPlatforms: [
      { col: 23, row: 9, endCol: 27, endRow: 9, widthTiles: 2.5, speed: 1.5 },
      { col: 66, row: 9, endCol: 70, endRow: 8, widthTiles: 2.5, speed: 1.7 },
    ],
    hasBoss: false,
  };
}

function buildFortressLevel(): LevelDef {
  const cols = 96;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  // Fortress entrance
  fillRect(tiles, 0, 12, 16, 15, 'castle');

  // Lava moat under drawbridge
  fillRect(tiles, 17, 13, 30, 15, 'lava');
  fillRect(tiles, 19, 10, 22, 10, 'platform');
  fillRect(tiles, 25, 9, 28, 9, 'platform');

  // Fortress hall with vertical platforms
  fillRect(tiles, 31, 12, 54, 15, 'castle');
  fillRect(tiles, 36, 9, 41, 9, 'platform');
  fillRect(tiles, 44, 7, 49, 7, 'platform');
  tiles[9][33] = 'citrusBlock';
  tiles[4][46] = 'pow';
  tiles[4][47] = 'citrusBlock';

  // Narrow lava pit
  fillRect(tiles, 55, 13, 62, 15, 'lava');
  fillRect(tiles, 57, 10, 60, 10, 'platform');

  // Grand Boss Arena (63..95)
  fillRect(tiles, 63, 12, 95, 15, 'castle');
  // Side high ledges for dodging boss (clear of central boss bricks)
  fillRect(tiles, 64, 8, 68, 8, 'platform');
  fillRect(tiles, 80, 8, 84, 8, 'platform');
  tiles[5][72] = 'citrusBlock';
  tiles[5][76] = 'citrusBlock';
  tiles[9][71] = 'brick';
  tiles[9][74] = 'brick';
  tiles[9][77] = 'brick';

  // Wall boundaries & ceiling beams
  fillRect(tiles, 0, 0, 0, 15, 'castle');
  fillRect(tiles, 95, 0, 95, 11, 'castle');

  const coins: LevelDef['coins'] = [];
  for (let c = 19; c <= 29; c += 2) coins.push({ col: c, row: 12 });
  for (let c = 37; c <= 40; c++) coins.push({ col: c, row: 7 });
  for (let c = 45; c <= 48; c++) coins.push({ col: c, row: 5, kind: 'cherry' });
  coins.push({ col: 68, row: 6, kind: 'cherry' });
  coins.push({ col: 81, row: 6, kind: 'cherry' });

  return {
    id: 3,
    code: '1-4',
    name: 'Zamek Ananasowego Króla',
    theme: 'fortress',
    description: 'Pokonaj Zszywańca za pomocą rzep i ananasowych pocisków!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 10 },
    spawnP2: { col: 5, row: 10 },
    goal: { col: 91, row: 10 },
    tufts: [
      { col: 8, row: 11, content: 'pineapple' },
      { col: 13, row: 11, content: 'lava' },
      { col: 34, row: 11, content: 'turnip' },
      { col: 51, row: 11, content: 'shield' },
      { col: 65, row: 11, content: 'turnip' },
      { col: 73, row: 11, content: 'pineapple' },
      { col: 84, row: 11, content: 'turnip' },
    ],
    rewards: [
      { col: 33, row: 9, content: 'pineapple' },
      { col: 47, row: 4, content: 'heart' },
      { col: 72, row: 5, content: 'shield' },
      { col: 76, row: 5, content: 'pineapple' },
    ],
    coins,
    pickups: [
      { col: 10, row: 11, kind: 'pineapple' },
      { col: 15, row: 11, kind: 'lava' },
    ],
    enemies: [
      { kind: 'burbaczek', col: 11, row: 11, patrolRange: 2.5 },
      { kind: 'lavaFrog', col: 23, row: 12, patrolRange: 3 },
      { kind: 'hopper', col: 39, row: 11, patrolRange: 3 },
      { kind: 'spitter', col: 49, row: 6, patrolRange: 2 },
      { kind: 'swooper', col: 58, row: 7, patrolRange: 4 },
      { kind: 'boss', col: 82, row: 9, patrolRange: 6 },
    ],
    movingPlatforms: [],
    hasBoss: true,
    bossId: 'patchwork',
    bossArenaStartCol: 63,
  };
}

function buildSkyLevel(): LevelDef {
  const cols = 98;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  // Starting sky island
  fillRect(tiles, 0, 11, 14, 15, 'ground');
  fillRect(tiles, 18, 9, 24, 9, 'platform');
  fillRect(tiles, 28, 7, 35, 7, 'platform');
  fillRect(tiles, 39, 9, 46, 9, 'platform');

  // Floating mid sky meadow island
  fillRect(tiles, 50, 10, 62, 15, 'ground');
  fillRect(tiles, 54, 7, 58, 7, 'platform');
  tiles[4][56] = 'citrusBlock';

  // High cloud bridge steps
  fillRect(tiles, 66, 8, 71, 8, 'platform');
  fillRect(tiles, 75, 6, 80, 6, 'platform');

  // Finish cloud terrace
  fillRect(tiles, 83, 10, 97, 15, 'ground');

  tiles[8][9] = 'citrusBlock';
  tiles[8][10] = 'brick';
  tiles[8][11] = 'citrusBlock';
  tiles[6][52] = 'pow';
  tiles[7][88] = 'citrusBlock';

  fillRect(tiles, 0, 0, 0, 15, 'stone');
  fillRect(tiles, 97, 0, 97, 10, 'stone');

  const coins: LevelDef['coins'] = [];
  for (let c = 19; c <= 23; c++) coins.push({ col: c, row: 7 });
  for (let c = 29; c <= 34; c++) coins.push({ col: c, row: 5, kind: c % 2 === 0 ? 'cherry' : 'coin' });
  for (let c = 40; c <= 45; c++) coins.push({ col: c, row: 7 });
  for (let c = 67; c <= 70; c++) coins.push({ col: c, row: 6 });
  for (let c = 76; c <= 79; c++) coins.push({ col: c, row: 4, kind: 'cherry' });

  return {
    id: 4,
    code: '2-1',
    name: 'Błękitne Chmury',
    theme: 'sky',
    description: 'Wysokie chmury, długie skoki i Pomarańcza Skoku!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 9 },
    spawnP2: { col: 5, row: 9 },
    goal: { col: 92, row: 8 },
    tufts: [
      { col: 7, row: 10, content: 'jump' },
      { col: 12, row: 10, content: 'turnip' },
      { col: 55, row: 9, content: 'pineapple' },
      { col: 60, row: 9, content: 'heart' },
      { col: 85, row: 9, content: 'shield' },
    ],
    rewards: [
      { col: 9, row: 8, content: 'jump' },
      { col: 11, row: 8, content: 'pineapple' },
      { col: 56, row: 4, content: 'heart' },
      { col: 88, row: 7, content: 'jump' },
    ],
    coins,
    pickups: [{ col: 13, row: 10, kind: 'jump' }],
    enemies: [
      { kind: 'swooper', col: 22, row: 7, patrolRange: 4 },
      { kind: 'swooper', col: 36, row: 7, patrolRange: 5 },
      { kind: 'burbaczek', col: 53, row: 9, patrolRange: 3 },
      { kind: 'hopper', col: 59, row: 9, patrolRange: 2.5 },
      { kind: 'swooper', col: 73, row: 7, patrolRange: 5 },
      { kind: 'burbaczek', col: 87, row: 9, patrolRange: 3 },
    ],
    movingPlatforms: [
      { col: 46, row: 9, endCol: 49, endRow: 8, widthTiles: 2, speed: 1.5 },
    ],
    hasBoss: false,
  };
}

function buildForestLevel(): LevelDef {
  const cols = 102;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  fillRect(tiles, 0, 12, 26, 15, 'ground');
  fillRect(tiles, 12, 9, 17, 9, 'platform');
  fillRect(tiles, 18, 6, 23, 6, 'platform');

  // Stream crossing with stepping log
  fillRect(tiles, 27, 13, 35, 15, 'water');
  fillRect(tiles, 30, 10, 32, 10, 'platform');

  // Forest canopy ridges
  fillRect(tiles, 36, 12, 66, 15, 'ground');
  fillRect(tiles, 41, 9, 49, 11, 'dirt');
  fillRect(tiles, 41, 9, 49, 9, 'ground');
  fillRect(tiles, 55, 8, 61, 8, 'platform');
  tiles[5][58] = 'citrusBlock';
  tiles[5][59] = 'pow';

  // Crate ambush valley
  fillRect(tiles, 69, 12, 101, 15, 'ground');
  fillRect(tiles, 76, 10, 77, 11, 'crate');
  fillRect(tiles, 82, 9, 86, 9, 'platform');

  tiles[8][9] = 'citrusBlock';
  tiles[8][10] = 'brick';
  tiles[8][11] = 'citrusBlock';
  tiles[8][91] = 'citrusBlock';

  fillRect(tiles, 0, 0, 0, 15, 'stone');
  fillRect(tiles, 101, 0, 101, 11, 'stone');

  const coins: LevelDef['coins'] = [];
  for (let c = 13; c <= 16; c++) coins.push({ col: c, row: 7 });
  for (let c = 19; c <= 22; c++) coins.push({ col: c, row: 4, kind: 'cherry' });
  for (let c = 42; c <= 48; c++) coins.push({ col: c, row: 7 });
  for (let c = 56; c <= 60; c++) coins.push({ col: c, row: 6 });
  for (let c = 83; c <= 85; c++) coins.push({ col: c, row: 7, kind: 'cherry' });

  return {
    id: 5,
    code: '2-2',
    name: 'Bambusowy Las',
    theme: 'forest',
    description: 'Zielone tarasy, leśny potok i mnóstwo rzep oraz wiśni!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 10 },
    spawnP2: { col: 5, row: 10 },
    goal: { col: 96, row: 10 },
    tufts: [
      { col: 7, row: 11, content: 'pineapple' },
      { col: 15, row: 11, content: 'turnip' },
      { col: 24, row: 11, content: 'jump' },
      { col: 38, row: 11, content: 'turnip' },
      { col: 45, row: 8, content: 'heart' },
      { col: 64, row: 11, content: 'shield' },
      { col: 74, row: 11, content: 'pineapple' },
      { col: 89, row: 11, content: 'turnip' },
    ],
    rewards: [
      { col: 9, row: 8, content: 'pineapple' },
      { col: 11, row: 8, content: 'shield' },
      { col: 58, row: 5, content: 'jump' },
      { col: 91, row: 8, content: 'heart' },
    ],
    coins,
    pickups: [{ col: 10, row: 11, kind: 'pineapple' }],
    enemies: [
      { kind: 'burbaczek', col: 16, row: 11, patrolRange: 3 },
      { kind: 'spitter', col: 22, row: 5, patrolRange: 2 },
      { kind: 'hopper', col: 44, row: 8, patrolRange: 3 },
      { kind: 'burbaczek', col: 54, row: 11, patrolRange: 4 },
      { kind: 'swooper', col: 67, row: 7, patrolRange: 4 },
      { kind: 'spitter', col: 84, row: 8, patrolRange: 2 },
      { kind: 'hopper', col: 90, row: 11, patrolRange: 3 },
    ],
    movingPlatforms: [
      { col: 28, row: 8, endCol: 34, endRow: 8, widthTiles: 2.5, speed: 1.4 },
    ],
    hasBoss: false,
  };
}

function buildCanyonLevel(): LevelDef {
  const cols = 104;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  fillRect(tiles, 0, 12, 18, 15, 'sand');
  fillRect(tiles, 21, 10, 26, 15, 'sand');
  fillRect(tiles, 29, 8, 34, 15, 'sand');
  fillRect(tiles, 37, 11, 45, 15, 'sand');

  // Deep canyon lava river
  fillRect(tiles, 46, 13, 61, 15, 'lava');
  fillRect(tiles, 49, 9, 52, 9, 'platform');
  fillRect(tiles, 55, 8, 58, 8, 'platform');

  // High sandstone plateau
  fillRect(tiles, 62, 12, 82, 15, 'sand');
  fillRect(tiles, 68, 9, 75, 9, 'crate');
  fillRect(tiles, 86, 11, 103, 15, 'sand');

  tiles[8][10] = 'citrusBlock';
  tiles[8][12] = 'citrusBlock';
  tiles[5][31] = 'citrusBlock';
  tiles[6][71] = 'pow';
  tiles[7][91] = 'citrusBlock';

  fillRect(tiles, 0, 0, 0, 15, 'stone');
  fillRect(tiles, 103, 0, 103, 10, 'stone');

  const coins: LevelDef['coins'] = [];
  for (let c = 22; c <= 25; c++) coins.push({ col: c, row: 8 });
  for (let c = 30; c <= 33; c++) coins.push({ col: c, row: 6, kind: 'cherry' });
  for (let c = 48; c <= 59; c += 2) coins.push({ col: c, row: 13 });
  for (let c = 69; c <= 74; c++) coins.push({ col: c, row: 7 });

  return {
    id: 6,
    code: '2-3',
    name: 'Kaktusowy Kanion',
    theme: 'desert',
    description: 'Skaliste przepaście, lawowy wąwóz i skrzynie do rozbicia ananasami!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 10 },
    spawnP2: { col: 5, row: 10 },
    goal: { col: 98, row: 9 },
    tufts: [
      { col: 8, row: 11, content: 'jump' },
      { col: 15, row: 11, content: 'pineapple' },
      { col: 41, row: 10, content: 'lava' },
      { col: 64, row: 11, content: 'shield' },
      { col: 78, row: 11, content: 'turnip' },
      { col: 88, row: 10, content: 'heart' },
    ],
    rewards: [
      { col: 10, row: 8, content: 'pineapple' },
      { col: 12, row: 8, content: 'jump' },
      { col: 31, row: 5, content: 'shield' },
      { col: 91, row: 7, content: 'pineapple' },
    ],
    coins,
    pickups: [{ col: 43, row: 10, kind: 'lava' }],
    enemies: [
      { kind: 'burbaczek', col: 14, row: 11, patrolRange: 3 },
      { kind: 'spitter', col: 24, row: 9, patrolRange: 1.5 },
      { kind: 'hopper', col: 32, row: 7, patrolRange: 2 },
      { kind: 'lavaFrog', col: 52, row: 12, patrolRange: 4 },
      { kind: 'swooper', col: 58, row: 7, patrolRange: 5 },
      { kind: 'burbaczek', col: 66, row: 11, patrolRange: 3 },
      { kind: 'spitter', col: 79, row: 11, patrolRange: 2 },
      { kind: 'hopper', col: 93, row: 10, patrolRange: 3 },
    ],
    movingPlatforms: [
      { col: 82, row: 10, endCol: 85, endRow: 10, widthTiles: 2, speed: 1.5 },
    ],
    hasBoss: false,
  };
}

function buildHotSpringsLevel(): LevelDef {
  const cols = 108;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  // Starting safe stone dock
  fillRect(tiles, 0, 11, 12, 15, 'stone');

  // Huge steaming lava lake 1
  fillRect(tiles, 13, 11, 50, 15, 'lava');
  fillRect(tiles, 18, 8, 22, 8, 'platform');
  fillRect(tiles, 29, 7, 34, 7, 'stone');
  fillRect(tiles, 41, 8, 45, 8, 'platform');

  // Central onsen island
  fillRect(tiles, 51, 10, 62, 15, 'stone');
  tiles[7][54] = 'citrusBlock';
  tiles[7][56] = 'pow';
  tiles[7][58] = 'citrusBlock';

  // Huge steaming lava lake 2
  fillRect(tiles, 63, 10, 92, 15, 'lava');
  fillRect(tiles, 69, 7, 73, 7, 'platform');
  fillRect(tiles, 79, 6, 84, 6, 'stone');
  fillRect(tiles, 87, 8, 90, 8, 'platform');

  // Finish shrine
  fillRect(tiles, 93, 10, 107, 15, 'stone');

  tiles[7][8] = 'citrusBlock';
  tiles[7][10] = 'citrusBlock';
  tiles[3][81] = 'citrusBlock';

  fillRect(tiles, 0, 0, 0, 15, 'stone');
  fillRect(tiles, 107, 0, 107, 10, 'stone');

  const coins: LevelDef['coins'] = [];
  for (let c = 15; c <= 48; c += 2) coins.push({ col: c, row: c % 4 === 1 ? 12 : 13 });
  for (let c = 65; c <= 90; c += 2) coins.push({ col: c, row: 12 + (c % 2) });
  coins.push({ col: 31, row: 5, kind: 'cherry' });
  coins.push({ col: 81, row: 4, kind: 'cherry' });

  return {
    id: 7,
    code: '2-4',
    name: 'Gorące Źródła',
    theme: 'volcano',
    description: 'Największe lawowe termy pełne zatopionych skarbów dla kapibary z Mandarynką Lawy!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 9 },
    spawnP2: { col: 5, row: 9 },
    goal: { col: 102, row: 8 },
    tufts: [
      { col: 6, row: 10, content: 'lava' },
      { col: 11, row: 10, content: 'shield' },
      { col: 53, row: 9, content: 'lava' },
      { col: 60, row: 9, content: 'heart' },
      { col: 95, row: 9, content: 'pineapple' },
    ],
    rewards: [
      { col: 8, row: 7, content: 'lava' },
      { col: 10, row: 7, content: 'pineapple' },
      { col: 54, row: 7, content: 'lava' },
      { col: 58, row: 7, content: 'jump' },
      { col: 81, row: 3, content: 'heart' },
    ],
    coins,
    pickups: [
      { col: 9, row: 10, kind: 'lava' },
      { col: 55, row: 9, kind: 'lava' },
    ],
    enemies: [
      { kind: 'lavaFrog', col: 20, row: 10, patrolRange: 4 },
      { kind: 'swooper', col: 28, row: 7, patrolRange: 5 },
      { kind: 'lavaFrog', col: 38, row: 10, patrolRange: 4 },
      { kind: 'spitter', col: 32, row: 6, patrolRange: 1.5 },
      { kind: 'lavaFrog', col: 68, row: 10, patrolRange: 4 },
      { kind: 'lavaFrog', col: 78, row: 10, patrolRange: 4 },
      { kind: 'swooper', col: 85, row: 7, patrolRange: 5 },
      { kind: 'hopper', col: 98, row: 9, patrolRange: 2.5 },
    ],
    movingPlatforms: [
      { col: 24, row: 9, endCol: 28, endRow: 8, widthTiles: 2.5, speed: 1.6 },
      { col: 74, row: 8, endCol: 78, endRow: 7, widthTiles: 2.5, speed: 1.7 },
    ],
    hasBoss: false,
  };
}

function buildCitadelLevel(): LevelDef {
  const cols = 100;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  fillRect(tiles, 0, 12, 16, 15, 'castle');
  fillRect(tiles, 17, 13, 28, 15, 'lava');
  fillRect(tiles, 19, 10, 22, 10, 'platform');
  fillRect(tiles, 24, 7, 27, 7, 'platform');

  fillRect(tiles, 29, 11, 48, 15, 'castle');
  fillRect(tiles, 34, 8, 42, 8, 'platform');
  tiles[5][38] = 'pow';
  tiles[5][39] = 'citrusBlock';

  fillRect(tiles, 49, 13, 62, 15, 'lava');
  fillRect(tiles, 52, 9, 55, 9, 'castle');
  fillRect(tiles, 57, 7, 60, 7, 'platform');

  fillRect(tiles, 63, 10, 82, 15, 'castle');
  fillRect(tiles, 67, 7, 72, 7, 'platform');
  tiles[4][70] = 'citrusBlock';
  fillRect(tiles, 76, 9, 77, 9, 'crate');
  tiles[8][77] = 'crate';
  fillRect(tiles, 79, 9, 80, 9, 'crate');

  fillRect(tiles, 85, 11, 99, 15, 'castle');

  tiles[8][9] = 'citrusBlock';
  tiles[8][12] = 'citrusBlock';

  fillRect(tiles, 0, 0, 0, 15, 'castle');
  fillRect(tiles, 99, 0, 99, 11, 'castle');

  const coins: LevelDef['coins'] = [];
  for (let c = 18; c <= 27; c += 2) coins.push({ col: c, row: 12 });
  for (let c = 35; c <= 41; c++) coins.push({ col: c, row: 6 });
  for (let c = 50; c <= 61; c += 2) coins.push({ col: c, row: 12 });
  for (let c = 68; c <= 71; c++) coins.push({ col: c, row: 5, kind: 'cherry' });

  return {
    id: 8,
    code: '2-5',
    name: 'Podniebna Cytadela',
    theme: 'sky',
    description: 'Wysoka twierdza zawieszona między błękitnym niebem a lawową fosą!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 10 },
    spawnP2: { col: 5, row: 10 },
    goal: { col: 94, row: 9 },
    tufts: [
      { col: 7, row: 11, content: 'pineapple' },
      { col: 14, row: 11, content: 'lava' },
      { col: 31, row: 10, content: 'jump' },
      { col: 45, row: 10, content: 'shield' },
      { col: 65, row: 9, content: 'turnip' },
      { col: 88, row: 10, content: 'heart' },
    ],
    rewards: [
      { col: 9, row: 8, content: 'pineapple' },
      { col: 12, row: 8, content: 'lava' },
      { col: 39, row: 5, content: 'shield' },
      { col: 70, row: 4, content: 'heart' },
    ],
    coins,
    pickups: [
      { col: 11, row: 11, kind: 'jump' },
      { col: 15, row: 11, kind: 'lava' },
    ],
    enemies: [
      { kind: 'burbaczek', col: 11, row: 11, patrolRange: 2.5 },
      { kind: 'lavaFrog', col: 22, row: 12, patrolRange: 3 },
      { kind: 'spitter', col: 36, row: 7, patrolRange: 2 },
      { kind: 'hopper', col: 44, row: 10, patrolRange: 3 },
      { kind: 'lavaFrog', col: 54, row: 12, patrolRange: 3 },
      { kind: 'swooper', col: 60, row: 7, patrolRange: 4 },
      { kind: 'spitter', col: 70, row: 6, patrolRange: 2 },
      { kind: 'burbaczek', col: 90, row: 10, patrolRange: 2.5 },
    ],
    movingPlatforms: [
      { col: 83, row: 9, endCol: 85, endRow: 9, widthTiles: 2, speed: 1.5 },
    ],
    hasBoss: false,
  };
}

function buildFinaleLevel(): LevelDef {
  const cols = 98;
  const rows = 16;
  const tiles = makeGrid(cols, rows);

  // Royal approach
  fillRect(tiles, 0, 12, 18, 15, 'castle');
  // Grand lava moat with bonus underwater treasure
  fillRect(tiles, 19, 13, 38, 15, 'lava');
  fillRect(tiles, 22, 9, 26, 9, 'platform');
  fillRect(tiles, 30, 8, 35, 8, 'platform');

  // Guard hall
  fillRect(tiles, 39, 12, 58, 15, 'castle');
  fillRect(tiles, 44, 8, 53, 8, 'platform');
  tiles[5][47] = 'pow';
  tiles[5][49] = 'citrusBlock';

  // Royal boss arena!
  fillRect(tiles, 61, 12, 97, 15, 'castle');
  fillRect(tiles, 64, 8, 68, 8, 'platform');
  fillRect(tiles, 80, 8, 84, 8, 'platform');
  tiles[5][72] = 'citrusBlock';
  tiles[5][76] = 'citrusBlock';
  tiles[9][71] = 'brick';
  tiles[9][74] = 'brick';
  tiles[9][77] = 'brick';

  tiles[8][7] = 'citrusBlock';
  tiles[8][10] = 'citrusBlock';
  tiles[8][13] = 'citrusBlock';
  tiles[8][16] = 'citrusBlock';

  fillRect(tiles, 0, 0, 0, 15, 'castle');
  fillRect(tiles, 97, 0, 97, 11, 'castle');

  const coins: LevelDef['coins'] = [];
  for (let c = 21; c <= 37; c += 2) coins.push({ col: c, row: 13 });
  for (let c = 45; c <= 52; c++) coins.push({ col: c, row: 6, kind: 'cherry' });
  coins.push({ col: 66, row: 6, kind: 'cherry' });
  coins.push({ col: 82, row: 6, kind: 'cherry' });

  return {
    id: 9,
    code: '2-6',
    name: 'Tron Cytrusowego Króla',
    theme: 'fortress',
    description: 'Wielki finał! Wszystkie 4 cytrusy, lawowa fosa i starcie z Gargulcem Burzowym!',
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 10 },
    spawnP2: { col: 5, row: 10 },
    goal: { col: 92, row: 10 },
    tufts: [
      { col: 8, row: 11, content: 'pineapple' },
      { col: 14, row: 11, content: 'lava' },
      { col: 42, row: 11, content: 'jump' },
      { col: 55, row: 11, content: 'shield' },
      { col: 63, row: 11, content: 'turnip' },
      { col: 72, row: 11, content: 'pineapple' },
      { col: 78, row: 11, content: 'turnip' },
      { col: 87, row: 11, content: 'heart' },
    ],
    rewards: [
      { col: 7, row: 8, content: 'pineapple' },
      { col: 10, row: 8, content: 'lava' },
      { col: 13, row: 8, content: 'jump' },
      { col: 16, row: 8, content: 'shield' },
      { col: 49, row: 5, content: 'heart' },
      { col: 72, row: 5, content: 'shield' },
      { col: 76, row: 5, content: 'pineapple' },
    ],
    coins,
    pickups: [
      { col: 9, row: 11, kind: 'pineapple' },
      { col: 15, row: 11, kind: 'lava' },
    ],
    enemies: [
      { kind: 'burbaczek', col: 12, row: 11, patrolRange: 2 },
      { kind: 'lavaFrog', col: 25, row: 12, patrolRange: 4 },
      { kind: 'swooper', col: 33, row: 7, patrolRange: 5 },
      { kind: 'spitter', col: 48, row: 7, patrolRange: 2 },
      { kind: 'hopper', col: 54, row: 11, patrolRange: 3 },
      { kind: 'boss', col: 83, row: 9, patrolRange: 6 },
    ],
    movingPlatforms: [
      { col: 58, row: 10, endCol: 60, endRow: 10, widthTiles: 2, speed: 1.6 },
    ],
    hasBoss: true,
    bossId: 'gargoyle',
    bossArenaStartCol: 61,
  };
}

interface ExtraLevelConfig {
  code: string;
  name: string;
  theme: LevelDef['theme'];
  description: string;
  groundTile: TileType;
  fillTile: TileType;
  hazard: 'water' | 'lava' | 'gap';
  variant: 0 | 1 | 2 | 3;
  hasBoss?: boolean;
  bossId?: BossId;
  enemyPack: LevelDef['enemies'][number]['kind'][];
  extraEnemies?: LevelDef['enemies'];
}

function makeRng(seed: number) {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (min: number, max: number) => min + Math.floor(next() * (max - min + 1)),
    pick: <T,>(arr: T[]): T => arr[Math.floor(next() * arr.length)],
  };
}

function isFlyingEnemyKind(k: LevelDef['enemies'][number]['kind']): boolean {
  return (
    k === 'swooper' ||
    k === 'ghost' ||
    k === 'crow' ||
    k === 'facelessShadow' ||
    k === 'snowOwl' ||
    k === 'jellyfish' ||
    k === 'gearDrone' ||
    k === 'sporeBat' ||
    k === 'prismWisp' ||
    k === 'ufo' ||
    k === 'boss'
  );
}

function isStationaryShooterKind(k: LevelDef['enemies'][number]['kind']): boolean {
  return k === 'spitter' || k === 'pufferfish' || k === 'steamTurret' || k === 'astroSlime';
}

function buildExtraLevel(cfg: ExtraLevelConfig): LevelDef {
  const parts = cfg.code.split('-').map((n) => parseInt(n, 10) || 1);
  const worldIdx = parts[0] - 1;
  const stageIdx = parts[1] - 1;
  const rng = makeRng(levelSeed(cfg.code, worldIdx * 31 + stageIdx * 7 + cfg.variant * 13 + 17));

  // Ensure every stage inside a world gets a different archetype and adjacent worlds diverge too
  const archetype = (worldIdx * 3 + stageIdx * 5 + cfg.variant) % 8;
  const bossStyle = (worldIdx + stageIdx + cfg.variant) % 4;
  const openStyle = (worldIdx * 2 + stageIdx + rng.int(0, 4)) % 5;

  const cols = cfg.hasBoss ? 96 + rng.int(0, 8) : 92 + rng.int(0, 14);
  const rows = 16;
  const tiles = makeGrid(cols, rows);
  const g = cfg.groundTile;
  const f = cfg.fillTile;
  const hazTile: TileType = cfg.hazard === 'lava' ? 'lava' : cfg.hazard === 'water' ? 'water' : 'empty';
  const hazAlt = cfg.hazard === 'lava' ? 'lava' : 'pineapple';
  const bossArenaStart = cfg.hasBoss ? cols - 34 : cols;
  const midEnd = cfg.hasBoss ? bossArenaStart - 2 : cols - 16;

  const coins: LevelDef['coins'] = [];
  const rewards: LevelDef['rewards'] = [];
  const tufts: LevelDef['tufts'] = [];
  const pickups: LevelDef['pickups'] = [];
  const enemies: LevelDef['enemies'] = [];
  const movingPlatforms: LevelDef['movingPlatforms'] = [];

  const addGround = (c1: number, c2: number, topRow: number) => {
    const a = Math.max(1, c1);
    const b = Math.min(cols - 2, c2);
    if (b < a) return;
    fillRect(tiles, a, topRow, b, topRow, g);
    if (topRow + 1 <= 15) fillRect(tiles, a, topRow + 1, b, 15, f);
  };

  const addCitrus = (c: number, r: number, content: LevelDef['rewards'][number]['content']) => {
    if (c < 2 || c > cols - 3 || r < 2 || r > 12) return;
    tiles[r][c] = 'citrusBlock';
    rewards.push({ col: c, row: r, content });
  };

  const addHazard = (c1: number, c2: number, waterRow = 13) => {
    if (cfg.hazard !== 'gap') {
      fillRect(tiles, c1, waterRow, c2, 15, hazTile);
    }
  };

  // Safe spawn pad (0..15..18)
  const openEnd = 15 + rng.int(0, 3);
  addGround(0, openEnd, 12);
  tufts.push({ col: 6 + rng.int(0, 2), row: 11, content: 'turnip' });
  pickups.push({
    col: 10 + rng.int(0, 2),
    row: 11,
    kind: cfg.hazard === 'lava' ? 'lava' : 'pineapple',
  });

  // Varied opening block formations (never fixed at cols 8,9,10,14!)
  if (openStyle === 0) {
    const base = 7 + rng.int(0, 2);
    tiles[8][base] = 'brick';
    addCitrus(base + 1, 8, hazAlt);
    tiles[8][base + 2] = 'brick';
    for (let c = base; c <= base + 4; c++) coins.push({ col: c, row: 10 });
  } else if (openStyle === 1) {
    const base = 8 + rng.int(0, 2);
    addCitrus(base, 8, hazAlt);
    tiles[8][base + 2] = 'pow';
    addCitrus(base + 4, 8, 'shield');
    coins.push({ col: base + 1, row: 9, kind: 'cherry' }, { col: base + 3, row: 9, kind: 'cherry' });
  } else if (openStyle === 2) {
    const base = 9 + rng.int(0, 2);
    tiles[11][base] = 'crate';
    tiles[10][base] = 'crate';
    tiles[11][base + 1] = 'crate';
    addCitrus(base + 3, 8, 'jump');
    for (let c = base - 1; c <= base + 2; c++) coins.push({ col: c, row: 7 });
  } else if (openStyle === 3) {
    const base = 7 + rng.int(0, 2);
    fillRect(tiles, base, 9, base + 3, 9, 'platform');
    addCitrus(base + 1, 6, hazAlt);
    tiles[8][base + 5] = 'brick';
    tiles[8][base + 6] = 'pow';
    coins.push({ col: base + 1, row: 8 }, { col: base + 2, row: 8, kind: 'cherry' });
  } else {
    const base = 8 + rng.int(0, 2);
    addGround(base, base + 3, 10);
    addCitrus(base + 2, 7, 'shield');
    tiles[11][base + 5] = 'crate';
    coins.push({ col: base + 1, row: 9 }, { col: base + 2, row: 9, kind: 'cherry' });
  }

  // Track candidate ground spans for safe enemy/tuft placement
  const spans: Array<{ c1: number; c2: number; floorRow: number }> = [
    { c1: 11, c2: openEnd, floorRow: 12 },
  ];

  // Mid-section built by archetype so every level has its own silhouette & rhythm
  const [e0, e1, e2, e3] = cfg.enemyPack;
  const cursorStart = openEnd + 1;

  if (archetype === 0) {
    // Rolling hills & stepped plateaus
    const h1 = cursorStart + 5;
    addHazard(cursorStart, h1 - 1);
    fillRect(tiles, cursorStart + 1, 10, h1 - 2, 10, 'platform');
    addGround(h1, h1 + 14, 11);
    addGround(h1 + 4, h1 + 10, 9);
    addCitrus(h1 + 7, 6, 'jump');
    tiles[6][h1 + 5] = 'brick';
    tiles[6][h1 + 9] = 'brick';
    spans.push({ c1: h1, c2: h1 + 14, floorRow: 11 }, { c1: h1 + 4, c2: h1 + 10, floorRow: 9 });

    const b1 = h1 + 15;
    const h2 = Math.min(midEnd - 12, b1 + 8);
    addHazard(b1, h2 - 1);
    fillRect(tiles, b1 + 1, 9, h2 - 2, 9, 'platform');
    for (let c = b1 + 1; c < h2 - 1; c += 2) coins.push({ col: c, row: 12 });

    addGround(h2, midEnd, 12);
    tiles[11][h2 + 4] = 'crate';
    tiles[10][h2 + 4] = 'crate';
    tiles[8][h2 + 7] = 'pow';
    addCitrus(h2 + 8, 8, 'shield');
    spans.push({ c1: h2, c2: midEnd, floorRow: 12 });
    tufts.push({ col: h1 + 2, row: 10, content: hazAlt }, { col: h2 + 2, row: 11, content: 'heart' });
  } else if (archetype === 1) {
    // Twin asymmetric hazard crossings with moving bridge
    const g1End = cursorStart + 7;
    addHazard(cursorStart, g1End);
    fillRect(tiles, cursorStart + 1, 10, cursorStart + 3, 10, 'platform');
    fillRect(tiles, g1End - 2, 9, g1End - 1, 9, 'platform');
    coins.push({ col: cursorStart + 4, row: 7, kind: 'cherry' }, { col: cursorStart + 5, row: 7, kind: 'cherry' });

    const m1 = g1End + 1;
    const m1End = m1 + 14;
    addGround(m1, m1End, 12);
    fillRect(tiles, m1 + 3, 9, m1 + 8, 9, 'platform');
    addCitrus(m1 + 5, 6, 'pineapple');
    tiles[6][m1 + 6] = 'pow';
    tiles[11][m1 + 11] = 'crate';
    tiles[11][m1 + 12] = 'crate';
    spans.push({ c1: m1, c2: m1End, floorRow: 12 });

    const g2Start = m1End + 1;
    const g2End = Math.min(midEnd - 8, g2Start + 12);
    addHazard(g2Start, g2End);
    fillRect(tiles, g2Start + 3, 10, g2Start + 5, 10, 'platform');
    movingPlatforms.push({
      col: g2Start + 7,
      row: 9,
      endCol: Math.max(g2Start + 8, g2End - 2),
      endRow: 8,
      widthTiles: 2.5,
      speed: 1.55,
    });
    for (let c = g2Start + 1; c <= g2End - 1; c += 2) {
      coins.push({ col: c, row: cfg.hazard === 'gap' ? 7 : 12, kind: c % 4 === 0 ? 'cherry' : 'coin' });
    }
    addGround(g2End + 1, midEnd, 11);
    spans.push({ c1: g2End + 1, c2: midEnd, floorRow: 11 });
    tufts.push({ col: m1 + 2, row: 11, content: 'turnip' }, { col: g2End + 2, row: 10, content: hazAlt });
  } else if (archetype === 2) {
    // Skyway pillar hop gauntlet
    let cur = cursorStart;
    addHazard(cur, midEnd);
    const pillarRows = [11, 9, 10, 8, 10, 11];
    let pIdx = 0;
    while (cur + 6 <= midEnd) {
      const gap = pIdx === 0 ? 2 : 3;
      cur += gap;
      const pw = rng.int(3, 4);
      const pEnd = Math.min(midEnd - 2, cur + pw - 1);
      const pRow = pillarRows[pIdx % pillarRows.length];
      if (pEnd >= cur) {
        addGround(cur, pEnd, pRow);
        spans.push({ c1: cur, c2: pEnd, floorRow: pRow });
        coins.push({ col: cur + 1, row: pRow - 2, kind: pIdx % 2 === 1 ? 'cherry' : 'coin' });
        if (pIdx === 1 || pIdx === 3) {
          addCitrus(cur + 1, pRow - 3, pIdx === 1 ? 'jump' : 'shield');
        }
        if (pIdx === 2) {
          tiles[pRow - 3][cur + 1] = 'pow';
        }
      }
      cur = pEnd + 1;
      pIdx++;
    }
    if (midEnd - cur > 2) {
      addGround(cur, midEnd, 12);
      spans.push({ c1: cur, c2: midEnd, floorRow: 12 });
    }
    if (spans.length > 2) {
      tufts.push({ col: spans[1].c1 + 1, row: spans[1].floorRow - 1, content: hazAlt });
    }
  } else if (archetype === 3) {
    // Vertical canyon climb up to high sky ridge, then dive down
    const s1 = cursorStart + 2;
    addGround(cursorStart, midEnd, 12);
    addGround(s1 + 2, s1 + 8, 10);
    addGround(s1 + 9, s1 + 19, 8);
    fillRect(tiles, s1 + 11, 5, s1 + 16, 5, 'platform');
    addCitrus(s1 + 13, 2, 'heart');
    tiles[7][s1 + 10] = 'crate';
    tiles[7][s1 + 17] = 'crate';
    for (let c = s1 + 11; c <= s1 + 16; c++) coins.push({ col: c, row: 4, kind: c % 2 === 0 ? 'cherry' : 'coin' });

    const valleyStart = s1 + 20;
    const valleyEnd = Math.min(midEnd - 6, valleyStart + 10);
    fillRect(tiles, valleyStart, 12, valleyEnd, 15, 'empty');
    addHazard(valleyStart, valleyEnd);
    fillRect(tiles, valleyStart + 2, 10, valleyStart + 5, 10, 'platform');
    tiles[7][valleyStart + 3] = 'pow';
    tiles[7][valleyStart + 4] = 'brick';
    addGround(valleyEnd + 1, midEnd, 11);
    spans.push(
      { c1: s1 + 2, c2: s1 + 8, floorRow: 10 },
      { c1: s1 + 9, c2: s1 + 19, floorRow: 8 },
      { c1: valleyEnd + 1, c2: midEnd, floorRow: 11 }
    );
    tufts.push({ col: s1 + 4, row: 9, content: 'jump' }, { col: s1 + 14, row: 7, content: 'pineapple' });
  } else if (archetype === 4) {
    // Ruined colonnade: crate walls, alternating brick arches, upper bypass
    addGround(cursorStart, midEnd, 12);
    const p1 = cursorStart + 3;
    tiles[11][p1] = 'crate';
    tiles[10][p1] = 'crate';
    tiles[9][p1] = 'crate';
    tiles[8][p1 + 4] = 'brick';
    addCitrus(p1 + 5, 8, 'pineapple');
    tiles[8][p1 + 6] = 'brick';
    fillRect(tiles, p1 + 3, 5, p1 + 9, 5, 'platform');
    for (let c = p1 + 3; c <= p1 + 9; c += 2) coins.push({ col: c, row: 4, kind: 'cherry' });

    const dip1 = p1 + 11;
    const dip2 = Math.min(midEnd - 12, dip1 + 6);
    fillRect(tiles, dip1, 12, dip2, 15, 'empty');
    addHazard(dip1, dip2);
    fillRect(tiles, dip1 + 1, 9, dip2 - 1, 9, 'platform');

    const p2 = dip2 + 3;
    if (p2 + 8 < midEnd) {
      tiles[11][p2] = 'crate';
      tiles[10][p2] = 'crate';
      tiles[11][p2 + 1] = 'crate';
      tiles[8][p2 + 4] = 'pow';
      addCitrus(p2 + 6, 8, 'shield');
      fillRect(tiles, p2 + 2, 10, p2 + 3, 10, 'empty');
      tiles[10][p2] = 'crate';
    }
    spans.push({ c1: cursorStart, c2: dip1 - 1, floorRow: 12 }, { c1: dip2 + 1, c2: midEnd, floorRow: 12 });
    tufts.push({ col: cursorStart + 1, row: 11, content: 'pineapple' }, { col: dip2 + 2, row: 11, content: 'turnip' });
  } else if (archetype === 5) {
    // Wide central lagoon / magma basin with stepping islands & treasure
    const basinStart = cursorStart + 1;
    const basinEnd = Math.min(midEnd - 10, basinStart + 21);
    addHazard(basinStart, basinEnd);
    const isl1 = basinStart + 4;
    const isl2 = basinStart + 11;
    const isl3 = basinStart + 17;
    addGround(isl1, isl1 + 2, 11);
    fillRect(tiles, isl2, 9, isl2 + 3, 9, 'platform');
    addCitrus(isl2 + 1, 6, hazAlt);
    addGround(isl3, Math.min(basinEnd - 1, isl3 + 2), 10);
    for (let c = basinStart + 1; c < basinEnd; c += 2) {
      coins.push({ col: c, row: cfg.hazard === 'gap' ? 8 : 13, kind: c % 6 === 0 ? 'cherry' : 'coin' });
    }
    if (cfg.hazard === 'gap') {
      movingPlatforms.push({
        col: basinStart + 1,
        row: 11,
        endCol: isl1 - 1,
        endRow: 10,
        widthTiles: 2,
        speed: 1.4,
      });
      movingPlatforms.push({
        col: isl2 + 4,
        row: 10,
        endCol: isl3 - 1,
        endRow: 10,
        widthTiles: 2,
        speed: 1.6,
      });
    }
    addGround(basinEnd + 1, midEnd, 12);
    tiles[8][basinEnd + 4] = 'pow';
    addCitrus(basinEnd + 5, 8, 'shield');
    spans.push(
      { c1: isl1, c2: isl1 + 2, floorRow: 11 },
      { c1: basinEnd + 1, c2: midEnd, floorRow: 12 }
    );
    tufts.push({ col: isl1 + 1, row: 10, content: hazAlt }, { col: basinEnd + 2, row: 11, content: 'heart' });
  } else if (archetype === 6) {
    // Zig-zag platform towers
    addHazard(cursorStart, midEnd);
    let cur = cursorStart + 2;
    let high = false;
    while (cur + 6 <= midEnd) {
      const tw = 4;
      const topR = high ? 8 : 11;
      addGround(cur, cur + tw, topR);
      if (!high) {
        fillRect(tiles, cur + 1, 7, cur + tw + 1, 7, 'platform');
        addCitrus(cur + 2, 4, 'jump');
      } else {
        tiles[topR - 3][cur + 2] = 'pow';
      }
      coins.push({ col: cur + 1, row: topR - 2 }, { col: cur + 3, row: topR - 2, kind: 'cherry' });
      spans.push({ c1: cur, c2: cur + tw, floorRow: topR });
      cur += tw + 4;
      high = !high;
    }
    if (cur < midEnd) {
      addGround(cur, midEnd, 12);
      spans.push({ c1: cur, c2: midEnd, floorRow: 12 });
    }
  } else {
    // Fast tempo sprint gauntlet with rhythmic dips and varied clusters
    let cur = cursorStart;
    let blockIdx = 0;
    while (cur + 9 <= midEnd) {
      const gapW = blockIdx % 2 === 0 ? 3 : 5;
      addHazard(cur, cur + gapW - 1);
      if (gapW >= 5) {
        fillRect(tiles, cur + 1, 10, cur + 3, 10, 'platform');
      }
      cur += gapW;
      const segW = 6 + rng.int(0, 2);
      const segEnd = Math.min(midEnd, cur + segW - 1);
      const topR = blockIdx % 3 === 1 ? 10 : 12;
      addGround(cur, segEnd, topR);
      spans.push({ c1: cur, c2: segEnd, floorRow: topR });
      if (blockIdx === 0) {
        addCitrus(cur + 2, topR - 4, hazAlt);
        tiles[topR - 4][cur + 3] = 'brick';
      } else if (blockIdx === 1) {
        tiles[topR - 1][cur + 2] = 'crate';
        tiles[topR - 2][cur + 2] = 'crate';
      } else if (blockIdx === 2) {
        tiles[topR - 4][cur + 2] = 'pow';
        addCitrus(cur + 4, topR - 4, 'shield');
      }
      coins.push({ col: cur + 1, row: topR - 2 }, { col: cur + 3, row: topR - 2, kind: 'cherry' });
      cur = segEnd + 1;
      blockIdx++;
    }
    if (cur <= midEnd) {
      addGround(cur, midEnd, 12);
      spans.push({ c1: cur, c2: midEnd, floorRow: 12 });
    }
  }

  // Final connector & either Goal runway or one of 4 distinct Boss Arenas
  addGround(midEnd + 1, cols - 1, 12);
  if (cfg.hasBoss) {
    const a0 = bossArenaStart;
    if (bossStyle === 0) {
      // Twin Balcony Arena
      fillRect(tiles, a0 + 4, 8, a0 + 8, 8, 'platform');
      fillRect(tiles, a0 + 20, 8, a0 + 24, 8, 'platform');
      addCitrus(a0 + 14, 5, 'heart');
      tiles[9][a0 + 11] = 'brick';
      tiles[9][a0 + 14] = 'brick';
      tiles[9][a0 + 17] = 'brick';
    } else if (bossStyle === 1) {
      // Tri-Tier Arena (open bricks in gaps between low ledges)
      fillRect(tiles, a0 + 3, 9, a0 + 6, 9, 'platform');
      fillRect(tiles, a0 + 22, 9, a0 + 25, 9, 'platform');
      fillRect(tiles, a0 + 12, 6, a0 + 16, 6, 'platform');
      addCitrus(a0 + 14, 3, 'shield');
      tiles[9][a0 + 9] = 'brick';
      tiles[9][a0 + 13] = 'brick';
      tiles[9][a0 + 16] = 'brick';
      tiles[9][a0 + 19] = 'brick';
    } else if (bossStyle === 2) {
      // Stepped Colosseum
      addGround(a0 + 2, a0 + 4, 10);
      addGround(a0 + 23, a0 + 25, 10);
      fillRect(tiles, a0 + 5, 7, a0 + 8, 7, 'platform');
      fillRect(tiles, a0 + 20, 7, a0 + 22, 7, 'platform');
      addCitrus(a0 + 14, 5, 'pineapple');
      tiles[9][a0 + 11] = 'brick';
      tiles[9][a0 + 14] = 'brick';
      tiles[9][a0 + 17] = 'brick';
    } else {
      // Floating Canopy Arena
      fillRect(tiles, a0 + 3, 8, a0 + 7, 8, 'platform');
      fillRect(tiles, a0 + 20, 7, a0 + 24, 7, 'platform');
      movingPlatforms.push({
        col: a0 + 10,
        row: 6,
        endCol: a0 + 16,
        endRow: 6,
        widthTiles: 2.5,
        speed: 1.4,
      });
      addCitrus(a0 + 5, 5, 'heart');
      tiles[9][a0 + 10] = 'brick';
      tiles[9][a0 + 13] = 'brick';
      tiles[9][a0 + 16] = 'brick';
      tiles[9][a0 + 19] = 'brick';
    }
    tufts.push(
      { col: a0 + 2, row: 11, content: 'pineapple' },
      { col: a0 + 12, row: 11, content: 'turnip' },
      { col: a0 + 18, row: 11, content: 'turnip' }
    );
    enemies.push({ kind: 'boss', col: a0 + 22, row: 11, patrolRange: 6 });
    if (cfg.bossId === 'vampire') {
      pickups.push(
        { col: a0 + 1, row: 11, kind: 'pineapple' },
        { col: a0 + 15, row: 11, kind: 'pineapple' }
      );
    }
  } else {
    // Varied non-boss finish runway
    const finishCol = cols - 15;
    if (archetype % 2 === 0) {
      fillRect(tiles, finishCol, 9, finishCol + 4, 9, 'platform');
      addCitrus(finishCol + 2, 6, 'heart');
      tiles[11][finishCol + 7] = 'crate';
      tiles[10][finishCol + 7] = 'crate';
    } else {
      addGround(finishCol + 1, finishCol + 4, 10);
      addCitrus(finishCol + 2, 7, 'heart');
      tiles[11][finishCol + 6] = 'crate';
    }
    tufts.push({ col: cols - 8, row: 11, content: 'turnip' });
    spans.push({ c1: midEnd + 1, c2: cols - 8, floorRow: 12 });
  }

  // Place enemyPack cleanly onto valid spans (or sky for flyers)
  const pack = [e0, e1, e2, e3];
  for (let i = 0; i < pack.length; i++) {
    const kind = pack[i];
    if (isFlyingEnemyKind(kind)) {
      const fx = Math.min(midEnd - 3, 18 + i * Math.max(10, Math.floor((midEnd - 22) / 4)));
      enemies.push({ kind, col: fx, row: 6 + (i % 2), patrolRange: 4.5 });
    } else if (kind === 'lavaFrog' && cfg.hazard === 'lava') {
      const fx = Math.min(midEnd - 4, openEnd + 4 + i * 11);
      enemies.push({ kind, col: fx, row: 12, patrolRange: 3 });
    } else if (spans.length > 0) {
      const sp = spans[Math.min(spans.length - 1, i % spans.length)];
      const spanLen = sp.c2 - sp.c1;
      const ec = sp.c1 + Math.max(0, Math.floor(spanLen * (0.35 + ((i * 23) % 45) / 100)));
      enemies.push({
        kind,
        col: ec,
        row: sp.floorRow - 1,
        patrolRange: isStationaryShooterKind(kind) ? 0 : Math.max(1, Math.min(4, spanLen * 0.45)),
      });
    }
  }
  if (!cfg.hasBoss) {
    enemies.push({
      kind: e2,
      col: isFlyingEnemyKind(e2) ? cols - 14 : cols - 12,
      row: isFlyingEnemyKind(e2) ? 7 : 11,
      patrolRange: isFlyingEnemyKind(e2) ? 4 : 3,
    });
  }
  if (cfg.extraEnemies) {
    enemies.push(...cfg.extraEnemies);
  }

  // Left & right border walls
  const useCastleWall =
    cfg.theme === 'fortress' ||
    cfg.theme === 'night' ||
    cfg.theme === 'factory' ||
    cfg.theme === 'space';
  fillRect(tiles, 0, 0, 0, 15, useCastleWall ? 'castle' : 'stone');
  fillRect(tiles, cols - 1, 0, cols - 1, 11, useCastleWall ? 'castle' : 'stone');

  return {
    id: 0,
    code: cfg.code,
    name: cfg.name,
    theme: cfg.theme,
    description: cfg.description,
    cols,
    rows,
    tiles,
    spawnP1: { col: 3, row: 10 },
    spawnP2: { col: 5, row: 10 },
    goal: { col: cols - 5, row: 10 },
    tufts,
    rewards,
    coins,
    pickups,
    enemies,
    movingPlatforms,
    hasBoss: Boolean(cfg.hasBoss),
    bossId: cfg.bossId,
    bossArenaStartCol: cfg.hasBoss ? bossArenaStart : undefined,
  };
}

export const WORLDS = [
  { id: 1, name: 'Słoneczna Kraina', startIndex: 0, count: 5 },
  { id: 2, name: 'Złote Wydmy', startIndex: 5, count: 5 },
  { id: 3, name: 'Wulkaniczny Żar', startIndex: 10, count: 5 },
  { id: 4, name: 'Podniebna Cytadela', startIndex: 15, count: 5 },
  { id: 5, name: 'Mroczna Noc', startIndex: 20, count: 5 },
  { id: 6, name: 'Lodowa Kraina', startIndex: 25, count: 5 },
  { id: 7, name: 'Koralowa Głębia', startIndex: 30, count: 5 },
  { id: 8, name: 'Fabryka Zębatek', startIndex: 35, count: 5 },
  { id: 9, name: 'Kryształowe Jaskinie', startIndex: 40, count: 5 },
  { id: 10, name: 'Kosmiczna Stacja', startIndex: 45, count: 5 },
] as const;

const RAW_LEVELS: LevelDef[] = [
  // Świat 1: Słoneczna Kraina (5 poziomów)
  buildMeadowLevel(),
  buildExtraLevel({
    code: '1-2',
    name: 'Zielony Zagajnik',
    theme: 'forest',
    description: 'Leśna ścieżka pełna zombie, czaszek i leśnych potyczek.',
    groundTile: 'ground',
    fillTile: 'dirt',
    hazard: 'water',
    variant: 0,
    enemyPack: ['burbaczek', 'hopper', 'spitter', 'swooper'],
  }),
  buildForestLevel(),
  buildExtraLevel({
    code: '1-4',
    name: 'Poranna Polana',
    theme: 'meadow',
    description: 'Wysokie tarasy, skaczące czaszki i cytrusowe skarby.',
    groundTile: 'ground',
    fillTile: 'dirt',
    hazard: 'gap',
    variant: 1,
    enemyPack: ['hopper', 'swooper', 'burbaczek', 'spitter'],
  }),
  buildFortressLevel(),

  // Świat 2: Złote Wydmy (5 poziomów)
  buildDesertLevel(),
  buildCanyonLevel(),
  buildExtraLevel({
    code: '2-3',
    name: 'Oaza Cieni',
    theme: 'desert',
    description: 'Mumie i nietoperze pilnują pustynnej oazy.',
    groundTile: 'sand',
    fillTile: 'sand',
    hazard: 'water',
    variant: 2,
    enemyPack: ['spitter', 'swooper', 'hopper', 'burbaczek'],
  }),
  buildExtraLevel({
    code: '2-4',
    name: 'Wydmy Skorpiona',
    theme: 'desert',
    description: 'Piaskowe mosty i zasadzki nieumarłych.',
    groundTile: 'sand',
    fillTile: 'sand',
    hazard: 'gap',
    variant: 3,
    enemyPack: ['hopper', 'spitter', 'swooper', 'burbaczek'],
  }),
  buildExtraLevel({
    code: '2-5',
    name: 'Grobowiec Faraona',
    theme: 'fortress',
    description: 'Pustynna twierdza i starcie z Faraonem Bandażnikiem!',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'lava',
    variant: 0,
    hasBoss: true,
    bossId: 'pharaoh',
    enemyPack: ['spitter', 'lavaFrog', 'hopper', 'swooper'],
  }),

  // Świat 3: Wulkaniczny Żar (5 poziomów)
  buildVolcanoLevel(),
  buildHotSpringsLevel(),
  buildExtraLevel({
    code: '3-3',
    name: 'Most nad Magmą',
    theme: 'volcano',
    description: 'Przepłyń jezioro lawy z mandarynką lawową!',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'lava',
    variant: 1,
    enemyPack: ['lavaFrog', 'swooper', 'spitter', 'burbaczek'],
  }),
  buildExtraLevel({
    code: '3-4',
    name: 'Krater Dyni',
    theme: 'volcano',
    description: 'Upiorne dynie czają się nad rozgrzanym kraterem.',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'lava',
    variant: 2,
    enemyPack: ['lavaFrog', 'hopper', 'swooper', 'spitter'],
  }),
  buildExtraLevel({
    code: '3-5',
    name: 'Twierdza Popiołów',
    theme: 'fortress',
    description: 'Ognista sala tronowa Dyniowego Demona!',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'lava',
    variant: 3,
    hasBoss: true,
    bossId: 'pumpkin',
    enemyPack: ['burbaczek', 'lavaFrog', 'spitter', 'swooper'],
  }),

  // Świat 4: Podniebna Cytadela (5 poziomów)
  buildSkyLevel(),
  buildCitadelLevel(),
  buildExtraLevel({
    code: '4-3',
    name: 'Burzowe Tarasy',
    theme: 'sky',
    description: 'Skoki między platformami wśród nietoperzy.',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'gap',
    variant: 0,
    enemyPack: ['swooper', 'hopper', 'spitter', 'burbaczek'],
  }),
  buildExtraLevel({
    code: '4-4',
    name: 'Wieża Nietoperzy',
    theme: 'fortress',
    description: 'Mroczny przedsionek przed wielkim finałem.',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'gap',
    variant: 1,
    enemyPack: ['swooper', 'spitter', 'hopper', 'lavaFrog'],
  }),
  buildFinaleLevel(),

  // Świat 5: Mroczna Noc (5 nocnych poziomów: więcej nietoperzy, duchy i straszne kruki!)
  buildExtraLevel({
    code: '5-1',
    name: 'Nocna Polana',
    theme: 'night',
    description: 'Pod pełnią księżyca krążą duchy, kruki i chmary nietoperzy.',
    groundTile: 'ground',
    fillTile: 'dirt',
    hazard: 'water',
    variant: 0,
    enemyPack: ['ghost', 'werewolf', 'crow', 'hauntedDoll'],
    extraEnemies: [
      { kind: 'swooper', col: 18, row: 7, patrolRange: 4 },
      { kind: 'swooper', col: 32, row: 7, patrolRange: 5 },
      { kind: 'crow', col: 61, row: 7, patrolRange: 5.5 },
      { kind: 'ghost', col: 80, row: 7, patrolRange: 4 },
      { kind: 'facelessShadow', col: 47, row: 7, patrolRange: 4 },
    ],
  }),
  buildExtraLevel({
    code: '5-2',
    name: 'Las Cieni',
    theme: 'night',
    description: 'Mglisty las pełen pikujących kruków i bezszelestnych duchów.',
    groundTile: 'ground',
    fillTile: 'dirt',
    hazard: 'water',
    variant: 1,
    enemyPack: ['crow', 'hauntedDoll', 'ghost', 'werewolf'],
    extraEnemies: [
      { kind: 'swooper', col: 28, row: 7, patrolRange: 4.5 },
      { kind: 'ghost', col: 41, row: 7, patrolRange: 4 },
      { kind: 'swooper', col: 65, row: 7, patrolRange: 5 },
      { kind: 'crow', col: 73, row: 7, patrolRange: 6 },
      { kind: 'facelessShadow', col: 52, row: 7, patrolRange: 4 },
    ],
  }),
  buildExtraLevel({
    code: '5-3',
    name: 'Stary Cmentarz',
    theme: 'night',
    description: 'Kamienne mosty nad przepaścią strzeżone przez duchy i kruki.',
    groundTile: 'stone',
    fillTile: 'dirt',
    hazard: 'gap',
    variant: 2,
    enemyPack: ['ghost', 'crow', 'facelessShadow', 'hauntedDoll'],
    extraEnemies: [
      { kind: 'swooper', col: 16, row: 7, patrolRange: 4 },
      { kind: 'swooper', col: 38, row: 7, patrolRange: 5 },
      { kind: 'swooper', col: 58, row: 7, patrolRange: 4.5 },
      { kind: 'crow', col: 66, row: 7, patrolRange: 5 },
    ],
  }),
  buildExtraLevel({
    code: '5-4',
    name: 'Krucza Wieża',
    theme: 'night',
    description: 'Rój nietoperzy i stado wściekłych kruków na nocnym niebie!',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'gap',
    variant: 3,
    enemyPack: ['crow', 'werewolf', 'hauntedDoll', 'ghost'],
    extraEnemies: [
      { kind: 'swooper', col: 19, row: 7, patrolRange: 5 },
      { kind: 'swooper', col: 31, row: 7, patrolRange: 4.5 },
      { kind: 'swooper', col: 49, row: 7, patrolRange: 5 },
      { kind: 'ghost', col: 63, row: 7, patrolRange: 4.5 },
      { kind: 'crow', col: 79, row: 7, patrolRange: 6 },
    ],
  }),
  buildExtraLevel({
    code: '5-5',
    name: 'Zamek Północy',
    theme: 'night',
    description: 'Nocny finał z duchami, krukami, nietoperzami i Hrabią Wampirem!',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'lava',
    variant: 0,
    hasBoss: true,
    bossId: 'vampire',
    enemyPack: ['ghost', 'facelessShadow', 'crow', 'werewolf'],
    extraEnemies: [
      { kind: 'werewolf', col: 31, row: 11, patrolRange: 3 },
      { kind: 'crow', col: 42, row: 7, patrolRange: 6 },
      { kind: 'swooper', col: 61, row: 7, patrolRange: 4.5 },
      { kind: 'ghost', col: 74, row: 7, patrolRange: 4 },
      { kind: 'hauntedDoll', col: 53, row: 8, patrolRange: 2 },
    ],
  }),

  // Świat 6: Lodowa Kraina (5 poziomów: yeti, ślizgi lodowe, śnieżne sowy, Mroźny Król)
  buildExtraLevel({
    code: '6-1',
    name: 'Śnieżna Dolina',
    theme: 'ice',
    description: 'Zmarznięte szczyty, śliskie kry i futrzaste Yeti!',
    groundTile: 'ground',
    fillTile: 'dirt',
    hazard: 'water',
    variant: 0,
    enemyPack: ['iceSlime', 'yeti', 'snowOwl', 'iceSlime'],
  }),
  buildExtraLevel({
    code: '6-2',
    name: 'Zamarznięta Rzeka',
    theme: 'ice',
    description: 'Przeskakuj nad lodowatą wodą i uważaj na sowy śnieżne.',
    groundTile: 'stone',
    fillTile: 'dirt',
    hazard: 'water',
    variant: 1,
    enemyPack: ['snowOwl', 'iceSlime', 'yeti', 'snowOwl'],
    extraEnemies: [
      { kind: 'iceSlime', col: 31, row: 11, patrolRange: 3 },
      { kind: 'snowOwl', col: 65, row: 7, patrolRange: 5 },
    ],
  }),
  buildExtraLevel({
    code: '6-3',
    name: 'Szronowe Mosty',
    theme: 'ice',
    description: 'Wietrzna grań z ruchomymi krami nad przepaścią.',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'gap',
    variant: 2,
    enemyPack: ['yeti', 'snowOwl', 'iceSlime', 'yeti'],
  }),
  buildExtraLevel({
    code: '6-4',
    name: 'Jaskinia Sopli',
    theme: 'ice',
    description: 'Zorza polarna i zasadzki stada śnieżnych bestii.',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'gap',
    variant: 3,
    enemyPack: ['iceSlime', 'snowOwl', 'yeti', 'snowOwl'],
    extraEnemies: [
      { kind: 'yeti', col: 29, row: 11, patrolRange: 3 },
      { kind: 'iceSlime', col: 72, row: 11, patrolRange: 3.5 },
    ],
  }),
  buildExtraLevel({
    code: '6-5',
    name: 'Lodowy Pałac',
    theme: 'ice',
    description: 'Wielkie starcie w sali tronowej Mroźnego Króla!',
    groundTile: 'castle',
    fillTile: 'stone',
    hazard: 'water',
    variant: 0,
    hasBoss: true,
    bossId: 'frostKing',
    enemyPack: ['yeti', 'snowOwl', 'iceSlime', 'snowOwl'],
  }),

  // Świat 7: Koralowa Głębia (5 poziomów: kraby, meduzy, rozdymki, Kraken Głębin)
  buildExtraLevel({
    code: '7-1',
    name: 'Słoneczna Rafa',
    theme: 'ocean',
    description: 'Kolorowe koralowce, kraby szczypce i unoszące się meduzy.',
    groundTile: 'sand',
    fillTile: 'sand',
    hazard: 'water',
    variant: 0,
    enemyPack: ['crab', 'jellyfish', 'pufferfish', 'crab'],
  }),
  buildExtraLevel({
    code: '7-2',
    name: 'Las Wodorostów',
    theme: 'ocean',
    description: 'Głębokie kanały pełne koralowych kolców i rozdymek.',
    groundTile: 'ground',
    fillTile: 'sand',
    hazard: 'water',
    variant: 1,
    enemyPack: ['pufferfish', 'jellyfish', 'crab', 'jellyfish'],
    extraEnemies: [
      { kind: 'jellyfish', col: 26, row: 7, patrolRange: 4 },
      { kind: 'crab', col: 64, row: 11, patrolRange: 3 },
    ],
  }),
  buildExtraLevel({
    code: '7-3',
    name: 'Wrak Żaglowca',
    theme: 'ocean',
    description: 'Skacz po pokładach zatopionego statku wśród meduz.',
    groundTile: 'stone',
    fillTile: 'sand',
    hazard: 'gap',
    variant: 2,
    enemyPack: ['crab', 'jellyfish', 'pufferfish', 'jellyfish'],
  }),
  buildExtraLevel({
    code: '7-4',
    name: 'Perłowy Rów',
    theme: 'ocean',
    description: 'Tajemnicza głębia pełna świecących bąbelków i kolczastych ryb.',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'water',
    variant: 3,
    enemyPack: ['pufferfish', 'crab', 'jellyfish', 'pufferfish'],
    extraEnemies: [
      { kind: 'jellyfish', col: 41, row: 7, patrolRange: 5 },
    ],
  }),
  buildExtraLevel({
    code: '7-5',
    name: 'Legowisko Krakena',
    theme: 'ocean',
    description: 'Pokonaj Krakena Głębin i otwórz koralową bramę!',
    groundTile: 'stone',
    fillTile: 'sand',
    hazard: 'water',
    variant: 1,
    hasBoss: true,
    bossId: 'kraken',
    enemyPack: ['crab', 'jellyfish', 'pufferfish', 'jellyfish'],
  }),

  // Świat 8: Fabryka Zębatek (5 poziomów: roboty, drony zębate, działka parowe, Mega-Mechanik)
  buildExtraLevel({
    code: '8-1',
    name: 'Hala Zębatek',
    theme: 'factory',
    description: 'Miedziane pomosty, sycząca para i pierwsze roboty.',
    groundTile: 'castle',
    fillTile: 'stone',
    hazard: 'gap',
    variant: 0,
    enemyPack: ['robot', 'gearDrone', 'steamTurret', 'robot'],
  }),
  buildExtraLevel({
    code: '8-2',
    name: 'Taśmociąg Pary',
    theme: 'factory',
    description: 'Ruchome kładki i latające drony nad piecem hutniczym.',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'lava',
    variant: 1,
    enemyPack: ['gearDrone', 'steamTurret', 'robot', 'gearDrone'],
    extraEnemies: [
      { kind: 'gearDrone', col: 39, row: 7, patrolRange: 4.5 },
    ],
  }),
  buildExtraLevel({
    code: '8-3',
    name: 'Odlewnia Miedzi',
    theme: 'factory',
    description: 'Rozgrzana lawa i opancerzone roboty strażnicze.',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'lava',
    variant: 2,
    enemyPack: ['robot', 'gearDrone', 'steamTurret', 'robot'],
  }),
  buildExtraLevel({
    code: '8-4',
    name: 'Wieża Zegarowa',
    theme: 'factory',
    description: 'Wspinaczka między zębatkami pod ostrzałem wieżyczek.',
    groundTile: 'stone',
    fillTile: 'castle',
    hazard: 'gap',
    variant: 3,
    enemyPack: ['steamTurret', 'gearDrone', 'robot', 'gearDrone'],
    extraEnemies: [
      { kind: 'robot', col: 69, row: 11, patrolRange: 3.5 },
    ],
  }),
  buildExtraLevel({
    code: '8-5',
    name: 'Główny Reaktor',
    theme: 'factory',
    description: 'Finałowa hala maszynowa z Mega-Mechanikiem!',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'lava',
    variant: 2,
    hasBoss: true,
    bossId: 'megaBot',
    enemyPack: ['robot', 'gearDrone', 'steamTurret', 'gearDrone'],
  }),

  // Świat 9: Kryształowe Jaskinie (5 poziomów: kryształowe golemy, ćmy/nietoperze zarodnikowe, błędne ogniki pryzmatu, Królowa Pryzmatów)
  buildExtraLevel({
    code: '9-1',
    name: 'Ametystowy Próg',
    theme: 'crystal',
    description: 'Fioletowe kryształy, świetliste pyłki i pierwsze golemy.',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'water',
    variant: 0,
    enemyPack: ['crystalGolem', 'sporeBat', 'prismWisp', 'crystalGolem'],
  }),
  buildExtraLevel({
    code: '9-2',
    name: 'Grota Świetlików',
    theme: 'crystal',
    description: 'Latające ćmy zarodnikowe i świecące pryzmaty.',
    groundTile: 'stone',
    fillTile: 'dirt',
    hazard: 'gap',
    variant: 1,
    enemyPack: ['sporeBat', 'prismWisp', 'crystalGolem', 'sporeBat'],
    extraEnemies: [
      { kind: 'prismWisp', col: 33, row: 7, patrolRange: 4 },
    ],
  }),
  buildExtraLevel({
    code: '9-3',
    name: 'Podziemny Kanion',
    theme: 'crystal',
    description: 'Kładki nad kryształowym jeziorem pełnym energii.',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'water',
    variant: 2,
    enemyPack: ['crystalGolem', 'prismWisp', 'sporeBat', 'crystalGolem'],
  }),
  buildExtraLevel({
    code: '9-4',
    name: 'Sala Luster',
    theme: 'crystal',
    description: 'Błyszczące stalaktyty strzeżone przez rój pryzmatów.',
    groundTile: 'castle',
    fillTile: 'stone',
    hazard: 'gap',
    variant: 3,
    enemyPack: ['prismWisp', 'sporeBat', 'crystalGolem', 'prismWisp'],
    extraEnemies: [
      { kind: 'sporeBat', col: 56, row: 7, patrolRange: 5 },
    ],
  }),
  buildExtraLevel({
    code: '9-5',
    name: 'Serce Geody',
    theme: 'crystal',
    description: 'Starcie z lśniącą Królową Pryzmatów!',
    groundTile: 'castle',
    fillTile: 'stone',
    hazard: 'gap',
    variant: 3,
    hasBoss: true,
    bossId: 'crystalQueen',
    enemyPack: ['crystalGolem', 'sporeBat', 'prismWisp', 'sporeBat'],
  }),

  // Świat 10: Kosmiczna Stacja (5 poziomów: kosmiczne glutki, UFO, astroszlamy, Gwiezdny Imperator)
  buildExtraLevel({
    code: '10-1',
    name: 'Księżycowy Pokład',
    theme: 'space',
    description: 'Widok na pierścienie planety, latające spodki i kosmitów!',
    groundTile: 'castle',
    fillTile: 'stone',
    hazard: 'gap',
    variant: 0,
    enemyPack: ['alienBlob', 'ufo', 'astroSlime', 'alienBlob'],
  }),
  buildExtraLevel({
    code: '10-2',
    name: 'Pas Asteroid',
    theme: 'space',
    description: 'Skacz między platformami nad kosmiczną próżnią.',
    groundTile: 'stone',
    fillTile: 'stone',
    hazard: 'gap',
    variant: 1,
    enemyPack: ['ufo', 'alienBlob', 'astroSlime', 'ufo'],
    extraEnemies: [
      { kind: 'ufo', col: 36, row: 7, patrolRange: 5 },
      { kind: 'alienBlob', col: 66, row: 11, patrolRange: 3.5 },
    ],
  }),
  buildExtraLevel({
    code: '10-3',
    name: 'Laboratorium Gwiazd',
    theme: 'space',
    description: 'Korytarze stacji pełne astroszlamów i laserowych strażników.',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'lava',
    variant: 2,
    enemyPack: ['astroSlime', 'ufo', 'alienBlob', 'astroSlime'],
  }),
  buildExtraLevel({
    code: '10-4',
    name: 'Obserwatorium Orbite',
    theme: 'space',
    description: 'Ostatnie przygotowania przed starciem z Imperatorem!',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'gap',
    variant: 3,
    enemyPack: ['ufo', 'astroSlime', 'alienBlob', 'ufo'],
    extraEnemies: [
      { kind: 'ufo', col: 58, row: 7, patrolRange: 5.5 },
    ],
  }),
  buildExtraLevel({
    code: '10-5',
    name: 'Mostek Imperatora',
    theme: 'space',
    description: 'Wielki kosmiczny finał przeciwko Gwiezdnemu Imperatorowi!',
    groundTile: 'castle',
    fillTile: 'castle',
    hazard: 'gap',
    variant: 0,
    hasBoss: true,
    bossId: 'starLord',
    enemyPack: ['alienBlob', 'ufo', 'astroSlime', 'ufo'],
  }),
];

function levelSeed(code: string, index: number): number {
  let seed = 2166136261;
  for (let i = 0; i < code.length; i++) {
    seed = Math.imul(seed ^ code.charCodeAt(i), 16777619);
  }
  return (seed ^ index) >>> 0;
}

function findFloorTile(level: LevelDef, row: number, anchorCol: number): TileType {
  const startCol = Math.max(1, Math.min(level.cols - 2, anchorCol));
  for (let col = startCol; col >= Math.max(1, startCol - 10); col--) {
    const tile = level.tiles[row]?.[col];
    if (tile && tile !== 'empty' && tile !== 'lava' && tile !== 'water' && tile !== 'spike') {
      return tile;
    }
  }
  for (let col = startCol + 1; col <= Math.min(level.cols - 2, startCol + 10); col++) {
    const tile = level.tiles[row]?.[col];
    if (tile && tile !== 'empty' && tile !== 'lava' && tile !== 'water' && tile !== 'spike') {
      return tile;
    }
  }
  return level.theme === 'night' || level.theme === 'fortress' ? 'castle' : 'ground';
}

function extendAndVaryLevel(level: LevelDef, index: number): LevelDef {
  const seed = levelSeed(level.code, index);
  const extraCols = 18 + (seed % 11);
  const insertionCol = level.hasBoss
    ? level.bossArenaStartCol ?? Math.max(12, level.goal.col - 12)
    : Math.max(12, level.goal.col - 8);
  const newCols = level.cols + extraCols;
  const floorRow = Math.min(level.rows - 2, level.goal.row + 2);
  const floorTile = findFloorTile(level, floorRow, insertionCol);
  const belowTile = findFloorTile(level, Math.min(level.rows - 1, floorRow + 1), insertionCol);
  const tiles = level.tiles.map((row) => [
    ...row.slice(0, insertionCol),
    ...Array.from({ length: extraCols }, () => 'empty' as TileType),
    ...row.slice(insertionCol),
  ]);

  // Insert a varied route before the final approach or boss arena.
  for (let col = insertionCol; col < insertionCol + extraCols; col++) {
    tiles[floorRow][col] = floorTile;
    for (let row = floorRow + 1; row < level.rows; row++) {
      tiles[row][col] = belowTile;
    }
  }

  const routeStart = insertionCol + 2;
  const pattern = seed % 6;
  const movingPlatforms: LevelDef['movingPlatforms'] = level.movingPlatforms.map((platform) => ({
    ...platform,
    col: platform.col >= insertionCol ? platform.col + extraCols : platform.col,
    endCol: platform.endCol >= insertionCol ? platform.endCol + extraCols : platform.endCol,
  }));
  const extraRewards: LevelDef['rewards'] = [];
  if (pattern === 0) {
    fillRect(tiles, routeStart, floorRow - 3, routeStart + 3, floorRow - 3, 'platform');
    fillRect(tiles, routeStart + 9, floorRow - 4, routeStart + 12, floorRow - 4, 'platform');
  } else if (pattern === 1) {
    if (level.hasBoss) {
      fillRect(tiles, routeStart + 2, floorRow - 3, routeStart + 5, floorRow - 3, 'platform');
      fillRect(tiles, routeStart + 10, floorRow - 2, routeStart + 13, floorRow - 2, 'platform');
    } else {
      tiles[floorRow - 3][routeStart + 2] = 'brick';
      tiles[floorRow - 3][routeStart + 3] = 'citrusBlock';
      tiles[floorRow - 3][routeStart + 4] = 'brick';
      tiles[floorRow - 3][routeStart + 11] = 'citrusBlock';
      extraRewards.push(
        { col: routeStart + 3, row: floorRow - 3, content: 'pineapple' },
        { col: routeStart + 11, row: floorRow - 3, content: 'heart' }
      );
    }
    tiles[floorRow - 1][routeStart + 7] = floorTile;
  } else if (pattern === 2) {
    movingPlatforms.push({
      col: routeStart + 4,
      row: floorRow - 3,
      endCol: routeStart + 10,
      endRow: floorRow - 4,
      widthTiles: 2.5,
      speed: 1.25,
    });
    fillRect(tiles, routeStart + 12, floorRow - 3, routeStart + 15, floorRow - 3, 'platform');
  } else if (pattern === 3) {
    // Stepped mound & smashable crate barricade
    tiles[floorRow - 1][routeStart + 3] = 'crate';
    tiles[floorRow - 2][routeStart + 3] = 'crate';
    tiles[floorRow - 1][routeStart + 4] = 'crate';
    fillRect(tiles, routeStart + 8, floorRow - 3, routeStart + 12, floorRow - 3, 'platform');
    tiles[floorRow - 6][routeStart + 10] = 'pow';
  } else if (pattern === 4) {
    // Small splash pit / dry chasm with stepping bridge
    const pitStart = routeStart + 4;
    const pitEnd = Math.min(insertionCol + extraCols - 4, pitStart + 5);
    const haz: TileType =
      level.theme === 'volcano' || level.theme === 'fortress'
        ? 'lava'
        : level.theme === 'ocean' || level.theme === 'meadow'
        ? 'water'
        : 'empty';
    fillRect(tiles, pitStart, floorRow, pitEnd, level.rows - 1, 'empty');
    if (haz !== 'empty') fillRect(tiles, pitStart, floorRow + 1, pitEnd, level.rows - 1, haz);
    fillRect(tiles, pitStart + 1, floorRow - 2, pitEnd - 1, floorRow - 2, 'platform');
  } else {
    fillRect(tiles, routeStart + 2, floorRow - 3, routeStart + 5, floorRow - 3, 'platform');
    fillRect(tiles, routeStart + 8, floorRow - 4, routeStart + 11, floorRow - 4, 'platform');
    tiles[floorRow - 1][routeStart + 14] = floorTile;
  }

  const bonusCoins: LevelDef['coins'] = [];
  for (let coin = 0; coin < 5; coin++) {
    const col = routeStart + 2 + coin * 3;
    if (col < insertionCol + extraCols - 2) {
      const row = floorRow - 5 + ((pattern + coin) % 2);
      bonusCoins.push({ col, row, kind: coin === 2 || coin === 4 ? 'cherry' : 'coin' });
    }
  }

  const groundEnemyKinds = level.enemies
    .map((enemy) => enemy.kind)
    .filter((kind) => !isFlyingEnemyKind(kind) && kind !== 'lavaFrog' && kind !== 'crab');
  const extraEnemyKind =
    groundEnemyKinds.length > 0 ? groundEnemyKinds[seed % groundEnemyKinds.length] : 'hopper';
  const enemyCol = insertionCol + Math.min(extraCols - 4, 12);
  const enemyRow =
    tiles[floorRow]?.[enemyCol] && tiles[floorRow][enemyCol] !== 'empty' && tiles[floorRow][enemyCol] !== 'lava' && tiles[floorRow][enemyCol] !== 'water'
      ? floorRow - 1
      : floorRow - 3;
  const enemies: LevelDef['enemies'] = [
    ...level.enemies.map((enemy) => ({
      ...enemy,
      col: enemy.col >= insertionCol ? enemy.col + extraCols : enemy.col,
    })),
    {
      kind: extraEnemyKind,
      col: enemyCol,
      row: enemyRow,
      patrolRange: isStationaryShooterKind(extraEnemyKind) ? 0 : 2,
    },
  ];

  return {
    ...level,
    cols: newCols,
    tiles,
    goal: { ...level.goal, col: level.goal.col + extraCols },
    bossArenaStartCol:
      level.bossArenaStartCol === undefined
        ? undefined
        : level.bossArenaStartCol + extraCols,
    tufts: level.tufts.map((tuft) => ({
      ...tuft,
      col: tuft.col >= insertionCol ? tuft.col + extraCols : tuft.col,
    })),
    rewards: [
      ...level.rewards.map((reward) => ({
        ...reward,
        col: reward.col >= insertionCol ? reward.col + extraCols : reward.col,
      })),
      ...extraRewards,
    ],
    coins: [
      ...level.coins.map((coin) => ({
        ...coin,
        col: coin.col >= insertionCol ? coin.col + extraCols : coin.col,
      })),
      ...bonusCoins,
    ],
    pickups: level.pickups.map((pickup) => ({
      ...pickup,
      col: pickup.col >= insertionCol ? pickup.col + extraCols : pickup.col,
    })),
    enemies,
    movingPlatforms,
  };
}

function isSolidOrPlatform(tile: TileType): boolean {
  return (
    tile === 'ground' ||
    tile === 'dirt' ||
    tile === 'stone' ||
    tile === 'sand' ||
    tile === 'castle' ||
    tile === 'brick' ||
    tile === 'citrusBlock' ||
    tile === 'pow' ||
    tile === 'crate' ||
    tile === 'platform'
  );
}

function isSolidForHeadroom(tile: TileType): boolean {
  return tile !== 'empty' && tile !== 'lava' && tile !== 'water' && tile !== 'spike';
}

function isSolidTileLocal(tile: TileType): boolean {
  return isSolidOrPlatform(tile) && tile !== 'platform';
}

function sanitizeLevel(level: LevelDef): LevelDef {
  const tiles = level.tiles.map((r) => [...r]);
  const cols = level.cols;
  const rows = level.rows;
  const tileAt = (c: number, r: number): TileType =>
    c >= 0 && c < cols && r >= 0 && r < rows ? tiles[r][c] : 'empty';

  // Build mutable reward map keyed by col,row
  const rewardMap = new Map<string, LevelDef['rewards'][number]['content']>();
  for (const rw of level.rewards) {
    rewardMap.set(`${rw.col},${rw.row}`, rw.content);
  }

  // 1) Ensure boss bricks are never capped directly by a platform
  if (level.hasBoss && level.bossArenaStartCol !== undefined) {
    for (let r = 1; r < rows; r++) {
      for (let c = level.bossArenaStartCol; c < cols; c++) {
        if (tiles[r][c] === 'brick' && tileAt(c, r - 1) === 'platform') {
          tiles[r - 1][c] = 'empty';
        }
      }
    }
  }

  // 2) Ensure citrusBlock & pow always have >= 2 empty rows directly beneath them
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 1; c < cols - 1; c++) {
      const t = tiles[r][c];
      if (t !== 'citrusBlock' && t !== 'pow') continue;
      const b1 = tileAt(c, r + 1);
      const b2 = tileAt(c, r + 2);
      if (isSolidForHeadroom(b1) || isSolidForHeadroom(b2)) {
        // Compute lowest target row upward with 2 clear rows below
        let destR = r;
        while (
          destR >= 2 &&
          (isSolidForHeadroom(tileAt(c, destR + 1)) || isSolidForHeadroom(tileAt(c, destR + 2)) || isSolidForHeadroom(tileAt(c, destR)))
        ) {
          destR--;
        }
        // If current cell is already blocked, try moving upward
        let targetR = r;
        for (let tryR = r - 1; tryR >= 2; tryR--) {
          if (
            tileAt(c, tryR) === 'empty' &&
            !isSolidForHeadroom(tileAt(c, tryR + 1)) &&
            !isSolidForHeadroom(tileAt(c, tryR + 2))
          ) {
            targetR = tryR;
            break;
          }
        }
        if (targetR !== r) {
          tiles[targetR][c] = t;
          tiles[r][c] = 'empty';
          const key = `${c},${r}`;
          if (rewardMap.has(key)) {
            const val = rewardMap.get(key)!;
            rewardMap.delete(key);
            rewardMap.set(`${c},${targetR}`, val);
          }
        } else if (isSolidForHeadroom(b1) && b1 === 'platform') {
          tiles[r + 1][c] = 'empty';
        }
      }
    }
  }

  // 3) Ground any crate floating exactly 1 empty row above solid ground
  for (let r = rows - 3; r >= 0; r--) {
    for (let c = 1; c < cols - 1; c++) {
      if (tiles[r][c] === 'crate' && tileAt(c, r + 1) === 'empty' && isSolidTileLocal(tileAt(c, r + 2))) {
        tiles[r + 1][c] = 'crate';
        tiles[r][c] = 'empty';
      }
    }
  }

  // 4) Sync rewards list strictly with citrusBlock tiles
  const rewards: LevelDef['rewards'] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (tiles[r][c] === 'citrusBlock') {
        rewards.push({
          col: c,
          row: r,
          content: rewardMap.get(`${c},${r}`) ?? 'pineapple',
        });
      }
    }
  }

  // 5) Keep coins & pickups out of solid blocks
  const coins = level.coins
    .filter((co) => co.col >= 1 && co.col < cols - 1 && co.row >= 0 && co.row < rows)
    .map((co) => {
      let r = co.row;
      while (r > 0 && isSolidTileLocal(tileAt(co.col, r))) r--;
      return { ...co, row: r };
    })
    .filter((co) => !isSolidTileLocal(tileAt(co.col, co.row)));

  const pickups = level.pickups
    .filter((pk) => pk.col >= 1 && pk.col < cols - 1 && pk.row >= 0 && pk.row < rows)
    .map((pk) => {
      let r = pk.row;
      while (r > 0 && isSolidTileLocal(tileAt(pk.col, r))) r--;
      return { ...pk, row: r };
    })
    .filter((pk) => !isSolidTileLocal(tileAt(pk.col, pk.row)));

  // 6) Keep tufts strictly on supported surfaces
  const tufts: LevelDef['tufts'] = [];
  for (const tf of level.tufts) {
    let r = tf.row;
    while (r > 0 && isSolidTileLocal(tileAt(tf.col, r))) r--;
    if (isSolidOrPlatform(tileAt(tf.col, r + 1))) {
      tufts.push({ ...tf, row: r });
    }
  }

  // 7) Ensure every ground enemy is supported, clear of solid tiles, and clamped to its contiguous support span
  const enemies: LevelDef['enemies'] = [];
  const isPerchTile = (t: TileType) =>
    t === 'ground' ||
    t === 'dirt' ||
    t === 'stone' ||
    t === 'sand' ||
    t === 'castle' ||
    t === 'platform';
  const enemySupportOk = (kind: LevelDef['enemies'][number]['kind'], t: TileType) =>
    isSolidOrPlatform(t) ||
    (kind === 'lavaFrog' && t === 'lava') ||
    (kind === 'crab' && t === 'water');
  const enemyPerchOk = (kind: LevelDef['enemies'][number]['kind'], t: TileType) =>
    isPerchTile(t) ||
    (kind === 'lavaFrog' && t === 'lava') ||
    (kind === 'crab' && t === 'water');

  for (const rawE of level.enemies) {
    if (isFlyingEnemyKind(rawE.kind)) {
      let r = rawE.row;
      while (r > 1 && isSolidTileLocal(tileAt(rawE.col, r))) r--;
      enemies.push({ ...rawE, row: r });
      continue;
    }

    let ec = Math.max(2, Math.min(cols - 3, rawE.col));
    let er = Math.max(1, Math.min(rows - 2, rawE.row));
    const okAt = (c: number, r: number) =>
      !isSolidTileLocal(tileAt(c, r)) && enemySupportOk(rawE.kind, tileAt(c, r + 1));
    const perchAt = (c: number, r: number) =>
      !isSolidTileLocal(tileAt(c, r)) && enemyPerchOk(rawE.kind, tileAt(c, r + 1));

    // If spawn cell is unsupported, blocked, or perched on a floating citrus/pow/crate block, relocate to a real floor/platform
    if (!perchAt(ec, er)) {
      let found = false;
      for (let d = 0; d <= 12 && !found; d++) {
        for (const candC of d === 0 ? [ec] : [ec + d, ec - d]) {
          if (candC < 2 || candC > cols - 3) continue;
          for (let candR = rows - 2; candR >= 2; candR--) {
            if (perchAt(candC, candR)) {
              ec = candC;
              er = candR;
              found = true;
              break;
            }
          }
          if (found) break;
        }
      }
      if (!found) continue;
    }

    // Clamp patrolRange strictly to contiguous supported run without walls
    let left = ec;
    while (left > 1 && okAt(left - 1, er)) left--;
    let right = ec;
    while (right < cols - 2 && okAt(right + 1, er)) right++;
    const maxSafeRange = Math.max(0, Math.min(ec - left, right - ec));
    const clampedRange = isStationaryShooterKind(rawE.kind)
      ? 0
      : Math.min(rawE.patrolRange ?? 2.5, maxSafeRange);

    enemies.push({
      ...rawE,
      col: ec,
      row: er,
      patrolRange: clampedRange,
    });
  }

  // 8) Ensure moving platforms never clip solid tiles
  const movingPlatforms = level.movingPlatforms.filter((mp) => {
    const minC = Math.min(mp.col, mp.endCol);
    const maxC = Math.max(mp.col, mp.endCol) + Math.ceil(mp.widthTiles) - 1;
    const minR = Math.min(mp.row, mp.endRow);
    const maxR = Math.max(mp.row, mp.endRow);
    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        if (isSolidTileLocal(tileAt(c, r))) return false;
      }
    }
    return true;
  });

  return {
    ...level,
    tiles,
    rewards,
    coins,
    pickups,
    tufts,
    enemies,
    movingPlatforms,
  };
}

export const LEVELS: LevelDef[] = RAW_LEVELS.map((lvl, idx) => {
  const world = Math.floor(idx / 5) + 1;
  const stage = (idx % 5) + 1;
  return sanitizeLevel({
    ...extendAndVaryLevel(lvl, idx),
    id: idx,
    code: `${world}-${stage}`,
  });
});
