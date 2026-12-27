import {
  BRICK_HAT_DROP_CHANCE,
  CHEAT_CODE_UNLOCK_ALL,
  CITRUS_DEFS,
  FUNNY_HAT_DURATION_LEVELS,
  FUNNY_HAT_LIST,
  LAVA_DRAG,
  LAVA_GRAVITY,
  LAVA_SWIM_SPEED,
  SKIN_LIST,
} from './constants';
import { CitrusType, FunnyHatId, Player, Rect, SkinId, TileType } from './types';

export function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export function isSolidTile(tile: TileType): boolean {
  return (
    tile === 'ground' ||
    tile === 'dirt' ||
    tile === 'brick' ||
    tile === 'crackedBrick' ||
    tile === 'crate' ||
    tile === 'citrusBlock' ||
    tile === 'usedBlock' ||
    tile === 'pow' ||
    tile === 'stone' ||
    tile === 'sand' ||
    tile === 'castle'
  );
}

export function isOneWayTile(tile: TileType): boolean {
  return tile === 'platform';
}

export function isHazardTile(tile: TileType): boolean {
  return tile === 'spike';
}

export function calculateScoreGain(basePoints: number, combo: number): number {
  const safeCombo = Math.max(1, Math.min(8, Math.floor(combo)));
  return Math.round(basePoints * safeCombo);
}

export function canSwimInLava(player: Pick<Player, 'activePower'>): boolean {
  return player.activePower === 'lava';
}

export function canShootPineapples(player: Pick<Player, 'activePower'>): boolean {
  return player.activePower === 'pineapple';
}

export function hasJumpBoost(player: Pick<Player, 'activePower'>): boolean {
  return player.activePower === 'jump';
}

export function applyCitrusPower(
  player: Pick<Player, 'activePower' | 'powerTimer' | 'powerMaxDuration' | 'shieldActive'>,
  citrus: CitrusType
): void {
  const def = CITRUS_DEFS[citrus];
  if (citrus === 'shield') {
    player.shieldActive = true;
    if (!player.activePower) {
      player.activePower = 'shield';
      player.powerTimer = def.duration;
      player.powerMaxDuration = def.duration;
    }
    return;
  }
  player.activePower = citrus;
  player.powerTimer = def.duration;
  player.powerMaxDuration = def.duration;
}

export function stepLavaVelocity(
  vx: number,
  vy: number,
  inputX: number,
  inputY: number,
  dt: number
): { vx: number; vy: number } {
  const targetVx = inputX * LAVA_SWIM_SPEED;
  const targetVy = inputY < 0 ? -LAVA_SWIM_SPEED * 1.4 : inputY > 0 ? LAVA_SWIM_SPEED : 26;
  const blend = 1 - Math.exp(-LAVA_DRAG * Math.max(0, dt));
  const nextVx = vx + (targetVx - vx) * blend;
  const nextVy = vy + (targetVy - vy) * blend + LAVA_GRAVITY * dt * (inputY < 0 ? 0.15 : 0.45);
  return {
    vx: Math.max(-LAVA_SWIM_SPEED * 1.15, Math.min(LAVA_SWIM_SPEED * 1.15, nextVx)),
    vy: Math.max(-LAVA_SWIM_SPEED * 1.6, Math.min(LAVA_SWIM_SPEED * 0.95, nextVy)),
  };
}

