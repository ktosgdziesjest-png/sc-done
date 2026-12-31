import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BT_PROTOCOL_VERSION,
  createLineBuffer,
  decodeBtPacket,
  encodeBtPacket,
  sanitizeBtInput,
} from './bluetooth';
import { BOSS_DEFS, FUNNY_HAT_LIST, SKIN_LIST, STARTER_SKINS } from './constants';
import {
  insertHighScore,
  isHighScoreCandidate,
  MAX_HIGH_SCORES,
  sanitizeHighScoreEntry,
  sortAndTrimHighScores,
} from './highscores';
import {
  BOSS_TEXT_EN,
  CITRUS_SHORT_EN,
  HAT_NAMES_EN,
  LEVEL_NAMES_EN,
  SKIN_TEXT_EN,
  THEME_LABELS,
  UI_TEXT,
  WORLD_NAMES_EN,
} from './i18n';
import { LEVELS, WORLDS } from './levels';
import {
  advanceHatAfterVictory,
  advanceLevelUnlock,
  applyCitrusPower,
  applyDamageToPlayer,
  calculateProgressPct,
  calculateScoreGain,
  canShootPineapples,
  canSwimInLava,
  checkAllPlayersDown,
  clampCoopPlayerToViewport,
  clampDt,
  clampLevelIndex,
  computeCoopCameraTarget,
  equipFunnyHat,
  getSkinUnlockedByLevel,
  isLevelUnlocked,
  isOneWayTile,
  isSolidTile,
  isStompHit,
  isUnlockAllCode,
  pickRandomFunnyHat,
  rectsOverlap,
  revivePlayerFromBubble,
  rollBrickHatDrop,
  stepLavaVelocity,
  unlockSkinForLevel,
} from './rules';

test('rectsOverlap detects collisions and separated bounds accurately', () => {
  assert.equal(rectsOverlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }), true);
  assert.equal(rectsOverlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 10, y: 0, w: 10, h: 10 }), false);
  assert.equal(rectsOverlap({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 20, w: 5, h: 5 }), false);
});

test('solid tile classification matches gameplay rules', () => {
  assert.equal(isSolidTile('ground'), true);
  assert.equal(isSolidTile('brick'), true);
  assert.equal(isSolidTile('citrusBlock'), true);
  assert.equal(isSolidTile('lava'), false);
  assert.equal(isSolidTile('platform'), false);
  assert.equal(isSolidTile('empty'), false);
});

test('citrus power-ups grant unique abilities and shield stacks independently', () => {
  const player = {
    activePower: null as null | 'lava' | 'pineapple' | 'jump' | 'shield',
    powerTimer: 0,
    powerMaxDuration: 0,
    shieldActive: false,
  };
  applyCitrusPower(player, 'lava');
  assert.equal(canSwimInLava(player), true);
  assert.equal(canShootPineapples(player), false);
  assert.ok(player.powerTimer > 0);

  applyCitrusPower(player, 'shield');
  assert.equal(player.shieldActive, true);
  assert.equal(canSwimInLava(player), true);

  applyCitrusPower(player, 'pineapple');
  assert.equal(canShootPineapples(player), true);
  assert.equal(canSwimInLava(player), false);
  assert.equal(player.shieldActive, true);
});

test('lava swimming moves player smoothly in all directions including upward dive recovery', () => {
  const up = stepLavaVelocity(0, 100, 1, -1, 0.016);
  assert.ok(up.vx > 0);
  assert.ok(up.vy < 100);

  const down = stepLavaVelocity(0, 0, -1, 1, 0.05);
  assert.ok(down.vx < 0);
  assert.ok(down.vy > 0);
});

