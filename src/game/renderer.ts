import { CITRUS_DEFS, PALETTE, POWER_FLASH_DURATION, SKINS, TILE_SIZE } from './constants';
import { drawThemedGoalDoor } from './goalDoors';
import { drawFunnyHat } from './hats';
import {
  drawNewBiomeBackground,
  drawNewEnemy,
  drawNewProjectile,
  isNewBiomeTheme,
} from './newEntities';
import { drawNewSkinAccessory, drawNewSkinBack } from './newSkins';
import { drawWorldBrick, drawWorldFruitBasket, drawWorldUsedBasket } from './worldBlocks';
import {
  BlockReward,
  CitrusType,
  Enemy,
  FloatingText,
  FunnyHatId,
  GrassTuft,
  LevelDef,
  MovingPlatform,
  Particle,
  PickupItem,
  Player,
  Projectile,
  SkinId,
} from './types';

export interface RenderState {
  level: LevelDef;
  players: Player[];
  enemies: Enemy[];
  tufts: GrassTuft[];
  pickups: PickupItem[];
  projectiles: Projectile[];
  platforms: MovingPlatform[];
  rewards: Map<string, BlockReward>;
  particles: Particle[];
  floatingTexts: FloatingText[];
  camX: number;
  camY: number;
  shakeX: number;
  shakeY: number;
  time: number;
  mode: '1p' | '2p';
  isTitle: boolean;
  lang?: 'pl' | 'en';
}

const INK = PALETTE.ink;

const TILE_CACHE_PAD = 3;
const TILE_CACHE_SCALE = 1.5;
const tileSpriteCache = new Map<string, HTMLCanvasElement>();
const CAPY_GRAD_CACHE = new WeakMap<CanvasRenderingContext2D, Map<string, CanvasGradient>>();

function getCachedLinearGrad(
  ctx: CanvasRenderingContext2D,
  key: string,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  stops: Array<[number, string]>
): CanvasGradient {
  let map = CAPY_GRAD_CACHE.get(ctx);
  if (!map) {
    map = new Map();
    CAPY_GRAD_CACHE.set(ctx, map);
  }
  const existing = map.get(key);
  if (existing) return existing;
  if (map.size > 256) map.clear();
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (let i = 0; i < stops.length; i++) {
    g.addColorStop(stops[i][0], stops[i][1]);
  }
  map.set(key, g);
  return g;
}