export function applyDamageToPlayer(
  player: Pick<Player, 'hp' | 'invulnTimer' | 'shieldActive' | 'activePower' | 'powerTimer' | 'powerMaxDuration' | 'bubble' | 'alive'>,
  amount: number,
  isCoop: boolean
): { damaged: boolean; shieldBroken: boolean; bubbled: boolean; defeated: boolean } {
  if (player.invulnTimer > 0 || player.bubble || !player.alive) {
    return { damaged: false, shieldBroken: false, bubbled: false, defeated: false };
  }
  if (player.shieldActive) {
    player.shieldActive = false;
    if (player.activePower === 'shield') {
      player.activePower = null;
      player.powerTimer = 0;
      player.powerMaxDuration = 0;
    }
    player.invulnTimer = 1.2;
    return { damaged: false, shieldBroken: true, bubbled: false, defeated: false };
  }
  player.hp = Math.max(0, player.hp - Math.max(1, Math.round(amount)));
  player.invulnTimer = 1.45;

  if (player.hp <= 0) {
    if (isCoop) {
      player.bubble = true;
      player.alive = true;
      return { damaged: true, shieldBroken: false, bubbled: true, defeated: false };
    }
    player.alive = false;
    return { damaged: true, shieldBroken: false, bubbled: false, defeated: true };
  }
  return { damaged: true, shieldBroken: false, bubbled: false, defeated: false };
}

export function checkAllPlayersDown(players: Array<Pick<Player, 'alive' | 'bubble'>>): boolean {
  if (players.length === 0) return true;
  return players.every((p) => !p.alive || p.bubble);
}

export function calculateProgressPct(maxReachedX: number, startX: number, goalX: number): number {
  const span = Math.max(1, goalX - startX);
  return Math.max(0, Math.min(100, Math.round(((maxReachedX - startX) / span) * 100)));
}

export function clampDt(rawDt: number): number {
  if (!Number.isFinite(rawDt) || rawDt < 0) return 0;
  return Math.min(0.05, rawDt);
}

export function clampLevelIndex(rawIndex: number, totalLevels: number): number {
  if (totalLevels <= 0) return 0;
  if (!Number.isFinite(rawIndex)) return 0;
  return Math.max(0, Math.min(totalLevels - 1, Math.floor(rawIndex)));
}

export function isStompHit(
  playerBottom: number,
  playerVy: number,
  enemyTop: number,
  enemyHeight: number,
  dt: number
): boolean {
  if (playerVy <= 40) return false;
  const maxPenetration = Math.max(28, enemyHeight * 0.48, playerVy * Math.max(0, dt) + 12);
  return playerBottom - enemyTop <= maxPenetration;
}

export function getSkinUnlockedByLevel(levelIndex: number): SkinId | null {
  const match = SKIN_LIST.find((s) => s.unlockLevelIndex === levelIndex);
  return match ? match.id : null;
}

export function unlockSkinForLevel(
  currentUnlocked: SkinId[],
  levelIndex: number
): { unlockedSkins: SkinId[]; newlyUnlocked: SkinId | null } {
  const ensured = currentUnlocked.includes('scarf')
    ? [...currentUnlocked]
    : (['scarf', ...currentUnlocked] as SkinId[]);
  const reward = getSkinUnlockedByLevel(levelIndex);
  if (!reward || ensured.includes(reward)) {
    return { unlockedSkins: ensured, newlyUnlocked: null };
  }
  return { unlockedSkins: [...ensured, reward], newlyUnlocked: reward };
}

export function isLevelUnlocked(levelIndex: number, highestUnlocked: number): boolean {
  return levelIndex >= 0 && levelIndex <= highestUnlocked;
}

export function advanceLevelUnlock(
  highestUnlocked: number,
  beatenLevelIndex: number,
  totalLevels: number
): number {
  if (totalLevels <= 0) return 0;
  return Math.max(0, Math.min(totalLevels - 1, Math.max(highestUnlocked, beatenLevelIndex + 1)));
}

export function rollBrickHatDrop(rngValue: number, chance = BRICK_HAT_DROP_CHANCE): boolean {
  if (!Number.isFinite(rngValue)) return false;
  return rngValue >= 0 && rngValue < chance;
}

export function pickRandomFunnyHat(rngValue: number): FunnyHatId {
  const clamped = Number.isFinite(rngValue) ? Math.max(0, Math.min(0.999999, rngValue)) : 0;
  const idx = Math.floor(clamped * FUNNY_HAT_LIST.length);
  return FUNNY_HAT_LIST[idx]?.id ?? 'party';
}

export function equipFunnyHat(
  player: Pick<Player, 'hatId' | 'hatLevelsLeft'>,
  hatId: FunnyHatId
): void {
  player.hatId = hatId;
  player.hatLevelsLeft = FUNNY_HAT_DURATION_LEVELS;
}