test('damage respects shield, powerMaxDuration reset, invulnerability, and co-op rescue bubble', () => {
  const coopPlayer = {
    hp: 1,
    invulnTimer: 0,
    shieldActive: true,
    activePower: 'shield' as 'shield' | null,
    powerTimer: 20,
    powerMaxDuration: 30,
    bubble: false,
    alive: true,
  };
  const firstHit = applyDamageToPlayer(coopPlayer, 1, true);
  assert.equal(firstHit.shieldBroken, true);
  assert.equal(firstHit.damaged, false);
  assert.equal(coopPlayer.hp, 1);
  assert.equal(coopPlayer.powerMaxDuration, 0);

  const blocked = applyDamageToPlayer(coopPlayer, 1, true);
  assert.equal(blocked.damaged, false);

  coopPlayer.invulnTimer = 0;
  const secondHit = applyDamageToPlayer(coopPlayer, 1, true);
  assert.equal(secondHit.bubbled, true);
  assert.equal(coopPlayer.bubble, true);
  assert.equal(checkAllPlayersDown([coopPlayer]), true);
  assert.equal(checkAllPlayersDown([coopPlayer, { alive: true, bubble: false }]), false);
});

test('score combo, progress percentage, level index clamp, stomp detection, and dt clamp behave safely', () => {
  assert.equal(calculateScoreGain(100, 1), 100);
  assert.equal(calculateScoreGain(100, 3), 300);
  assert.equal(calculateScoreGain(100, 99), 800);
  assert.equal(calculateProgressPct(550, 50, 1050), 50);
  assert.equal(calculateProgressPct(2000, 50, 1050), 100);
  assert.equal(calculateProgressPct(0, 50, 1050), 0);
  assert.equal(clampDt(0.5), 0.05);
  assert.equal(clampDt(-1), 0);
  assert.equal(clampDt(Number.NaN), 0);
  assert.equal(clampLevelIndex(1.9, 25), 1);
  assert.equal(clampLevelIndex(-4, 25), 0);
  assert.equal(clampLevelIndex(99, 25), 24);
  assert.equal(clampLevelIndex(Number.NaN, 25), 0);
  assert.equal(isStompHit(132, 600, 100, 40, 0.05), true);
  assert.equal(isStompHit(150, 100, 100, 40, 0.016), false);
  assert.equal(isStompHit(110, -200, 100, 40, 0.016), false);
});

test('high score board sorts descending, trims to top 10, sanitizes empty names, and rejects corrupt rows', () => {
  const base = Array.from({ length: 10 }, (_, i) => ({
    id: `t-${i}`,
    name: `P${i}`,
    score: (i + 1) * 100,
    coins: i,
    levelCode: '1-1',
    mode: '1p' as const,
    skin: 'scarf' as const,
    outcome: 'victory' as const,
    date: '2026-12-24',
  }));
  const sorted = sortAndTrimHighScores(base);
  assert.equal(sorted[0].score, 1000);
  assert.equal(sorted.length, MAX_HIGH_SCORES);
  assert.equal(isHighScoreCandidate(sorted, 50), false);
  assert.equal(isHighScoreCandidate(sorted, 500), true);

  const inserted = insertHighScore(sorted, {
    name: '   ',
    score: 5000,
    coins: 20,
    levelCode: '2-5',
    mode: '2p',
    skin: 'yuzu',
    outcome: 'victory',
  });
  assert.equal(inserted.length, MAX_HIGH_SCORES);
  assert.equal(inserted[0].score, 5000);
  assert.equal(inserted[0].name, 'Kapibara');

  assert.equal(sanitizeHighScoreEntry(null), null);
  assert.equal(sanitizeHighScoreEntry({ score: 'bad' }), null);
  const cleaned = sanitizeHighScoreEntry({
    score: 420.4,
    coins: -5,
    skin: 'toString',
    name: 123,
  });
  assert.ok(cleaned);
  assert.equal(cleaned.score, 420);
  assert.equal(cleaned.coins, 0);
  assert.equal(cleaned.skin, 'scarf');
  assert.equal(cleaned.name, 'Kapibara');
});

