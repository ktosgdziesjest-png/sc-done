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
  } else if (enemy.kind === 'boss' && enemy.bossId === 'patchwork') {
    const bounce = Math.sin(time * 4) * 3;
    ctx.fillStyle = flash ? '#FFF' : '#53615E';
    ctx.beginPath();
    ctx.ellipse(0, -36 + bounce, 30, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9C6D68';
    ctx.beginPath();
    ctx.arc(-20, -58 + bounce, 12, 0, Math.PI * 2);
    ctx.arc(20, -58 + bounce, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E5D8BC';
    ctx.beginPath();
    ctx.ellipse(1, -53 + bounce, 20, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E84248';
    ctx.beginPath();
    ctx.arc(-7, -55 + bounce, 3.5, 0, Math.PI * 2);
    ctx.arc(8, -55 + bounce, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4B4040';
    ctx.beginPath();
    ctx.moveTo(-10, -35 + bounce);
    ctx.lineTo(11, -45 + bounce);
    ctx.moveTo(-10, -44 + bounce);
    ctx.lineTo(12, -34 + bounce);
    ctx.stroke();
  } else if (enemy.kind === 'boss' && enemy.bossId === 'pharaoh') {
    const float = Math.sin(time * 3) * 3;
    ctx.fillStyle = flash ? '#FFF' : '#D8C9A6';
    roundRectPath(ctx, -27, -72 + float, 54, 65, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E4B642';
    ctx.beginPath();
    ctx.moveTo(-26, -68 + float);
    ctx.lineTo(0, -82 + float);
    ctx.lineTo(27, -68 + float);
    ctx.lineTo(23, -58 + float);
    ctx.lineTo(-22, -58 + float);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#263446';
    ctx.beginPath();
    ctx.ellipse(0, -45 + float, 19, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#67D6D0';
    ctx.beginPath();
    ctx.arc(-8, -46 + float, 3, 0, Math.PI * 2);
    ctx.arc(8, -46 + float, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9D8F76';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-22, -30 + float);
    ctx.lineTo(22, -34 + float);
    ctx.moveTo(-22, -19 + float);
    ctx.lineTo(22, -23 + float);
    ctx.moveTo(-20, -9 + float);
    ctx.lineTo(19, -12 + float);
    ctx.stroke();
  } else if (enemy.kind === 'boss' && enemy.bossId === 'pumpkin') {
    const flicker = Math.sin(time * 12) * 2;
    ctx.fillStyle = '#42613B';
    ctx.beginPath();
    ctx.moveTo(-5, -68);
    ctx.lineTo(-1, -84);
    ctx.lineTo(8, -76);
    ctx.lineTo(5, -65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#E56A27';
    ctx.beginPath();
    ctx.ellipse(-14, -39, 19, 28, 0, 0, Math.PI * 2);
    ctx.ellipse(14, -39, 19, 28, 0, 0, Math.PI * 2);
    ctx.ellipse(0, -40, 23, 31, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE06A';
    ctx.beginPath();
    ctx.moveTo(-16, -49);
    ctx.lineTo(-7, -59 + flicker);
    ctx.lineTo(-3, -48);
    ctx.closePath();
    ctx.moveTo(3, -48);
    ctx.lineTo(9, -59 - flicker);
    ctx.lineTo(17, -49);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#51252C';
    ctx.beginPath();
    ctx.moveTo(-16, -33);
    ctx.lineTo(-8, -27);
    ctx.lineTo(-2, -33);
    ctx.lineTo(4, -27);
    ctx.lineTo(10, -33);
    ctx.lineTo(17, -28);
    ctx.lineTo(15, -20);
    ctx.lineTo(-14, -20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (enemy.kind === 'boss' && enemy.bossId === 'gargoyle') {
    const flap = Math.sin(time * 9) * 5;
    ctx.fillStyle = flash ? '#FFF' : '#667788';
    ctx.beginPath();
    ctx.moveTo(-10, -42);
    ctx.lineTo(-38, -70 - flap);
    ctx.lineTo(-31, -35);
    ctx.lineTo(-16, -27);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, -42);
    ctx.lineTo(38, -70 + flap);
    ctx.lineTo(31, -35);
    ctx.lineTo(16, -27);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = flash ? '#FFF' : '#8493A0';
    ctx.beginPath();
    ctx.ellipse(0, -34, 25, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-19, -51);
    ctx.lineTo(-15, -74);
    ctx.lineTo(-5, -53);
    ctx.closePath();
    ctx.moveTo(5, -53);
    ctx.lineTo(15, -74);
    ctx.lineTo(19, -51);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D4F4FF';
    ctx.beginPath();
    ctx.arc(-9, -40, 4, 0, Math.PI * 2);
    ctx.arc(9, -40, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#526171';
    ctx.beginPath();
    ctx.moveTo(-13, -11);
    ctx.lineTo(-8, -19);
    ctx.lineTo(-2, -11);
    ctx.moveTo(2, -11);
    ctx.lineTo(8, -19);
    ctx.lineTo(13, -11);
    ctx.fill();
    ctx.stroke();
  } else {
    // Boss: Retro Horror Vampire Count / Demon Lich King!
    const breath = Math.sin(time * 4) * 3;
    // High dramatic Dracula cape (outer dark violet)
    ctx.fillStyle = flash ? '#FFF' : '#2E1B38';
    ctx.beginPath();
    ctx.moveTo(-40, -68 - breath);
    ctx.lineTo(-24, -84 - breath);
    ctx.lineTo(22, -82 - breath);
    ctx.lineTo(36, -64 - breath);
    ctx.lineTo(34, -8 - breath);
    ctx.lineTo(18, -16 - breath);
    ctx.lineTo(2, -6 - breath);
    ctx.lineTo(-14, -16 - breath);
    ctx.lineTo(-32, -6 - breath);
    ctx.lineTo(-42, -18 - breath);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Crimson inner cape lining
    ctx.fillStyle = flash ? '#FFF' : '#A82433';
    ctx.beginPath();
    ctx.moveTo(-26, -66 - breath);
    ctx.lineTo(24, -64 - breath);
    ctx.lineTo(24, -16 - breath);
    ctx.lineTo(-26, -16 - breath);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Pale ghostly vampire head
    ctx.fillStyle = flash ? '#FFF' : '#DED6E3';
    ctx.beginPath();
    ctx.ellipse(2, -56 - breath, 22, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Widow's peak dark hair
    ctx.fillStyle = '#1B1124';
    ctx.beginPath();
    ctx.moveTo(-20, -56 - breath);
    ctx.lineTo(-18, -74 - breath);
    ctx.lineTo(22, -74 - breath);
    ctx.lineTo(24, -56 - breath);
    ctx.lineTo(12, -65 - breath);
    ctx.lineTo(2, -58 - breath);
    ctx.lineTo(-8, -65 - breath);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Spiked gold-and-ruby horror crown
    ctx.fillStyle = '#F7C93A';
    ctx.beginPath();
    ctx.moveTo(-16, -73 - breath);
    ctx.lineTo(-12, -93 - breath);
    ctx.lineTo(-3, -80 - breath);
    ctx.lineTo(2, -96 - breath);
    ctx.lineTo(8, -80 - breath);
    ctx.lineTo(18, -93 - breath);
    ctx.lineTo(20, -73 - breath);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D93240';
    ctx.beginPath();
    ctx.arc(2, -79 - breath, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Glowing red vampire eyes + angry brows
    ctx.fillStyle = '#FF3B30';
    ctx.beginPath();
    ctx.arc(-3, -55 - breath, 4.4, 0, Math.PI * 2);
    ctx.arc(13, -55 - breath, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-9, -62 - breath);
    ctx.lineTo(1, -59 - breath);
    ctx.moveTo(19, -62 - breath);
    ctx.lineTo(9, -59 - breath);
    ctx.stroke();
    // Snarling mouth + sharp white fangs (glows when firing!)
    ctx.fillStyle = enemy.state === 'windup' ? '#FFD15C' : '#2E111B';
    roundRectPath(ctx, -4, -47 - breath, 22, 10, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.moveTo(0, -47 - breath);
    ctx.lineTo(3, -39 - breath);
    ctx.lineTo(6, -47 - breath);
    ctx.moveTo(9, -47 - breath);
    ctx.lineTo(12, -39 - breath);
    ctx.lineTo(15, -47 - breath);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Clawed glowing attack orb during windup
    if (enemy.state === 'windup') {
      ctx.fillStyle = 'rgba(255, 59, 48, 0.45)';
      ctx.beginPath();
      ctx.arc(28, -42 - breath, 12 + Math.sin(time * 35) * 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFD15C';
      ctx.beginPath();
      ctx.arc(28, -42 - breath, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    // Floating clawed dark boots
    ctx.fillStyle = '#1B1124';
    ctx.beginPath();
    ctx.ellipse(-14, -6, 12, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(14, -6, 12, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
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

  // Custom highlight tint per special skin (pearl unicorn, slate ninja, etc.)
  const lightTint =
    skinId === 'unicorn'
      ? '#FFFFFF'
      : skinId === 'ninja'
      ? '#8D93AE'
      : skinId === 'astronaut'
      ? '#F2EDE7'
      : PALETTE.furLight;
  const headLightTint =
    skinId === 'unicorn'
      ? '#FFFFFF'
      : skinId === 'ninja'
      ? '#9BA1BA'
      : skinId === 'astronaut'
      ? '#F5F0EB'
      : '#ECC49B';

  // Volumetric comic-realistic fur gradients & lighting (cached per context/skin for zero-GC rendering)
  const usePlainFill = Boolean(options.hurt || flashColor);
  const bodyGrad = usePlainFill
    ? (options.hurt ? '#FFF3E6' : (flashColor ?? skin.fur))
    : getCachedLinearGrad(ctx, `body|${skinId}`, -16, -34, 8, -4, [
        [0, lightTint],
        [0.55, skin.fur],
        [1, skin.furDark],
      ]);

  const headGrad = usePlainFill
    ? (options.hurt ? '#FFF3E6' : (flashColor ?? skin.fur))
    : getCachedRadialGrad(ctx, `head|${skinId}`, 8, -32, 2, 10, -25, 16, [
        [0, headLightTint],
        [0.6, skin.fur],
        [1, skin.furDark],
      ]);

  const blink = !options.hurt && Math.sin(time * 1.55 + (facing > 0 ? 2.4 : 3.2)) > 0.985;

  // Back accessories for new skins (unicorn rainbow tail, ninja ribbons, wizard cloak, space pack)
  drawNewSkinBack(ctx, skinId, bob, time);

  // Back stubby paws with subtle toes (darker shaded for depth!)
  for (const px of [-17 - pawStep, 5 + pawStep]) {
    ctx.fillStyle = flashColor ?? skin.furDark;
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
  ctx.stroke();
  ctx.restore();

  // Warm comic fur sheen along upper back
  if (!options.hurt && !flashColor) {
    ctx.strokeStyle = 'rgba(255, 240, 214, 0.55)';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(-3, -20 - bob, 16, Math.PI * 1.18, Math.PI * 1.72);
    ctx.stroke();

    // Soft belly shadow fur tufts
    ctx.fillStyle = 'rgba(251, 243, 213, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, -10.5 - bob, 12, 4.5, -0.04, 0, Math.PI * 2);
    ctx.fill();

    // Delicate comic fur feathering strokes on haunch
    ctx.strokeStyle = 'rgba(92, 60, 45, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-14, -22 - bob);
    ctx.lineTo(-10, -20 - bob);
    ctx.moveTo(-12, -16 - bob);
    ctx.lineTo(-8, -15 - bob);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
  }

  // Front stubby paws with lit tops & toe dividers
  for (const px of [-12 + pawStep, 10 - pawStep]) {
    ctx.fillStyle = flashColor ?? skin.fur;
    roundRectPath(ctx, px, -9.5, 9, 9.5, 3.8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = flashColor ?? skin.furDark;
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
  ctx.fillStyle = flashColor ?? skin.furDark;
  ctx.beginPath();
  ctx.ellipse(1.5, -36.5 - bob, 4.6, 5.2, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#E08F86';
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

  // Subtle head fur rim highlight
  if (!options.hurt && !flashColor) {
    ctx.strokeStyle = 'rgba(255, 245, 224, 0.55)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(9, -28 - bob, 10.5, Math.PI * 1.15, Math.PI * 1.72);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
  }

  // Sculpted velvety front snout with slight highlight
  const snoutTop =
    skinId === 'unicorn'
      ? '#F7CBE3'
      : skinId === 'ninja'
      ? '#4A4E69'
      : skinId === 'astronaut'
      ? '#B8AFA7'
      : '#9E704D';
  const snoutGrad = flashColor
    ? flashColor
    : getCachedLinearGrad(ctx, `snout|${skinId}`, 15, -31, 25, -18, [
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

  // Rosy blush cheek with subtle feathered softness
  ctx.fillStyle = PALETTE.blush;
  ctx.globalAlpha = 0.65;
  ctx.beginPath();
  ctx.ellipse(11, -22.2 - bob, 4.1, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Expressive comic-realistic eye with iris rim & twin specular catchlights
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
  } else if (isSleepy || skinId === 'dj' || blink) {
    ctx.beginPath();
    ctx.moveTo(8, -28.8 - bob);
    ctx.quadraticCurveTo(10.8, -27.2 - bob, 13.6, -28.3 - bob);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#3B2316';
    ctx.beginPath();
    ctx.ellipse(11, -28.6 - bob, 2.9, 2.7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#140B07';
    ctx.beginPath();
    ctx.arc(11.4, -28.5 - bob, 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(10.2, -29.6 - bob, 0.95, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(12.2, -27.6 - bob, 0.5, 0, Math.PI * 2);
    ctx.fill();
    // Slight brow crease
    ctx.strokeStyle = 'rgba(44, 26, 18, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(8.2, -32.2 - bob);
    ctx.quadraticCurveTo(11, -33.2 - bob, 13.8, -32 - bob);
    ctx.stroke();
  }

  // Skin-specific signature accessories with tactile shading, folds & specular highlights!
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  if (skinId === 'scarf') {
    const scarfGrad = getCachedLinearGrad(ctx, 'acc-scarf', -2, -22, 12, -14, [
      [0, '#9ADBC1'],
      [1, '#4E947A'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = scarfGrad;
    roundRectPath(ctx, -2.5, -21.5, 15, 7, 3.5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    const flutter = Math.sin(time * 8 + walk) * 2.8;
    ctx.beginPath();
    ctx.moveTo(-1, -17 - bob);
    ctx.quadraticCurveTo(-6, -12 + flutter * 0.5 - bob, -10.5, -9 + flutter - bob);
    ctx.lineTo(-4.5, -7 + flutter - bob);
    ctx.quadraticCurveTo(-1, -12 - bob, 3, -15 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Knit rib texture lines
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(2, -20.5 - bob);
    ctx.lineTo(2, -15.5 - bob);
    ctx.moveTo(7, -20.5 - bob);
    ctx.lineTo(7, -15.5 - bob);
    ctx.stroke();
  } else if (skinId === 'dj') {
    // Metallic brushed headband + cushioned glossy earcup + pom-pom
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(8, -32 - bob, 9.8, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.strokeStyle = '#D4F1FF';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(8, -32 - bob, 9.8, Math.PI * 1.2, Math.PI * 1.78);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.5;
    const cupGrad = getCachedLinearGrad(ctx, 'acc-dj-cup', -1, -35, 6.5, -23, [
      [0, '#B2E4FC'],
      [1, '#4C9AC2'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = cupGrad;
    roundRectPath(ctx, -1.5, -34.5, 8.2, 11.5, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.ellipse(1.2, -31.5, 1.3, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Plush coral pom-pom
    const pomGrad = getCachedRadialGrad(ctx, 'acc-dj-pom', 6.5, -43.5, 1, 8, -42, 5, [
      [0, '#FFB5A7'],
      [1, '#DE5D4C'],
    ]);
    ctx.fillStyle = pomGrad;
    ctx.beginPath();
    ctx.arc(8, -42, 4.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    // Grass straw sprig
    ctx.strokeStyle = '#6AA84F';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, -21 - bob);
    ctx.lineTo(28, -15 - bob);
    ctx.moveTo(22, -21 - bob);
    ctx.lineTo(29, -19.5 - bob);
    ctx.stroke();
  } else if (skinId === 'bell') {
    // Stitched leather crimson collar + hammered shiny gold bell
    ctx.fillStyle = '#C93D38';
    roundRectPath(ctx, -1.5, -20.5 - bob, 14.5, 6, 3);
    ctx.fill();
    ctx.stroke();
    const bellGrad = getCachedRadialGrad(ctx, 'acc-bell', 10.5, -16, 1, 12, -14, 5.5, [
      [0, '#FFF5B8'],
      [0.55, '#F7D560'],
      [1, '#C48E1F'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = bellGrad;
    ctx.beginPath();
    ctx.arc(12, -14, 5.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(12, -13 - bob, 1.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(11.4, -13 - bob, 1.2, 3.2);
  } else if (skinId === 'yuzu') {
    // Folded terry-cloth towel + glossy dimpled yuzu citrus
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, 1.5, -41.5 - bob, 13.5, 5.5, 2.6);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#D6E4EB';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(3, -38.8 - bob);
    ctx.lineTo(13.5, -38.8 - bob);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    const yzGrad = getCachedRadialGrad(ctx, 'acc-yuzu', 7, -48, 1, 9, -46, 6.2, [
      [0, '#FFE07A'],
      [0.6, '#F48C25'],
      [1, '#C8560F'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = yzGrad;
    ctx.beginPath();
    ctx.arc(9, -46, 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#58A84D';
    ctx.beginPath();
    ctx.ellipse(12.5, -52.5 - bob, 4.4, 2.2, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'sky') {
    // Stitched leather aviator cap + brass-rimmed reflective goggles
    const capGrad = getCachedLinearGrad(ctx, 'acc-sky-cap', 0, -44, 16, -30, [
      [0, '#7FB2FF'],
      [1, '#2D5EC7'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.arc(8, -32, 12, Math.PI * 1.04, Math.PI * 1.94);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF7DE';
    roundRectPath(ctx, -3.5, -32.5, 7.2, 10.5, 3.2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F7C93A';
    ctx.beginPath();
    ctx.arc(14, -35.5, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const glassGrad = getCachedLinearGrad(ctx, 'acc-sky-glass', 11, -38, 17, -33, [
      [0, '#FFFFFF'],
      [0.45, '#9CEEFF'],
      [1, '#3BA8D9'],
    ]);
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.arc(14, -35.5, 2.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (skinId === 'bamboo') {
    // Woven emerald headband with bamboo plate & fluttering ribbons
    const flutter = Math.sin(time * 9 + walk) * 3;
    ctx.fillStyle = '#3F8A45';
    ctx.beginPath();
    ctx.moveTo(-2, -35 - bob);
    ctx.lineTo(-14, -39 + flutter - bob);
    ctx.lineTo(-11.5, -31 + flutter - bob);
    ctx.lineTo(-1, -31 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const bandGrad = getCachedLinearGrad(ctx, 'acc-bamboo', 0, -37, 18, -31, [
      [0, '#74CC70'],
      [1, '#327537'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = bandGrad;
    roundRectPath(ctx, -1, -37.5, 19.5, 5.8, 2.6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#B8F28B';
    ctx.beginPath();
    ctx.ellipse(7, -40.5 - bob, 4.8, 2.4, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'cactus') {
    // Patterned red bandana + molded felt cowboy hat with leather strap
    ctx.fillStyle = '#E04D42';
    ctx.beginPath();
    ctx.moveTo(-2.5, -20.5 - bob);
    ctx.lineTo(14.5, -20.5 - bob);
    ctx.lineTo(7, -9.5 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const hatGrad = getCachedLinearGrad(ctx, 'acc-cactus-hat', 0, -52, 16, -36, [
      [0, '#F0B271'],
      [1, '#B36628'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = hatGrad;
    roundRectPath(ctx, -5, -40.5, 29.5, 5.4, 2.6);
    ctx.fill();
    ctx.stroke();
    roundRectPath(ctx, 2, -51, 16, 11.5, 4.5);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#4A2E1E';
    ctx.fillRect(2.5, -43.2 - bob, 15, 3.2);
    ctx.fillStyle = '#F7D560';
    ctx.fillRect(10.5, -43.5 - bob, 3.6, 3.8);
  } else if (skinId === 'lava') {
    // Obsidian circlet + multi-layered flickering magma flame crest
    ctx.fillStyle = '#3B2828';
    roundRectPath(ctx, -0.5, -40.5 - bob, 18.5, 6.2, 3);
    ctx.fill();
    ctx.stroke();
    const flicker = Math.sin(time * 13) * 1.8;
    ctx.fillStyle = '#FF541C';
    ctx.beginPath();
    ctx.moveTo(2.5, -39 - bob);
    ctx.lineTo(5, -51 + flicker - bob);
    ctx.lineTo(9, -43 - bob);
    ctx.lineTo(12, -54 - flicker - bob);
    ctx.lineTo(15.5, -42 - bob);
    ctx.lineTo(17.5, -47 + flicker - bob);
    ctx.lineTo(16.5, -39 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF07C';
    ctx.beginPath();
    ctx.moveTo(6, -39 - bob);
    ctx.lineTo(11, -48 - flicker * 0.5 - bob);
    ctx.lineTo(14, -39 - bob);
    ctx.closePath();
    ctx.fill();
  } else if (skinId === 'knight') {
    // Lush plumed brushed-steel sallet helmet with diagonal sheen
    ctx.fillStyle = '#4B82ED';
    ctx.beginPath();
    ctx.moveTo(4, -42 - bob);
    ctx.quadraticCurveTo(-7, -55 - bob, 11, -53 - bob);
    ctx.quadraticCurveTo(14, -46 - bob, 10, -41 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    const steelGrad = getCachedLinearGrad(ctx, 'acc-knight-steel', -2, -45, 18, -28, [
      [0, '#FFFFFF'],
      [0.4, '#B9CFE3'],
      [1, '#5F778F'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = steelGrad;
    ctx.beginPath();
    ctx.arc(8, -33, 11.4, Math.PI * 1.08, Math.PI * 1.94);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#4E657C';
    roundRectPath(ctx, 11, -36 - bob, 9.5, 4.6, 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'king') {
    // Velvet royal cape with ermine trim + fluted 3D gold crown
    const sway = Math.sin(time * 7 + walk) * 2.8;
    const capeGrad = getCachedLinearGrad(ctx, 'acc-king-cape', -14, -22, 12, -5, [
      [0, '#E8534E'],
      [1, '#9E2220'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = capeGrad;
    ctx.beginPath();
    ctx.moveTo(-2, -20);
    ctx.lineTo(-15, -9 + sway);
    ctx.lineTo(-8, -4 + sway);
    ctx.lineTo(1.5, -15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    roundRectPath(ctx, -3, -21.5, 16, 6.2, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F8D947';
    ctx.beginPath();
    ctx.arc(10, -18.2, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const goldGrad = getCachedLinearGrad(ctx, 'acc-king-gold', 0, -52, 18, -38, [
      [0, '#FFF5A8'],
      [0.55, '#F8D947'],
      [1, '#C48A18'],
    ]);
    ctx.fillStyle = goldGrad;
    ctx.beginPath();
    ctx.moveTo(1, -38);
    ctx.lineTo(2, -51);
    ctx.lineTo(6.5, -43);
    ctx.lineTo(10, -53);
    ctx.lineTo(13.5, -43);
    ctx.lineTo(18, -51);
    ctx.lineTo(18, -38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#E53E3E';
    ctx.beginPath();
    ctx.arc(10, -42.5 - bob, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'kajtek') {
    // Crisp satin bow tie with specular folds & golden center knot
    const bowGrad = getCachedLinearGrad(ctx, 'acc-kajtek-bow', 0, -22, 12, -14, [
      [0, '#7DD96B'],
      [1, '#3B7D33'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = bowGrad;
    ctx.beginPath();
    ctx.moveTo(6, -18);
    ctx.lineTo(-0.5, -22.5);
    ctx.lineTo(0.8, -13.5);
    ctx.closePath();
    ctx.moveTo(6, -18);
    ctx.lineTo(12.5, -22.5);
    ctx.lineTo(11.2, -13.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(6, -18 - bob, 2.5, 0, Math.PI * 2);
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
