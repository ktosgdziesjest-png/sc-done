import { TILE_SIZE } from './constants';
import { LevelDef, LevelTheme } from './types';

const INK = '#2C1A12';

function roundRect(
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

function drawDoorPortalBase(
  ctx: CanvasRenderingContext2D,
  cx: number,
  gy: number,
  halfW: number,
  height: number,
  colors: [string, string, string],
  time: number
) {
  const archY = gy - height + halfW;
  const pulse = 0.88 + Math.sin(time * 4) * 0.12;
  const grad = ctx.createRadialGradient(
    cx,
    gy - height * 0.48,
    4,
    cx,
    gy - height * 0.45,
    height * 0.65
  );
  grad.addColorStop(0, colors[0]);
  grad.addColorStop(0.55, colors[1]);
  grad.addColorStop(1, colors[2]);

  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, gy);
  ctx.lineTo(cx - halfW, archY);
  ctx.arc(cx, archY, halfW, Math.PI, 0);
  ctx.lineTo(cx + halfW, gy);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, gy);
  ctx.lineTo(cx - halfW, archY);
  ctx.arc(cx, archY, halfW, Math.PI, 0);
  ctx.lineTo(cx + halfW, gy);
  ctx.closePath();
  ctx.stroke();
}

function drawMeadowDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Garden cottage terracotta-stone arch wrapped in blooming vines
  const stoneGrad = ctx.createLinearGradient(cx - 48, gy - 110, cx + 48, gy);
  stoneGrad.addColorStop(0, '#FFF1CC');
  stoneGrad.addColorStop(1, '#D6B882');
  ctx.fillStyle = stoneGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 48, gy);
  ctx.lineTo(cx - 48, gy - 58);
  ctx.arc(cx, gy - 58, 48, Math.PI, 0);
  ctx.lineTo(cx + 48, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Brick joints
  ctx.strokeStyle = 'rgba(92, 60, 45, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - 48, gy - 26);
  ctx.lineTo(cx + 48, gy - 26);
  ctx.moveTo(cx - 48, gy - 50);
  ctx.lineTo(cx + 48, gy - 50);
  ctx.stroke();

  // Warm sunlit meadow doorway
  drawDoorPortalBase(ctx, cx, gy, 28, 76, ['#FFFCE0', '#FFD85C', '#F29C2E'], time);

  // Leafy vine wreath around arch
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    const vx = cx + Math.cos(a) * 43;
    const vy = gy - 58 + Math.sin(a) * 43;
    ctx.fillStyle = i % 2 === 0 ? '#5FA848' : '#8AD066';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(vx, vy, 8, 5, a + 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (i === 1 || i === 3 || i === 5) {
      ctx.fillStyle = i === 3 ? '#FFFFFF' : '#FFB5C6';
      ctx.beginPath();
      ctx.arc(vx, vy - 2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F7C93A';
      ctx.beginPath();
      ctx.arc(vx, vy - 2, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Hanging yuzu lantern on top
  ctx.fillStyle = '#F48C25';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx, gy - 110, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#58A84D';
  ctx.beginPath();
  ctx.ellipse(cx + 6, gy - 122, 8, 4, -0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawForestDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Ancient hollow oak trunk portal with spreading roots
  const barkGrad = ctx.createLinearGradient(cx - 56, gy - 110, cx + 56, gy);
  barkGrad.addColorStop(0, '#7E5438');
  barkGrad.addColorStop(0.5, '#5D3C25');
  barkGrad.addColorStop(1, '#3D2516');
  ctx.fillStyle = barkGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(cx - 58, gy);
  ctx.quadraticCurveTo(cx - 46, gy - 26, cx - 44, gy - 72);
  ctx.quadraticCurveTo(cx - 44, gy - 118, cx, gy - 122);
  ctx.quadraticCurveTo(cx + 46, gy - 118, cx + 44, gy - 72);
  ctx.quadraticCurveTo(cx + 46, gy - 26, cx + 58, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Bark grooves
  ctx.strokeStyle = 'rgba(30, 16, 10, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 34, gy - 18);
  ctx.quadraticCurveTo(cx - 39, gy - 58, cx - 28, gy - 98);
  ctx.moveTo(cx + 32, gy - 14);
  ctx.quadraticCurveTo(cx + 39, gy - 56, cx + 27, gy - 94);
  ctx.stroke();

  // Emerald fairy hollow doorway
  drawDoorPortalBase(ctx, cx, gy, 27, 74, ['#EEFFD0', '#7FE088', '#227547'], time);

  // Draping moss cap & hanging vines
  ctx.fillStyle = '#4B9A4A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx - 48, gy - 78);
  ctx.quadraticCurveTo(cx - 28, gy - 126, cx, gy - 126);
  ctx.quadraticCurveTo(cx + 28, gy - 126, cx + 48, gy - 78);
  ctx.quadraticCurveTo(cx + 34, gy - 68, cx + 24, gy - 82);
  ctx.quadraticCurveTo(cx + 8, gy - 68, cx, gy - 84);
  ctx.quadraticCurveTo(cx - 12, gy - 68, cx - 26, gy - 80);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing forest mushrooms at the base
  for (const [mx, mr, mc] of [
    [-42, 7, '#F05B4B'],
    [41, 6, '#FF9E44'],
  ] as const) {
    ctx.fillStyle = '#F5E7B8';
    ctx.fillRect(cx + mx - 2.5, gy - 10, 5, 10);
    ctx.fillStyle = mc;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx + mx, gy - 10, mr, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Drifting fireflies
  for (let i = 0; i < 3; i++) {
    const fx = cx + Math.sin(time * 2.2 + i * 2.1) * 18;
    const fy = gy - 32 - i * 16 + Math.cos(time * 2.8 + i) * 6;
    ctx.fillStyle = '#FFF99E';
    ctx.beginPath();
    ctx.arc(fx, fy, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDesertDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Sandstone stepped pylon temple gateway
  const sandGrad = ctx.createLinearGradient(cx - 52, gy - 122, cx + 52, gy);
  sandGrad.addColorStop(0, '#FBE2A4');
  sandGrad.addColorStop(0.6, '#DFAC64');
  sandGrad.addColorStop(1, '#B37837');
  ctx.fillStyle = sandGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 54, gy);
  ctx.lineTo(cx - 46, gy - 98);
  ctx.lineTo(cx - 54, gy - 110);
  ctx.lineTo(cx + 54, gy - 110);
  ctx.lineTo(cx + 46, gy - 98);
  ctx.lineTo(cx + 54, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Teal/lapis & gold temple cornice band
  ctx.fillStyle = '#247BA0';
  ctx.fillRect(cx - 48, gy - 104, 96, 12);
  ctx.strokeRect(cx - 48, gy - 104, 96, 12);
  for (let i = -3; i <= 3; i++) {
    ctx.fillStyle = '#F7C93A';
    ctx.fillRect(cx + i * 12 - 3, gy - 101, 6, 6);
  }

  // Sunlit mirage portal
  drawDoorPortalBase(ctx, cx, gy, 28, 76, ['#FFFFE6', '#FFCF4D', '#D97B1E'], time);

  // Winged golden sun scarab emblem on lintel
  ctx.fillStyle = '#F7C93A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx - 26, gy - 84);
  ctx.quadraticCurveTo(cx - 12, gy - 94, cx, gy - 84);
  ctx.quadraticCurveTo(cx + 12, gy - 94, cx + 26, gy - 84);
  ctx.quadraticCurveTo(cx + 12, gy - 78, cx, gy - 82);
  ctx.quadraticCurveTo(cx - 12, gy - 78, cx - 26, gy - 84);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FF5C35';
  ctx.beginPath();
  ctx.arc(cx, gy - 84, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawVolcanoDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Jagged obsidian magma arch with glowing fissures
  const rockGrad = ctx.createLinearGradient(cx - 52, gy - 116, cx + 52, gy);
  rockGrad.addColorStop(0, '#4E3939');
  rockGrad.addColorStop(0.5, '#332425');
  rockGrad.addColorStop(1, '#1E1415');
  ctx.fillStyle = rockGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(cx - 52, gy);
  ctx.lineTo(cx - 54, gy - 52);
  ctx.lineTo(cx - 40, gy - 90);
  ctx.lineTo(cx - 20, gy - 116);
  ctx.lineTo(cx, gy - 106);
  ctx.lineTo(cx + 22, gy - 118);
  ctx.lineTo(cx + 42, gy - 86);
  ctx.lineTo(cx + 54, gy - 50);
  ctx.lineTo(cx + 52, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing molten magma veins
  ctx.strokeStyle = `rgba(255, 130, 36, ${0.7 + Math.sin(time * 5) * 0.25})`;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(cx - 42, gy - 28);
  ctx.lineTo(cx - 36, gy - 52);
  ctx.lineTo(cx - 44, gy - 72);
  ctx.moveTo(cx + 40, gy - 22);
  ctx.lineTo(cx + 34, gy - 48);
  ctx.lineTo(cx + 44, gy - 68);
  ctx.stroke();

  // Blazing furnace doorway
  drawDoorPortalBase(ctx, cx, gy, 28, 76, ['#FFF8C4', '#FF8E2B', '#C22214'], time);

  // Twin side flame braziers
  const flicker = Math.sin(time * 13) * 3;
  for (const bx of [-42, 42]) {
    ctx.fillStyle = '#4A383A';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    roundRect(ctx, cx + bx - 8, gy - 40, 16, 8, 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF5C1E';
    ctx.beginPath();
    ctx.moveTo(cx + bx - 7, gy - 40);
    ctx.quadraticCurveTo(cx + bx - 5, gy - 58 + flicker, cx + bx, gy - 62 - flicker);
    ctx.quadraticCurveTo(cx + bx + 6, gy - 56 - flicker, cx + bx + 7, gy - 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE875';
    ctx.beginPath();
    ctx.arc(cx + bx, gy - 45, 3.8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSkyDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Winged marble-and-gold cloud palace arch
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(cx + side * 34, gy - 64);
    ctx.quadraticCurveTo(cx + side * 68, gy - 84, cx + side * 64, gy - 102);
    ctx.quadraticCurveTo(cx + side * 46, gy - 92, cx + side * 32, gy - 82);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const marbleGrad = ctx.createLinearGradient(cx - 46, gy - 106, cx + 46, gy);
  marbleGrad.addColorStop(0, '#FFFFFF');
  marbleGrad.addColorStop(1, '#CFE5FF');
  ctx.fillStyle = marbleGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 46, gy);
  ctx.lineTo(cx - 46, gy - 60);
  ctx.arc(cx, gy - 60, 46, Math.PI, 0);
  ctx.lineTo(cx + 46, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden arch trim
  ctx.strokeStyle = '#F2C138';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx, gy - 60, 39, Math.PI, 0);
  ctx.stroke();

  // Bright cerulean-white sky portal
  drawDoorPortalBase(ctx, cx, gy, 27, 74, ['#FFFFFF', '#9AD8FF', '#4589F5'], time);

  // Spinning radiant sun crest at apex
  ctx.save();
  ctx.translate(cx, gy - 110);
  ctx.rotate(time * 0.7);
  ctx.fillStyle = '#FFD94A';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = i % 2 === 0 ? 15 : 8;
    if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawFortressDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Royal fortified stone battlement gate with iron portcullis teeth
  const wallGrad = ctx.createLinearGradient(cx - 54, gy - 122, cx + 54, gy);
  wallGrad.addColorStop(0, '#8A7A84');
  wallGrad.addColorStop(1, '#4E4149');
  ctx.fillStyle = wallGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 52, gy);
  ctx.lineTo(cx - 52, gy - 102);
  ctx.lineTo(cx - 42, gy - 102);
  ctx.lineTo(cx - 42, gy - 116);
  ctx.lineTo(cx - 24, gy - 116);
  ctx.lineTo(cx - 24, gy - 102);
  ctx.lineTo(cx - 10, gy - 102);
  ctx.lineTo(cx - 10, gy - 116);
  ctx.lineTo(cx + 10, gy - 116);
  ctx.lineTo(cx + 10, gy - 102);
  ctx.lineTo(cx + 24, gy - 102);
  ctx.lineTo(cx + 24, gy - 116);
  ctx.lineTo(cx + 42, gy - 116);
  ctx.lineTo(cx + 42, gy - 102);
  ctx.lineTo(cx + 52, gy - 102);
  ctx.lineTo(cx + 52, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Golden royal threshold glow
  drawDoorPortalBase(ctx, cx, gy, 28, 76, ['#FFF6B5', '#FFB940', '#C45324'], time);

  // Raised iron portcullis bars across top of opening
  ctx.strokeStyle = '#2B2429';
  ctx.lineWidth = 3.4;
  for (const bx of [-16, -5, 6, 17]) {
    ctx.beginPath();
    ctx.moveTo(cx + bx, gy - 72);
    ctx.lineTo(cx + bx, gy - 50);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(cx - 24, gy - 60);
  ctx.lineTo(cx + 24, gy - 60);
  ctx.stroke();

  // Heraldic crimson & gold banner crest
  ctx.fillStyle = '#D44E49';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  roundRect(ctx, cx - 14, gy - 100, 28, 22, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F7D560';
  ctx.beginPath();
  ctx.moveTo(cx - 8, gy - 84);
  ctx.lineTo(cx - 8, gy - 94);
  ctx.lineTo(cx - 3, gy - 88);
  ctx.lineTo(cx, gy - 96);
  ctx.lineTo(cx + 3, gy - 88);
  ctx.lineTo(cx + 8, gy - 94);
  ctx.lineTo(cx + 8, gy - 84);
  ctx.closePath();
  ctx.fill();
}

function drawNightDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Gothic wrought-iron crypt gate with crescent moon & twin jack-o'-lanterns
  const gateGrad = ctx.createLinearGradient(cx - 48, gy - 118, cx + 48, gy);
  gateGrad.addColorStop(0, '#443B64');
  gateGrad.addColorStop(1, '#1E1832');
  ctx.fillStyle = gateGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 50, gy);
  ctx.lineTo(cx - 46, gy - 76);
  ctx.lineTo(cx, gy - 118);
  ctx.lineTo(cx + 46, gy - 76);
  ctx.lineTo(cx + 50, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Spectral moonlit teal-violet portal
  drawDoorPortalBase(ctx, cx, gy, 27, 74, ['#E6FFFF', '#72DDF7', '#5E38A8'], time);

  // Glowing crescent moon crest
  ctx.fillStyle = '#FFEFA8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, gy - 92, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#31294B';
  ctx.beginPath();
  ctx.arc(cx + 5, gy - 94, 8.5, 0, Math.PI * 2);
  ctx.fill();

  // Twin glowing pumpkins at the base
  for (const px of [-40, 40]) {
    ctx.fillStyle = '#F2821E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx + px, gy - 10, 10, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF59C';
    ctx.fillRect(cx + px - 4, gy - 13, 2.5, 2.5);
    ctx.fillRect(cx + px + 1.5, gy - 13, 2.5, 2.5);
  }
}

function drawIceDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Faceted glacial arch with icicles and aurora mirror portal
  const iceGrad = ctx.createLinearGradient(cx - 50, gy - 118, cx + 50, gy);
  iceGrad.addColorStop(0, '#FFFFFF');
  iceGrad.addColorStop(0.5, '#AEE8FF');
  iceGrad.addColorStop(1, '#4C9EDB');
  ctx.fillStyle = iceGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 52, gy);
  ctx.lineTo(cx - 50, gy - 62);
  ctx.lineTo(cx - 28, gy - 104);
  ctx.lineTo(cx, gy - 116);
  ctx.lineTo(cx + 28, gy - 104);
  ctx.lineTo(cx + 50, gy - 62);
  ctx.lineTo(cx + 52, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Aurora shimmering doorway
  drawDoorPortalBase(ctx, cx, gy, 28, 76, ['#F0FFFF', '#63F5D2', '#3B78E7'], time);

  // Translucent icicle fringe across upper arch
  ctx.fillStyle = '#E8FAFF';
  ctx.strokeStyle = '#2B5B84';
  ctx.lineWidth = 1.8;
  for (const [ix, ih] of [
    [-22, 12],
    [-10, 17],
    [2, 14],
    [14, 18],
    [24, 11],
  ] as const) {
    ctx.beginPath();
    ctx.moveTo(cx + ix - 4, gy - 72);
    ctx.lineTo(cx + ix, gy - 72 + ih);
    ctx.lineTo(cx + ix + 4, gy - 72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Spinning snowflake crystal crest
  ctx.save();
  ctx.translate(cx, gy - 98);
  ctx.rotate(time * 0.55);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(10, 0);
    ctx.stroke();
  }
  ctx.restore();
}

function drawOceanDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Sunken nautilus stone arch adorned with pink/coral branches & pearl keystone
  for (const [side, col] of [
    [-1, '#FF7D8E'],
    [1, '#FF9E6B'],
  ] as const) {
    ctx.fillStyle = col;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx + side * 44, gy - 12);
    ctx.quadraticCurveTo(cx + side * 66, gy - 32, cx + side * 56, gy - 58);
    ctx.quadraticCurveTo(cx + side * 50, gy - 44, cx + side * 42, gy - 48);
    ctx.quadraticCurveTo(cx + side * 56, gy - 68, cx + side * 40, gy - 82);
    ctx.quadraticCurveTo(cx + side * 34, gy - 62, cx + side * 32, gy - 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const archGrad = ctx.createLinearGradient(cx - 44, gy - 108, cx + 44, gy);
  archGrad.addColorStop(0, '#62B6CB');
  archGrad.addColorStop(1, '#1B5E78');
  ctx.fillStyle = archGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 46, gy);
  ctx.lineTo(cx - 46, gy - 56);
  ctx.arc(cx, gy - 56, 46, Math.PI, 0);
  ctx.lineTo(cx + 46, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Deep aqua whirlpool portal
  drawDoorPortalBase(ctx, cx, gy, 27, 74, ['#DCFFFF', '#2EC4B6', '#0A4B6E'], time);

  // Giant glowing pearl crest at top
  ctx.fillStyle = '#FFF5F8';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, gy - 102, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(cx - 4, gy - 106, 4, 0, Math.PI * 2);
  ctx.fill();

  // Rising portal bubbles
  for (let i = 0; i < 4; i++) {
    const by = gy - ((time * 28 + i * 20) % 68) - 6;
    const bx = cx + Math.sin(time * 3 + i * 1.7) * 14;
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, by, 3.2 + (i % 2), 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawFactoryDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Riveted brass & steel industrial airlock with spinning bronze gears
  for (const [gxOff, dir] of [
    [-46, 1],
    [46, -1],
  ] as const) {
    ctx.save();
    ctx.translate(cx + gxOff, gy - 68);
    ctx.rotate(time * 1.4 * dir);
    ctx.fillStyle = '#C98A3C';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = i % 2 === 0 ? 18 : 12;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4A3A32';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const metalGrad = ctx.createLinearGradient(cx - 46, gy - 110, cx + 46, gy);
  metalGrad.addColorStop(0, '#96887D');
  metalGrad.addColorStop(0.5, '#6B5D54');
  metalGrad.addColorStop(1, '#3F3530');
  ctx.fillStyle = metalGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  roundRect(ctx, cx - 46, gy - 104, 92, 104, 16);
  ctx.fill();
  ctx.stroke();

  // Amber/yellow hazard stripe bar across header
  ctx.save();
  ctx.beginPath();
  roundRect(ctx, cx - 38, gy - 98, 76, 12, 4);
  ctx.clip();
  ctx.fillStyle = '#F7C93A';
  ctx.fillRect(cx - 40, gy - 100, 80, 16);
  ctx.fillStyle = '#2B221E';
  for (let x = -48; x < 48; x += 16) {
    ctx.beginPath();
    ctx.moveTo(cx + x, gy - 86);
    ctx.lineTo(cx + x + 8, gy - 86);
    ctx.lineTo(cx + x + 16, gy - 100);
    ctx.lineTo(cx + x + 8, gy - 100);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  roundRect(ctx, cx - 38, gy - 98, 76, 12, 4);
  ctx.stroke();

  // Warm furnace-amber airlock portal
  drawDoorPortalBase(ctx, cx, gy, 27, 74, ['#FFF8C9', '#FFB03A', '#BD4E1A'], time);

  // Corner brass rivets
  ctx.fillStyle = '#E5B263';
  for (const [rx, ry] of [
    [-38, -14],
    [38, -14],
    [-38, -48],
    [38, -48],
    [-38, -76],
    [38, -76],
  ]) {
    ctx.beginPath();
    ctx.arc(cx + rx, gy + ry, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCrystalDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Jagged amethyst crystal cluster frame surrounding an iridescent rift
  const shards: Array<[number, number, number, string]> = [
    [-46, -12, -0.35, '#9B5DE5'],
    [-34, -56, -0.25, '#C77DFF'],
    [46, -12, 0.35, '#7B2CBF'],
    [34, -56, 0.25, '#E0AAFF'],
  ];
  for (const [sx, sy, rot, col] of shards) {
    ctx.save();
    ctx.translate(cx + sx, gy + sy);
    ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-12, 16);
    ctx.lineTo(-6, -24);
    ctx.lineTo(0, -38);
    ctx.lineTo(8, -22);
    ctx.lineTo(12, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  const rockGrad = ctx.createLinearGradient(cx - 46, gy - 110, cx + 46, gy);
  rockGrad.addColorStop(0, '#5A3A7A');
  rockGrad.addColorStop(1, '#29173D');
  ctx.fillStyle = rockGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 48, gy);
  ctx.lineTo(cx - 44, gy - 68);
  ctx.lineTo(cx, gy - 112);
  ctx.lineTo(cx + 44, gy - 68);
  ctx.lineTo(cx + 48, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Iridescent cyan-magenta prism rift
  drawDoorPortalBase(ctx, cx, gy, 27, 75, ['#FFFFFF', '#FF9CEE', '#5E60CE'], time);

  // Floating diamond crystal keystone bobbing above arch
  const bob = Math.sin(time * 3.5) * 4;
  ctx.fillStyle = '#72EFDD';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx, gy - 126 + bob);
  ctx.lineTo(cx + 12, gy - 108 + bob);
  ctx.lineTo(cx, gy - 90 + bob);
  ctx.lineTo(cx - 12, gy - 108 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function drawSpaceDoor(ctx: CanvasRenderingContext2D, cx: number, gy: number, time: number) {
  // Sci-fi chamfered titanium warp ring & holographic star tunnel
  const frameGrad = ctx.createLinearGradient(cx - 50, gy - 116, cx + 50, gy);
  frameGrad.addColorStop(0, '#E2ECFA');
  frameGrad.addColorStop(0.5, '#8A9BB8');
  frameGrad.addColorStop(1, '#3D4B66');
  ctx.fillStyle = frameGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(cx - 50, gy);
  ctx.lineTo(cx - 52, gy - 62);
  ctx.lineTo(cx - 32, gy - 108);
  ctx.lineTo(cx + 32, gy - 108);
  ctx.lineTo(cx + 52, gy - 62);
  ctx.lineTo(cx + 50, gy);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Animated cosmic warp portal
  drawDoorPortalBase(ctx, cx, gy, 28, 76, ['#FFFFFF', '#64DFDF', '#3A0CA3'], time);

  // Rotating dashed holographic ring inside warp gate
  ctx.save();
  ctx.translate(cx, gy - 42);
  ctx.rotate(time * 2.1);
  ctx.strokeStyle = '#9BF6FF';
  ctx.lineWidth = 2.6;
  ctx.setLineDash([7, 7]);
  ctx.beginPath();
  ctx.arc(0, 0, 19, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Glowing side chevron indicator lights
  for (let i = 0; i < 3; i++) {
    const lit = Math.floor(time * 5) % 3 === i;
    ctx.fillStyle = lit ? '#72EFDD' : '#26334D';
    ctx.fillRect(cx - 42, gy - 22 - i * 18, 8, 6);
    ctx.fillRect(cx + 34, gy - 22 - i * 18, 8, 6);
  }

  // Top beacon antenna orb
  ctx.fillStyle = '#4CC9F0';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx, gy - 114, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

export function drawThemedGoalDoor(
  ctx: CanvasRenderingContext2D,
  level: LevelDef,
  time: number
) {
  const cx = level.goal.col * TILE_SIZE + 16;
  const gy = (level.goal.row + 2) * TILE_SIZE;
  ctx.save();
  const theme: LevelTheme = level.theme;
  switch (theme) {
    case 'meadow':
      drawMeadowDoor(ctx, cx, gy, time);
      break;
    case 'forest':
      drawForestDoor(ctx, cx, gy, time);
      break;
    case 'desert':
      drawDesertDoor(ctx, cx, gy, time);
      break;
    case 'volcano':
      drawVolcanoDoor(ctx, cx, gy, time);
      break;
    case 'sky':
      drawSkyDoor(ctx, cx, gy, time);
      break;
    case 'fortress':
      drawFortressDoor(ctx, cx, gy, time);
      break;
    case 'night':
      drawNightDoor(ctx, cx, gy, time);
      break;
    case 'ice':
      drawIceDoor(ctx, cx, gy, time);
      break;
    case 'ocean':
      drawOceanDoor(ctx, cx, gy, time);
      break;
    case 'factory':
      drawFactoryDoor(ctx, cx, gy, time);
      break;
    case 'crystal':
      drawCrystalDoor(ctx, cx, gy, time);
      break;
    case 'space':
      drawSpaceDoor(ctx, cx, gy, time);
      break;
  }
  ctx.restore();
}