test('beating each level unlocks a new skin without duplicates', () => {
  assert.equal(getSkinUnlockedByLevel(0), null);
  assert.equal(getSkinUnlockedByLevel(3), 'yuzu');
  assert.equal(getSkinUnlockedByLevel(9), 'king');

  const first = unlockSkinForLevel(['scarf'], 3);
  assert.equal(first.newlyUnlocked, 'yuzu');
  assert.deepEqual(first.unlockedSkins, ['scarf', 'yuzu']);

  const repeat = unlockSkinForLevel(first.unlockedSkins, 3);
  assert.equal(repeat.newlyUnlocked, null);
  assert.deepEqual(repeat.unlockedSkins, ['scarf', 'yuzu']);

  const ensured = unlockSkinForLevel([], 5);
  assert.equal(ensured.newlyUnlocked, 'bamboo');
  assert.equal(ensured.unlockedSkins.includes('scarf'), true);
});

test('all 10 worlds and 50 levels have valid bounds, unique codes, bosses, and new biome enemies', () => {
  assert.equal(WORLDS.length, 10);
  assert.equal(LEVELS.length, 50);
  assert.equal(clampLevelIndex(49, LEVELS.length), 49);
  assert.equal(clampLevelIndex(99, LEVELS.length), 49);

  const seenCodes = new Set<string>();
  const seenThemes = new Set<string>();
  const seenEnemies = new Set<string>();

  for (let i = 0; i < LEVELS.length; i++) {
    const lvl = LEVELS[i];
    assert.equal(seenCodes.has(lvl.code), false, `Duplicate code ${lvl.code}`);
    seenCodes.add(lvl.code);
    seenThemes.add(lvl.theme);

    assert.ok(lvl.spawnP1.col >= 0 && lvl.spawnP1.col < lvl.cols, `spawnP1 col OOB in ${lvl.code}`);
    assert.ok(lvl.spawnP1.row >= 0 && lvl.spawnP1.row < lvl.rows, `spawnP1 row OOB in ${lvl.code}`);
    assert.ok(lvl.goal.col >= 0 && lvl.goal.col < lvl.cols, `goal col OOB in ${lvl.code}`);
    assert.ok(lvl.goal.row >= 0 && lvl.goal.row < lvl.rows, `goal row OOB in ${lvl.code}`);

    for (const e of lvl.enemies) {
      seenEnemies.add(e.kind);
    }

    if ((i + 1) % 5 === 0) {
      assert.equal(lvl.hasBoss, true, `Stage ${lvl.code} should have a boss`);
      assert.ok(lvl.bossId && lvl.bossId in BOSS_DEFS, `Stage ${lvl.code} has invalid bossId ${lvl.bossId}`);
    }
  }

  for (const theme of ['ice', 'ocean', 'factory', 'crystal', 'space']) {
    assert.equal(seenThemes.has(theme), true, `Missing biome theme: ${theme}`);
  }
  for (const enemy of [
    'yeti',
    'iceSlime',
    'snowOwl',
    'crab',
    'jellyfish',
    'pufferfish',
    'robot',
    'gearDrone',
    'steamTurret',
    'crystalGolem',
    'sporeBat',
    'prismWisp',
    'alienBlob',
    'ufo',
    'astroSlime',
  ]) {
    assert.equal(seenEnemies.has(enemy), true, `Missing new enemy: ${enemy}`);
  }
});

test('progressive map unlocking gates levels until previous stage is beaten', () => {
  assert.equal(isLevelUnlocked(0, 0), true);
  assert.equal(isLevelUnlocked(1, 0), false);
  assert.equal(isLevelUnlocked(5, 4), false);

  const after1 = advanceLevelUnlock(0, 0, LEVELS.length);
  assert.equal(after1, 1);
  assert.equal(isLevelUnlocked(1, after1), true);
  assert.equal(isLevelUnlocked(2, after1), false);

  // Replaying an earlier stage never regresses progress
  assert.equal(advanceLevelUnlock(4, 1, LEVELS.length), 4);
  // Clamps at final level index
  assert.equal(advanceLevelUnlock(49, 49, LEVELS.length), 49);
});