export function advanceHatAfterVictory(
  player: Pick<Player, 'hatId' | 'hatLevelsLeft'>
): { expired: boolean } {
  if (!player.hatId) {
    player.hatLevelsLeft = 0;
    return { expired: false };
  }
  const nextLeft = Math.max(0, player.hatLevelsLeft - 1);
  player.hatLevelsLeft = nextLeft;
  if (nextLeft === 0) {
    player.hatId = null;
    return { expired: true };
  }
  return { expired: false };
}

export function isUnlockAllCode(raw: string): boolean {
  if (typeof raw !== 'string') return false;
  return raw.trim().toLowerCase() === CHEAT_CODE_UNLOCK_ALL;
}

export function computeCoopCameraTarget(
  players: Array<Pick<Player, 'x' | 'y' | 'w' | 'h' | 'alive' | 'bubble'>>,
  viewW: number,
  viewH: number,
  worldW: number,
  worldH: number
): { targetX: number; targetY: number } {
  const active = players.filter((p) => p.alive && !p.bubble);
  const list = active.length > 0 ? active : players;
  let sumX = 0;
  let sumY = 0;
  let minX = Infinity;
  let maxX = -Infinity;
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const cx = p.x + p.w * 0.5;
    const cy = p.y + p.h * 0.5;
    sumX += cx;
    sumY += cy;
    if (cx < minX) minX = cx;
    if (cx > maxX) maxX = cx;
  }
  const avgX = sumX / Math.max(1, list.length);
  const avgY = sumY / Math.max(1, list.length);

  const maxCamX = Math.max(0, worldW - viewW);
  const minCamY = Math.min(0, worldH - viewH);
  const maxCamY = Math.max(0, worldH - viewH);

  // When two players are spread apart, center tightly on their midpoint so both stay comfortably framed.
  const leadBias = list.length > 1 && maxX - minX > viewW * 0.45 ? 0.5 : 0.42;
  const targetX = Math.max(0, Math.min(maxCamX, avgX - viewW * leadBias));
  const targetY =
    worldH <= viewH ? minCamY : Math.max(0, Math.min(maxCamY, avgY - viewH * 0.56));
  return { targetX, targetY };
}

export function clampCoopPlayerToViewport(
  player: Pick<Player, 'x' | 'vx' | 'w' | 'alive' | 'bubble'>,
  camX: number,
  viewW: number,
  worldW: number,
  margin = 14
): boolean {
  if (!player.alive || player.bubble) return false;
  const minX = Math.max(0, camX + margin);
  const maxX = Math.min(worldW - player.w, camX + viewW - player.w - margin);
  if (minX > maxX) return false;
  if (player.x < minX) {
    player.x = minX;
    if (player.vx < 0) player.vx = 0;
    return true;
  }
  if (player.x > maxX) {
    player.x = maxX;
    if (player.vx > 0) player.vx = 0;
    return true;
  }
  return false;
}

export function revivePlayerFromBubble(
  player: Pick<
    Player,
    | 'x'
    | 'y'
    | 'vx'
    | 'vy'
    | 'bubble'
    | 'bubbleTimer'
    | 'hp'
    | 'invulnTimer'
    | 'grounded'
    | 'coyoteTimer'
    | 'jumpBufferTimer'
    | 'doubleJumpUsed'
    | 'lavaStrokeTimer'
    | 'carrying'
  >,
  partner: Pick<Player, 'x' | 'y'>
): void {
  player.x = partner.x;
  player.y = Math.max(0, partner.y - 6);
  player.vx = 0;
  player.vy = -220;
  player.bubble = false;
  player.bubbleTimer = 0;
  player.hp = 2;
  player.invulnTimer = 2.0;
  player.grounded = false;
  player.coyoteTimer = 0;
  player.jumpBufferTimer = 0;
  player.doubleJumpUsed = false;
  player.lavaStrokeTimer = 0;
  player.carrying = null;
}