function getCachedRadialGrad(
  ctx: CanvasRenderingContext2D,
  key: string,
  x0: number,
  y0: number,
  r0: number,
  x1: number,
  y1: number,
  r1: number,
  stops: Array<[number, string]>
): CanvasGradient {
  let map = CAPY_GRAD_CACHE.get(ctx);
  if (!map) {
    map = new Map();
    CAPY_GRAD_CACHE.set(ctx, map);
  }
  const existing = map.get(key);
  if (existing) return existing;
  if (map.size > 256) map.clear();
  const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
  for (let i = 0; i < stops.length; i++) {
    g.addColorStop(stops[i][0], stops[i][1]);
  }
  map.set(key, g);
  return g;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawStaticTileCached(
  ctx: CanvasRenderingContext2D,
  tile: string,
  x: number,
  y: number,
  above: string | undefined,
  col: number,
  row: number,
  theme: LevelDef['theme']
): boolean {
  if (typeof document === 'undefined') return false;
  const variant =
    tile === 'ground' || tile === 'sand'
      ? above === tile
        ? 'b'
        : 't'
      : tile === 'dirt'
      ? String((col + row) & 1)
      : '0';
  const key = `${theme}|${tile}|${variant}`;
  let sprite = tileSpriteCache.get(key);
  if (!sprite) {
    const dim = TILE_SIZE + TILE_CACHE_PAD * 2;
    sprite = document.createElement('canvas');
    sprite.width = Math.round(dim * TILE_CACHE_SCALE);
    sprite.height = Math.round(dim * TILE_CACHE_SCALE);
    const sctx = sprite.getContext('2d');
    if (!sctx) return false;
    sctx.setTransform(TILE_CACHE_SCALE, 0, 0, TILE_CACHE_SCALE, 0, 0);
    drawTileUncached(sctx, tile, TILE_CACHE_PAD, TILE_CACHE_PAD, above, 0, col, row, theme);
    tileSpriteCache.set(key, sprite);
  }
  const dim = TILE_SIZE + TILE_CACHE_PAD * 2;
  ctx.drawImage(sprite, x - TILE_CACHE_PAD, y - TILE_CACHE_PAD, dim, dim);
  return true;
}

export function renderGameWorld(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: RenderState
) {
  const { level, time, camX, camY, shakeX, shakeY } = state;

  // 1. Sky backdrop matching theme
  drawBackground(ctx, width, height, level.theme, camX, time);

  ctx.save();
  ctx.translate(Math.round(-camX + shakeX), Math.round(-camY + shakeY));

  const startCol = Math.max(0, Math.floor((camX - 64) / TILE_SIZE));
  const endCol = Math.min(level.cols - 1, Math.ceil((camX + width + 64) / TILE_SIZE));
  const startRow = Math.max(0, Math.floor((camY - 64) / TILE_SIZE));
  const endRow = Math.min(level.rows - 1, Math.ceil((camY + height + 64) / TILE_SIZE));

  // 2. Exit archway (SMB2 style rounded door)
  const goalX = level.goal.col * TILE_SIZE;
  if (goalX > camX - 140 && goalX < camX + width + 140) {
    drawGoalArch(ctx, level, time);
  }

  // 3. Static tiles (solid & platform)
  for (let r = startRow; r <= endRow; r++) {
    const rowTiles = level.tiles[r];
    const aboveRow = level.tiles[r - 1];
    for (let c = startCol; c <= endCol; c++) {
      const tile = rowTiles[c];
      if (tile === 'empty' || tile === 'lava' || tile === 'water') continue;
      let bump = 0;
      if (tile === 'citrusBlock' || tile === 'usedBlock') {
        const reward = state.rewards.get(`${c},${r}`);
        if (reward) bump = reward.bumpOffset;
      }
      drawTile(
        ctx,
        tile,
        c * TILE_SIZE,
        r * TILE_SIZE - bump,
        aboveRow?.[c],
        time,
        c,
        r,
        level.theme
      );
    }
  }

  // 4. Moving platforms
  for (const plat of state.platforms) {
    if (plat.x + plat.w < camX - 60 || plat.x > camX + width + 60) continue;
    drawMovingPlatform(ctx, plat);
  }

  // 5. Grass tufts (SMB2 pluckable spots!)
  for (const tuft of state.tufts) {
    if (tuft.plucked) continue;
    if (tuft.x < camX - 60 || tuft.x > camX + width + 60) continue;
    drawGrassTuft(ctx, tuft, time);
  }

  // 6. Pickups (coins, cherries, hearts, citrus fruits)
  for (const item of state.pickups) {
    if (item.x < camX - 60 || item.x > camX + width + 60) continue;
    drawPickup(ctx, item, time);
  }

  // 7. Enemies
  for (const enemy of state.enemies) {
    if (enemy.x + enemy.w < camX - 80 || enemy.x > camX + width + 80) continue;
    drawEnemy(ctx, enemy, time);
  }

  // 8. Players (Capybaras!)
  for (const player of state.players) {
    if (!player.alive) continue;
    drawCapybaraPlayer(
      ctx,
      player,
      time,
      state.mode === '2p',
      state.isTitle,
      state.lang === 'en' ? 'P' : 'G'
    );
  }

  // 9. Projectiles (pineapples, turnips, seeds, coconuts)
  for (const proj of state.projectiles) {
    if (proj.x < camX - 60 || proj.x > camX + width + 60) continue;
    drawProjectile(ctx, proj, time);
  }

  // 10. Lava & water layers (drawn over lower legs for awesome swimming immersion!)
  let hasVisibleLava = false;
  for (let r = startRow; r <= endRow; r++) {
    const rowTiles = level.tiles[r];
    const aboveRow = level.tiles[r - 1];
    for (let c = startCol; c <= endCol; c++) {
      const tile = rowTiles[c];
      if (tile !== 'lava' && tile !== 'water') continue;
      if (tile === 'lava') hasVisibleLava = true;
      const isTop = aboveRow?.[c] !== tile;
      drawLiquidTile(ctx, tile, c * TILE_SIZE, r * TILE_SIZE, isTop, time, c, r, level.rows);
    }
  }

  // Re-draw sunken coins slightly gleaming through lava so players spot swimming treasures!
  if (hasVisibleLava) {
    for (const item of state.pickups) {
      if (item.kind !== 'coin') continue;
      if (item.x < camX - 60 || item.x > camX + width + 60) continue;
      const tc = Math.floor((item.x + item.w / 2) / TILE_SIZE);
      const tr = Math.floor((item.y + item.h / 2) / TILE_SIZE);
      if (level.tiles[tr]?.[tc] === 'lava') {
        ctx.save();
        ctx.globalAlpha = 0.85;
        drawPickup(ctx, item, time);
        ctx.restore();
      }
    }
  }

  // Extend bottom terrain skirt cleanly below last tile row so no awkward flat gap ever shows
  const worldBottomY = level.rows * TILE_SIZE;
  if (worldBottomY < camY + height) {
    const skirtH = camY + height - worldBottomY + 8;
    ctx.fillStyle =
      level.theme === 'meadow' || level.theme === 'forest'
        ? PALETTE.dirtDark
        : level.theme === 'sky'
        ? '#4EA64B'
        : level.theme === 'desert'
        ? '#9E6930'
        : level.theme === 'volcano'
        ? '#8F2212'
        : level.theme === 'night'
        ? '#1E2036'
        : level.theme === 'ice'
        ? '#5891C4'
        : level.theme === 'ocean'
        ? '#0E4E68'
        : level.theme === 'factory'
        ? '#3E332E'
        : level.theme === 'crystal'
        ? '#2C184A'
        : level.theme === 'space'
        ? '#181C44'
        : '#4A383E';
    ctx.fillRect(camX - 64, worldBottomY, width + 128, skirtH);
  }
  // Extend left border stone wall cleanly to top of screen when camY < 0
  if (camY < 0 && camX < TILE_SIZE * 2) {
    ctx.fillStyle =
      level.theme === 'fortress'
        ? '#6D5D66'
        : level.theme === 'desert'
        ? '#B88A52'
        : level.theme === 'volcano'
        ? '#4A3533'
        : level.theme === 'night'
        ? '#4B4563'
        : level.theme === 'ice'
        ? '#7EB6E0'
        : level.theme === 'ocean'
        ? '#2C6E85'
        : level.theme === 'factory'
        ? '#66564E'
        : level.theme === 'crystal'
        ? '#54357A'
        : level.theme === 'space'
        ? '#3A4670'
        : '#7E7268';
    ctx.fillRect(0, camY - 12, TILE_SIZE, -camY + 14);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(0, camY - 12, TILE_SIZE, -camY + 14);
  }

  // 11. Pooled particles
  drawParticles(ctx, state.particles);

  // 12. Floating score / ability text
  drawFloatingTexts(ctx, state.floatingTexts);

  ctx.restore();
}

function drawBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: LevelDef['theme'],
  camX: number,
  time: number
) {
  if (isNewBiomeTheme(theme)) {
    drawNewBiomeBackground(ctx, w, h, theme, camX, time);
    return;
  }
  // Retro stepped sky bands keep the game's bright, blocky look.
  const bands =
    theme === 'meadow'
      ? ['#4A84F7', '#5C94FC', '#74A9FF', '#92C1FF', '#B7DAFF']
      : theme === 'sky'
      ? ['#3A75EC', '#518CF9', '#6CA6FF', '#8EC0FF', '#C4E4FF']
      : theme === 'forest'
      ? ['#3F8CD6', '#56A4E6', '#72B9F0', '#96CEF7', '#C3E6FF']
      : theme === 'desert'
      ? ['#4E8DF7', '#6CA6FF', '#93C4FF', '#C8DFEB', '#F9DFAA']
      : theme === 'volcano'
      ? ['#2D1C26', '#452424', '#692C21', '#953A1E', '#C44E20']
      : theme === 'night'
      ? ['#0B1026', '#141B3D', '#1E2754', '#28336B', '#344182']
      : ['#241C35', '#362747', '#4D3254', '#6B3E54', '#8F4D4A'];

  const bandH = Math.ceil(h / bands.length);
  for (let i = 0; i < bands.length; i++) {
    ctx.fillStyle = bands[i];
    ctx.fillRect(0, i * bandH, w, bandH + 1);
  }

  // Twinkling retro pixel stars in night sky
  if (theme === 'night') {
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 173 + 41) % w + w) % w;
      const sy = ((i * 89 + 19) % Math.max(80, Math.floor(h * 0.56)));
      const twinkle = 0.45 + Math.sin(time * (2.5 + (i % 4) * 0.7) + i * 1.9) * 0.45;
      ctx.fillStyle = i % 3 === 0 ? '#FFEFA8' : '#E8F2FF';
      ctx.globalAlpha = twinkle;
      const sz = i % 4 === 0 ? 4 : 3;
      ctx.fillRect(sx, sy, sz, sz);
    }
    ctx.globalAlpha = 1;
  } else {
    // Subtle retro pixel sky dither strip between top bands
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    for (let x = 0; x < w; x += 24) {
      ctx.fillRect(x, bandH - 4, 12, 4);
      ctx.fillRect(x + 12, bandH * 2 - 4, 12, 4);
    }
  }

  // Retro blocky-warm sun / full moon glow
  ctx.save();
  const sunX = w * 0.84 - (camX * 0.02) % 100;
  const sunY = h * 0.19;
  const moonR = theme === 'volcano' ? 42 : theme === 'night' ? 46 : 48;
  if (theme === 'night') {
    ctx.fillStyle = 'rgba(220, 232, 255, 0.16)';
    ctx.beginPath();
    ctx.arc(sunX, sunY, moonR + 18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle =
    theme === 'meadow' || theme === 'sky' || theme === 'forest'
      ? '#FFE76B'
      : theme === 'desert'
      ? '#FFD95A'
      : theme === 'volcano'
      ? '#FF964A'
      : theme === 'night'
      ? '#F2F5DE'
      : '#FFE0A3';
  ctx.beginPath();
  ctx.arc(sunX, sunY, moonR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  if (theme === 'night') {
    ctx.fillStyle = 'rgba(155, 168, 198, 0.45)';
    ctx.beginPath();
    ctx.arc(sunX - 14, sunY - 10, 7, 0, Math.PI * 2);
    ctx.arc(sunX + 12, sunY + 8, 9, 0, Math.PI * 2);
    ctx.arc(sunX - 4, sunY + 18, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Classic retro puffy flat-bottom clouds
  const cloudColor =
    theme === 'volcano' || theme === 'fortress'
      ? 'rgba(255, 218, 190, 0.24)'
      : theme === 'night'
      ? 'rgba(164, 182, 232, 0.22)'
      : '#FFFFFF';
  const cloudShadow =
    theme === 'volcano' || theme === 'fortress'
      ? 'rgba(255, 190, 160, 0.12)'
      : theme === 'night'
      ? 'rgba(40, 52, 98, 0.35)'
      : '#DCEBFF';
  const cloudStroke =
    theme === 'volcano' || theme === 'fortress' || theme === 'night'
      ? 'rgba(20, 18, 34, 0.48)'
      : INK;
  for (let i = 0; i < 6; i++) {
    const cx =
      (((i * 290 - camX * 0.1 + time * (5 + (i % 3) * 2)) % (w + 260)) + (w + 260)) % (w + 260) -
      130;
    const cy = 78 + (i % 3) * 52;
    const sc = 0.82 + (i % 2) * 0.24;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.fillStyle = cloudColor;
    ctx.strokeStyle = cloudStroke;
    ctx.lineWidth = 2.8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-36, 14);
    ctx.bezierCurveTo(-48, 14, -50, -6, -30, -8);
    ctx.bezierCurveTo(-24, -26, 6, -30, 16, -12);
    ctx.bezierCurveTo(36, -16, 48, 0, 38, 14);
    ctx.closePath();
    ctx.fill();
    // Subtle retro bottom shadow lip on cloud
    ctx.fillStyle = cloudShadow;
    ctx.fillRect(-32, 8, 64, 5);
    ctx.stroke();
    ctx.restore();
  }

  // Ambient floating warm embers in volcano/fortress or spooky wisps in night themes
  if (theme === 'volcano' || theme === 'fortress' || theme === 'night') {
    ctx.save();
    const isNight = theme === 'night';
    for (let i = 0; i < 14; i++) {
      const ex = (i * 137 + time * (isNight ? 14 : 18) + Math.sin(time + i) * 25) % w;
      const ey = h - (((time * ((isNight ? 18 : 28) + (i % 4) * 9) + i * 73) % (h * 0.75)) + 60);
      ctx.fillStyle = isNight
        ? i % 2 === 0
          ? '#9EEAF9'
          : '#FFE87A'
        : i % 2 === 0
        ? '#FFD15C'
        : '#FF7B2E';
      ctx.globalAlpha = 0.4 + Math.sin(time * 4 + i) * 0.25;
      ctx.beginPath();
      ctx.arc(ex, ey, 2.2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Parallax hills / dunes / volcanoes lifted clearly above the ground line
  const hillBase = h * 0.69;
  const farColor =
    theme === 'meadow' || theme === 'sky'
      ? '#6DC468'
      : theme === 'forest'
      ? '#499F57'
      : theme === 'desert'
      ? '#E5AF72'
      : theme === 'volcano'
      ? '#4A241A'
      : theme === 'night'
      ? '#1B2344'
      : '#422C31';
  const nearColor =
    theme === 'meadow' || theme === 'sky'
      ? '#4EA64B'
      : theme === 'forest'
      ? '#347A42'
      : theme === 'desert'
      ? '#D69656'
      : theme === 'volcano'
      ? '#63291A'
      : theme === 'night'
      ? '#121830'
      : '#563638';

  ctx.fillStyle = farColor;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = -48; x <= w + 96; x += 48) {
    const wx = x + camX * 0.14;
    const wave =
      theme === 'volcano'
        ? Math.abs(Math.sin(wx * 0.0042)) * 115 + Math.cos(wx * 0.011) * 18
        : Math.sin(wx * 0.0048) * 58 + Math.cos(wx * 0.009) * 24;
    ctx.lineTo(x, hillBase - 75 - wave);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Near rolling hills
  ctx.fillStyle = nearColor;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = -48; x <= w + 96; x += 48) {
    const wx = x + camX * 0.26;
    const y = hillBase - 18 - Math.sin(wx * 0.0075 + 1.2) * 32;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawTile(
  ctx: CanvasRenderingContext2D,
  tile: string,
  x: number,
  y: number,
  above: string | undefined,
  time: number,
  col: number,
  row: number,
  theme: LevelDef['theme'] = 'meadow'
) {
  if (drawStaticTileCached(ctx, tile, x, y, above, col, row, theme)) {
    return;
  }
  drawTileUncached(ctx, tile, x, y, above, time, col, row, theme);
}

function drawTileUncached(
  ctx: CanvasRenderingContext2D,
  tile: string,
  x: number,
  y: number,
  above: string | undefined,
  time: number,
  col: number,
  row: number,
  theme: LevelDef['theme'] = 'meadow'
) {
  const s = TILE_SIZE;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (tile === 'ground') {
    const isIce = theme === 'ice';
    const isOcean = theme === 'ocean';
    const isNight = theme === 'night';
    const isDesert = theme === 'desert';
    const isForest = theme === 'forest';
    const dirtBase = isIce
      ? '#6298C9'
      : isOcean
      ? '#B88C5E'
      : isNight
      ? '#2B2F4A'
      : isDesert
      ? '#C78E4E'
      : PALETTE.dirt;
    const dirtSpeck = isIce
      ? '#4576A6'
      : isOcean
      ? '#8A633C'
      : isNight
      ? '#1D2036'
      : isDesert
      ? '#9E6930'
      : PALETTE.dirtDark;
    ctx.fillStyle = dirtBase;
    ctx.fillRect(x, y, s, s);
    ctx.fillStyle = dirtSpeck;
    ctx.fillRect(x + 6, y + 26, 8, 6);
    ctx.fillRect(x + 28, y + 34, 10, 6);
    if (above === 'ground') {
      // Stacked ground tile underground renders seamlessly as earth (fixes striped ground in 1-3 & 4-1)
      ctx.fillRect(x + 18, y + 10, 12, 6);
      ctx.fillRect(x + 6, y + 6, 8, 5);
      return;
    }
    // Biome top cap (grass / snow / coral kelp / moonlit turf / woodland moss)
    ctx.fillStyle = isIce
      ? '#E8F7FF'
      : isOcean
      ? '#34B5A0'
      : isNight
      ? '#2F5266'
      : isForest
      ? '#59A64D'
      : PALETTE.grass;
    ctx.fillRect(x, y, s + 0.5, 18);
    ctx.fillStyle = isIce
      ? '#FFFFFF'
      : isOcean
      ? '#72EFDD'
      : isNight
      ? '#56869E'
      : isForest
      ? '#89D16D'
      : '#9CE077';
    ctx.fillRect(x, y + 2, s, 5);
    ctx.fillStyle = isIce
      ? '#9AD6F5'
      : isOcean
      ? '#1E8277'
      : isNight
      ? '#1E3545'
      : isForest
      ? '#3C7537'
      : '#4E823C';
    ctx.fillRect(x, y + 14, s, 4);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x, y + 1);
    ctx.lineTo(x + s, y + 1);
    ctx.moveTo(x, y + 18);
    ctx.lineTo(x + s, y + 18);
    ctx.stroke();
    return;
  }

  if (tile === 'dirt') {
    const isIce = theme === 'ice';
    const isOcean = theme === 'ocean';
    const isNight = theme === 'night';
    const isDesert = theme === 'desert';
    ctx.fillStyle = isIce
      ? '#5B8EC0'
      : isOcean
      ? '#B5885B'
      : isNight
      ? '#2B2F4A'
      : isDesert
      ? '#C78E4E'
      : PALETTE.dirt;
    ctx.fillRect(x, y, s, s);
    ctx.fillStyle = isIce
      ? '#416D99'
      : isOcean
      ? '#875F39'
      : isNight
      ? '#1D2036'
      : isDesert
      ? '#9E6930'
      : PALETTE.dirtDark;
    if ((col + row) % 2 === 0) {
      ctx.fillRect(x + 8, y + 10, 12, 6);
      ctx.fillRect(x + 28, y + 28, 10, 6);
      ctx.fillStyle = isIce
        ? '#8FC3EC'
        : isOcean
        ? '#D2A774'
        : isNight
        ? '#454B6E'
        : isDesert
        ? '#E0B173'
        : '#B58052';
      ctx.fillRect(x + 8, y + 8, 8, 3);
    } else {
      ctx.fillRect(x + 20, y + 14, 14, 6);
      ctx.fillRect(x + 6, y + 32, 8, 6);
    }
    return;
  }

  if (tile === 'sand') {
    const isOcean = theme === 'ocean';
    ctx.fillStyle = isOcean
      ? above === 'sand'
        ? '#B88F62'
        : '#E6C690'
      : above === 'sand'
      ? '#D69A59'
      : '#EDC27D';
    ctx.fillRect(x, y, s, s);
    if (above !== 'sand') {
      ctx.fillStyle = isOcean ? '#FFF1CF' : '#F9DEAA';
      ctx.fillRect(x, y + 2, s, 7);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x, y + 1);
      ctx.lineTo(x + s, y + 1);
      ctx.stroke();
    } else {
      ctx.fillStyle = isOcean ? '#916B43' : '#BA7D40';
      ctx.fillRect(x + 10, y + 18, 10, 5);
      ctx.fillRect(x + 28, y + 32, 8, 5);
    }
    return;
  }

  if (tile === 'stone' || tile === 'castle') {
    let base = tile === 'castle' ? '#6D5D66' : '#7E7268';
    let hi = tile === 'castle' ? '#9B8993' : '#A99C90';
    let lo = tile === 'castle' ? '#4F4249' : '#5E544C';
    if (theme === 'desert') {
      base = tile === 'castle' ? '#B38047' : '#B88A52';
      hi = '#E6C28A';
      lo = '#80572A';
    } else if (theme === 'volcano') {
      base = tile === 'castle' ? '#452E2E' : '#4A3533';
      hi = '#7A524B';
      lo = '#281918';
    } else if (theme === 'ice') {
      base = tile === 'castle' ? '#86C1EC' : '#6DA5D4';
      hi = '#DDF5FF';
      lo = '#4674A3';
    } else if (theme === 'ocean') {
      base = '#2C6E85';
      hi = '#62B6CB';
      lo = '#174457';
    } else if (theme === 'factory') {
      base = tile === 'castle' ? '#6F5548' : '#7A6B60';
      hi = '#C98A3C';
      lo = '#3E2E26';
    } else if (theme === 'crystal') {
      base = tile === 'castle' ? '#583482' : '#442868';
      hi = '#B87DFF';
      lo = '#281340';
    } else if (theme === 'space') {
      base = tile === 'castle' ? '#3B4670' : '#4B5680';
      hi = '#8AC7FF';
      lo = '#202644';
    }
    ctx.fillStyle = base;
    ctx.fillRect(x, y, s, s);
    // Retro bevel brick faces
    ctx.fillStyle = hi;
    ctx.fillRect(x + 3, y + 3, s * 0.44, 4);
    ctx.fillRect(x + s * 0.5, y + s * 0.52, s * 0.44, 4);
    ctx.fillStyle = lo;
    ctx.fillRect(x + 3, y + s * 0.44, s * 0.44, 4);
    ctx.fillRect(x + s * 0.5, y + s - 6, s * 0.44, 4);
    if (theme === 'factory') {
      // Clean corner rivets without connected arc lines
      ctx.fillStyle = INK;
      ctx.fillRect(x + 4, y + 4, 5, 5);
      ctx.fillRect(x + s - 9, y + 4, 5, 5);
      ctx.fillRect(x + 4, y + s - 9, 5, 5);
      ctx.fillRect(x + s - 9, y + s - 9, 5, 5);
      ctx.fillStyle = '#E5B263';
      ctx.fillRect(x + 5, y + 5, 3, 3);
      ctx.fillRect(x + s - 8, y + 5, 3, 3);
      ctx.fillRect(x + 5, y + s - 8, 3, 3);
      ctx.fillRect(x + s - 8, y + s - 8, 3, 3);
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(x + 1, y + 1, s - 2, s - 2);
    return;
  }

  if (tile === 'brick' || tile === 'crackedBrick') {
    drawWorldBrick(ctx, x, y, s, theme, tile === 'crackedBrick');
    return;
  }

  if (tile === 'crate') {
    roundRectPath(ctx, x + 2, y + 2, s - 4, s - 4, 4);
    ctx.fillStyle = '#E0A96D';
    ctx.fill();
    ctx.fillStyle = '#F5CF9A';
    ctx.fillRect(x + 4, y + 4, s - 8, 4);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 8);
    ctx.lineTo(x + s - 8, y + s - 8);
    ctx.moveTo(x + s - 8, y + 8);
    ctx.lineTo(x + 8, y + s - 8);
    ctx.stroke();
    return;
  }

  if (tile === 'citrusBlock') {
    drawWorldFruitBasket(ctx, x, y, s, col, time, theme);
    return;
  }

  if (tile === 'usedBlock') {
    drawWorldUsedBasket(ctx, x, y, s, theme);
    return;
  }

  if (tile === 'pow') {
    roundRectPath(ctx, x + 1, y + 1, s - 2, s - 2, 8);
    ctx.fillStyle = '#4B7EC9';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#FFF7D6';
    ctx.font = '700 16px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('POW', x + s / 2, y + s / 2 + 1);
    return;
  }

  if (tile === 'platform') {
    roundRectPath(ctx, x - 1, y + 2, s + 2, 16, 4);
    ctx.fillStyle = '#D2945B';
    ctx.fill();
    ctx.fillStyle = '#EBB780';
    ctx.fillRect(x, y + 4, s, 4);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x - 1, y + 2);
    ctx.lineTo(x + s + 1, y + 2);
    ctx.moveTo(x - 1, y + 18);
    ctx.lineTo(x + s + 1, y + 18);
    ctx.stroke();
  }
}

function drawMovingPlatform(ctx: CanvasRenderingContext2D, plat: MovingPlatform) {
  roundRectPath(ctx, plat.x, plat.y, plat.w, plat.h, 8);
  ctx.fillStyle = '#C9894C';
  ctx.fill();
  ctx.fillStyle = '#E8B782';
  ctx.fillRect(plat.x + 6, plat.y + 3, plat.w - 12, 4);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.stroke();
}

function drawLiquidTile(
  ctx: CanvasRenderingContext2D,
  tile: 'lava' | 'water',
  x: number,
  y: number,
  isTop: boolean,
  time: number,
  col: number,
  row: number,
  totalRows: number
) {
  const s = TILE_SIZE;
  const waveAt = (wx: number) => Math.sin(wx * 0.055 + time * 3.4) * 4.5;
  const depthT = Math.max(0, Math.min(1, (row - (totalRows - 5)) / 5));

  if (tile === 'lava') {
    if (!isTop) {
      ctx.fillStyle = depthT > 0.66 ? '#B83610' : depthT > 0.33 ? '#CE4215' : '#E2501A';
      ctx.fillRect(x - 0.5, y - 0.5, s + 1, s + 1);
      return;
    }
    ctx.fillStyle = '#FF7624';
    ctx.beginPath();
    ctx.moveTo(x - 0.5, y + s + 1);
    for (let i = 0; i <= 4; i++) {
      const px = x + (s * i) / 4;
      ctx.lineTo(px, y + 7 + waveAt(px));
    }
    ctx.lineTo(x + s + 0.5, y + s + 1);
    ctx.closePath();
    ctx.fill();

    // Soft molten crest band
    ctx.strokeStyle = '#FFD35C';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const px = x + (s * i) / 4;
      const py = y + 7 + waveAt(px);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Occasional lava bubble
    const bubblePhase = (time * 0.85 + col * 0.43) % 2.6;
    if (bubblePhase < 0.72) {
      const br = 2.5 + Math.sin(bubblePhase * Math.PI * 1.4) * 5;
      ctx.fillStyle = '#FFE491';
      ctx.beginPath();
      ctx.arc(x + 24, y + 10 - bubblePhase * 7, Math.max(1, br), 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    if (!isTop) {
      ctx.fillStyle = 'rgba(62, 148, 192, 0.82)';
      ctx.fillRect(x, y, s, s);
      return;
    }
    ctx.fillStyle = 'rgba(98, 190, 228, 0.78)';
    ctx.beginPath();
    ctx.moveTo(x - 0.5, y + s + 1);
    for (let i = 0; i <= 4; i++) {
      const px = x + (s * i) / 4;
      ctx.lineTo(px, y + 7 + waveAt(px) * 0.7);
    }
    ctx.lineTo(x + s + 0.5, y + s + 1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#E8F8FF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 4; i++) {
      const px = x + (s * i) / 4;
      const py = y + 7 + waveAt(px) * 0.7;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
}

function drawGoalArch(ctx: CanvasRenderingContext2D, level: LevelDef, time: number) {
  drawThemedGoalDoor(ctx, level, time);
}

function drawGrassTuft(ctx: CanvasRenderingContext2D, tuft: GrassTuft, time: number) {
  const sway = Math.sin(time * 3.8 + tuft.swayPhase) * 3;
  ctx.save();
  ctx.translate(tuft.x, tuft.y);

  // Subtle glow hint for citrus tufts
  const isCitrus =
    tuft.content === 'lava' ||
    tuft.content === 'pineapple' ||
    tuft.content === 'jump' ||
    tuft.content === 'shield';
  if (isCitrus) {
    ctx.fillStyle = 'rgba(255, 224, 102, 0.36)';
    ctx.beginPath();
    ctx.arc(0, -10, 18 + Math.sin(time * 5 + tuft.swayPhase) * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = isCitrus ? '#68BA54' : '#7BC25C';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.quadraticCurveTo(-18 + sway, -18, -8 + sway, -24);
  ctx.quadraticCurveTo(-2 + sway, -12, 0 + sway * 0.7, -28);
  ctx.quadraticCurveTo(4 + sway, -12, 10 + sway, -23);
  ctx.quadraticCurveTo(18 + sway, -16, 14, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tiny peek of citrus color or turnip leaves so players know to pluck!
  if (isCitrus) {
    ctx.fillStyle = CITRUS_DEFS[tuft.content as CitrusType].color;
    ctx.beginPath();
    ctx.arc(0, -6, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCitrusIcon(
  ctx: CanvasRenderingContext2D,
  kind: CitrusType,
  x: number,
  y: number,
  r: number,
  time: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.lineJoin = 'round';

  // Gentle aura sparkle
  const def = CITRUS_DEFS[kind];
  ctx.fillStyle = def.highlight;
  ctx.globalAlpha = 0.38 + Math.sin(time * 6) * 0.14;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  if (kind === 'lava') {
    // Mandarynka Lawy: plump fiery tangerine with flame crest!
    ctx.fillStyle = '#FF622E';
    ctx.beginPath();
    ctx.arc(0, 2, r * 0.96, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFB547';
    ctx.beginPath();
    ctx.ellipse(-r * 0.3, -r * 0.18, r * 0.28, r * 0.18, -0.5, 0, Math.PI * 2);
    ctx.fill();
    // Little flame leaf on top
    ctx.fillStyle = '#FFD15C';
    ctx.beginPath();
    ctx.moveTo(-4, -r * 0.72);
    ctx.quadraticCurveTo(0, -r * 1.45, 6, -r * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#58A84D';
    ctx.beginPath();
    ctx.ellipse(r * 0.48, -r * 0.78, r * 0.38, r * 0.2, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'pineapple') {
    // Cytryna Ananasowa: bright golden lemon with spiky pineapple crown!
    ctx.fillStyle = '#F8D947';
    ctx.beginPath();
    ctx.ellipse(0, 3, r * 0.95, r * 0.82, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Crosshatch hint
    ctx.strokeStyle = 'rgba(196, 128, 12, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-r * 0.45, -2);
    ctx.lineTo(r * 0.35, r * 0.55);
    ctx.moveTo(r * 0.45, -2);
    ctx.lineTo(-r * 0.35, r * 0.55);
    ctx.stroke();
    // Spiky green pineapple crown
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#4E9C45';
    ctx.beginPath();
    ctx.moveTo(-7, -r * 0.6);
    ctx.lineTo(-11, -r * 1.25);
    ctx.lineTo(-3, -r * 0.85);
    ctx.lineTo(0, -r * 1.42);
    ctx.lineTo(4, -r * 0.85);
    ctx.lineTo(11, -r * 1.22);
    ctx.lineTo(7, -r * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (kind === 'jump') {
    // Pomarańcza Skoku: winged bouncy orange!
    const flap = Math.sin(time * 12) * 0.25;
    ctx.fillStyle = '#FFF9E5';
    ctx.save();
    ctx.rotate(-0.2 + flap);
    ctx.beginPath();
    ctx.ellipse(-r * 1.05, 0, r * 0.5, r * 0.26, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.rotate(0.2 - flap);
    ctx.beginPath();
    ctx.ellipse(r * 1.05, 0, r * 0.5, r * 0.26, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#F48C25';
    ctx.beginPath();
    ctx.arc(0, 1, r * 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD08A';
    ctx.beginPath();
    ctx.arc(-r * 0.28, -r * 0.24, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Grejpfrut Tarczy: juicy rosy grapefruit slice!
    ctx.fillStyle = '#FFF4DA';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F4728C';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFF4DA';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawPickup(ctx: CanvasRenderingContext2D, item: PickupItem, time: number) {
  const bob = Math.sin(time * 5 + item.bobPhase) * 4;
  const cx = item.x + item.w / 2;
  const cy = item.y + item.h / 2 + bob;

  if (item.kind === 'lava' || item.kind === 'pineapple' || item.kind === 'jump' || item.kind === 'shield') {
    drawCitrusIcon(ctx, item.kind, cx, cy, 15, time);
    return;
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;

  if (item.kind === 'coin') {
    const squeeze = 0.72 + Math.abs(Math.sin(time * 4 + item.bobPhase)) * 0.28;
    ctx.scale(squeeze, 1);
    ctx.fillStyle = '#F7D560';
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFEFA6';
    ctx.beginPath();
    ctx.arc(-3, -3, 3.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (item.kind === 'cherry') {
    ctx.strokeStyle = '#4B8E3F';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-6, 4);
    ctx.quadraticCurveTo(-2, -14, 6, -12);
    ctx.moveTo(6, 6);
    ctx.quadraticCurveTo(8, -8, 6, -12);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#DF4B57';
    ctx.beginPath();
    ctx.arc(-6, 6, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7, 8, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (item.kind === 'heart') {
    ctx.fillStyle = '#F06A78';
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-15, -1, -13, -13, 0, -5);
    ctx.bezierCurveTo(13, -13, 15, -1, 0, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (item.kind === 'bird') {
    drawZyzio(ctx, time, { flying: false, phase: item.bobPhase, scale: 1.25 });
  } else if (item.kind === 'turnip') {
    drawTurnipShape(ctx, 0, 2, 11);
  } else if (item.kind === 'hat' && item.hatId) {
    // Soft glowing aura so players spot the funny hat drop immediately!
    const pulse = 0.35 + Math.sin(time * 7 + item.bobPhase) * 0.14;
    ctx.fillStyle = `rgba(255, 228, 94, ${pulse})`;
    ctx.beginPath();
    ctx.arc(0, 0, 19, 0, Math.PI * 2);
    ctx.fill();
    drawFunnyHat(ctx, item.hatId, 0, 8, 1.05, time);
  }
  ctx.restore();
}

function drawTurnipShape(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.fillStyle = '#62B356';
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.6);
  ctx.ellipse(-5, -r * 1.1, 4, 7, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(5, -r * 1.1, 4, 7, 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFF9EE';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#DE6B9A';
  ctx.beginPath();
  ctx.arc(0, r * 0.25, r * 0.55, 0, Math.PI);
  ctx.fill();
  ctx.restore();
}

function drawZyzio(
  ctx: CanvasRenderingContext2D,
  time: number,
  opts: { flying: boolean; phase: number; scale: number; vx?: number; vy?: number }
) {
  ctx.save();
  const { flying, phase, scale, vx = 1, vy = 0 } = opts;

  // Cached soft radial glowing halo so Zyzio pops cleanly without per-frame gradient allocations
  const pulse = 0.72 + Math.sin(time * (flying ? 12 : 6) + phase) * 0.2;
  const auraR = (flying ? 26 : 21) * scale;
  const haloGrad = flying
    ? getCachedRadialGrad(ctx, 'zyzio-fly-halo', 0, 0, 4, 0, 0, 26, [
        [0, 'rgba(114, 239, 224, 0.52)'],
        [0.55, 'rgba(255, 228, 94, 0.24)'],
        [1, 'rgba(114, 239, 224, 0)'],
      ])
    : getCachedRadialGrad(ctx, 'zyzio-wait-halo', 0, 0, 4, 0, 0, 21, [
        [0, 'rgba(255, 228, 94, 0.5)'],
        [0.6, 'rgba(114, 239, 224, 0.2)'],
        [1, 'rgba(255, 228, 94, 0)'],
      ]);
  ctx.save();
  ctx.globalAlpha *= pulse;
  ctx.translate(0, flying ? 0 : -2);
  ctx.scale(scale, scale);
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(0, 0, auraR / scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const facing = vx < -1 ? -1 : 1;
  ctx.scale(facing * scale, scale);

  if (flying) {
    const tilt = Math.max(-0.45, Math.min(0.45, Math.atan2(vy, Math.abs(vx) || 1)));
    ctx.rotate(tilt);
  } else {
    ctx.translate(0, -2 + Math.sin(time * 5 + phase) * 1.5);
  }

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const flapSpeed = flying ? 22 : 8;
  const flap = Math.sin(time * flapSpeed + phase);

  // Cute tail feathers
  ctx.save();
  ctx.translate(-11, 2);
  ctx.rotate((flying ? -0.15 : 0.08) + flap * 0.12);
  ctx.fillStyle = '#FFD166';
  ctx.beginPath();
  ctx.ellipse(-6, -3, 7, 3, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#2EC4B6';
  ctx.beginPath();
  ctx.ellipse(-7, 1, 7.5, 3, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Legs (standing when waiting, tucked gracefully in flight)
  ctx.strokeStyle = '#FB8500';
  ctx.lineWidth = 2.4;
  if (flying) {
    ctx.beginPath();
    ctx.moveTo(-4, 7);
    ctx.lineTo(-10, 10);
    ctx.moveTo(-1, 8);
    ctx.lineTo(-7, 12);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-3, 8);
    ctx.lineTo(-3, 13);
    ctx.lineTo(0, 13);
    ctx.moveTo(3, 8);
    ctx.lineTo(3, 13);
    ctx.lineTo(6, 13);
    ctx.stroke();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;

  // Plump bright turquoise body
  ctx.fillStyle = '#2EC4B6';
  ctx.beginPath();
  ctx.ellipse(-1, 1, 12.5, 9.5, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Soft cream-gold belly patch
  ctx.fillStyle = '#FFF3C4';
  ctx.beginPath();
  ctx.ellipse(2, 4.5, 8.2, 5.2, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#2EC4B6';
  ctx.beginPath();
  ctx.arc(8, -5, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bright forehead highlight
  ctx.fillStyle = '#72EFE0';
  ctx.beginPath();
  ctx.ellipse(6.5, -8.5, 4.2, 2.1, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Cheeky crest tuft (3 curved golden feathers)
  ctx.fillStyle = '#FFD166';
  ctx.beginPath();
  ctx.moveTo(5, -11.5);
  ctx.quadraticCurveTo(3, -18, 7, -16);
  ctx.quadraticCurveTo(8, -19, 10.5, -14.5);
  ctx.quadraticCurveTo(13, -17, 11.5, -11);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bright golden-orange beak (clear silhouette at gameplay scale)
  ctx.fillStyle = '#FFC300';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(13.5, -8);
  ctx.lineTo(23.5, -4);
  ctx.lineTo(13.5, -0.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.lineWidth = 1.05;
  ctx.beginPath();
  ctx.moveTo(14.2, -4.2);
  ctx.lineTo(21.2, -4.0);
  ctx.stroke();

  // Expressive eye with sparkle
  ctx.lineWidth = 1.3;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(10.5, -6.2, 2.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(11.3, -6.2, 1.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(11.9, -6.9, 0.75, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 1.9;

  // Cute rosy cheek blush
  ctx.fillStyle = 'rgba(255, 130, 155, 0.72)';
  ctx.beginPath();
  ctx.ellipse(8, -2.5, 2.3, 1.4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Animated scalloped wing (sweeps energetically in flight!)
  ctx.save();
  ctx.translate(-2, -1);
  const wingAngle = flying ? -0.35 + flap * 0.72 : -0.2 + flap * 0.18;
  ctx.rotate(wingAngle);
  ctx.fillStyle = '#5CE6D6';
  ctx.beginPath();
  ctx.moveTo(4, -2);
  ctx.quadraticCurveTo(-5, -10, -11, -3);
  ctx.quadraticCurveTo(-13, 3, -6, 5);
  ctx.quadraticCurveTo(0, 6, 4, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Wingtip accent stripe
  ctx.fillStyle = '#FFD166';
  ctx.beginPath();
  ctx.ellipse(-6, -1.5, 4.5, 1.8, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function drawProjectile(ctx: CanvasRenderingContext2D, proj: Projectile, time: number) {
  ctx.save();
  ctx.translate(proj.x, proj.y);
  if (proj.kind !== 'bird') {
    ctx.rotate(proj.spin);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;

  if (proj.kind === 'pineapple') {
    // Spiky flying pineapple projectile!
    ctx.fillStyle = '#4E9C45';
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(-7, -21);
    ctx.lineTo(-1, -13);
    ctx.lineTo(0, -23);
    ctx.lineTo(3, -13);
    ctx.lineTo(8, -20);
    ctx.lineTo(5, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F7C93A';
    ctx.beginPath();
    ctx.ellipse(0, 2, 11, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#B87B0E';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-6, -4);
    ctx.lineTo(6, 8);
    ctx.moveTo(6, -4);
    ctx.lineTo(-6, 8);
    ctx.stroke();
  } else if (proj.kind === 'turnip') {
    drawTurnipShape(ctx, 0, 0, 11);
  } else if (proj.kind === 'coconut') {
    ctx.fillStyle = '#855336';
    ctx.beginPath();
    ctx.arc(0, 0, proj.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#2C1A12';
    ctx.beginPath();
    ctx.arc(-4, -2, 2.2, 0, Math.PI * 2);
    ctx.arc(3, -3, 2.2, 0, Math.PI * 2);
    ctx.arc(0, 3, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (proj.kind === 'seed') {
    ctx.fillStyle = '#4E7D34';
    ctx.beginPath();
    ctx.ellipse(0, 0, proj.radius + 2, proj.radius - 1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (proj.kind === 'bandage') {
    ctx.fillStyle = '#E8DCC2';
    roundRectPath(ctx, -proj.radius - 4, -proj.radius, proj.radius * 2 + 8, proj.radius * 2, 6);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#A99A7B';
    ctx.beginPath();
    ctx.moveTo(-proj.radius - 1, -3);
    ctx.lineTo(proj.radius + 1, 3);
    ctx.moveTo(-proj.radius, 4);
    ctx.lineTo(proj.radius, -4);
    ctx.stroke();
  } else if (proj.kind === 'lightning') {
    ctx.strokeStyle = '#FFF1A8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-2, -proj.radius - 4);
    ctx.lineTo(3, -3);
    ctx.lineTo(-2, -1);
    ctx.lineTo(4, proj.radius + 5);
    ctx.stroke();
    ctx.strokeStyle = '#8BD7F0';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (proj.kind === 'bird') {
    drawZyzio(ctx, time, {
      flying: true,
      phase: proj.id * 0.7,
      scale: 1.42,
      vx: proj.vx,
      vy: proj.vy,
    });
  } else if (drawNewProjectile(ctx, proj)) {
    // Drawn by biome projectile module
  } else {
    ctx.fillStyle = '#FF6B26';
    ctx.beginPath();
    ctx.arc(0, 0, proj.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawEnemy(ctx: CanvasRenderingContext2D, enemy: Enemy, time: number) {
  ctx.save();
  const cx = enemy.x + enemy.w / 2;
  const cy = enemy.y + enemy.h;
  ctx.translate(cx, cy);

  if (enemy.state === 'ko') {
    ctx.rotate(Math.sin(enemy.timer * 14) * 0.5 + 3.14);
    ctx.globalAlpha = Math.max(0.2, 1 - enemy.timer * 1.4);
  } else if (enemy.state === 'windup') {
    const shake = Math.sin(time * 40) * 2.5;
    ctx.translate(shake, 0);
    ctx.scale(1.12, 0.88);
  }

  ctx.scale(enemy.facing, 1);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.lineJoin = 'round';
  const flash = enemy.hitFlash > 0;
  const hop = Math.abs(Math.sin(enemy.walkDist * 0.08)) * 4;

  if (drawNewEnemy(ctx, enemy, time, flash)) {
    ctx.restore();
    return;
  }

  if (enemy.kind === 'burbaczek') {
    // Retro horror Frankenstein / stitched Zombie walker
    const step = Math.sin(enemy.walkDist * 0.14) * 5;
    const armBob = Math.sin(enemy.walkDist * 0.12) * 2;
    // Heavy boots
    ctx.fillStyle = '#252029';
    ctx.beginPath();
    ctx.ellipse(-6 + step, -4, 7.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(7 - step, -4, 7.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Tattered dark coat body
    ctx.fillStyle = flash ? '#FFF' : '#3E3347';
    ctx.beginPath();
    ctx.moveTo(-14, -22 - hop);
    ctx.lineTo(14, -22 - hop);
    ctx.lineTo(15, -7 - hop);
    ctx.lineTo(8, -11 - hop);
    ctx.lineTo(1, -6 - hop);
    ctx.lineTo(-6, -11 - hop);
    ctx.lineTo(-15, -7 - hop);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Outstretched zombie arm
    ctx.fillStyle = flash ? '#FFF' : '#7FA37A';
    roundRectPath(ctx, 8, -21 - hop + armBob, 14, 6.5, 3);
    ctx.fill();
    ctx.stroke();
    // Square retro zombie head
    ctx.fillStyle = flash ? '#FFF' : '#7FA37A';
    roundRectPath(ctx, -14, -40 - hop, 28, 22, 5);
    ctx.fill();
    ctx.stroke();
    // Dark jagged hair cap
    ctx.fillStyle = '#222624';
    ctx.beginPath();
    ctx.moveTo(-14, -33 - hop);
    ctx.lineTo(-14, -41 - hop);
    ctx.lineTo(14, -41 - hop);
    ctx.lineTo(14, -33 - hop);
    ctx.lineTo(8, -36 - hop);
    ctx.lineTo(2, -32 - hop);
    ctx.lineTo(-5, -36 - hop);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Silver neck bolt
    ctx.fillStyle = '#C9D6DF';
    roundRectPath(ctx, -19, -27 - hop, 6, 5, 1.5);
    ctx.fill();
    ctx.stroke();
    // Stitched scar on forehead
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-7, -33 - hop);
    ctx.lineTo(2, -31 - hop);
    ctx.moveTo(-4, -35 - hop);
    ctx.lineTo(-5, -29 - hop);
    ctx.moveTo(-1, -34 - hop);
    ctx.lineTo(-2, -29 - hop);
    ctx.stroke();
    // Glowing eerie yellow eye
    ctx.fillStyle = '#FFE76B';
    ctx.beginPath();
    ctx.arc(6, -27 - hop, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#1B0E14';
    ctx.beginPath();
    ctx.arc(7, -27 - hop, 1.5, 0, Math.PI * 2);
    ctx.fill();
    // Angry stitched grin
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -21 - hop);
    ctx.lineTo(11, -21 - hop);
    ctx.stroke();
  } else if (enemy.kind === 'hopper') {
    // Retro horror bouncing Cursed Skull with glowing red eye sockets!
    const bob = hop * 0.8;
    // Lower jaw with teeth
    ctx.fillStyle = flash ? '#FFF' : '#D8CEBA';
    roundRectPath(ctx, -10, -14 - bob, 20, 11, 3);
    ctx.fill();
    ctx.stroke();
    // Teeth dividers
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -14 - bob);
    ctx.lineTo(-4, -3 - bob);
    ctx.moveTo(2, -14 - bob);
    ctx.lineTo(2, -3 - bob);
    ctx.moveTo(7, -14 - bob);
    ctx.lineTo(7, -3 - bob);
    ctx.stroke();
    // Cranium dome
    ctx.lineWidth = 2.8;
    ctx.fillStyle = flash ? '#FFF' : '#F4ECDC';
    ctx.beginPath();
    ctx.ellipse(0, -23 - bob, 17, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Subtle retro bone crack
    ctx.strokeStyle = '#6E6254';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -35 - bob);
    ctx.lineTo(-3, -30 - bob);
    ctx.lineTo(-7, -27 - bob);
    ctx.stroke();
    // Hollow dark eye sockets
    ctx.fillStyle = '#1B0E14';
    ctx.beginPath();
    ctx.ellipse(-2, -23 - bob, 4.4, 5.2, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(9, -23 - bob, 4.4, 5.2, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Glowing crimson pinpoints inside sockets
    ctx.fillStyle = '#FF3B30';
    ctx.beginPath();
    ctx.arc(-1, -23 - bob, 2.0, 0, Math.PI * 2);
    ctx.arc(10, -23 - bob, 2.0, 0, Math.PI * 2);
    ctx.fill();
    // Triangle nasal hole
    ctx.fillStyle = '#1B0E14';
    ctx.beginPath();
    ctx.moveTo(4, -19 - bob);
    ctx.lineTo(1.5, -14.5 - bob);
    ctx.lineTo(6.5, -14.5 - bob);
    ctx.closePath();
    ctx.fill();
  } else if (enemy.kind === 'spitter') {
    // Retro horror Crypt Mummy spitting cursed orbs!
    const sway = Math.sin(time * 5) * 1.5;
    // Trailing loose bandage behind
    ctx.fillStyle = flash ? '#FFF' : '#D4C7AD';
    ctx.beginPath();
    ctx.moveTo(-14, -28);
    ctx.lineTo(-24, -24 + sway * 2);
    ctx.lineTo(-21, -18 + sway * 2);
    ctx.lineTo(-14, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Main wrapped body
    ctx.fillStyle = flash ? '#FFF' : '#E3D8C0';
    roundRectPath(ctx, -16, -39, 32, 37, 10);
    ctx.fill();
    ctx.stroke();
    // Diagonal bandage wrap lines
    ctx.strokeStyle = '#8F8066';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-15, -12);
    ctx.lineTo(15, -16);
    ctx.moveTo(-15, -20);
    ctx.lineTo(15, -24);
    ctx.moveTo(-15, -34);
    ctx.lineTo(15, -36);
    ctx.stroke();
    // Dark recessed eye slit
    ctx.fillStyle = '#1B0E14';
    roundRectPath(ctx, -4, -32, 19, 8, 3);
    ctx.fill();
    // Glowing eerie lime-green eyes
    ctx.fillStyle = enemy.state === 'windup' ? '#FF3B30' : '#9CE077';
    ctx.beginPath();
    ctx.arc(3, -28, 2.7, 0, Math.PI * 2);
    ctx.arc(11, -28, 2.7, 0, Math.PI * 2);
    ctx.fill();
    // Open dark cursed mouth / firing snout
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.fillStyle = enemy.state === 'windup' ? '#FFD15C' : '#3C2F3D';
    roundRectPath(ctx, 11, -22, 11, 9, 4);
    ctx.fill();
    ctx.stroke();
  } else if (enemy.kind === 'swooper') {
    // Retro horror Vampire Bat with scalloped wings & white fangs!
    const flap = Math.sin(time * 14) * 9;
    // Back/far wing
    ctx.fillStyle = flash ? '#FFF' : '#372647';
    ctx.beginPath();
    ctx.moveTo(-2, -20);
    ctx.lineTo(-26, -32 - flap);
    ctx.lineTo(-20, -18 - flap * 0.4);
    ctx.lineTo(-14, -22 - flap * 0.3);
    ctx.lineTo(-8, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Pointed bat ears
    ctx.fillStyle = flash ? '#FFF' : '#563D6E';
    ctx.beginPath();
    ctx.moveTo(-8, -28);
    ctx.lineTo(-11, -40);
    ctx.lineTo(-1, -30);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, -28);
    ctx.lineTo(8, -40);
    ctx.lineTo(11, -28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Fuzzy dark bat body
    ctx.fillStyle = flash ? '#FFF' : '#563D6E';
    ctx.beginPath();
    ctx.ellipse(0, -19, 14, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Front wing membrane
    ctx.fillStyle = flash ? '#FFF' : '#2E1E3B';
    ctx.beginPath();
    ctx.moveTo(-2, -17);
    ctx.lineTo(-20, -8 + flap * 0.7);
    ctx.lineTo(-12, -14 + flap * 0.35);
    ctx.lineTo(-5, -9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Glowing crimson vampire eyes
    ctx.fillStyle = '#FF3B30';
    ctx.beginPath();
    ctx.arc(3, -21, 2.8, 0, Math.PI * 2);
    ctx.arc(10, -21, 2.8, 0, Math.PI * 2);
    ctx.fill();
    // Sharp white vampire fangs
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.moveTo(2, -14);
    ctx.lineTo(4.5, -8.5);
    ctx.lineTo(6.5, -14);
    ctx.moveTo(7.5, -14);
    ctx.lineTo(10, -8.5);
    ctx.lineTo(11.5, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (enemy.kind === 'lavaFrog') {
    // Retro horror Cursed Jack-o'-Lantern Pumpkin!
    const flicker = Math.sin(time * 16) * 0.15 + 0.85;
    // Twisted dark stem
    ctx.fillStyle = '#3B542E';
    ctx.beginPath();
    ctx.moveTo(-3, -31);
    ctx.lineTo(-2, -41);
    ctx.lineTo(5, -39);
    ctx.lineTo(3, -31);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Ribbed pumpkin body
    ctx.fillStyle = flash ? '#FFF' : '#E05B1E';
    ctx.beginPath();
    ctx.ellipse(-7, -17, 13, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(7, -17, 13, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#F27427';
    ctx.beginPath();
    ctx.ellipse(0, -17, 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Glowing carved triangular eyes
    ctx.fillStyle = `rgba(255, 224, 92, ${flicker})`;
    ctx.beginPath();
    ctx.moveTo(-9, -20);
    ctx.lineTo(-4, -27);
    ctx.lineTo(0, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, -20);
    ctx.lineTo(7, -27);
    ctx.lineTo(12, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Carved jagged evil grin
    ctx.beginPath();
    ctx.moveTo(-10, -12);
    ctx.lineTo(-6, -8);
    ctx.lineTo(-2, -11);
    ctx.lineTo(2, -8);
    ctx.lineTo(6, -11);
    ctx.lineTo(10, -8);
    ctx.lineTo(12, -13);
    ctx.lineTo(6, -14);
    ctx.lineTo(0, -13);
    ctx.lineTo(-6, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (enemy.kind === 'ghost') {
    // Retro horror Floating Ghost (Duch) with spectral glow & wavy tattered tail!
    const float = Math.sin(time * 4.5 + enemy.id) * 4;
    const wave = Math.sin(time * 7 + enemy.id) * 3;
    ctx.save();
    ctx.globalAlpha = 0.26;
    ctx.fillStyle = '#7CE8FF';
    ctx.beginPath();
    ctx.arc(0, -19 + float, 23, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // Spectral stubby arms
    ctx.fillStyle = flash ? '#FFF' : '#DDF2FF';
    ctx.beginPath();
    ctx.ellipse(15, -18 + float, 7, 4.5, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Wavy sheet body
    ctx.fillStyle = flash ? '#FFF' : '#EFF8FF';
    ctx.beginPath();
    ctx.arc(0, -23 + float, 15, Math.PI, 0, false);
    ctx.lineTo(15, -4 + float + wave * 0.4);
    ctx.lineTo(8, -10 + float - wave * 0.5);
    ctx.lineTo(1, -3 + float + wave * 0.6);
    ctx.lineTo(-7, -10 + float - wave * 0.4);
    ctx.lineTo(-15, -4 + float + wave * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Soft blue bottom shading
    ctx.fillStyle = '#B8DAF2';
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.ellipse(0, -11 + float, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    // Hollow dark haunting eyes + glowing cyan pupils
    ctx.fillStyle = '#191D32';
    ctx.beginPath();
    ctx.ellipse(1, -24 + float, 3.6, 4.8, 0, 0, Math.PI * 2);
    ctx.ellipse(10, -24 + float, 3.2, 4.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7CE8FF';
    ctx.beginPath();
    ctx.arc(2.2, -24 + float, 1.3, 0, Math.PI * 2);
    ctx.arc(10.8, -24 + float, 1.2, 0, Math.PI * 2);
    ctx.fill();
    // Spooky O-shaped wailing mouth
    ctx.fillStyle = '#191D32';
    ctx.beginPath();
    ctx.ellipse(5.5, -15 + float, 3.8, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (enemy.kind === 'crow') {
    // Retro horror Scary Crow (Straszny Kruk) with moonlit sheen, jagged wings, red eyes & amber hooked beak!
    const flap = Math.sin(time * 16 + enemy.id) * 11;
    // Subtle moonlit silhouette rim so the dark raven pops clearly against night skies
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = '#9EB4F0';
    ctx.beginPath();
    ctx.ellipse(0, -19, 26, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // Splayed tail feathers
    ctx.fillStyle = flash ? '#FFF' : '#2C2545';
    ctx.beginPath();
    ctx.moveTo(-12, -16);
    ctx.lineTo(-27, -20);
    ctx.lineTo(-21, -14);
    ctx.lineTo(-26, -8);
    ctx.lineTo(-10, -10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Back wing sweeping high
    ctx.fillStyle = flash ? '#FFF' : '#453B6B';
    ctx.beginPath();
    ctx.moveTo(-2, -22);
    ctx.lineTo(-18, -40 - flap * 0.6);
    ctx.lineTo(-8, -32 - flap * 0.35);
    ctx.lineTo(2, -37 - flap * 0.5);
    ctx.lineTo(6, -21);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Sleek dark slate-violet raven body
    ctx.fillStyle = flash ? '#FFF' : '#31294E';
    ctx.beginPath();
    ctx.ellipse(0, -17, 15, 11, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Spiky raven head + crest feathers
    ctx.fillStyle = flash ? '#FFF' : '#413766';
    ctx.beginPath();
    ctx.arc(9, -25, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#2C2545';
    ctx.beginPath();
    ctx.moveTo(4, -33);
    ctx.lineTo(0, -40);
    ctx.lineTo(7, -34);
    ctx.lineTo(9, -41);
    ctx.lineTo(12, -33);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Front jagged wing with moonlit feather edge
    ctx.fillStyle = flash ? '#FFF' : '#241E3B';
    ctx.beginPath();
    ctx.moveTo(1, -18);
    ctx.lineTo(-16, -6 + flap * 0.75);
    ctx.lineTo(-8, -11 + flap * 0.4);
    ctx.lineTo(-2, -5 + flap * 0.5);
    ctx.lineTo(4, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Sharp hooked yellow-amber beak
    ctx.fillStyle = '#FFBE3B';
    ctx.beginPath();
    ctx.moveTo(16, -27);
    ctx.lineTo(28, -23);
    ctx.lineTo(24, -18);
    ctx.lineTo(16, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Fierce glowing red eye + furrowed brow
    ctx.fillStyle = '#FF3B30';
    ctx.beginPath();
    ctx.arc(12.5, -26, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(9.5, -30);
    ctx.lineTo(16, -27.5);
    ctx.stroke();
  } else if (enemy.kind === 'werewolf') {
    const snarl = enemy.state === 'windup' ? 2 : 0;
    ctx.fillStyle = flash ? '#FFF' : '#66506B';
    ctx.beginPath();
    ctx.ellipse(-1, -17, 15, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, -28);
    ctx.lineTo(-16, -43);
    ctx.lineTo(-5, -34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(4, -31);
    ctx.lineTo(12, -44);
    ctx.lineTo(14, -29);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#D9C6B0';
    ctx.beginPath();
    ctx.ellipse(7, -18, 11, 8, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF4D45';
    ctx.beginPath();
    ctx.arc(1, -28, 2.4, 0, Math.PI * 2);
    ctx.arc(11, -27, 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#382331';
    ctx.beginPath();
    ctx.ellipse(15, -20, 2.5, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7E9';
    ctx.beginPath();
    ctx.moveTo(4, -14);
    ctx.lineTo(6, -8 + snarl);
    ctx.lineTo(8, -14);
    ctx.moveTo(11, -14);
    ctx.lineTo(13, -8 + snarl);
    ctx.lineTo(15, -14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#443344';
    ctx.fillRect(-10, -5, 8, 5);
    ctx.fillRect(4, -5, 8, 5);
  } else if (enemy.kind === 'hauntedDoll') {
    const sway = Math.sin(time * 5 + enemy.id) * 2;
    ctx.fillStyle = flash ? '#FFF' : '#67455A';
    ctx.beginPath();
    ctx.moveTo(-17, -4);
    ctx.lineTo(-11, -28);
    ctx.lineTo(10, -28);
    ctx.lineTo(17, -4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#EBD8BE';
    ctx.beginPath();
    ctx.arc(0, -31 + sway, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#B44B56';
    ctx.beginPath();
    ctx.moveTo(-9, -38 + sway);
    ctx.quadraticCurveTo(0, -49 + sway, 10, -38 + sway);
    ctx.lineTo(7, -35 + sway);
    ctx.lineTo(-7, -35 + sway);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3A2635';
    ctx.beginPath();
    ctx.arc(-4, -31 + sway, 2.2, 0, Math.PI * 2);
    ctx.arc(4, -31 + sway, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9F4851';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -22 + sway);
    ctx.lineTo(4, -22 + sway);
    ctx.stroke();
    ctx.fillStyle = '#D8C6AE';
    ctx.beginPath();
    ctx.arc(-14, -13, 3, 0, Math.PI * 2);
    ctx.arc(14, -13, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (enemy.kind === 'facelessShadow') {
    const drift = Math.sin(time * 4 + enemy.id) * 3;
    ctx.save();
    ctx.globalAlpha = 0.82;
    ctx.fillStyle = flash ? '#FFF' : '#28223F';
    ctx.beginPath();
    ctx.moveTo(-15, -6 + drift);
    ctx.quadraticCurveTo(-23, -29 + drift, -9, -39 + drift);
    ctx.quadraticCurveTo(0, -48 + drift, 10, -39 + drift);
    ctx.quadraticCurveTo(23, -27 + drift, 16, -6 + drift);
    ctx.lineTo(8, -12 + drift);
    ctx.lineTo(1, -4 + drift);
    ctx.lineTo(-6, -12 + drift);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#8B84B2';
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.ellipse(0, -29 + drift, 8, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  } else if (enemy.kind === 'boss') {
    drawBossSprite(ctx, enemy, time, flash);
  }

  ctx.restore();
}

function drawBossSprite(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  flash: boolean
) {
  const id = enemy.bossId ?? 'vampire';
  const windup = enemy.state === 'windup';
  const bob = Math.sin(time * 3.8) * 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Soft ground contact shadow beneath every boss
  ctx.save();
  ctx.fillStyle = 'rgba(20, 16, 30, 0.28)';
  ctx.beginPath();
  ctx.ellipse(0, -1, 34 - bob * 0.4, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const makeGrad = (x0: number, y0: number, x1: number, y1: number, stops: Array<[number, string]>) => {
    const q = (v: number) => Math.round(v / 2) * 2;
    const rx0 = q(x0);
    const ry0 = q(y0);
    const rx1 = q(x1);
    const ry1 = q(y1);
    let stopKey = '';
    for (let i = 0; i < stops.length; i++) stopKey += stops[i][1];
    const key = `boss|${id}|${rx0},${ry0},${rx1},${ry1}|${stopKey}`;
    return getCachedLinearGrad(ctx, key, rx0, ry0, rx1, ry1, stops);
  };

  if (id === 'patchwork') {
    // 1. Zszywaniec — hulking stitched Frankenstein brute with bolts & mismatched patches
    const stomp = Math.sin(time * 5) * 2.5;
    const armSwing = Math.sin(time * 5) * 0.16;

    // Chunky iron boots
    ctx.fillStyle = flash ? '#FFF' : '#3C363B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    roundRectPath(ctx, -26, -15, 22, 14, 5);
    ctx.fill(); ctx.stroke();
    roundRectPath(ctx, 4, -15, 22, 14, 5);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6C646B';
    ctx.fillRect(-23, -12, 16, 4);
    ctx.fillRect(7, -12, 16, 4);

    // Left arm (olive patch) & Right arm (ochre patch)
    ctx.save();
    ctx.translate(-29, -46 + stomp);
    ctx.rotate(armSwing + (windup ? -0.6 : 0.2));
    ctx.fillStyle = flash ? '#FFF' : '#5E7C6B';
    roundRectPath(ctx, -12, 0, 16, 30, 7);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#D9CBB0';
    ctx.beginPath(); ctx.arc(-4, 30, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.translate(29, -46 + stomp);
    ctx.rotate(-armSwing + (windup ? -0.9 : -0.25));
    ctx.fillStyle = flash ? '#FFF' : '#9B6F4B';
    roundRectPath(ctx, -4, 0, 16, 30, 7);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#C9B499';
    ctx.beginPath(); ctx.arc(4, 30, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Broad quilted barrel torso
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(-28, -58 + stomp, 28, -12 + stomp, [
          [0, '#4E6560'],
          [0.5, '#60766E'],
          [1, '#3E4F4C'],
        ]);
    roundRectPath(ctx, -28, -56 + stomp, 56, 44, 14);
    ctx.fill(); ctx.stroke();

    // Stitched cloth patches
    if (!flash) {
      ctx.fillStyle = '#A86452';
      roundRectPath(ctx, -22, -48 + stomp, 17, 17, 4);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#C99B4E';
      roundRectPath(ctx, 5, -36 + stomp, 17, 18, 4);
      ctx.fill(); ctx.stroke();
      // Diagonal X stitches on torso
      ctx.strokeStyle = '#E8DEC8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, -50 + stomp); ctx.lineTo(2, -44 + stomp);
      ctx.moveTo(2, -50 + stomp); ctx.lineTo(-4, -44 + stomp);
      ctx.moveTo(-1, -30 + stomp); ctx.lineTo(5, -24 + stomp);
      ctx.moveTo(5, -30 + stomp); ctx.lineTo(-1, -24 + stomp);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
    }

    // Iron neck bolts
    ctx.fillStyle = '#A6B1BA';
    ctx.fillRect(-35, -67 + stomp, 12, 8); ctx.strokeRect(-35, -67 + stomp, 12, 8);
    ctx.fillRect(23, -67 + stomp, 12, 8); ctx.strokeRect(23, -67 + stomp, 12, 8);
    ctx.beginPath(); ctx.arc(-36, -63 + stomp, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(36, -63 + stomp, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Square stitched head
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -90 + stomp, 0, -52 + stomp, [
          [0, '#D8E0C0'],
          [0.55, '#B7C79E'],
          [1, '#8CA076'],
        ]);
    roundRectPath(ctx, -24, -89 + stomp, 48, 36, 10);
    ctx.fill(); ctx.stroke();

    // Flat stitched dark hair cap
    ctx.fillStyle = '#2B242B';
    ctx.beginPath();
    ctx.moveTo(-25, -77 + stomp);
    ctx.lineTo(-22, -91 + stomp);
    ctx.lineTo(22, -91 + stomp);
    ctx.lineTo(25, -77 + stomp);
    ctx.lineTo(14, -82 + stomp);
    ctx.lineTo(3, -76 + stomp);
    ctx.lineTo(-8, -82 + stomp);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Forehead scar stitch
    ctx.strokeStyle = '#3B2828';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, -73 + stomp); ctx.lineTo(11, -76 + stomp);
    for (let sx = -9; sx <= 9; sx += 6) {
      ctx.moveTo(sx, -77 + stomp); ctx.lineTo(sx, -72 + stomp);
    }
    ctx.stroke();

    // Asymmetrical eyes (one button, one glowing amber!)
    ctx.fillStyle = '#FFAE2B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(-9, -68 + stomp, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(-8, -68 + stomp, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4B3A40';
    ctx.beginPath(); ctx.arc(10, -68 + stomp, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#F7E7C6'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(7, -71 + stomp); ctx.lineTo(13, -65 + stomp);
    ctx.moveTo(13, -71 + stomp); ctx.lineTo(7, -65 + stomp);
    ctx.stroke();

    // Stitched grimace mouth
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-10, -58 + stomp); ctx.lineTo(12, -60 + stomp); ctx.stroke();
    for (let mx = -6; mx <= 8; mx += 5) {
      ctx.beginPath(); ctx.moveTo(mx, -62 + stomp); ctx.lineTo(mx, -56 + stomp); ctx.stroke();
    }

    if (windup) {
      ctx.fillStyle = 'rgba(255, 190, 60, 0.45)';
      ctx.beginPath(); ctx.arc(-36, -63 + stomp, 13 + Math.sin(time * 32) * 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(36, -63 + stomp, 13 + Math.sin(time * 32) * 3, 0, Math.PI * 2); ctx.fill();
    }
  } else if (id === 'pharaoh') {
    // 2. Faraon Bandażnik — floating golden & lapis Egyptian mummy monarch
    const fl = Math.sin(time * 3.1) * 4.5;
    const bandWave = Math.sin(time * 5.2) * 6;

    // Trailing mummy bandage ribbons behind body
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    ctx.fillStyle = flash ? '#FFF' : '#E3D4B0';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 16, -24 + fl);
      ctx.quadraticCurveTo(side * (34 + bandWave * 0.5), -14 + fl, side * (38 - bandWave * 0.4), -2 + fl * 0.4);
      ctx.lineTo(side * (28 - bandWave * 0.4), 0 + fl * 0.3);
      ctx.quadraticCurveTo(side * 24, -14 + fl, side * 12, -18 + fl);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // Tapered floating sarcophagus wrap torso
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -64 + fl, 0, -6 + fl, [
          [0, '#EFE2C1'],
          [0.5, '#D9C396'],
          [1, '#B39B6F'],
        ]);
    ctx.beginPath();
    ctx.moveTo(-25, -56 + fl);
    ctx.lineTo(25, -56 + fl);
    ctx.lineTo(19, -12 + fl);
    ctx.lineTo(0, -3 + fl);
    ctx.lineTo(-19, -12 + fl);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Crisscross bandage stripes
    if (!flash) {
      ctx.strokeStyle = '#9E855B';
      ctx.lineWidth = 2.2;
      for (const yy of [-42, -33, -24, -16]) {
        ctx.beginPath();
        ctx.moveTo(-22 + Math.abs(yy + 40) * 0.15, yy + fl);
        ctx.lineTo(22 - Math.abs(yy + 40) * 0.15, yy - 4 + fl);
        ctx.stroke();
      }
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
    }

    // Ornate golden & turquoise pectoral collar
    ctx.fillStyle = flash ? '#FFF' : '#F4BE3B';
    ctx.beginPath();
    ctx.moveTo(-27, -55 + fl);
    ctx.quadraticCurveTo(0, -34 + fl, 27, -55 + fl);
    ctx.lineTo(22, -62 + fl);
    ctx.lineTo(-22, -62 + fl);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    if (!flash) {
      ctx.strokeStyle = '#1D5E96'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-20, -52 + fl); ctx.quadraticCurveTo(0, -39 + fl, 20, -52 + fl); ctx.stroke();
      ctx.strokeStyle = '#38D2C8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-14, -55 + fl); ctx.quadraticCurveTo(0, -45 + fl, 14, -55 + fl); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 3;
    }

    // Wide striped Nemes royal headdress
    ctx.fillStyle = flash ? '#FFF' : '#1E4C8A';
    ctx.beginPath();
    ctx.moveTo(-36, -54 + fl);
    ctx.lineTo(-30, -82 + fl);
    ctx.lineTo(-14, -92 + fl);
    ctx.lineTo(14, -92 + fl);
    ctx.lineTo(30, -82 + fl);
    ctx.lineTo(36, -54 + fl);
    ctx.lineTo(20, -52 + fl);
    ctx.lineTo(18, -68 + fl);
    ctx.lineTo(-18, -68 + fl);
    ctx.lineTo(-20, -52 + fl);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Gold stripes across Nemes
    if (!flash) {
      ctx.strokeStyle = '#F7C948';
      ctx.lineWidth = 3.5;
      for (const sx of [-28, -22, 22, 28]) {
        ctx.beginPath(); ctx.moveTo(sx * 0.72, -88 + fl); ctx.lineTo(sx, -56 + fl); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(-20, -84 + fl); ctx.lineTo(20, -84 + fl); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 3;
    }

    // Golden cobra uraeus crest on crown
    ctx.fillStyle = '#FFD34D';
    ctx.beginPath();
    ctx.ellipse(0, -96 + fl, 6, 8, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E84248';
    ctx.beginPath(); ctx.arc(0, -96 + fl, 2.5, 0, Math.PI * 2); ctx.fill();

    // Dark mysterious face mask + glowing cyan pharaoh eyes
    ctx.fillStyle = flash ? '#FFF' : '#212B3D';
    roundRectPath(ctx, -17, -79 + fl, 34, 24, 9);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = windup ? '#FFF39C' : '#4CF2EA';
    ctx.beginPath();
    ctx.moveTo(-13, -68 + fl); ctx.lineTo(-4, -71 + fl); ctx.lineTo(-3, -65 + fl); ctx.closePath();
    ctx.moveTo(13, -68 + fl); ctx.lineTo(4, -71 + fl); ctx.lineTo(3, -65 + fl); ctx.closePath();
    ctx.fill();

    // Braided golden royal beard
    ctx.fillStyle = '#F4BE3B';
    roundRectPath(ctx, -5, -56 + fl, 10, 15, 3);
    ctx.fill(); ctx.stroke();

    // Floating golden Ankh staff on right side
    ctx.save();
    ctx.translate(34, -44 + fl);
    ctx.rotate(windup ? -0.35 : 0.12 + Math.sin(time * 3) * 0.08);
    ctx.strokeStyle = INK; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 26); ctx.stroke();
    ctx.strokeStyle = '#FFD24C'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 26); ctx.stroke();
    ctx.fillStyle = windup ? '#4CF2EA' : '#FFD24C';
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(0, -21, 7, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    if (windup) {
      ctx.strokeStyle = '#4CF2EA';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, -52 + fl, 40 + Math.sin(time * 28) * 4, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (id === 'pumpkin') {
    // 3. Dyniowy Demon — towering blazing Jack-o'-lantern scarecrow demon
    const flicker = Math.sin(time * 18) * 2.5;
    const sway = Math.sin(time * 3.4) * 3;

    // Tattered dark scarecrow cloak body
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -48, 0, -2, [
          [0, '#44264F'],
          [0.6, '#2D1736'],
          [1, '#1B0E24'],
        ]);
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, -40);
    ctx.lineTo(26, -40);
    ctx.lineTo(34, -6);
    ctx.lineTo(18, -14);
    ctx.lineTo(7, -3);
    ctx.lineTo(-4, -14);
    ctx.lineTo(-18, -3);
    ctx.lineTo(-34, -10);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Glowing green vine ruff collar
    ctx.fillStyle = flash ? '#FFF' : '#437A3A';
    ctx.beginPath();
    ctx.moveTo(-28, -40);
    ctx.lineTo(-18, -30);
    ctx.lineTo(-6, -38);
    ctx.lineTo(4, -29);
    ctx.lineTo(16, -38);
    ctx.lineTo(28, -30);
    ctx.lineTo(22, -46);
    ctx.lineTo(-22, -46);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Gnarled wooden branch claw arms
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * 24, -36);
      ctx.rotate(side * (windup ? -0.55 : 0.28 + Math.sin(time * 4 + side) * 0.14));
      ctx.fillStyle = flash ? '#FFF' : '#5E3D28';
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(side * 18, -14);
      ctx.lineTo(side * 26, -24);
      ctx.lineTo(side * 21, -10);
      ctx.lineTo(side * 28, -6);
      ctx.lineTo(side * 17, 2);
      ctx.lineTo(0, 6);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (windup) {
        ctx.fillStyle = 'rgba(255, 130, 30, 0.55)';
        ctx.beginPath(); ctx.arc(side * 25, -15, 11 + flicker, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFE97A';
        ctx.beginPath(); ctx.arc(side * 25, -15, 5.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Thick twisted vine stem & curled leaf tendril
    ctx.fillStyle = flash ? '#FFF' : '#3C6932';
    ctx.beginPath();
    ctx.moveTo(-8, -82 + sway * 0.4);
    ctx.quadraticCurveTo(-4, -104, 14, -99);
    ctx.lineTo(9, -86);
    ctx.quadraticCurveTo(4, -84, 8, -78 + sway * 0.4);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Ribbed gradient Jack-o'-lantern head (5 rich carved lobes)
    const headY = -62 + sway * 0.5;
    const pGrad = makeGrad(0, headY - 26, 0, headY + 26, [
      [0, '#FF9E36'],
      [0.45, '#F06A1E'],
      [1, '#B33B10'],
    ]);
    ctx.fillStyle = flash ? '#FFF' : pGrad;
    ctx.beginPath(); ctx.ellipse(-18, headY, 17, 23, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(18, headY, 17, 23, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-9, headY, 16, 25, -0.04, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(9, headY, 16, 25, 0.04, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, headY, 14, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Blazing glowing triangular eyes, nose, and jagged grin
    ctx.fillStyle = windup ? '#FFFFFF' : '#FFE46B';
    ctx.beginPath();
    ctx.moveTo(-19, headY - 3); ctx.lineTo(-9, headY - 16 + flicker * 0.5); ctx.lineTo(-4, headY - 2); ctx.closePath();
    ctx.moveTo(4, headY - 2); ctx.lineTo(10, headY - 16 - flicker * 0.5); ctx.lineTo(19, headY - 3); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-3, headY + 3); ctx.lineTo(0, headY - 4); ctx.lineTo(3, headY + 3); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFE46B';
    ctx.beginPath();
    ctx.moveTo(-19, headY + 7);
    ctx.lineTo(-11, headY + 13);
    ctx.lineTo(-6, headY + 7);
    ctx.lineTo(0, headY + 13);
    ctx.lineTo(6, headY + 7);
    ctx.lineTo(11, headY + 13);
    ctx.lineTo(19, headY + 7);
    ctx.lineTo(15, headY + 19);
    ctx.lineTo(-15, headY + 19);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (id === 'gargoyle') {
    // 4. Gargulec Burzowy — monumental winged granite storm-titan with electric runes
    const flap = Math.sin(time * 8.5) * 9;
    const hover = Math.sin(time * 4.2) * 3.5;

    // Massive articulated scalloped stone bat-wings
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    for (const side of [-1, 1]) {
      ctx.fillStyle = flash
        ? '#FFF'
        : makeGrad(side * 10, -56 + hover, side * 52, -26 + hover, [
            [0, '#5A6D7E'],
            [0.6, '#404E5C'],
            [1, '#2D3742'],
          ]);
      ctx.beginPath();
      ctx.moveTo(side * 12, -52 + hover);
      ctx.lineTo(side * 46, -86 - flap + hover);
      ctx.lineTo(side * 54, -56 - flap * 0.6 + hover);
      ctx.quadraticCurveTo(side * 40, -52 - flap * 0.3 + hover, side * 42, -32 + hover);
      ctx.quadraticCurveTo(side * 28, -36 + hover, side * 26, -24 + hover);
      ctx.quadraticCurveTo(side * 18, -30 + hover, side * 12, -26 + hover);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // Clawed gargoyle feet
    ctx.fillStyle = flash ? '#FFF' : '#536270';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 6, -12 + hover * 0.4);
      ctx.lineTo(side * 22, -12 + hover * 0.4);
      ctx.lineTo(side * 26, -2);
      ctx.lineTo(side * 14, -4);
      ctx.lineTo(side * 12, -1);
      ctx.lineTo(side * 5, -5);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // Muscular chiselled granite torso
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -64 + hover, 0, -12 + hover, [
          [0, '#96A6B5'],
          [0.5, '#728291'],
          [1, '#4C5A68'],
        ]);
    ctx.beginPath();
    ctx.moveTo(-27, -56 + hover);
    ctx.lineTo(27, -56 + hover);
    ctx.lineTo(19, -14 + hover);
    ctx.lineTo(-19, -14 + hover);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Glowing electric storm cracks across chest
    if (!flash) {
      ctx.strokeStyle = windup ? '#FFF' : '#66E3FF';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-5, -48 + hover); ctx.lineTo(3, -38 + hover);
      ctx.lineTo(-4, -30 + hover); ctx.lineTo(4, -21 + hover);
      ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 3;
    }

    // Horned gargoyle head
    ctx.fillStyle = flash ? '#FFF' : '#8596A6';
    ctx.beginPath();
    ctx.ellipse(0, -64 + hover, 19, 17, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Curved ram/demon stone horns
    ctx.fillStyle = flash ? '#FFF' : '#4E5D6B';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 11, -76 + hover);
      ctx.quadraticCurveTo(side * 26, -95 + hover, side * 19, -99 + hover);
      ctx.quadraticCurveTo(side * 16, -86 + hover, side * 4, -78 + hover);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // Fierce electric eyes & fanged jaw
    ctx.fillStyle = '#9BF6FF';
    ctx.beginPath();
    ctx.moveTo(-13, -66 + hover); ctx.lineTo(-3, -64 + hover); ctx.lineTo(-6, -70 + hover); ctx.closePath();
    ctx.moveTo(13, -66 + hover); ctx.lineTo(3, -64 + hover); ctx.lineTo(6, -70 + hover); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3B4854';
    roundRectPath(ctx, -10, -58 + hover, 20, 8, 3);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E8F7FF';
    ctx.beginPath();
    ctx.moveTo(-7, -58 + hover); ctx.lineTo(-5, -52 + hover); ctx.lineTo(-3, -58 + hover);
    ctx.moveTo(3, -58 + hover); ctx.lineTo(5, -52 + hover); ctx.lineTo(7, -58 + hover);
    ctx.fill();

    if (windup) {
      ctx.strokeStyle = '#9BF6FF'; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-22, -96 + hover); ctx.lineTo(-10, -84 + hover); ctx.lineTo(0, -102 + hover);
      ctx.lineTo(10, -84 + hover); ctx.lineTo(22, -96 + hover);
      ctx.stroke();
    }
  } else if (id === 'frostKing') {
    // 6. Mroźny Król — majestic glacier-armored ice monarch with icicle scepter & flowing beard
    const breath = Math.sin(time * 3.2) * 3;

    // Fur-trimmed royal glacial cape
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -68 + breath, 0, -4, [
          [0, '#1B4B7A'],
          [0.6, '#14385C'],
          [1, '#0E243B'],
        ]);
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-30, -56 + breath);
    ctx.lineTo(30, -56 + breath);
    ctx.lineTo(36, -6);
    ctx.lineTo(-36, -6);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Faceted glacier armor torso
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(-20, -60 + breath, 20, -16 + breath, [
          [0, '#9CEEFF'],
          [0.5, '#4DBCE8'],
          [1, '#2B83B8'],
        ]);
    ctx.beginPath();
    ctx.moveTo(-24, -56 + breath);
    ctx.lineTo(24, -56 + breath);
    ctx.lineTo(17, -14 + breath);
    ctx.lineTo(0, -8 + breath);
    ctx.lineTo(-17, -14 + breath);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Ice-crystal spiked shoulder pauldrons
    for (const side of [-1, 1]) {
      ctx.fillStyle = flash ? '#FFF' : '#BFF6FF';
      ctx.beginPath();
      ctx.moveTo(side * 18, -56 + breath);
      ctx.lineTo(side * 38, -68 + breath);
      ctx.lineTo(side * 33, -48 + breath);
      ctx.lineTo(side * 22, -44 + breath);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // Fluffy white ermine collar trim
    ctx.fillStyle = '#F2FCFF';
    roundRectPath(ctx, -26, -60 + breath, 52, 10, 5);
    ctx.fill(); ctx.stroke();

    // Frost-blue monarch face + long flowing icicle beard
    ctx.fillStyle = flash ? '#FFF' : '#D9F6FF';
    ctx.beginPath(); ctx.ellipse(0, -70 + breath, 16, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-14, -64 + breath);
    ctx.lineTo(-10, -40 + breath);
    ctx.lineTo(-4, -47 + breath);
    ctx.lineTo(0, -34 + breath);
    ctx.lineTo(4, -47 + breath);
    ctx.lineTo(10, -40 + breath);
    ctx.lineTo(14, -64 + breath);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Piercing glowing ice-blue eyes & stern white brows
    ctx.fillStyle = windup ? '#FFF' : '#00D9FF';
    ctx.beginPath();
    ctx.arc(-6, -71 + breath, 3.6, 0, Math.PI * 2);
    ctx.arc(6, -71 + breath, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-12, -77 + breath); ctx.lineTo(-2, -74 + breath);
    ctx.moveTo(12, -77 + breath); ctx.lineTo(2, -74 + breath);
    ctx.stroke();

    // Towering sapphire crystalline crown
    ctx.fillStyle = flash ? '#FFF' : '#4EE8FF';
    ctx.strokeStyle = INK; ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-17, -81 + breath);
    ctx.lineTo(-20, -98 + breath);
    ctx.lineTo(-9, -89 + breath);
    ctx.lineTo(0, -108 + breath);
    ctx.lineTo(9, -89 + breath);
    ctx.lineTo(20, -98 + breath);
    ctx.lineTo(17, -81 + breath);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#E8FFFF';
    ctx.beginPath(); ctx.moveTo(0, -104 + breath); ctx.lineTo(4, -89 + breath); ctx.lineTo(-4, -89 + breath); ctx.closePath(); ctx.fill();

    // Gleaming Icicle Scepter
    ctx.save();
    ctx.translate(-34, -36 + breath);
    ctx.rotate(windup ? -0.45 : -0.1 + Math.sin(time * 3) * 0.05);
    ctx.strokeStyle = INK; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, 30); ctx.stroke();
    ctx.strokeStyle = '#8FE8FF'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, 30); ctx.stroke();
    ctx.fillStyle = windup ? '#FFFFFF' : '#63F2FF';
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -48); ctx.lineTo(9, -28); ctx.lineTo(0, -20); ctx.lineTo(-9, -28);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  } else if (id === 'kraken') {
    // 7. Kraken Głębin — colossal abyssal octopus emperor with 6 waving tentacles & pirate crown
    const pulse = Math.sin(time * 4.2) * 3;
    ctx.strokeStyle = INK; ctx.lineWidth = 3;

    // 6 undulating curved tentacles with pale suction cups
    const tentacleAngles = [-34, -22, -10, 10, 22, 34];
    for (let ti = 0; ti < tentacleAngles.length; ti++) {
      const tx = tentacleAngles[ti];
      const wave = Math.sin(time * 5.2 + ti * 1.1) * 7;
      const dir = tx < 0 ? -1 : 1;
      ctx.fillStyle = flash ? '#FFF' : ti % 2 === 0 ? '#1F6C7A' : '#324E78';
      ctx.beginPath();
      ctx.moveTo(tx - 7, -34 + pulse * 0.5);
      ctx.quadraticCurveTo(tx + dir * 16 + wave, -18, tx + dir * 12 + wave * 0.6, -2);
      ctx.quadraticCurveTo(tx + dir * 2 + wave * 0.4, 2, tx - dir * 2 + wave * 0.4, -7);
      ctx.quadraticCurveTo(tx + 4 + wave * 0.5, -18, tx + 7, -34 + pulse * 0.5);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (!flash) {
        ctx.fillStyle = '#B8F2E6';
        ctx.beginPath(); ctx.arc(tx + dir * 6 + wave * 0.5, -13, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(tx + dir * 9 + wave * 0.5, -7, 2.0, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Sweeping back head fins
    ctx.fillStyle = flash ? '#FFF' : '#2C8C8C';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 16, -68 + pulse);
      ctx.quadraticCurveTo(side * 44, -84 + pulse, side * 38, -50 + pulse);
      ctx.quadraticCurveTo(side * 28, -54 + pulse, side * 20, -48 + pulse);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // Bulbous deep-teal-to-magenta spotted mantle dome
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -90 + pulse, 0, -28 + pulse, [
          [0, '#4E3C8C'],
          [0.45, '#2A728A'],
          [1, '#1A4E5E'],
        ]);
    ctx.beginPath();
    ctx.ellipse(0, -56 + pulse, 28, 30, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Glowing bioluminescent spots
    if (!flash) {
      ctx.fillStyle = '#6CF2D5';
      ctx.beginPath(); ctx.arc(-14, -68 + pulse, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(14, -71 + pulse, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-4, -77 + pulse, 2.8, 0, Math.PI * 2); ctx.fill();
    }

    // Fierce glowing golden kraken eyes with vertical slit pupils
    ctx.fillStyle = '#FFE45E';
    ctx.beginPath();
    ctx.ellipse(-11, -46 + pulse, 7, 5.5, 0.25, 0, Math.PI * 2);
    ctx.ellipse(11, -46 + pulse, 7, 5.5, -0.25, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(-10, -46 + pulse, 2, 4.5, 0, 0, Math.PI * 2);
    ctx.ellipse(10, -46 + pulse, 2, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Jaunty sunken gold pirate crown perched on dome
    ctx.save();
    ctx.translate(4, -84 + pulse);
    ctx.rotate(0.16);
    ctx.fillStyle = '#F7C93A';
    ctx.beginPath();
    ctx.moveTo(-13, 2); ctx.lineTo(-15, -14); ctx.lineTo(-5, -6); ctx.lineTo(0, -18);
    ctx.lineTo(5, -6); ctx.lineTo(15, -14); ctx.lineTo(13, 2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    if (windup) {
      ctx.fillStyle = 'rgba(20, 12, 40, 0.65)';
      ctx.beginPath(); ctx.arc(28, -32, 13 + Math.sin(time * 30) * 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6CF2D5';
      ctx.beginPath(); ctx.arc(28, -32, 5, 0, Math.PI * 2); ctx.fill();
    }
  } else if (id === 'megaBot') {
    // 8. Mega-Mechanik — heavy brass & steel steampunk mech with spinning gears & plasma coil
    const chug = Math.sin(time * 9) * 1.8;
    const gearRot = time * 2.5;
    ctx.strokeStyle = INK; ctx.lineWidth = 3;

    // Twin copper exhaust smokestacks + steam puff
    for (const side of [-1, 1]) {
      ctx.fillStyle = '#B87333';
      roundRectPath(ctx, side * 20 - 5, -94 + chug, 10, 24, 3);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(235, 242, 248, 0.72)';
      const puffY = ((time * 30 + (side > 0 ? 15 : 0)) % 24);
      ctx.beginPath(); ctx.arc(side * 20 + side * 4, -96 - puffY, 5 + puffY * 0.18, 0, Math.PI * 2); ctx.fill();
    }

    // Spinning brass shoulder gears behind torso
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * 32, -52 + chug);
      ctx.rotate(gearRot * side);
      ctx.fillStyle = flash ? '#FFF' : '#D99E3A';
      for (let t = 0; t < 6; t++) {
        ctx.rotate(Math.PI / 3);
        ctx.fillRect(-4, -14, 8, 6);
        ctx.strokeRect(-4, -14, 8, 6);
      }
      ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Heavy caterpillar tank treads / legs
    ctx.fillStyle = flash ? '#FFF' : '#3E4752';
    roundRectPath(ctx, -30, -18, 60, 16, 8);
    ctx.fill(); ctx.stroke();
    for (const wx of [-19, -6, 6, 19]) {
      ctx.fillStyle = '#8C99A8';
      ctx.beginPath(); ctx.arc(wx, -10, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Riveted brushed steel chassis
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(-28, -68 + chug, 28, -16 + chug, [
          [0, '#8A98A6'],
          [0.5, '#647280'],
          [1, '#434E59'],
        ]);
    roundRectPath(ctx, -28, -66 + chug, 56, 49, 10);
    ctx.fill(); ctx.stroke();

    // Central plasma coil chest reactor
    ctx.fillStyle = windup ? '#FFFFFF' : '#39F28B';
    ctx.beginPath(); ctx.arc(0, -34 + chug, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#1B5E38'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, -34 + chug, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;

    // Domed copper helmet & scanning emerald glass visor
    ctx.fillStyle = flash ? '#FFF' : '#C98A42';
    roundRectPath(ctx, -21, -84 + chug, 42, 22, 10);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#122126';
    roundRectPath(ctx, -17, -77 + chug, 34, 11, 5);
    ctx.fill(); ctx.stroke();
    const scanX = Math.sin(time * 4.5) * 9;
    ctx.fillStyle = windup ? '#FF5252' : '#4DFF9A';
    ctx.beginPath(); ctx.arc(scanX, -71.5 + chug, 4.2, 0, Math.PI * 2); ctx.fill();

    // Piston claw arms
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(side * 28, -42 + chug);
      ctx.fillStyle = flash ? '#FFF' : '#768494';
      ctx.fillRect(side > 0 ? 0 : -14, -4, 14, 8);
      ctx.strokeRect(side > 0 ? 0 : -14, -4, 14, 8);
      ctx.fillStyle = '#D99E3A';
      ctx.beginPath(); ctx.arc(side * 16, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    if (windup) {
      ctx.fillStyle = 'rgba(77, 255, 154, 0.42)';
      ctx.beginPath(); ctx.arc(0, -34 + chug, 20 + Math.sin(time * 36) * 4, 0, Math.PI * 2); ctx.fill();
    }
  } else if (id === 'crystalQueen') {
    // 9. Królowa Pryzmatów — ethereal floating amethyst-and-cyan diamond sovereign
    const fl = Math.sin(time * 3.0) * 5;
    const rot = time * 1.4;
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6;

    // Rotating crystalline prism wing halo behind her
    ctx.save();
    ctx.translate(0, -52 + fl);
    ctx.rotate(rot);
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.fillStyle = flash ? '#FFF' : i % 2 === 0 ? '#7EF7FF' : '#F28CFF';
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(8, -32);
      ctx.lineTo(0, -48);
      ctx.lineTo(-8, -32);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Faceted prismatic flowing diamond gown
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(-24, -64 + fl, 24, -4 + fl, [
          [0, '#FF8AE2'],
          [0.45, '#9F6BFF'],
          [1, '#4CE8FF'],
        ]);
    ctx.beginPath();
    ctx.moveTo(-18, -56 + fl);
    ctx.lineTo(18, -56 + fl);
    ctx.lineTo(29, -12 + fl);
    ctx.lineTo(11, -22 + fl);
    ctx.lineTo(0, -2 + fl);
    ctx.lineTo(-11, -22 + fl);
    ctx.lineTo(-29, -12 + fl);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Inner crystal facet lines for rich 3D refraction look
    if (!flash) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -56 + fl); ctx.lineTo(0, -6 + fl);
      ctx.moveTo(-12, -46 + fl); ctx.lineTo(0, -28 + fl); ctx.lineTo(12, -46 + fl);
      ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    }

    // Diamond-framed head & luminous starburst eyes
    ctx.fillStyle = flash ? '#FFF' : '#F5E6FF';
    ctx.beginPath(); ctx.ellipse(0, -67 + fl, 15, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = windup ? '#FFFFFF' : '#B829FF';
    ctx.beginPath(); ctx.ellipse(-6, -68 + fl, 3.8, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(6, -68 + fl, 3.8, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(-6, -70 + fl, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(6, -70 + fl, 1.8, 0, Math.PI * 2); ctx.fill();

    // Hovering diamond shard crown
    const crownY = -88 + fl + Math.sin(time * 4.8) * 2.5;
    ctx.fillStyle = flash ? '#FFF' : '#9CF7FF';
    ctx.beginPath();
    ctx.moveTo(0, crownY - 18); ctx.lineTo(9, crownY); ctx.lineTo(0, crownY + 8); ctx.lineTo(-9, crownY);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FF7CEB';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 16, crownY - 10); ctx.lineTo(side * 22, crownY + 2);
      ctx.lineTo(side * 14, crownY + 8); ctx.lineTo(side * 10, crownY);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    if (windup) {
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, -52 + fl, 44 + Math.sin(time * 32) * 3, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (id === 'starLord') {
    // 10. Gwiezdny Imperator — sleek obsidian-and-gold cosmic emperor with nebula cape & laser visor
    const hover = Math.sin(time * 3.6) * 4;
    ctx.strokeStyle = INK; ctx.lineWidth = 3;

    // Flowing cosmic starfield cape
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -68 + hover, 0, -2, [
          [0, '#1B1A4A'],
          [0.5, '#331C63'],
          [1, '#0F0D2E'],
        ]);
    ctx.beginPath();
    ctx.moveTo(-28, -58 + hover);
    ctx.lineTo(28, -58 + hover);
    ctx.lineTo(42, -6 + hover * 0.3);
    ctx.lineTo(18, -16 + hover * 0.3);
    ctx.lineTo(0, -3 + hover * 0.3);
    ctx.lineTo(-18, -16 + hover * 0.3);
    ctx.lineTo(-42, -6 + hover * 0.3);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    if (!flash) {
      ctx.fillStyle = '#FFEFA8';
      ctx.beginPath(); ctx.arc(-22, -24 + hover, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(20, -34 + hover, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(10, -18 + hover, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-10, -40 + hover, 1.8, 0, Math.PI * 2); ctx.fill();
    }

    // Floating orbital shoulder rings
    ctx.strokeStyle = '#FFD352'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(-29, -54 + hover, 12, 6, -0.45, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(29, -54 + hover, 12, 6, 0.45, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;

    // Sleek armored obsidian-and-gold chestplate
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -64 + hover, 0, -12 + hover, [
          [0, '#363C6B'],
          [0.5, '#1D203D'],
          [1, '#101226'],
        ]);
    ctx.beginPath();
    ctx.moveTo(-24, -56 + hover);
    ctx.lineTo(24, -56 + hover);
    ctx.lineTo(15, -14 + hover);
    ctx.lineTo(0, -8 + hover);
    ctx.lineTo(-15, -14 + hover);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Supernova gold star core on chest
    ctx.fillStyle = windup ? '#FFFFFF' : '#FF4CD2';
    ctx.beginPath(); ctx.arc(0, -36 + hover, 9 + (windup ? 3 : 0), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6CF2FF';
    ctx.beginPath(); ctx.arc(0, -36 + hover, 4.5, 0, Math.PI * 2); ctx.fill();

    // Cosmic horned helmet & glowing laser visor
    ctx.fillStyle = flash ? '#FFF' : '#262A52';
    ctx.beginPath(); ctx.ellipse(0, -70 + hover, 18, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Dramatic golden swept energy horns
    ctx.fillStyle = '#FFD352';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 12, -81 + hover);
      ctx.quadraticCurveTo(side * 30, -104 + hover, side * 18, -109 + hover);
      ctx.quadraticCurveTo(side * 15, -90 + hover, side * 4, -84 + hover);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    // Glowing gradient visor slit
    ctx.fillStyle = windup ? '#FFFFFF' : '#5EF7FF';
    roundRectPath(ctx, -15, -73 + hover, 30, 8, 4);
    ctx.fill(); ctx.stroke();

    // Twin laser gauntlet blades
    for (const side of [-1, 1]) {
      ctx.fillStyle = '#FFD352';
      ctx.fillRect(side * 24 - 4, -40 + hover, 8, 18);
      ctx.strokeRect(side * 24 - 4, -40 + hover, 8, 18);
      ctx.fillStyle = '#FF52C8';
      ctx.beginPath();
      ctx.moveTo(side * 24, -22 + hover);
      ctx.lineTo(side * 36, -10 + hover);
      ctx.lineTo(side * 22, -12 + hover);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    if (windup) {
      ctx.fillStyle = 'rgba(255, 76, 210, 0.35)';
      ctx.beginPath(); ctx.arc(0, -36 + hover, 28 + Math.sin(time * 36) * 5, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    // 5. Hrabia Wampir — aristocratic obsidian & crimson Dracula lord with bats
    const breath = Math.sin(time * 3.8) * 3;
    ctx.strokeStyle = INK; ctx.lineWidth = 3;

    // Tiny orbiting bat silhouettes behind cape
    for (let bi = 0; bi < 2; bi++) {
      const ang = time * 2.8 + bi * Math.PI;
      const bx = Math.cos(ang) * 40;
      const by = -70 + Math.sin(ang) * 14 + breath;
      ctx.fillStyle = '#1D1029';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx - 9, by - 5);
      ctx.lineTo(bx - 5, by + 3);
      ctx.lineTo(bx, by + 1);
      ctx.lineTo(bx + 5, by + 3);
      ctx.lineTo(bx + 9, by - 5);
      ctx.closePath();
      ctx.fill();
    }

    // Sweeping Dracula high-collar cloak
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -84 + breath, 0, -4, [
          [0, '#361D45'],
          [0.6, '#21102B'],
          [1, '#12081A'],
        ]);
    ctx.beginPath();
    ctx.moveTo(-40, -68 + breath);
    ctx.lineTo(-24, -86 + breath);
    ctx.lineTo(24, -86 + breath);
    ctx.lineTo(40, -68 + breath);
    ctx.lineTo(36, -6);
    ctx.lineTo(18, -16);
    ctx.lineTo(0, -4);
    ctx.lineTo(-18, -16);
    ctx.lineTo(-36, -6);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Velvet crimson inner lining
    ctx.fillStyle = flash
      ? '#FFF'
      : makeGrad(0, -66 + breath, 0, -14, [
          [0, '#D12A3E'],
          [1, '#7D1221'],
        ]);
    ctx.beginPath();
    ctx.moveTo(-24, -66 + breath);
    ctx.lineTo(24, -66 + breath);
    ctx.lineTo(22, -14);
    ctx.lineTo(-22, -14);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Gold cloak brooch with blood ruby
    ctx.fillStyle = '#F7C93A';
    ctx.beginPath(); ctx.arc(0, -44 + breath, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FF2B4A';
    ctx.beginPath(); ctx.arc(0, -44 + breath, 3.8, 0, Math.PI * 2); ctx.fill();

    // Pale chiselled vampire head & widow's peak
    ctx.fillStyle = flash ? '#FFF' : '#EDE4F2';
    ctx.beginPath(); ctx.ellipse(0, -62 + breath, 19, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1B1124';
    ctx.beginPath();
    ctx.moveTo(-19, -62 + breath);
    ctx.lineTo(-17, -79 + breath);
    ctx.lineTo(17, -79 + breath);
    ctx.lineTo(19, -62 + breath);
    ctx.lineTo(10, -71 + breath);
    ctx.lineTo(0, -61 + breath);
    ctx.lineTo(-10, -71 + breath);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Ruby-inlaid gold gothic crown
    ctx.fillStyle = '#F7C93A';
    ctx.beginPath();
    ctx.moveTo(-15, -78 + breath); ctx.lineTo(-12, -96 + breath); ctx.lineTo(-4, -85 + breath);
    ctx.lineTo(0, -100 + breath); ctx.lineTo(4, -85 + breath); ctx.lineTo(12, -96 + breath);
    ctx.lineTo(15, -78 + breath);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Glowing crimson eyes + snarling fangs
    ctx.fillStyle = '#FF3040';
    ctx.beginPath();
    ctx.arc(-7, -60 + breath, 4.2, 0, Math.PI * 2);
    ctx.arc(7, -60 + breath, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = windup ? '#FFD15C' : '#2E111B';
    roundRectPath(ctx, -10, -52 + breath, 20, 8, 3);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.moveTo(-7, -52 + breath); ctx.lineTo(-4.5, -45 + breath); ctx.lineTo(-2, -52 + breath);
    ctx.moveTo(2, -52 + breath); ctx.lineTo(4.5, -45 + breath); ctx.lineTo(7, -52 + breath);
    ctx.fill();

    if (windup) {
      ctx.fillStyle = 'rgba(255, 48, 64, 0.45)';
      ctx.beginPath(); ctx.arc(28, -42 + breath, 14 + Math.sin(time * 34) * 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFE28A';
      ctx.beginPath(); ctx.arc(28, -42 + breath, 6, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function drawCompanionAnimal(
  ctx: CanvasRenderingContext2D,
  skin: (typeof SKINS)[SkinId],
  options: { hurt: boolean; flashColor: string | null; walk: number; time: number; shieldActive: boolean },
) {
  const fill = options.hurt ? '#FFF3E6' : options.flashColor ?? skin.fur;
  const dark = options.flashColor ?? skin.furDark;
  const cream = '#FFF8E8';
  const blush = '#F09A9E';
  const step = Math.sin(options.walk) * 3.4;
  const bob = Math.abs(Math.cos(options.walk)) * 2.0;
  const blink = !options.hurt && Math.sin(options.time * 1.65) > 0.965;
  const breathe = Math.sin(options.time * 3.2) * 0.6;
  const bodyY = -20 - bob - breathe * 0.5;
  const headY = -31 - bob - breathe;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (skin.species === 'frenchBulldog') {
    const legDark = options.hurt ? '#F3E5D8' : options.flashColor ?? '#6D757E';
    const wag = Math.sin(options.time * 9.5 + options.walk) * 2.8;

    // Stubby wagging French bulldog tail
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(-20, bodyY + 1 + wag * 0.35, 5.2, 4.2, -0.45 + wag * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Far legs (shaded slightly darker for depth)
    for (const lx of [-10 - step * 0.55, 5 + step * 0.55]) {
      ctx.fillStyle = legDark;
      roundRectPath(ctx, lx, -15, 8.5, 13.5, 3.8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = cream;
      roundRectPath(ctx, lx + 0.5, -7, 8, 6.2, 3);
      ctx.fill();
      ctx.stroke();
    }

    // Compact muscular Frenchie body
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(-1, bodyY, 20.5, 13.2, -0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtle back brindle patch / dorsal shading
    ctx.fillStyle = 'rgba(63, 72, 81, 0.24)';
    ctx.beginPath();
    ctx.ellipse(-5, bodyY - 5, 11, 5.5, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Cream chest & belly blaze
    ctx.fillStyle = cream;
    ctx.beginPath();
    ctx.ellipse(2, bodyY + 6.5, 14, 6.5, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Front legs with toe dividers
    for (const lx of [-13.5 + step * 0.65, 3.5 - step * 0.65]) {
      ctx.fillStyle = fill;
      roundRectPath(ctx, lx, -14.5, 9.2, 13.5, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = cream;
      roundRectPath(ctx, lx, -7.2, 9.4, 6.8, 3.2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(lx + 4.2, -4.6);
      ctx.lineTo(lx + 4.2, -0.8);
      ctx.moveTo(lx + 6.8, -4.2);
      ctx.lineTo(lx + 6.8, -0.9);
      ctx.stroke();
      ctx.lineWidth = 2.8;
    }

    // Cute mint collar + tiny gold tag
    ctx.fillStyle = skin.accent;
    ctx.beginPath();
    ctx.moveTo(-2, bodyY - 1);
    ctx.quadraticCurveTo(9, bodyY + 7, 17, bodyY + 1);
    ctx.lineTo(17, bodyY + 6.5);
    ctx.quadraticCurveTo(9, bodyY + 12, -2, bodyY + 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F7D560';
    ctx.beginPath();
    ctx.arc(14.5, bodyY + 9, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ear twitch animation
    const twitch = Math.sin(options.time * 2.7) > 0.9 ? 0.08 : 0;

    // Back bat ear (behind head)
    ctx.save();
    ctx.translate(18, headY - 8);
    ctx.rotate(0.14 - twitch);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-6, 4);
    ctx.quadraticCurveTo(-2, -22, 8, -16);
    ctx.quadraticCurveTo(12, -6, 6, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#EBB0B7';
    ctx.beginPath();
    ctx.moveTo(-2, 1);
    ctx.quadraticCurveTo(0, -14, 6, -11);
    ctx.quadraticCurveTo(8, -5, 4, 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Broad French bulldog head (properly matching gray fur!)
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(8.5, headY, 15.8, 13.5, 0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Subtle soft highlight on crown
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.ellipse(6, headY - 7.5, 7, 3.4, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Front bat ear (left-top)
    ctx.save();
    ctx.translate(1, headY - 9);
    ctx.rotate(-0.18 + twitch);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-7, 5);
    ctx.quadraticCurveTo(-8, -21, 5, -16);
    ctx.quadraticCurveTo(10, -7, 7, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#EBB0B7';
    ctx.beginPath();
    ctx.moveTo(-3.5, 2);
    ctx.quadraticCurveTo(-3.5, -13, 3.5, -10.5);
    ctx.quadraticCurveTo(6.5, -5, 3.5, 2.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Classic Frenchie forehead wrinkles
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(11.5, headY - 4.5, 5.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.moveTo(9, headY - 7);
    ctx.quadraticCurveTo(12, headY - 9, 15.5, headY - 7);
    ctx.stroke();

    // Charcoal velvety muzzle mask
    ctx.fillStyle = dark;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(17.5, headY + 4.5, 10, 7.6, 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Soft muzzle cheek highlight + cute peeking pink tongue
    ctx.fillStyle = '#F28B99';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(20.5, headY + 10, 2.9, 3.1, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rosy cheek blush
    ctx.fillStyle = 'rgba(240, 154, 158, 0.42)';
    ctx.beginPath();
    ctx.ellipse(4.5, headY + 4.5, 3.5, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eyes with sparkle catchlights and blink
    if (blink) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(9.5, headY - 1.5, 2.8, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(19.5, headY - 0.8, 2.5, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else {
      for (const eye of [
        { x: 9.5, y: headY - 2, r: 3.1 },
        { x: 19.5, y: headY - 1.4, r: 2.8 },
      ]) {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(eye.x, eye.y, eye.r + 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(eye.x + 0.4, eye.y + 0.2, eye.r - 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(eye.x - 0.5, eye.y - 0.9, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Glossy button nose
    ctx.fillStyle = '#1E1B1D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(22.2, headY + 2.2, 3.6, 2.7, 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.ellipse(21.2, headY + 1.2, 1.1, 0.7, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Cute Frenchie smiling jowls
    ctx.strokeStyle = '#1E1B1D';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(22.2, headY + 4.8);
    ctx.lineTo(22, headY + 7.2);
    ctx.moveTo(14.5, headY + 7.4);
    ctx.quadraticCurveTo(18.5, headY + 9.6, 22, headY + 7.2);
    ctx.quadraticCurveTo(24.5, headY + 8.8, 25.5, headY + 6.8);
    ctx.stroke();
  } else {
    // Leon: rich orange tabby cat with animated striped tail, M markings, whiskers & bell collar
    const legDark = options.hurt ? '#F3DFC8' : options.flashColor ?? '#D86F1F';
    const tailSwish = Math.sin(options.time * 4.2 + options.walk * 0.4) * 4.2;
    const tailBaseY = bodyY + 1;
    const tailCtrl1X = -32;
    const tailCtrl1Y = bodyY - 4 + tailSwish * 0.25;
    const tailCtrl2X = -31 + tailSwish * 0.6;
    const tailCtrl2Y = bodyY - 24;
    const tailTipX = -20 + tailSwish;
    const tailTipY = bodyY - 22 + Math.abs(tailSwish) * 0.2;

    // Animated curled tabby tail (outline, ginger fill, dark stripes, cream tip)
    ctx.lineWidth = 11.2;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(-15.5, tailBaseY);
    ctx.bezierCurveTo(tailCtrl1X, tailCtrl1Y, tailCtrl2X, tailCtrl2Y, tailTipX, tailTipY);
    ctx.stroke();

    ctx.lineWidth = 6.4;
    ctx.strokeStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-15.5, tailBaseY);
    ctx.bezierCurveTo(tailCtrl1X, tailCtrl1Y, tailCtrl2X, tailCtrl2Y, tailTipX, tailTipY);
    ctx.stroke();

    // Stripes near base/mid of tail + soft cream tip tracking the curve
    ctx.strokeStyle = dark;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-22.5, tailBaseY - 3);
    ctx.lineTo(-20.5, tailBaseY - 6.5);
    ctx.moveTo(-26.8, tailBaseY - 10 + tailSwish * 0.15);
    ctx.lineTo(-24, tailBaseY - 12.5 + tailSwish * 0.15);
    ctx.stroke();

    ctx.fillStyle = cream;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(tailTipX, tailTipY, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Far legs (shaded deeper and tucked slightly back for a clean silhouette)
    for (const lx of [-8.5 - step * 0.65, 8 + step * 0.65]) {
      ctx.fillStyle = legDark;
      ctx.lineWidth = 2.3;
      roundRectPath(ctx, lx, -13.5, 6.8, 12.2, 3.2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = cream;
      roundRectPath(ctx, lx, -6.2, 7.2, 5.5, 2.7);
      ctx.fill();
      ctx.stroke();
    }

    // Plump tabby cat body
    ctx.fillStyle = fill;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(-2, bodyY, 19.5, 12.5, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Warm cream belly patch
    ctx.fillStyle = cream;
    ctx.beginPath();
    ctx.ellipse(0, bodyY + 6.5, 13.5, 5.6, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Back tabby stripes
    ctx.fillStyle = dark;
    for (const sx of [-11.5, -4, 3]) {
      ctx.beginPath();
      ctx.ellipse(sx, bodyY - 7.5, 2.3, 5.6, sx < 0 ? 0.18 : -0.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Front legs with tiny stripes & cream mittens
    for (const lx of [-15 + step * 0.75, 1.5 - step * 0.75]) {
      ctx.fillStyle = fill;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      roundRectPath(ctx, lx, -14.2, 7.8, 13.5, 3.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = dark;
      ctx.fillRect(lx + 1.2, -11.4, 5.4, 2.1);
      ctx.fillStyle = cream;
      roundRectPath(ctx, lx - 0.1, -6.4, 8.1, 5.9, 2.8);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(lx + 3.6, -4.3);
      ctx.lineTo(lx + 3.6, -0.9);
      ctx.moveTo(lx + 5.7, -3.9);
      ctx.lineTo(lx + 5.7, -1);
      ctx.stroke();
    }

    // Red collar + shiny golden cat bell
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.fillStyle = '#D44E49';
    ctx.beginPath();
    ctx.moveTo(-2, bodyY - 1.5);
    ctx.quadraticCurveTo(8, bodyY + 6, 16, bodyY + 0.5);
    ctx.lineTo(16, bodyY + 5.5);
    ctx.quadraticCurveTo(8, bodyY + 10.5, -2, bodyY + 3.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = skin.accent;
    ctx.beginPath();
    ctx.arc(14, bodyY + 8, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(14.5, bodyY + 9, 1.1, 0, Math.PI * 2);
    ctx.fill();

    // Far pointed ear
    ctx.fillStyle = fill;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(9, headY - 8);
    ctx.lineTo(20, headY - 22);
    ctx.lineTo(21, headY - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F6B8BA';
    ctx.beginPath();
    ctx.moveTo(12, headY - 9);
    ctx.lineTo(18.5, headY - 18);
    ctx.lineTo(19, headY - 7);
    ctx.closePath();
    ctx.fill();

    // Round ginger tabby head (properly matching orange fur!)
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(8.2, headY, 14.5, 12.6, 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cute soft cheek fur tuft on left edge
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-4, headY + 1);
    ctx.lineTo(-9, headY + 4);
    ctx.lineTo(-3, headY + 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Front pointed ear
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(-2.5, headY - 6);
    ctx.lineTo(-1, headY - 22.5);
    ctx.lineTo(9, headY - 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F6B8BA';
    ctx.beginPath();
    ctx.moveTo(0.2, headY - 8);
    ctx.lineTo(0.6, headY - 17.5);
    ctx.lineTo(6.6, headY - 10);
    ctx.closePath();
    ctx.fill();

    // Forehead tabby "M" stripes + cheek stripes
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(6.5, headY - 11.2);
    ctx.lineTo(8.2, headY - 7.5);
    ctx.moveTo(10.5, headY - 11.5);
    ctx.lineTo(11.6, headY - 7.5);
    ctx.moveTo(14.2, headY - 10.6);
    ctx.lineTo(14.6, headY - 7.2);
    ctx.moveTo(-3.2, headY - 1);
    ctx.lineTo(1.5, headY);
    ctx.moveTo(-3, headY + 2.6);
    ctx.lineTo(1.8, headY + 2.8);
    ctx.stroke();

    // Soft cream muzzle pad
    ctx.fillStyle = cream;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(15.2, headY + 5, 7.6, 5.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Soft blush cheeks
    ctx.fillStyle = 'rgba(240, 154, 158, 0.5)';
    ctx.beginPath();
    ctx.ellipse(4.8, headY + 4, 3.2, 1.9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bright green-amber expressive cat eyes with sparkles and blink
    if (blink) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.arc(6.5, headY - 1.5, 2.7, 0.15, Math.PI - 0.15);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(15.8, headY - 1.2, 2.5, 0.15, Math.PI - 0.15);
      ctx.stroke();
    } else {
      for (const eye of [
        { x: 6.5, y: headY - 1.8, rx: 3.1, ry: 3.4 },
        { x: 15.8, y: headY - 1.6, rx: 2.8, ry: 3.2 },
      ]) {
        ctx.fillStyle = '#9FE070';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(eye.x, eye.y, eye.rx, eye.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.ellipse(eye.x + 0.5, eye.y + 0.2, 1.35, 2.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(eye.x - 0.7, eye.y - 1.1, 1.05, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Rosy triangle nose + happy cat "w" mouth
    ctx.fillStyle = blush;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(15.2, headY + 2);
    ctx.lineTo(19.2, headY + 2.6);
    ctx.lineTo(16.8, headY + 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(16.8, headY + 5);
    ctx.quadraticCurveTo(15, headY + 8.1, 12.6, headY + 6.9);
    ctx.moveTo(16.8, headY + 5);
    ctx.quadraticCurveTo(18.6, headY + 8.1, 20.6, headY + 6.6);
    ctx.stroke();

    // Graceful curved whiskers on both sides
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(11, headY + 4.2);
    ctx.quadraticCurveTo(4, headY + 3.8, -1, headY + 2.2);
    ctx.moveTo(11.2, headY + 6);
    ctx.quadraticCurveTo(4.5, headY + 7, 0, headY + 8.2);
    ctx.moveTo(20, headY + 4.2);
    ctx.quadraticCurveTo(25.5, headY + 3.5, 29.5, headY + 2);
    ctx.moveTo(19.8, headY + 5.8);
    ctx.quadraticCurveTo(25.5, headY + 6.8, 29.2, headY + 7.9);
    ctx.stroke();
  }

  if (options.shieldActive) {
    ctx.fillStyle = 'rgba(244, 114, 140, 0.22)';
    ctx.strokeStyle = '#F4728C';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(2, -20, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

const MIX_HEX_CACHE = new Map<string, string>();
function mixHex(a: string, b: string, t: number): string {
  const key = `${a}|${b}|${t}`;
  const cached = MIX_HEX_CACHE.get(key);
  if (cached) return cached;
  const pa = a.replace('#', '');
  const pb = b.replace('#', '');
  const ra = parseInt(pa.slice(0, 2), 16);
  const ga = parseInt(pa.slice(2, 4), 16);
  const ba = parseInt(pa.slice(4, 6), 16);
  const rb = parseInt(pb.slice(0, 2), 16);
  const gb = parseInt(pb.slice(2, 4), 16);
  const bb = parseInt(pb.slice(4, 6), 16);
  const r = Math.round(ra + (rb - ra) * t);
  const g = Math.round(ga + (gb - ga) * t);
  const bl = Math.round(ba + (bb - ba) * t);
  const out = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${bl.toString(16).padStart(2, '0')}`;
  MIX_HEX_CACHE.set(key, out);
  return out;
}

export function drawCapybaraSprite(
  ctx: CanvasRenderingContext2D,
  skinId: SkinId,
  options: {
    x: number;
    y: number;
    scale?: number;
    facing?: 1 | -1;
    walkPhase?: number;
    sleepy?: boolean;
    hurt?: boolean;
    flashColor?: string | null;
    scaleX?: number;
    scaleY?: number;
    time?: number;
    activePower?: CitrusType | null;
    shieldActive?: boolean;
    inLava?: boolean;
    isTitle?: boolean;
    hatId?: FunnyHatId | null;
  }
) {
  const skin = SKINS[skinId];
  const sc = options.scale ?? 1;
  const facing = options.facing ?? 1;
  const walk = options.walkPhase ?? 0;
  const time = options.time ?? 0;
  const isSleepy = options.sleepy ?? skinId === 'sleepy';
  const sx = options.scaleX ?? 1;
  const sy = options.scaleY ?? 1;

  ctx.save();
  ctx.translate(options.x, options.y);
  ctx.scale(sc * facing * sx, sc * sy);

  // Lava swimming warm tangerine aura
  if (options.activePower === 'lava') {
    ctx.save();
    const auraR = 30 + Math.sin(time * 9) * 3;
    ctx.fillStyle = options.inLava ? 'rgba(255, 190, 62, 0.42)' : 'rgba(255, 108, 36, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, -18, auraR, auraR * 0.82, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFCF54';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
  }

  // Wing leaves when Jump Orange active
  if (options.activePower === 'jump') {
    const flap = Math.sin(time * 14) * 0.35;
    ctx.save();
    ctx.translate(-12, -24);
    ctx.rotate(-0.4 + flap);
    ctx.fillStyle = '#FFF7DB';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(-8, 0, 9, 5, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const pawStep = Math.sin(walk) * 4.5;
  const bob = Math.abs(Math.cos(walk)) * 2.2;
  const flashColor = options.hurt ? null : options.flashColor ?? null;

  // Soft outer glow pulse while blinking from a freshly collected power-up
  if (flashColor) {
    ctx.save();
    ctx.fillStyle = flashColor;
    ctx.globalAlpha = 0.34;
    ctx.beginPath();
    ctx.ellipse(2, -20 - bob, 32, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (skin.species !== 'capybara') {
    drawCompanionAnimal(ctx, skin, {
      hurt: options.hurt ?? false,
      flashColor,
      walk,
      time,
      shieldActive: options.shieldActive ?? false,
    });
    if (options.hatId) {
      const compBob = Math.abs(Math.cos(walk)) * 2.0 + Math.sin(time * 3.2) * 0.6;
      drawFunnyHat(ctx, options.hatId, 9, -45 - compBob, 0.92, time);
    }
    ctx.restore();
    return;
  }

  // Dynamically derive crisp highlight & snout tints from each skin's actual coat color!
  const lightTint = mixHex(skin.fur, '#FFFFFF', skinId === 'unicorn' ? 0.9 : skinId === 'lava' ? 0.25 : 0.38);
  const headLightTint = mixHex(skin.fur, '#FFFFFF', skinId === 'unicorn' ? 0.95 : skinId === 'lava' ? 0.3 : 0.45);
  const snoutTop =
    skinId === 'unicorn'
      ? '#F7CBE3'
      : skinId === 'ninja'
      ? '#3B415C'
      : skinId === 'astronaut'
      ? '#CFD8E3'
      : mixHex(skin.fur, skin.furDark, 0.48);
  const earInner =
    skinId === 'ninja' || skinId === 'lava'
      ? '#7C4D59'
      : skinId === 'bamboo'
      ? '#7CB368'
      : skinId === 'astronaut' || skinId === 'knight'
      ? '#B4C6D9'
      : '#E8928B';

  // Volumetric comic-realistic fur gradients & lighting (cached per context/skin for zero-GC rendering)
  const usePlainFill = Boolean(options.hurt || flashColor);
  const bodyGrad = usePlainFill
    ? (options.hurt ? '#FFF3E6' : (flashColor ?? skin.fur))
    : getCachedLinearGrad(ctx, `body-v2|${skinId}`, -16, -34, 8, -4, [
        [0, lightTint],
        [0.52, skin.fur],
        [1, skin.furDark],
      ]);

  const headGrad = usePlainFill
    ? (options.hurt ? '#FFF3E6' : (flashColor ?? skin.fur))
    : getCachedRadialGrad(ctx, `head-v2|${skinId}`, 8, -32, 2, 10, -25, 16, [
        [0, headLightTint],
        [0.58, skin.fur],
        [1, skin.furDark],
      ]);

  const blink = !options.hurt && Math.sin(time * 1.55 + (facing > 0 ? 2.4 : 3.2)) > 0.985;

  // Back accessories (tails, capes, wings, katana, bamboo stalk, steam, jetpack, scarf tails)
  drawNewSkinBack(ctx, skinId, bob, time);

  // Per-skin paw colors for instant silhouette & contrast variety
  const backPawFill =
    flashColor ??
    (skinId === 'bamboo'
      ? '#2E3B28'
      : skinId === 'scarf' || skinId === 'bell' || skinId === 'sleepy'
      ? '#FBF3E4'
      : skinId === 'astronaut'
      ? '#B8C4D4'
      : skin.furDark);
  const frontPawFill =
    flashColor ??
    (skinId === 'bamboo'
      ? '#35452D'
      : skinId === 'scarf' || skinId === 'bell' || skinId === 'sleepy' || skinId === 'chef'
      ? '#FFF8EC'
      : skinId === 'astronaut'
      ? '#DCE5F0'
      : skin.fur);
  const toeTint =
    flashColor ??
    (skinId === 'lava'
      ? '#FF7B29'
      : skinId === 'knight'
      ? '#7B8A9C'
      : skinId === 'astronaut'
      ? '#5D6E82'
      : skin.furDark);

  // Back stubby paws with subtle toes (darker shaded for depth!)
  for (const px of [-17 - pawStep, 5 + pawStep]) {
    ctx.fillStyle = backPawFill;
    roundRectPath(ctx, px, -10.5, 9.5, 10.5, 4.2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(44, 26, 18, 0.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(px + 4, -4);
    ctx.lineTo(px + 4, -0.5);
    ctx.moveTo(px + 6.8, -3.5);
    ctx.lineTo(px + 6.8, -0.5);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
  }

  // Plump loaf capybara body with volumetric shading & comic rim light
  ctx.save();
  ctx.translate(0, -bob);
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(-2, -19.5, 20.5, 14.8, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Clipped per-skin coat markings, belly patches, stripes & outfits!
  if (!options.hurt && !flashColor) {
    ctx.save();
    ctx.clip();
    if (skinId === 'scarf') {
      // Soft cream chest/belly bib + subtle warm caramel spots
      ctx.fillStyle = '#FFF3DF';
      ctx.beginPath();
      ctx.ellipse(3, -8, 15, 7.5, -0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(133, 81, 47, 0.32)';
      ctx.beginPath();
      ctx.ellipse(-11, -24, 4.2, 2.8, 0.3, 0, Math.PI * 2);
      ctx.ellipse(-6, -18, 2.8, 2, -0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'dj') {
      // Sporty cyan-and-coral racing stripe along flank
      ctx.fillStyle = '#59C3F0';
      ctx.fillRect(-24, -22, 46, 4.8);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-24, -17.2, 46, 2.2);
      ctx.fillStyle = '#FF6E5E';
      ctx.fillRect(-24, -15, 46, 2.4);
    } else if (skinId === 'bell') {
      // Fluffy golden-cream belly & chest bib
      ctx.fillStyle = '#FFF6DC';
      ctx.beginPath();
      ctx.ellipse(2, -9.5, 14.5, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(12, -16, 7, 8, 0.15, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'sleepy') {
      // Cozy pastel lavender-and-cream striped pajamas!
      ctx.fillStyle = '#D9CCF7';
      ctx.fillRect(-24, -28, 46, 24);
      ctx.fillStyle = '#8F7AE6';
      for (let sxOff = -20; sxOff <= 16; sxOff += 9) {
        ctx.fillRect(sxOff, -28, 3.6, 24);
      }
      ctx.fillStyle = '#FFF2A6';
      ctx.beginPath();
      ctx.arc(-8, -19, 1.8, 0, Math.PI * 2);
      ctx.arc(3, -13, 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'yuzu') {
      // Wrapped crisp teal-white hot-spring bath towel band
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-16, -24, 24, 19);
      ctx.fillStyle = '#4BB4C9';
      ctx.fillRect(-16, -21, 24, 3);
      ctx.fillRect(-16, -12, 24, 3);
    } else if (skinId === 'sky') {
      // Cream chest patch + brown leather aviator flight harness strap
      ctx.fillStyle = '#F2F7FC';
      ctx.beginPath();
      ctx.ellipse(2, -9, 15, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8C522E';
      ctx.fillRect(-6, -34, 6.5, 29);
      ctx.fillRect(-23, -21, 42, 4.2);
      ctx.fillStyle = '#FFE366';
      ctx.fillRect(-5.5, -21.5, 5.5, 5.2);
    } else if (skinId === 'bamboo') {
      // Panda-like dark forest-green shoulder saddle & rump patch!
      ctx.fillStyle = '#2E4026';
      ctx.beginPath();
      ctx.ellipse(6, -24, 10, 14, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-18, -19, 9, 13, 0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'cactus') {
      // Colorful woven desert poncho draped across body!
      ctx.fillStyle = '#E6463B';
      ctx.fillRect(-24, -27, 36, 13);
      ctx.fillStyle = '#FFD94D';
      ctx.fillRect(-24, -22, 36, 3);
      ctx.fillStyle = '#2A9D8F';
      ctx.fillRect(-24, -17.5, 36, 3.2);
      ctx.fillStyle = '#FFF5DC';
      for (let zx = -20; zx <= 8; zx += 6) {
        ctx.beginPath();
        ctx.moveTo(zx, -23.5);
        ctx.lineTo(zx + 3, -26);
        ctx.lineTo(zx + 6, -23.5);
        ctx.fill();
      }
    } else if (skinId === 'lava') {
      // Glowing molten magma veins glowing through dark volcanic basalt fur!
      ctx.strokeStyle = '#FF541C';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-16, -26);
      ctx.lineTo(-9, -20);
      ctx.lineTo(-12, -13);
      ctx.moveTo(-9, -20);
      ctx.lineTo(-1, -18);
      ctx.lineTo(4, -23);
      ctx.stroke();
      ctx.strokeStyle = '#FFE45C';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Ember speckles
      ctx.fillStyle = '#FFD652';
      ctx.beginPath();
      ctx.arc(-13, -10, 1.5, 0, Math.PI * 2);
      ctx.arc(3, -11, 1.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'knight') {
      // Brushed steel plate cuirass with blue crest & gold rivet
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(-10, -34, 24, 26);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-8, -32, 4, 22);
      ctx.fillStyle = '#3B7DF5';
      ctx.fillRect(-2, -23, 12, 12);
      ctx.fillStyle = '#FFD94D';
      ctx.beginPath();
      ctx.arc(4, -17, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, -34);
      ctx.lineTo(-10, -6);
      ctx.stroke();
    } else if (skinId === 'king') {
      // Regal crimson royal sash with snowy ermine & gold trim
      ctx.fillStyle = '#FFF9EB';
      ctx.beginPath();
      ctx.ellipse(2, -9, 15, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#C92828';
      ctx.beginPath();
      ctx.moveTo(-12, -34);
      ctx.lineTo(-2, -34);
      ctx.lineTo(14, -6);
      ctx.lineTo(2, -6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#FFD94D';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (skinId === 'kajtek') {
      // Dapper cream waistcoat vest with brass buttons!
      ctx.fillStyle = '#FFF3D6';
      ctx.beginPath();
      ctx.ellipse(5, -14, 15, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#3A6B35';
      ctx.fillRect(-10, -29, 14, 26);
      ctx.fillStyle = '#FFD94D';
      ctx.beginPath();
      ctx.arc(-2, -20, 1.7, 0, Math.PI * 2);
      ctx.arc(-2, -13, 1.7, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'unicorn') {
      // Pastel golden star flank mark & shimmering dots
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.arc(-9, -20, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#66E3EF';
      ctx.beginPath();
      ctx.arc(-14, -14, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FF6DA6';
      ctx.beginPath();
      ctx.arc(-4, -13, 1.9, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'pirate') {
      // Classic navy-white sailor striped shirt + black belt with gold buckle
      ctx.fillStyle = '#FFF5DC';
      ctx.fillRect(-16, -29, 32, 20);
      ctx.fillStyle = '#1E3A5F';
      ctx.fillRect(-16, -27, 32, 4);
      ctx.fillRect(-16, -19, 32, 4);
      ctx.fillStyle = '#2B2129';
      ctx.fillRect(-24, -14, 46, 5);
      ctx.fillStyle = '#FFD94D';
      ctx.fillRect(0, -14.5, 6, 6);
    } else if (skinId === 'ninja') {
      // Sleek midnight armor bands + crimson sash belt
      ctx.fillStyle = '#1D2234';
      ctx.fillRect(-24, -18, 46, 13);
      ctx.fillStyle = '#EC3B3B';
      ctx.fillRect(-24, -17, 46, 4);
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-10, -34);
      ctx.lineTo(10, -14);
      ctx.stroke();
    } else if (skinId === 'wizard') {
      // Starry royal indigo robe draped over back
      ctx.fillStyle = '#4B2FA0';
      ctx.beginPath();
      ctx.ellipse(-5, -20, 17, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.arc(-12, -23, 2, 0, Math.PI * 2);
      ctx.arc(-3, -15, 1.7, 0, Math.PI * 2);
      ctx.arc(3, -24, 1.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (skinId === 'astronaut') {
      // Crisp space-suit panel with orange/cyan NASA mission stripes & emblem
      ctx.fillStyle = '#F2F6FA';
      ctx.fillRect(-24, -34, 46, 30);
      ctx.fillStyle = '#FF8547';
      ctx.fillRect(-24, -22, 46, 3.6);
      ctx.fillStyle = '#4CC9F0';
      ctx.fillRect(-24, -18.4, 46, 3.6);
      ctx.fillStyle = '#334155';
      roundRectPath(ctx, -6, -29, 10, 6.5, 2);
      ctx.fill();
      ctx.fillStyle = '#4CC9F0';
      ctx.fillRect(-4, -27, 3, 2.5);
      ctx.fillStyle = '#FF595E';
      ctx.fillRect(0, -27, 2.5, 2.5);
    } else if (skinId === 'chef') {
      // Crisp white double-breasted chef jacket front!
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-10, -34, 28, 30);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(4, -32);
      ctx.lineTo(4, -6);
      ctx.stroke();
      ctx.fillStyle = '#2C1A12';
      for (const by of [-22, -16, -10]) {
        ctx.beginPath();
        ctx.arc(0, by, 1.4, 0, Math.PI * 2);
        ctx.arc(8, by, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.ellipse(-2, -19.5, 20.5, 14.8, -0.05, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Soft comic fur sheen along upper back
  if (!options.hurt && !flashColor) {
    ctx.strokeStyle = 'rgba(255, 250, 240, 0.48)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(-3, -20 - bob, 16, Math.PI * 1.18, Math.PI * 1.72);
    ctx.stroke();

    // Subtle haunch fur feathering only for natural-furred skins
    if (
      skinId === 'scarf' ||
      skinId === 'bell' ||
      skinId === 'cactus' ||
      skinId === 'kajtek' ||
      skinId === 'yuzu'
    ) {
      ctx.strokeStyle = 'rgba(44, 26, 18, 0.25)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-14, -22 - bob);
      ctx.lineTo(-10, -20 - bob);
      ctx.moveTo(-12, -16 - bob);
      ctx.lineTo(-8, -15 - bob);
      ctx.stroke();
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
  }

  // Front stubby paws with lit tops & toe dividers
  for (const px of [-12 + pawStep, 10 - pawStep]) {
    ctx.fillStyle = frontPawFill;
    roundRectPath(ctx, px, -9.5, 9, 9.5, 3.8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = toeTint;
    roundRectPath(ctx, px + 0.5, -4.5, 8.2, 4.4, 2.2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(px + 3.8, -3.8);
    ctx.lineTo(px + 3.8, -0.4);
    ctx.moveTo(px + 6.5, -3.4);
    ctx.lineTo(px + 6.5, -0.4);
    ctx.stroke();
    ctx.lineWidth = 2.8;
  }

  // Far ear behind crown
  ctx.fillStyle = flashColor ?? (skinId === 'bamboo' ? '#2E4026' : skin.furDark);
  ctx.beginPath();
  ctx.ellipse(1.5, -36.5 - bob, 4.6, 5.2, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = earInner;
  ctx.beginPath();
  ctx.ellipse(2, -36 - bob, 2.2, 2.8, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Adorable comic-realistic sculpted capybara head
  ctx.save();
  ctx.translate(0, -bob);
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(10, -27.5, 14, 11.8, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Panda-style cute dark round eye patch for Tosia (bamboo)!
  if (!options.hurt && !flashColor && skinId === 'bamboo') {
    ctx.fillStyle = '#2E4026';
    ctx.beginPath();
    ctx.ellipse(11, -28.2 - bob, 5.2, 4.6, -0.18, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle head fur rim highlight
  if (!options.hurt && !flashColor) {
    ctx.strokeStyle = 'rgba(255, 250, 240, 0.5)';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(9, -28 - bob, 10.5, Math.PI * 1.15, Math.PI * 1.72);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
  }

  // Sculpted velvety front snout matched to each skin's coat palette!
  const snoutGrad = flashColor
    ? flashColor
    : getCachedLinearGrad(ctx, `snout-v2|${skinId}`, 15, -31, 25, -18, [
        [0, snoutTop],
        [1, skin.furDark],
      ]);
  ctx.save();
  ctx.translate(0, -bob);
  ctx.fillStyle = snoutGrad;
  roundRectPath(ctx, 15, -31.5, 11, 13, 5.2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Soft glossy nostril + Y-shaped cute mouth/philtrum
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.ellipse(22.2, -26.5 - bob, 2.2, 1.5, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  ctx.beginPath();
  ctx.arc(21.6, -27.1 - bob, 0.7, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(22.5, -24.8 - bob);
  ctx.lineTo(22.5, -20.5 - bob);
  ctx.moveTo(22.5, -20.8 - bob);
  ctx.quadraticCurveTo(21, -19, 19.2, -19.8 - bob);
  ctx.stroke();

  // Rosy blush cheek (brighter on sleepy, yuzu, scarf, unicorn)
  ctx.fillStyle = skinId === 'unicorn' ? '#FF8DC2' : skinId === 'yuzu' ? '#FF7B54' : PALETTE.blush;
  ctx.globalAlpha = skinId === 'sleepy' || skinId === 'yuzu' || skinId === 'unicorn' ? 0.78 : 0.55;
  ctx.beginPath();
  ctx.ellipse(11, -22.2 - bob, 4.1, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Adorable freckles on Dalia (scarf) & Mila (cactus)
  if (skinId === 'scarf' && !options.hurt) {
    ctx.fillStyle = '#8A512E';
    ctx.beginPath();
    ctx.arc(9.5, -22.6 - bob, 0.8, 0, Math.PI * 2);
    ctx.arc(12.2, -21.8 - bob, 0.8, 0, Math.PI * 2);
    ctx.arc(11.4, -23.6 - bob, 0.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Expressive per-skin eyes & personality!
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  ctx.lineWidth = 2.2;
  if (options.hurt) {
    ctx.beginPath();
    ctx.moveTo(9, -30.5 - bob);
    ctx.lineTo(13.5, -26.5 - bob);
    ctx.moveTo(13.5, -30.5 - bob);
    ctx.lineTo(9, -26.5 - bob);
    ctx.stroke();
  } else if (skinId === 'ninja') {
    // Fierce glowing angled white ninja eye peeking over dark mask!
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(6.8, -31.2 - bob);
    ctx.lineTo(14.5, -28.4 - bob);
    ctx.lineTo(8.2, -27 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  } else if (skinId === 'dj') {
    // Joyful music-loving smiling ^ eye!
    ctx.beginPath();
    ctx.moveTo(7.8, -27.5 - bob);
    ctx.quadraticCurveTo(10.8, -31.8 - bob, 13.8, -27.5 - bob);
    ctx.stroke();
  } else if (isSleepy || skinId === 'yuzu' || blink) {
    // Blissful relaxed closed arc eye
    ctx.beginPath();
    ctx.moveTo(8, -28.8 - bob);
    ctx.quadraticCurveTo(10.8, -26.8 - bob, 13.6, -28.3 - bob);
    ctx.stroke();
  } else {
    const eyeWhite = skinId === 'bamboo' ? '#FFFFFF' : '#3B2316';
    ctx.fillStyle = eyeWhite;
    ctx.beginPath();
    ctx.ellipse(11, -28.6 - bob, 2.95, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#140B07';
    ctx.beginPath();
    ctx.arc(11.4, -28.5 - bob, 1.65, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(10.2, -29.6 - bob, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(12.2, -27.6 - bob, 0.55, 0, Math.PI * 2);
    ctx.fill();
    // Cute eyelashes for unicorn & king!
    if (skinId === 'unicorn' || skinId === 'king') {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(13.2, -30.5 - bob);
      ctx.lineTo(15.2, -32.2 - bob);
      ctx.moveTo(12.1, -31.2 - bob);
      ctx.lineTo(13.4, -33.2 - bob);
      ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(44, 26, 18, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(8.2, -32.2 - bob);
      ctx.quadraticCurveTo(11, skinId === 'knight' || skinId === 'cactus' || skinId === 'lava' ? -31.2 - bob : -33.4 - bob, 13.8, -32 - bob);
      ctx.stroke();
    }
  }

  // Skin-specific signature accessories with tactile shading, folds & specular highlights!
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  if (skinId === 'scarf') {
    // Cozy striped teal-mint knit scarf with fixed teal tail + cute daisy flower behind ear!
    const scarfGrad = getCachedLinearGrad(ctx, 'acc-scarf-v2', -2, -22, 14, -14, [
      [0, '#72DEC2'],
      [1, '#2C7F6B'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = scarfGrad;
    roundRectPath(ctx, -3, -22, 17, 7.6, 3.6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Front scarf tail (explicit fillStyle so it never turns white!)
    const flutter = Math.sin(time * 8 + walk) * 2.5;
    ctx.fillStyle = '#4FB89D';
    ctx.beginPath();
    ctx.moveTo(-1, -16 - bob);
    ctx.quadraticCurveTo(-5, -10 + flutter * 0.4 - bob, -9, -6 + flutter - bob);
    ctx.lineTo(-2.5, -5 + flutter - bob);
    ctx.quadraticCurveTo(1, -10 - bob, 4, -15 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cream knit stripes
    ctx.strokeStyle = '#E6FFF6';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(2, -21 - bob);
    ctx.lineTo(2, -15.5 - bob);
    ctx.moveTo(8, -21 - bob);
    ctx.lineTo(8, -15.5 - bob);
    ctx.stroke();
    // Cute little white daisy tucked behind ear!
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(3.5 + Math.cos(a) * 3.4, -37.5 - bob + Math.sin(a) * 3.4, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#FFD94D';
    ctx.beginPath();
    ctx.arc(3.5, -37.5 - bob, 2.1, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'dj') {
    // Sleek studio headphones + coral pom-pom + sporty backwards cap bill
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(8, -32.5 - bob, 10.2, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.strokeStyle = '#A8E6FF';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(8, -32.5 - bob, 10.2, Math.PI * 1.2, Math.PI * 1.78);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    const cupGrad = getCachedLinearGrad(ctx, 'acc-dj-cup-v2', -2, -35, 7, -22, [
      [0, '#85DCFF'],
      [1, '#2681B5'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = cupGrad;
    roundRectPath(ctx, -2.5, -35.5, 9.2, 13, 4.4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF6E5E';
    ctx.beginPath();
    ctx.arc(2.1, -29, 2.6, 0, Math.PI * 2);
    ctx.fill();
    // Plush coral pom-pom
    const pomGrad = getCachedRadialGrad(ctx, 'acc-dj-pom-v2', 6.5, -44, 1, 8, -42.5, 5.5, [
      [0, '#FFC2B5'],
      [1, '#E04D3C'],
    ]);
    ctx.fillStyle = pomGrad;
    ctx.beginPath();
    ctx.arc(8, -42.8, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Cute grass straw sprig in smile
    ctx.strokeStyle = '#6AA84F';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(22, -21 - bob);
    ctx.lineTo(29, -15 - bob);
    ctx.moveTo(22, -21 - bob);
    ctx.lineTo(30, -20 - bob);
    ctx.stroke();
  } else if (skinId === 'bell') {
    // Rich ruby leather collar + oversized gleaming golden jingle bell!
    ctx.fillStyle = '#D93B36';
    roundRectPath(ctx, -2.5, -21.5 - bob, 16.5, 6.8, 3.2);
    ctx.fill();
    ctx.stroke();
    const bellGrad = getCachedRadialGrad(ctx, 'acc-bell-v2', 10.5, -16, 1, 12.5, -13.5, 6.8, [
      [0, '#FFF9C4'],
      [0.5, '#FFD94D'],
      [1, '#C48A18'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = bellGrad;
    ctx.beginPath();
    ctx.arc(12.5, -13.5, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(12.5, -12.3 - bob, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(11.9, -12.3 - bob, 1.2, 3.8);
    // Specular glint
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.arc(10.2, -16.2 - bob, 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'sleepy') {
    // Adorable floppy lavender starry nightcap with fluffy cream pom-pom!
    ctx.fillStyle = '#8F7AE6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -35 - bob);
    ctx.quadraticCurveTo(4, -52 - bob, -10, -49 - bob);
    ctx.quadraticCurveTo(-16, -47 - bob, -17, -41 - bob);
    ctx.quadraticCurveTo(-7, -38 - bob, 16, -34.5 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Little gold crescent/star on cap
    ctx.fillStyle = '#FFE875';
    ctx.beginPath();
    ctx.arc(1, -43 - bob, 2, 0, Math.PI * 2);
    ctx.fill();
    // Cream cuff band
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, -1, -39 - bob, 17.5, 5.2, 2.6);
    ctx.fill();
    ctx.stroke();
    // Fluffy dangling pom-pom
    ctx.fillStyle = '#FFF9EB';
    ctx.beginPath();
    ctx.arc(-18, -40.5 - bob, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'yuzu') {
    // Folded snowy terry-cloth towel + oversized glossy dimpled yuzu citrus & twin leaves!
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, 0.5, -42 - bob, 15.5, 6, 2.8);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#90C4D4';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(2.5, -39 - bob);
    ctx.lineTo(14, -39 - bob);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    const yzGrad = getCachedRadialGrad(ctx, 'acc-yuzu-v2', 7, -49, 1, 9, -47.5, 7.6, [
      [0, '#FFEB85'],
      [0.55, '#FF9E1F'],
      [1, '#C9540D'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = yzGrad;
    ctx.beginPath();
    ctx.arc(9, -47.5, 7.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Twin bright green leaves
    ctx.fillStyle = '#53AD52';
    ctx.beginPath();
    ctx.ellipse(13, -55 - bob, 5.2, 2.5, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#85D46B';
    ctx.beginPath();
    ctx.ellipse(6, -54.5 - bob, 4, 2, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'sky') {
    // Classic blue-trimmed aviator leather cap + big brass double goggles
    const capGrad = getCachedLinearGrad(ctx, 'acc-sky-cap-v2', 0, -45, 17, -30, [
      [0, '#6EB0FF'],
      [1, '#2253B8'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.arc(8, -32.5, 12.8, Math.PI * 1.02, Math.PI * 1.96);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cream fleece earflap
    ctx.fillStyle = '#FFF7DE';
    roundRectPath(ctx, -4.5, -33, 8, 12, 3.6);
    ctx.fill();
    ctx.stroke();
    // Brass aviator goggle lens
    ctx.fillStyle = '#FFD94D';
    ctx.beginPath();
    ctx.arc(14.5, -35.8, 5.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const glassGrad = getCachedLinearGrad(ctx, 'acc-sky-glass-v2', 11, -39, 18, -32, [
      [0, '#FFFFFF'],
      [0.45, '#9CEEFF'],
      [1, '#319BD1'],
    ]);
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.arc(14.5, -35.8, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (skinId === 'bamboo') {
    // Bold woven emerald headband + sprouting bamboo leaf crest + fluttering ribbons!
    const flutter = Math.sin(time * 9 + walk) * 3;
    ctx.fillStyle = '#3F9E4A';
    ctx.beginPath();
    ctx.moveTo(-2, -35.5 - bob);
    ctx.lineTo(-16, -40 + flutter - bob);
    ctx.lineTo(-13, -31 + flutter - bob);
    ctx.lineTo(-1, -31.5 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const bandGrad = getCachedLinearGrad(ctx, 'acc-bamboo-v2', 0, -38, 19, -31, [
      [0, '#78DC6E'],
      [1, '#2D7333'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = bandGrad;
    roundRectPath(ctx, -1.5, -38, 20.5, 6.2, 2.8);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Twin vibrant bamboo sprout leaves perched on top!
    ctx.fillStyle = '#B8F27E';
    ctx.beginPath();
    ctx.ellipse(6.5, -42.5 - bob, 5.6, 2.8, -0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#7CD65E';
    ctx.beginPath();
    ctx.ellipse(13, -41.8 - bob, 4.6, 2.3, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'cactus') {
    // Bold red cowboy bandana + wide sculpted desert ranger hat + pink cactus blossom!
    ctx.fillStyle = '#E6463B';
    ctx.beginPath();
    ctx.moveTo(-3, -21 - bob);
    ctx.lineTo(15, -21 - bob);
    ctx.lineTo(6.5, -8.5 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const hatGrad = getCachedLinearGrad(ctx, 'acc-cactus-hat-v2', -6, -54, 22, -36, [
      [0, '#F5BD7A'],
      [1, '#A65B20'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = hatGrad;
    roundRectPath(ctx, -8, -41, 35, 5.8, 2.8);
    ctx.fill();
    ctx.stroke();
    roundRectPath(ctx, 1, -53, 18, 13, 5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#E6463B';
    ctx.fillRect(1.5, -44.2 - bob, 17, 3.6);
    ctx.fillStyle = '#FFD94D';
    ctx.fillRect(10.5, -44.6 - bob, 4, 4.4);
    // Cute pink desert cactus flower perched on hat!
    ctx.fillStyle = '#FF6DA6';
    ctx.beginPath();
    ctx.arc(3.5, -52.5 - bob, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(3.5, -52.5 - bob, 1.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'lava') {
    // Jagged obsidian volcanic crown + towering roaring layered flame crest!
    ctx.fillStyle = '#2B1C1B';
    roundRectPath(ctx, -1, -41 - bob, 19.5, 6.8, 3);
    ctx.fill();
    ctx.stroke();
    const flicker = Math.sin(time * 13) * 2.2;
    ctx.fillStyle = '#FF541C';
    ctx.beginPath();
    ctx.moveTo(1.5, -39.5 - bob);
    ctx.lineTo(4, -55 + flicker - bob);
    ctx.lineTo(8.5, -44.5 - bob);
    ctx.lineTo(12, -60 - flicker - bob);
    ctx.lineTo(16, -43.5 - bob);
    ctx.lineTo(18.5, -51 + flicker - bob);
    ctx.lineTo(17.5, -39.5 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF07C';
    ctx.beginPath();
    ctx.moveTo(5.5, -39.5 - bob);
    ctx.lineTo(11.5, -52 - flicker * 0.5 - bob);
    ctx.lineTo(14.8, -39.5 - bob);
    ctx.closePath();
    ctx.fill();
  } else if (skinId === 'knight') {
    // Sweeping tall royal-blue horsehair plume + polished steel knight sallet helm!
    ctx.fillStyle = '#3B7DF5';
    ctx.beginPath();
    ctx.moveTo(3, -43 - bob);
    ctx.quadraticCurveTo(-11, -60 - bob, 12, -57 - bob);
    ctx.quadraticCurveTo(16, -48 - bob, 10, -42 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const steelGrad = getCachedLinearGrad(ctx, 'acc-knight-steel-v2', -2, -46, 19, -28, [
      [0, '#FFFFFF'],
      [0.45, '#BDD3E8'],
      [1, '#586F87'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = steelGrad;
    ctx.beginPath();
    ctx.arc(8.5, -33, 12.2, Math.PI * 1.04, Math.PI * 1.96);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#475E75';
    roundRectPath(ctx, 11.5, -36 - bob, 10.5, 4.8, 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'king') {
    // Snowy ermine royal collar ruff tucked cleanly below snout + tall 3D jeweled golden crown!
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(4.5, -16.8 - bob, 10.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Tiny black ermine spots
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(0.5, -16.8 - bob, 1.05, 0, Math.PI * 2);
    ctx.arc(6.8, -15.8 - bob, 1.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFD94D';
    ctx.beginPath();
    ctx.arc(11, -16.2 - bob, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const goldGrad = getCachedLinearGrad(ctx, 'acc-king-gold-v2', 0, -56, 18, -38, [
      [0, '#FFF8B8'],
      [0.5, '#FFD94D'],
      [1, '#C48A18'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = goldGrad;
    ctx.beginPath();
    ctx.moveTo(0, -37.5);
    ctx.lineTo(1, -54);
    ctx.lineTo(6, -44);
    ctx.lineTo(10, -57);
    ctx.lineTo(14, -44);
    ctx.lineTo(19, -54);
    ctx.lineTo(19, -37.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Ruby, sapphire, emerald gems
    ctx.fillStyle = '#E53E3E';
    ctx.beginPath();
    ctx.arc(10, -42.5 - bob, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B82F6';
    ctx.beginPath();
    ctx.arc(4.2, -42 - bob, 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.arc(15.5, -42 - bob, 1.7, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'kajtek') {
    // Dapper tweed flat-cap + round golden spectacles + oversized emerald satin bow tie!
    ctx.fillStyle = '#4A6E43';
    ctx.beginPath();
    ctx.ellipse(9, -38.5 - bob, 12.5, 5, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#334F2E';
    ctx.beginPath();
    ctx.moveTo(14, -37 - bob);
    ctx.lineTo(24.5, -35 - bob);
    ctx.lineTo(17, -33.5 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cute round golden wire spectacles over eye!
    ctx.strokeStyle = '#FFD94D';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(11.2, -28.6 - bob, 4.8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(6.5, -29 - bob);
    ctx.lineTo(0, -31 - bob);
    ctx.stroke();

    // Oversized emerald satin bow tie
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    const bowGrad = getCachedLinearGrad(ctx, 'acc-kajtek-bow-v2', -2, -23, 14, -13, [
      [0, '#78DC6E'],
      [1, '#2D7333'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = bowGrad;
    ctx.beginPath();
    ctx.moveTo(6.5, -18);
    ctx.lineTo(-2, -23.5);
    ctx.lineTo(-0.5, -12.5);
    ctx.closePath();
    ctx.moveTo(6.5, -18);
    ctx.lineTo(15, -23.5);
    ctx.lineTo(13.5, -12.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(6.5, -18 - bob, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    drawNewSkinAccessory(ctx, skinId, bob, time);
  }

  // Funny collectible hat perched right on top of the avatar's head!
  if (options.hatId) {
    drawFunnyHat(ctx, options.hatId, 10, -37.5 - bob, 0.95, time);
  }

  // Pineapple crown peek when Pineapple Lemon is active!
  if (options.activePower === 'pineapple') {
    ctx.fillStyle = '#4E9C45';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(4, -38 - bob);
    ctx.lineTo(2, -49 - bob);
    ctx.lineTo(8, -42 - bob);
    ctx.lineTo(11, -50 - bob);
    ctx.lineTo(14, -42 - bob);
    ctx.lineTo(18, -47 - bob);
    ctx.lineTo(15, -37 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Protective Grapefruit Shield bubble
  if (options.shieldActive) {
    ctx.fillStyle = 'rgba(244, 114, 140, 0.22)';
    ctx.strokeStyle = '#F4728C';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(2, -20, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(2, -20, 27, Math.PI * 1.15, Math.PI * 1.48);
    ctx.stroke();
  }

  ctx.restore();
}

function drawCapybaraPlayer(
  ctx: CanvasRenderingContext2D,
  player: Player,
  time: number,
  showTag: boolean,
  isTitle: boolean,
  tagSuffix: 'G' | 'P' = 'G'
) {
  const cx = player.x + player.w / 2;
  const cy = player.y + player.h;

  // Flicker gently during invulnerability
  ctx.save();
  if (player.invulnTimer > 0 && Math.floor(time * 16) % 2 === 0 && !player.bubble) {
    ctx.globalAlpha = 0.5;
  }

  if (player.bubble) {
    // Co-op Rescue Bubble!
    const floatY = Math.sin(time * 4) * 5;
    drawCapybaraSprite(ctx, player.skin, {
      x: cx,
      y: cy + floatY,
      scale: 0.72,
      facing: player.facing,
      sleepy: true,
      time,
    });
    ctx.fillStyle = 'rgba(138, 199, 229, 0.35)';
    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy - 16 + floatY, 27, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (showTag) {
      const tagBg = player.id === 1 ? '#82BFA8' : '#F07D6C';
      roundRectPath(ctx, cx - 14, cy - 62 + floatY, 28, 17, 6);
      ctx.fillStyle = tagBg;
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.font = '700 11px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${player.id}${tagSuffix}`, cx, cy - 53.5 + floatY);
    }
    ctx.restore();
    return;
  }

  const blinkPhase = (POWER_FLASH_DURATION - player.powerFlashTimer) * 10;
  const flashColor =
    player.powerFlashTimer > 0 && player.powerFlashColor && Math.floor(blinkPhase) % 2 === 0
      ? player.powerFlashColor
      : null;

  drawCapybaraSprite(ctx, player.skin, {
    x: cx,
    y: cy,
    scale: 1.12,
    facing: player.facing,
    walkPhase: player.grounded ? player.walkDist * 0.13 : 0.4,
    sleepy: player.skin === 'sleepy' && Math.abs(player.vx) < 20,
    hurt: player.hitFlash > 0,
    flashColor,
    scaleX: player.scaleX,
    scaleY: player.scaleY,
    time,
    activePower: player.activePower,
    shieldActive: player.shieldActive,
    inLava: player.inLava,
    isTitle,
    hatId: player.hatId,
  });

  // Carrying turnip above head!
  if (player.carrying?.kind === 'turnip') {
    drawTurnipShape(ctx, cx, cy - 52, 11);
  }

  // Cute ambient "z" for sleepy capybara when idling
  if (player.idleTimer > 1.8 && player.skin === 'sleepy') {
    const zOff = (time * 18) % 24;
    ctx.fillStyle = INK;
    ctx.font = '700 13px Fredoka, sans-serif';
    ctx.globalAlpha = Math.max(0, 1 - zOff / 24);
    ctx.fillText('z', cx + player.facing * 20, cy - 42 - zOff);
    ctx.globalAlpha = 1;
  }

  // Tiny P1 / P2 indicator in 2P Co-op
  if (showTag) {
    const tagBg = player.id === 1 ? '#82BFA8' : '#F07D6C';
    roundRectPath(ctx, cx - 14, cy - 68, 28, 17, 6);
    ctx.fillStyle = tagBg;
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = '700 11px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${player.id}${tagSuffix}`, cx, cy - 59.5);
  }

  ctx.restore();
}

function drawParticles(ctx: CanvasRenderingContext2D, particles: Particle[]) {
  ctx.save();
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    if (!p.active) continue;
    ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
    if (p.shape === 'note') {
      ctx.fillStyle = p.color;
      ctx.font = `700 ${Math.round(p.size)}px Fredoka, sans-serif`;
      ctx.fillText('♪', p.x, p.y);
    } else if (p.shape === 'puff') {
      ctx.fillStyle = p.color;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (p.shape === 'ring') {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawFloatingTexts(ctx: CanvasRenderingContext2D, texts: FloatingText[]) {
  let hasActive = false;
  for (let i = 0; i < texts.length; i++) {
    if (texts[i].active) {
      hasActive = true;
      break;
    }
  }
  if (!hasActive) return;
  ctx.save();
  ctx.font = '700 16px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 4;
  ctx.strokeStyle = INK;
  for (let i = 0; i < texts.length; i++) {
    const ft = texts[i];
    if (!ft.active) continue;
    ctx.globalAlpha = Math.max(0, Math.min(1, ft.life / ft.maxLife));
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
  }
  ctx.restore();
}