test('funny brick-drop hats drop randomly and vanish after exactly 3 completed levels', () => {
  assert.equal(FUNNY_HAT_LIST.length, 6);
  assert.equal(rollBrickHatDrop(0.1, 0.45), true);
  assert.equal(rollBrickHatDrop(0.9, 0.45), false);
  assert.equal(rollBrickHatDrop(Number.NaN, 0.45), false);

  assert.equal(pickRandomFunnyHat(0), FUNNY_HAT_LIST[0].id);
  assert.equal(pickRandomFunnyHat(0.99), FUNNY_HAT_LIST[FUNNY_HAT_LIST.length - 1].id);

  const player = { hatId: null as null | (typeof FUNNY_HAT_LIST)[number]['id'], hatLevelsLeft: 0 };
  equipFunnyHat(player, 'propeller');
  assert.equal(player.hatId, 'propeller');
  assert.equal(player.hatLevelsLeft, 3);

  assert.equal(advanceHatAfterVictory(player).expired, false);
  assert.equal(player.hatLevelsLeft, 2);
  assert.equal(player.hatId, 'propeller');

  assert.equal(advanceHatAfterVictory(player).expired, false);
  assert.equal(player.hatLevelsLeft, 1);
  assert.equal(player.hatId, 'propeller');

  assert.equal(advanceHatAfterVictory(player).expired, true);
  assert.equal(player.hatLevelsLeft, 0);
  assert.equal(player.hatId, null);
});

test('exact 9 requested starter avatars are unlocked immediately and remaining 11 are unlockable', () => {
  assert.equal(SKIN_LIST.length, 20);
  const ids = new Set(SKIN_LIST.map((s) => s.id));
  assert.equal(ids.size, 20);
  for (const id of ['unicorn', 'pirate', 'ninja', 'wizard', 'astronaut', 'chef']) {
    assert.equal(ids.has(id as (typeof SKIN_LIST)[number]['id']), true, `Missing skin ${id}`);
  }

  const expectedStarters = ['scarf', 'dj', 'bell', 'sky', 'sleepy', 'kajtek', 'papi', 'leon', 'unicorn'];
  assert.deepEqual([...STARTER_SKINS].sort(), [...expectedStarters].sort());
  const starterSkins = SKIN_LIST.filter((s) => s.unlockLevelIndex === null);
  assert.equal(starterSkins.length, 9);
  const lockedSkins = SKIN_LIST.filter((s) => s.unlockLevelIndex !== null);
  assert.equal(lockedSkins.length, 11);
});

test('secret pause code wujek matches case-insensitively with whitespace trimmed', () => {
  assert.equal(isUnlockAllCode('wujek'), true);
  assert.equal(isUnlockAllCode('  WUJEK  '), true);
  assert.equal(isUnlockAllCode('Wujek'), true);
  assert.equal(isUnlockAllCode(''), false);
  assert.equal(isUnlockAllCode('wujek2'), false);
  assert.equal(isUnlockAllCode('inne'), false);
});

test('co-op camera centers spread players and viewport tether keeps both visible', () => {
  const cam = computeCoopCameraTarget(
    [
      { x: 200, y: 400, w: 40, h: 40, alive: true, bubble: false },
      { x: 1000, y: 400, w: 40, h: 40, alive: true, bubble: false },
    ],
    1280,
    720,
    4000,
    720
  );
  // Midpoint is 620; spread > 0.45 * 1280 so targetX centers at 620 - 640 -> clamped to 0
  assert.equal(cam.targetX, 0);

  const camFar = computeCoopCameraTarget(
    [
      { x: 1400, y: 400, w: 40, h: 40, alive: true, bubble: false },
      { x: 2200, y: 400, w: 40, h: 40, alive: true, bubble: false },
    ],
    1280,
    720,
    4000,
    720
  );
  // Midpoint is 1820, centered -> 1820 - 640 = 1180
  assert.equal(camFar.targetX, 1180);

  const leftPlayer = { x: 100, vx: -200, w: 40, alive: true, bubble: false };
  assert.equal(clampCoopPlayerToViewport(leftPlayer, 500, 1280, 4000, 14), true);
  assert.equal(leftPlayer.x, 514);
  assert.equal(leftPlayer.vx, 0);

  const rightPlayer = { x: 1900, vx: 200, w: 40, alive: true, bubble: false };
  assert.equal(clampCoopPlayerToViewport(rightPlayer, 500, 1280, 4000, 14), true);
  assert.equal(rightPlayer.x, 500 + 1280 - 40 - 14);
  assert.equal(rightPlayer.vx, 0);

  const bubbled = { x: 100, vx: -200, w: 40, alive: true, bubble: true };
  assert.equal(clampCoopPlayerToViewport(bubbled, 500, 1280, 4000, 14), false);
});

test('revivePlayerFromBubble resets momentum, carry state, and places player safely at partner', () => {
  const player = {
    x: 100,
    y: 900,
    vx: 300,
    vy: 850,
    bubble: true,
    bubbleTimer: 4.2,
    hp: 0,
    invulnTimer: 0,
    grounded: true,
    coyoteTimer: 0.2,
    jumpBufferTimer: 0.1,
    doubleJumpUsed: true,
    lavaStrokeTimer: 0.5,
    carrying: { kind: 'turnip' as const },
  };
  revivePlayerFromBubble(player, { x: 640, y: 420 });
  assert.equal(player.bubble, false);
  assert.equal(player.bubbleTimer, 0);
  assert.equal(player.x, 640);
  assert.equal(player.y, 414);
  assert.equal(player.vx, 0);
  assert.equal(player.vy, -220);
  assert.equal(player.hp, 2);
  assert.equal(player.invulnTimer, 2.0);
  assert.equal(player.grounded, false);
  assert.equal(player.doubleJumpUsed, false);
  assert.equal(player.lavaStrokeTimer, 0);
  assert.equal(player.carrying, null);
});

test('i18n dictionaries cover all worlds, levels, skins, hats, bosses, and citrus powers', () => {
  assert.equal(UI_TEXT.pl.playerTag(1), '1G');
  assert.equal(UI_TEXT.en.playerTag(1), '1P');
  assert.equal(UI_TEXT.pl.title.play, 'Graj!');
  assert.equal(UI_TEXT.en.title.play, 'Play!');

  for (const w of WORLDS) {
    assert.ok(WORLD_NAMES_EN[w.id]?.trim(), `Missing EN world name for world ${w.id}`);
  }
  for (const lvl of LEVELS) {
    assert.ok(LEVEL_NAMES_EN[lvl.name]?.trim(), `Missing EN level name for "${lvl.name}" (${lvl.code})`);
    assert.ok(THEME_LABELS.pl[lvl.theme]?.trim(), `Missing PL theme label for ${lvl.theme}`);
    assert.ok(THEME_LABELS.en[lvl.theme]?.trim(), `Missing EN theme label for ${lvl.theme}`);
  }
  for (const skin of SKIN_LIST) {
    assert.ok(SKIN_TEXT_EN[skin.id]?.name.trim(), `Missing EN skin name for ${skin.id}`);
    assert.ok(SKIN_TEXT_EN[skin.id]?.perkLabel.trim(), `Missing EN skin perk for ${skin.id}`);
  }
  for (const hat of FUNNY_HAT_LIST) {
    assert.ok(HAT_NAMES_EN[hat.id]?.trim(), `Missing EN hat name for ${hat.id}`);
  }
  for (const bossId of Object.keys(BOSS_DEFS) as Array<keyof typeof BOSS_DEFS>) {
    assert.ok(BOSS_TEXT_EN[bossId]?.name.trim(), `Missing EN boss name for ${bossId}`);
    assert.ok(BOSS_TEXT_EN[bossId]?.defeatText.trim(), `Missing EN boss defeatText for ${bossId}`);
  }
  for (const kind of ['lava', 'pineapple', 'jump', 'shield'] as const) {
    assert.ok(CITRUS_SHORT_EN[kind]?.trim(), `Missing EN citrus label for ${kind}`);
  }
});

test('all 50 levels pass gameplay safety invariants (no trapped coins/enemies, dead blocks, or clipping platforms)', () => {
  const flyers = new Set([
    'swooper',
    'ghost',
    'crow',
    'facelessShadow',
    'snowOwl',
    'jellyfish',
    'gearDrone',
    'sporeBat',
    'prismWisp',
    'ufo',
    'boss',
  ]);
  const lavaOk = new Set(['lavaFrog']);
  const waterOk = new Set(['crab', 'pufferfish']);

  for (const lvl of LEVELS) {
    const tile = (c: number, r: number) =>
      c >= 0 && c < lvl.cols && r >= 0 && r < lvl.rows ? lvl.tiles[r][c] : 'empty';

    for (const [label, pt] of [
      ['spawnP1', lvl.spawnP1],
      ['spawnP2', lvl.spawnP2],
      ['goal', lvl.goal],
    ] as const) {
      assert.equal(isSolidTile(tile(pt.col, pt.row)), false, `${lvl.code} ${label} inside solid tile`);
    }

    for (const coin of lvl.coins) {
      assert.equal(
        isSolidTile(tile(coin.col, coin.row)),
        false,
        `${lvl.code} coin inside solid tile at (${coin.col},${coin.row})`
      );
    }

    for (const pk of lvl.pickups) {
      assert.equal(
        isSolidTile(tile(pk.col, pk.row)),
        false,
        `${lvl.code} pickup inside solid tile at (${pk.col},${pk.row})`
      );
    }

    for (const t of lvl.tufts) {
      assert.equal(isSolidTile(tile(t.col, t.row)), false, `${lvl.code} tuft inside solid tile`);
      const below = tile(t.col, t.row + 1);
      assert.ok(isSolidTile(below) || isOneWayTile(below), `${lvl.code} floating tuft at (${t.col},${t.row})`);
    }

    const rewardKeys = new Set(lvl.rewards.map((r) => `${r.col},${r.row}`));
    for (let r = 0; r < lvl.rows; r++) {
      for (let c = 0; c < lvl.cols; c++) {
        if (lvl.tiles[r][c] === 'citrusBlock') {
          assert.ok(rewardKeys.has(`${c},${r}`), `${lvl.code} citrusBlock missing reward at (${c},${r})`);
        }
      }
    }
    for (const rw of lvl.rewards) {
      assert.equal(tile(rw.col, rw.row), 'citrusBlock', `${lvl.code} reward without citrusBlock at (${rw.col},${rw.row})`);
    }

    for (const e of lvl.enemies) {
      assert.equal(
        isSolidTile(tile(e.col, e.row)),
        false,
        `${lvl.code} enemy ${e.kind} inside solid tile at (${e.col},${e.row})`
      );
      if (!flyers.has(e.kind)) {
        const below = tile(e.col, e.row + 1);
        const supported =
          isSolidTile(below) ||
          isOneWayTile(below) ||
          (lavaOk.has(e.kind) && below === 'lava') ||
          (waterOk.has(e.kind) && below === 'water');
        assert.ok(supported, `${lvl.code} enemy ${e.kind} unsupported at (${e.col},${e.row}) below=${below}`);
      }
    }

    for (const mp of lvl.movingPlatforms) {
      const minC = Math.min(mp.col, mp.endCol);
      const maxC = Math.max(mp.col, mp.endCol) + Math.ceil(mp.widthTiles) - 1;
      const minR = Math.min(mp.row, mp.endRow);
      const maxR = Math.max(mp.row, mp.endRow);
      for (let r = minR; r <= maxR; r++) {
        for (let c = minC; c <= maxC; c++) {
          assert.equal(
            isSolidTile(tile(c, r)),
            false,
            `${lvl.code} moving platform clips solid tile at (${c},${r})`
          );
        }
      }
    }

    if (lvl.hasBoss) {
      assert.ok(lvl.bossArenaStartCol !== undefined, `${lvl.code} boss level missing bossArenaStartCol`);
      let bricks = 0;
      for (let r = 0; r < lvl.rows; r++) {
        for (let c = lvl.bossArenaStartCol; c < lvl.cols; c++) {
          if (lvl.tiles[r][c] === 'brick') bricks++;
        }
      }
      assert.ok(bricks >= 3, `${lvl.code} boss arena has only ${bricks} bricks`);
    }
  }
});

test('Bluetooth packet encoder/decoder roundtrips valid packets and rejects malformed payloads', () => {
  const inputPkt = {
    t: 'input' as const,
    i: { mx: 1, my: -1, jh: true, jp: false, ap: true, seq: 42 },
  };
  const decodedInput = decodeBtPacket(encodeBtPacket(inputPkt));
  assert.deepEqual(decodedInput, inputPkt);

  const statePkt = {
    t: 'state' as const,
    s: {
      v: BT_PROTOCOL_VERSION,
      li: 2,
      ph: 'playing' as const,
      el: 12.5,
      wt: 14.2,
      dtk: 1,
      mrx: 420,
      tr: 0,
      tt: '',
      ns: null,
      bs: 500,
      p: [],
      e: [],
      pk: [],
      pr: [],
      pl: [],
      tp: [0, 3],
      ru: ['5,7'],
      tc: [{ c: 8, r: 9, t: 'empty' as const }],
    },
  };
  const decodedState = decodeBtPacket(encodeBtPacket(statePkt));
  assert.deepEqual(decodedState, statePkt);

  assert.equal(decodeBtPacket(''), null);
  assert.equal(decodeBtPacket('{broken json'), null);
  assert.equal(decodeBtPacket(JSON.stringify({ t: 'unknown' })), null);
  assert.equal(
    decodeBtPacket(JSON.stringify({ t: 'state', s: { v: 999, li: 0, ph: 'playing', p: [], e: [] } })),
    null
  );
});

test('Bluetooth line buffer handles partial RFCOMM chunks and multi-line bursts cleanly', () => {
  const received: string[] = [];
  const buf = createLineBuffer((line) => received.push(line));
  buf.push('{"t":"pause","pau');
  assert.equal(received.length, 0);
  buf.push('sed":true}\n{"t":"res');
  assert.equal(received.length, 1);
  buf.push('tart"}\n{"t":"bye"}\n');
  assert.equal(received.length, 3);
  assert.deepEqual(decodeBtPacket(received[0]), { t: 'pause', paused: true });
  assert.deepEqual(decodeBtPacket(received[1]), { t: 'restart' });
  assert.deepEqual(decodeBtPacket(received[2]), { t: 'bye' });

  // Oversized garbage resets safely without throwing
  const overflow = createLineBuffer((line) => received.push(line), 20);
  overflow.push('x'.repeat(25));
  overflow.push('{"t":"bye"}\n');
  assert.equal(received.length, 4);
  assert.deepEqual(decodeBtPacket(received[3]), { t: 'bye' });
});

test('sanitizeBtInput clamps axis bounds and coerces booleans safely', () => {
  assert.deepEqual(
    sanitizeBtInput({ mx: 99, my: -5, jh: 1, jp: 0, ap: 'yes', seq: -3 }),
    { mx: 1, my: -1, jh: true, jp: false, ap: true, seq: 0 }
  );
  assert.deepEqual(sanitizeBtInput(null), {
    mx: 0,
    my: 0,
    jh: false,
    jp: false,
    ap: false,
    seq: 0,
  });
});

test('Bluetooth UI strings exist in both Polish and English', () => {
  const plKeys = Object.keys(UI_TEXT.pl.bt).sort();
  const enKeys = Object.keys(UI_TEXT.en.bt).sort();
  assert.deepEqual(plKeys, enKeys);
  assert.ok(UI_TEXT.pl.bt.connectedHost('Tel').includes('Tel'));
  assert.ok(UI_TEXT.en.bt.connectedGuest('Phone').includes('Phone'));
});

test('all 50 levels have unobstructed blocks, safe enemy patrol bounds, and diverse layouts', () => {
  const flyers = new Set([
    'swooper',
    'ghost',
    'crow',
    'facelessShadow',
    'snowOwl',
    'jellyfish',
    'gearDrone',
    'sporeBat',
    'prismWisp',
    'ufo',
    'boss',
  ]);
  const isSupport = (k: string, t: string) =>
    isSolidTile(t as Parameters<typeof isSolidTile>[0]) ||
    isOneWayTile(t as Parameters<typeof isOneWayTile>[0]) ||
    (k === 'lavaFrog' && t === 'lava') ||
    (k === 'crab' && t === 'water');
  const blocksHeadroom = (t: string) => t !== 'empty' && t !== 'lava' && t !== 'water' && t !== 'spike';

  const signatures = new Set<string>();
  const seenBossIds = new Set<string>();

  for (const lvl of LEVELS) {
    const tile = (c: number, r: number) =>
      c >= 0 && c < lvl.cols && r >= 0 && r < lvl.rows ? lvl.tiles[r][c] : 'empty';

    // Fingerprint first 68 columns of terrain/blocks/crates to verify genuine level diversity
    const sig = lvl.tiles
      .slice(2, 14)
      .map((row) =>
        row
          .slice(0, 68)
          .map((t) =>
            t === 'empty'
              ? '.'
              : t === 'platform'
              ? '='
              : t === 'crate'
              ? 'C'
              : t === 'citrusBlock' || t === 'pow' || t === 'brick'
              ? 'B'
              : t === 'lava' || t === 'water'
              ? '~'
              : '#'
          )
          .join('')
      )
      .join('|');
    signatures.add(sig);

    if (lvl.hasBoss && lvl.bossId) seenBossIds.add(lvl.bossId);

    // Zero blocked citrusBlock / pow / floating 1-gap crates
    for (let r = 0; r < lvl.rows; r++) {
      for (let c = 0; c < lvl.cols; c++) {
        const t = lvl.tiles[r][c];
        if (t === 'citrusBlock' || t === 'pow') {
          assert.equal(
            blocksHeadroom(tile(c, r + 1)),
            false,
            `${lvl.code} ${t} blocked directly below at (${c},${r}) by ${tile(c, r + 1)}`
          );
          assert.equal(
            blocksHeadroom(tile(c, r + 2)),
            false,
            `${lvl.code} ${t} lacks 2-tile headroom at (${c},${r}) (r+2=${tile(c, r + 2)})`
          );
        }
        if (t === 'crate' && r + 2 < lvl.rows) {
          assert.equal(
            tile(c, r + 1) === 'empty' && isSolidTile(tile(c, r + 2)),
            false,
            `${lvl.code} crate floats 1 tile above ground at (${c},${r})`
          );
        }
      }
    }

    // Zero boss bricks capped directly by a platform
    if (lvl.hasBoss && lvl.bossArenaStartCol !== undefined) {
      const arenaStart: number = lvl.bossArenaStartCol;
      for (let r = 1; r < lvl.rows; r++) {
        for (let c: number = arenaStart; c < lvl.cols; c++) {
          if (lvl.tiles[r][c] === 'brick') {
            assert.equal(
              isOneWayTile(tile(c, r - 1)),
              false,
              `${lvl.code} boss brick capped by platform at (${c},${r})`
            );
          }
        }
      }
    }

    // Zero ground enemy patrol overhangs
    for (const e of lvl.enemies) {
      if (flyers.has(e.kind)) continue;
      const range = Math.floor(e.patrolRange ?? 0);
      for (let dc = -range; dc <= range; dc++) {
        const cc = e.col + dc;
        assert.equal(
          isSolidTile(tile(cc, e.row)),
          false,
          `${lvl.code} ${e.kind} patrol hits solid wall at (${cc},${e.row})`
        );
        assert.equal(
          isSupport(e.kind, tile(cc, e.row + 1)),
          true,
          `${lvl.code} ${e.kind} patrol overhangs unsupported tile at (${cc},${e.row + 1})=${tile(cc, e.row + 1)}`
        );
      }
    }
  }

  assert.ok(
    signatures.size >= 40,
    `Expected >= 40 unique level layouts out of 50, got ${signatures.size}`
  );
  assert.equal(seenBossIds.size, Object.keys(BOSS_DEFS).length, 'All 10 bosses should appear across levels');
});




