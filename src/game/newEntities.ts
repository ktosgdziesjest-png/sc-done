import { Enemy, LevelTheme, Projectile } from './types';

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

const GEAR_POINTS: Array<[number, number]> = Array.from({ length: 24 }, (_, t) => {
  const a = (t / 24) * Math.PI * 2;
  const r = t % 2 === 0 ? 1 : 0.82;
  return [Math.cos(a) * r, Math.sin(a) * r];
});

let spaceNebulaCache: { key: string; canvas: HTMLCanvasElement } | null = null;
const planetGradCache = new WeakMap<CanvasRenderingContext2D, CanvasGradient>();

function drawCachedSpaceNebula(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const key = `${Math.round(w)}x${Math.round(h)}`;
  if (!spaceNebulaCache || spaceNebulaCache.key !== key) {
    if (typeof document === 'undefined') return;
    const off = document.createElement('canvas');
    off.width = Math.max(1, Math.round(w));
    off.height = Math.max(1, Math.round(h * 0.78));
    const octx = off.getContext('2d');
    if (!octx) return;

    const neb1 = octx.createRadialGradient(w * 0.28, h * 0.28, 20, w * 0.28, h * 0.28, w * 0.36);
    neb1.addColorStop(0, 'rgba(138, 76, 255, 0.34)');
    neb1.addColorStop(0.55, 'rgba(92, 48, 198, 0.14)');
    neb1.addColorStop(1, 'rgba(92, 48, 198, 0)');
    octx.fillStyle = neb1;
    octx.fillRect(0, 0, off.width, off.height);

    const neb2 = octx.createRadialGradient(w * 0.72, h * 0.34, 16, w * 0.72, h * 0.34, w * 0.32);
    neb2.addColorStop(0, 'rgba(64, 224, 255, 0.26)');
    neb2.addColorStop(0.55, 'rgba(42, 148, 200, 0.11)');
    neb2.addColorStop(1, 'rgba(42, 148, 200, 0)');
    octx.fillStyle = neb2;
    octx.fillRect(0, 0, off.width, off.height);

    spaceNebulaCache = { key, canvas: off };
  }
  ctx.drawImage(spaceNebulaCache.canvas, 0, 0, w, h * 0.78);
}

export function isNewBiomeTheme(
  theme: LevelTheme
): theme is 'ice' | 'ocean' | 'factory' | 'crystal' | 'space' {
  return (
    theme === 'ice' ||
    theme === 'ocean' ||
    theme === 'factory' ||
    theme === 'crystal' ||
    theme === 'space'
  );
}

export function drawNewBiomeBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  theme: 'ice' | 'ocean' | 'factory' | 'crystal' | 'space',
  camX: number,
  time: number
) {
  const bands =
    theme === 'ice'
      ? ['#264A85', '#3E73BA', '#67A1DF', '#9CCBF2', '#DCEEFF']
      : theme === 'ocean'
      ? ['#0A3954', '#0F5978', '#157B96', '#219EB0', '#48C4C4']
      : theme === 'factory'
      ? ['#2D1E22', '#492D29', '#6B3D2D', '#995331', '#C8783A']
      : theme === 'crystal'
      ? ['#190E2B', '#281542', '#3A1E5F', '#512A82', '#6B3FA0']
      : ['#050614', '#090B22', '#101235', '#191B4C', '#242264'];

  const bandH = Math.ceil(h / bands.length);
  for (let i = 0; i < bands.length; i++) {
    ctx.fillStyle = bands[i];
    ctx.fillRect(0, i * bandH, w, bandH + 1);
  }

  const hillBase = h * 0.7;

  if (theme === 'ice') {
    // Aurora ribbons waving across glacial sky
    ctx.save();
    for (let b = 0; b < 2; b++) {
      ctx.fillStyle = b === 0 ? 'rgba(105, 255, 218, 0.22)' : 'rgba(142, 188, 255, 0.18)';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.22 + b * 40);
      for (let x = 0; x <= w; x += 48) {
        const y = h * 0.2 + b * 42 + Math.sin(x * 0.008 + time * 0.8 + b) * 28;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h * 0.34 + b * 40);
      for (let x = w; x >= 0; x -= 48) {
        const y = h * 0.33 + b * 42 + Math.sin(x * 0.008 + time * 0.8 + b) * 28;
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Soft glacial mountain peaks so foreground ice blocks and characters pop cleanly
    for (let layer = 0; layer < 2; layer++) {
      ctx.fillStyle = layer === 0 ? '#5F8FBE' : '#8FC2E8';
      ctx.strokeStyle = layer === 0 ? 'rgba(38, 74, 133, 0.6)' : '#356091';
      ctx.lineWidth = layer === 0 ? 2 : 2.2;
      ctx.beginPath();
      ctx.moveTo(0, h);
      const step = layer === 0 ? 116 : 96;
      const spd = layer === 0 ? 0.12 : 0.22;
      const offset = (camX * spd) % step;
      const peakList: Array<{ px: number; py: number }> = [];
      for (let x = -step; x <= w + step * 2; x += step) {
        const idx = Math.floor((x + camX * spd) / step);
        const peakH = (layer === 0 ? 155 : 108) + ((Math.abs(idx * 53) % 62));
        const px = x - offset + step * 0.5;
        const py = hillBase - peakH;
        ctx.lineTo(x - offset, hillBase - peakH * 0.32 + 12);
        ctx.lineTo(px, py);
        if (layer === 1) peakList.push({ px, py });
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (layer === 1) {
        ctx.fillStyle = 'rgba(235, 248, 255, 0.88)';
        for (let p = 0; p < peakList.length; p++) {
          const { px, py } = peakList[p];
          ctx.beginPath();
          ctx.moveTo(px, py + 1.5);
          ctx.lineTo(px - 17, py + 28);
          ctx.lineTo(px - 5, py + 22);
          ctx.lineTo(px + 3, py + 30);
          ctx.lineTo(px + 16, py + 26);
          ctx.closePath();
          ctx.fill();
        }
      }
    }

    // Drifting snow flurries
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 30; i++) {
      const sx = (((i * 97 - camX * 0.35 + time * (16 + (i % 4) * 8)) % w) + w) % w;
      const sy = ((i * 61 + time * (32 + (i % 5) * 9)) % h);
      ctx.globalAlpha = 0.55 + (i % 3) * 0.15;
      ctx.beginPath();
      ctx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return;
  }

  if (theme === 'ocean') {
    // Diagonal sunlit underwater caustic shafts
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const rx = ((i * 260 - camX * 0.08 + Math.sin(time * 0.7 + i) * 35) % (w + 260)) - 100;
      ctx.fillStyle = 'rgba(200, 255, 248, 0.11)';
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx + 68, 0);
      ctx.lineTo(rx + 180, h);
      ctx.lineTo(rx + 42, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Far coral reef ridges
    ctx.fillStyle = '#11637E';
    ctx.strokeStyle = '#07354A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = -48; x <= w + 96; x += 48) {
      const wx = x + camX * 0.15;
      ctx.lineTo(x, hillBase - 78 - Math.sin(wx * 0.006) * 42 - Math.cos(wx * 0.013) * 20);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Swaying kelp silhouettes
    ctx.strokeStyle = '#1A8588';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const kx = (((i * 190 - camX * 0.28) % (w + 180)) + (w + 180)) % (w + 180) - 90;
      const sway = Math.sin(time * 1.9 + i * 1.2) * 18;
      ctx.beginPath();
      ctx.moveTo(kx, h);
      ctx.quadraticCurveTo(kx + sway, h - 120, kx - sway * 0.6, h - 220 - (i % 3) * 45);
      ctx.stroke();
    }

    // Rising ocean bubbles
    for (let i = 0; i < 18; i++) {
      const bx = (((i * 113 + Math.sin(time * 1.6 + i) * 22) % w) + w) % w;
      const by = h - (((time * (28 + (i % 4) * 10) + i * 77) % h));
      ctx.strokeStyle = 'rgba(220, 255, 255, 0.55)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(bx, by, 3 + (i % 5) * 1.4, 0, Math.PI * 2);
      ctx.stroke();
    }
    return;
  }

  if (theme === 'factory') {
    // Rotating background brass gears
    for (let i = 0; i < 5; i++) {
      const gx = (((i * 310 - camX * 0.14) % (w + 260)) + (w + 260)) % (w + 260) - 130;
      const gy = 140 + (i % 2) * 140;
      const gr = 56 + (i % 3) * 24;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(time * (i % 2 === 0 ? 0.35 : -0.28));
      ctx.fillStyle = 'rgba(130, 74, 42, 0.42)';
      ctx.strokeStyle = 'rgba(40, 20, 14, 0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let t = 0; t < GEAR_POINTS.length; t++) {
        const [px, py] = GEAR_POINTS[t];
        if (t === 0) ctx.moveTo(px * gr, py * gr);
        else ctx.lineTo(px * gr, py * gr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3C2320';
      ctx.beginPath();
      ctx.arc(0, 0, gr * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Smokestack factory skyline
    ctx.fillStyle = '#33201E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = -120; x <= w + 160; x += 120) {
      const idx = Math.floor((x + camX * 0.22) / 120);
      const off = (camX * 0.22) % 120;
      const bh = 95 + (Math.abs(idx * 37) % 90);
      ctx.lineTo(x - off, hillBase - bh);
      ctx.lineTo(x - off + 84, hillBase - bh);
      if (Math.abs(idx) % 2 === 0) {
        ctx.lineTo(x - off + 84, hillBase - bh - 48);
        ctx.lineTo(x - off + 104, hillBase - bh - 48);
        ctx.lineTo(x - off + 104, hillBase - bh + 20);
      }
      ctx.lineTo(x - off + 120, hillBase - bh + 20);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rising steam puffs
    ctx.fillStyle = 'rgba(255, 232, 204, 0.22)';
    for (let i = 0; i < 12; i++) {
      const px = (((i * 170 - camX * 0.25 + time * 14) % w) + w) % w;
      const py = h - ((time * 32 + i * 75) % (h * 0.72));
      ctx.beginPath();
      ctx.arc(px, py, 12 + (i % 4) * 6, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (theme === 'crystal') {
    // Hanging glowing stalactites along cavern ceiling
    for (let i = 0; i < 14; i++) {
      const sx = (((i * 130 - camX * 0.16) % (w + 140)) + (w + 140)) % (w + 140) - 70;
      const sh = 65 + (i % 4) * 32;
      ctx.fillStyle = i % 2 === 0 ? '#7E4AB8' : '#533080';
      ctx.strokeStyle = '#1E0E33';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx - 24, 0);
      ctx.lineTo(sx, sh);
      ctx.lineTo(sx + 24, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Glowing background crystal clusters
    for (let i = 0; i < 9; i++) {
      const cx = (((i * 210 - camX * 0.24) % (w + 200)) + (w + 200)) % (w + 200) - 100;
      const ch = 120 + (i % 3) * 45;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(114, 239, 221, 0.35)' : 'rgba(224, 170, 255, 0.32)';
      ctx.beginPath();
      ctx.moveTo(cx - 26, h);
      ctx.lineTo(cx - 8, hillBase - ch);
      ctx.lineTo(cx + 12, hillBase - ch + 22);
      ctx.lineTo(cx + 32, h);
      ctx.closePath();
      ctx.fill();
    }

    // Floating prism dust motes
    for (let i = 0; i < 22; i++) {
      const mx = (((i * 97 + time * 12 + Math.sin(time + i) * 18) % w) + w) % w;
      const my = ((i * 67 + Math.cos(time * 0.9 + i) * 36) % h);
      ctx.fillStyle = i % 2 === 0 ? '#72EFDD' : '#F4B8FF';
      ctx.globalAlpha = 0.45 + Math.sin(time * 3 + i) * 0.3;
      ctx.beginPath();
      ctx.arc(mx, my, 2.5 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return;
  }

  // 'space' theme: cached nebula glows, starfield, ringed gas giant, distant moon ridges
  drawCachedSpaceNebula(ctx, w, h);

  // Twinkling starfield
  for (let i = 0; i < 48; i++) {
    const sx = ((i * 179 - camX * 0.04) % w + w) % w;
    const sy = (i * 83 + 17) % Math.max(120, Math.floor(h * 0.72));
    ctx.globalAlpha = 0.35 + Math.sin(time * (2 + (i % 4)) + i) * 0.45;
    ctx.fillStyle = i % 5 === 0 ? '#9BF6FF' : i % 4 === 0 ? '#FFEFA8' : '#FFFFFF';
    const sz = i % 6 === 0 ? 3.5 : 2.2;
    ctx.fillRect(sx, sy, sz, sz);
  }
  ctx.globalAlpha = 1;

  // Giant ringed planet
  const px = w * 0.78 - (camX * 0.02) % 90;
  const py = h * 0.24;
  ctx.save();
  ctx.translate(px, py);
  ctx.rotate(-0.26);
  ctx.strokeStyle = 'rgba(148, 224, 255, 0.55)';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.ellipse(0, 0, 96, 22, 0, Math.PI, Math.PI * 2);
  ctx.stroke();

  let pGrad = planetGradCache.get(ctx);
  if (!pGrad) {
    pGrad = ctx.createRadialGradient(-20, -20, 8, 0, 0, 56);
    pGrad.addColorStop(0, '#96F2FF');
    pGrad.addColorStop(0.55, '#4A6FA5');
    pGrad.addColorStop(1, '#1B2452');
    planetGradCache.set(ctx, pGrad);
  }
  ctx.fillStyle = pGrad;
  ctx.strokeStyle = '#0D122E';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 54, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(182, 238, 255, 0.75)';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.ellipse(0, 0, 96, 22, 0, 0, Math.PI);
  ctx.stroke();
  ctx.restore();

  // Lunar asteroid ridges
  ctx.fillStyle = '#242A54';
  ctx.strokeStyle = '#101433';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (let x = -48; x <= w + 96; x += 48) {
    const wx = x + camX * 0.16;
    ctx.lineTo(x, hillBase - 42 - Math.abs(Math.sin(wx * 0.0055)) * 68);
  }
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export function drawNewProjectile(ctx: CanvasRenderingContext2D, proj: Projectile): boolean {
  const r = proj.radius;
  switch (proj.kind) {
    case 'iceShard':
      ctx.fillStyle = '#D4F8FF';
      ctx.strokeStyle = '#1F5C8C';
      ctx.beginPath();
      ctx.moveTo(r + 6, 0);
      ctx.lineTo(-r, -r * 0.65);
      ctx.lineTo(-r * 0.4, 0);
      ctx.lineTo(-r, r * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      return true;
    case 'inkBlob':
      ctx.fillStyle = '#25264A';
      ctx.strokeStyle = '#72EFDD';
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.beginPath();
      ctx.arc(-r * 0.35, -r * 0.35, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      return true;
    case 'plasma':
      ctx.fillStyle = '#72EFDD';
      ctx.strokeStyle = INK;
      ctx.beginPath();
      ctx.arc(0, 0, r + 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-2, -2, r * 0.45, 0, Math.PI * 2);
      ctx.fill();
      return true;
    case 'crystalShard':
      ctx.fillStyle = '#E0AAFF';
      ctx.strokeStyle = '#3C096C';
      ctx.beginPath();
      ctx.moveTo(0, -r - 3);
      ctx.lineTo(r * 0.75, 0);
      ctx.lineTo(0, r + 3);
      ctx.lineTo(-r * 0.75, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      return true;
    case 'laser':
      ctx.fillStyle = '#FF5E7E';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      roundRect(ctx, -r - 7, -r * 0.45, (r + 7) * 2, r * 0.9, 4);
      ctx.fill();
      ctx.stroke();
      return true;
    default:
      return false;
  }
}

export function drawNewEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  time: number,
  flash: boolean
): boolean {
  const bob = Math.sin(enemy.walkDist * 0.22 + enemy.id) * 2.5;
  const wing = Math.sin(time * 13 + enemy.id) * 9;

  switch (enemy.kind) {
    // ── WORLD 6: ICE ──
    case 'yeti': {
      ctx.fillStyle = flash ? '#FFF' : '#EDF6FF';
      ctx.beginPath();
      ctx.ellipse(0, -19 + bob, 19, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Shaggy brow tufts
      ctx.fillStyle = flash ? '#FFF' : '#B9DCF7';
      roundRect(ctx, -14, -27 + bob, 28, 16, 7);
      ctx.fill();
      ctx.stroke();
      // Horns
      ctx.fillStyle = '#738EA8';
      ctx.beginPath();
      ctx.moveTo(-14, -34 + bob);
      ctx.lineTo(-20, -45 + bob);
      ctx.lineTo(-7, -37 + bob);
      ctx.closePath();
      ctx.moveTo(14, -34 + bob);
      ctx.lineTo(20, -45 + bob);
      ctx.lineTo(7, -37 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Angry icy eyes
      ctx.fillStyle = '#1E2D45';
      ctx.beginPath();
      ctx.arc(-5, -20 + bob, 3, 0, Math.PI * 2);
      ctx.arc(6, -20 + bob, 3, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }
    case 'iceSlime': {
      const sq = Math.sin(time * 6 + enemy.id) * 2.2;
      ctx.fillStyle = flash ? '#FFF' : 'rgba(130, 224, 255, 0.9)';
      ctx.beginPath();
      ctx.moveTo(-18 - sq, 0);
      ctx.quadraticCurveTo(-18, -32 + sq, 0, -30 + sq);
      ctx.quadraticCurveTo(18, -32 + sq, 18 + sq, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(-6, -18 + sq, 5, 3, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(-4, -10, 2.5, 0, Math.PI * 2);
      ctx.arc(7, -10, 2.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }
    case 'snowOwl': {
      ctx.fillStyle = flash ? '#FFF' : '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(-6, -18);
      ctx.lineTo(-28, -28 + wing);
      ctx.lineTo(-20, -10 + wing * 0.4);
      ctx.closePath();
      ctx.moveTo(6, -18);
      ctx.lineTo(28, -28 + wing);
      ctx.lineTo(20, -10 + wing * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -18, 14, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFBE3B';
      ctx.beginPath();
      ctx.arc(-5, -21, 3.8, 0, Math.PI * 2);
      ctx.arc(5, -21, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F48C25';
      ctx.beginPath();
      ctx.moveTo(-3, -16);
      ctx.lineTo(3, -16);
      ctx.lineTo(0, -11);
      ctx.closePath();
      ctx.fill();
      return true;
    }

    // ── WORLD 7: OCEAN ──
    case 'crab': {
      const snap = Math.sin(time * 8 + enemy.id) * 0.16;
      // Big red claws
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 19, -20 + bob * 0.5);
        ctx.rotate(side * (-0.3 + snap));
        ctx.fillStyle = flash ? '#FFF' : '#E54B3C';
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0.3, Math.PI * 2 - 0.3);
        ctx.lineTo(0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = flash ? '#FFF' : '#F25F4C';
      ctx.beginPath();
      ctx.ellipse(0, -13 + bob * 0.4, 17, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Stalk eyes
      for (const ex of [-6, 6]) {
        ctx.strokeStyle = INK;
        ctx.beginPath();
        ctx.moveTo(ex, -22);
        ctx.lineTo(ex, -30);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex, -30, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(ex + 1, -30, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      return true;
    }
    case 'jellyfish': {
      const pulse = Math.sin(time * 4.5 + enemy.id) * 3;
      // Trailing tentacles
      ctx.strokeStyle = '#FF9CEE';
      ctx.lineWidth = 2.6;
      for (let t = -2; t <= 2; t++) {
        ctx.beginPath();
        ctx.moveTo(t * 5, -14);
        ctx.quadraticCurveTo(
          t * 5 + Math.sin(time * 6 + t) * 5,
          -4,
          t * 6,
          6 + (t % 2) * 3
        );
        ctx.stroke();
      }
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      ctx.fillStyle = flash ? '#FFF' : 'rgba(255, 133, 210, 0.88)';
      ctx.beginPath();
      ctx.arc(0, -16, 16 + pulse * 0.4, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(-5, -21, 2.5, 0, Math.PI * 2);
      ctx.arc(5, -21, 2.5, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }
    case 'pufferfish': {
      const puff = enemy.state === 'windup' ? 4 : Math.sin(time * 4) * 1.5;
      ctx.fillStyle = flash ? '#FFF' : '#F6C453';
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const rad = (i % 2 === 0 ? 19 : 14) + puff;
        const px = Math.cos(a) * rad;
        const py = -18 + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFF2C6';
      ctx.beginPath();
      ctx.ellipse(2, -12, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(6, -21, 2.8, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    // ── WORLD 8: FACTORY ──
    case 'robot': {
      const warn = enemy.state === 'windup';
      ctx.fillStyle = flash ? '#FFF' : '#7E8C9A';
      roundRect(ctx, -16, -34 + bob, 32, 26, 6);
      ctx.fill();
      ctx.stroke();
      // Antenna
      ctx.strokeStyle = INK;
      ctx.beginPath();
      ctx.moveTo(0, -34 + bob);
      ctx.lineTo(0, -44 + bob);
      ctx.stroke();
      ctx.fillStyle = warn ? '#FF3B30' : '#FFD15C';
      ctx.beginPath();
      ctx.arc(0, -44 + bob, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Visor screen
      ctx.fillStyle = warn ? '#FF4D4D' : '#40E0D0';
      roundRect(ctx, -10, -28 + bob, 22, 10, 3);
      ctx.fill();
      ctx.stroke();
      // Wheel tread base
      ctx.fillStyle = '#3B3F46';
      roundRect(ctx, -15, -9, 30, 9, 4);
      ctx.fill();
      ctx.stroke();
      return true;
    }
    case 'gearDrone': {
      ctx.save();
      ctx.translate(0, -18);
      ctx.rotate(time * 5);
      ctx.fillStyle = flash ? '#FFF' : '#C98A3C';
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = i % 2 === 0 ? 20 : 13;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#FF4D4D';
      ctx.beginPath();
      ctx.arc(0, -18, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      return true;
    }
    case 'steamTurret': {
      ctx.fillStyle = flash ? '#FFF' : '#A96B42';
      roundRect(ctx, -16, -24, 32, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#5B4C45';
      roundRect(ctx, 2, -26, 20, 12, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = enemy.state === 'windup' ? '#FFE66D' : '#FF7B2E';
      ctx.beginPath();
      ctx.arc(-4, -14, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    // ── WORLD 9: CRYSTAL ──
    case 'crystalGolem': {
      ctx.fillStyle = flash ? '#FFF' : '#8A4FFF';
      ctx.beginPath();
      ctx.moveTo(-16, 0);
      ctx.lineTo(-19, -22 + bob);
      ctx.lineTo(-8, -38 + bob);
      ctx.lineTo(8, -40 + bob);
      ctx.lineTo(19, -22 + bob);
      ctx.lineTo(16, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D9B8FF';
      ctx.beginPath();
      ctx.moveTo(-6, -34 + bob);
      ctx.lineTo(6, -36 + bob);
      ctx.lineTo(10, -16 + bob);
      ctx.lineTo(-2, -14 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#72EFDD';
      ctx.beginPath();
      ctx.arc(-5, -22 + bob, 3, 0, Math.PI * 2);
      ctx.arc(7, -22 + bob, 3, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }
    case 'sporeBat': {
      ctx.fillStyle = flash ? '#FFF' : '#72EFDD';
      ctx.beginPath();
      ctx.moveTo(-4, -18);
      ctx.quadraticCurveTo(-24, -36 + wing, -30, -10 + wing * 0.4);
      ctx.lineTo(-10, -12);
      ctx.closePath();
      ctx.moveTo(4, -18);
      ctx.quadraticCurveTo(24, -36 + wing, 30, -10 + wing * 0.4);
      ctx.lineTo(10, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#48247A';
      ctx.beginPath();
      ctx.arc(0, -18, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFF';
      ctx.beginPath();
      ctx.arc(-4, -19, 2.4, 0, Math.PI * 2);
      ctx.arc(4, -19, 2.4, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }
    case 'prismWisp': {
      ctx.save();
      ctx.translate(0, -20);
      ctx.rotate(time * 1.4);
      ctx.fillStyle = flash ? '#FFF' : '#FF9CEE';
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(14, 0);
      ctx.lineTo(0, 18);
      ctx.lineTo(-14, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return true;
    }

    // ── WORLD 10: SPACE ──
    case 'alienBlob': {
      ctx.fillStyle = flash ? '#FFF' : '#58E68C';
      ctx.beginPath();
      ctx.ellipse(0, -17 + bob, 17, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Antenna
      ctx.beginPath();
      ctx.moveTo(0, -32 + bob);
      ctx.lineTo(6, -42 + bob);
      ctx.stroke();
      ctx.fillStyle = '#FFE66D';
      ctx.beginPath();
      ctx.arc(6, -42 + bob, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Big cyclops eye
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(3, -19 + bob, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#191B4C';
      ctx.beginPath();
      ctx.arc(5, -19 + bob, 3.6, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }
    case 'ufo': {
      ctx.fillStyle = '#72EFDD';
      ctx.beginPath();
      ctx.arc(0, -20, 11, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = flash ? '#FFF' : '#A9B6D1';
      ctx.beginPath();
      ctx.ellipse(0, -17, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (const lx of [-11, 0, 11]) {
        ctx.fillStyle = Math.floor(time * 8 + lx) % 2 === 0 ? '#FFE66D' : '#FF5E7E';
        ctx.beginPath();
        ctx.arc(lx, -16, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      return true;
    }
    case 'astroSlime': {
      ctx.fillStyle = flash ? '#FFF' : '#6457F0';
      roundRect(ctx, -16, -34 + bob, 32, 34, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#242264';
      ctx.beginPath();
      ctx.arc(3, -20 + bob, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FF5E7E';
      ctx.beginPath();
      ctx.arc(5, -20 + bob, 3.8, 0, Math.PI * 2);
      ctx.fill();
      return true;
    }

    // ── 5 NEW BOSSES ──
    case 'boss': {
      const breath = Math.sin(time * 4) * 3;
      if (enemy.bossId === 'frostKing') {
        ctx.fillStyle = flash ? '#FFF' : '#6AB8F5';
        ctx.beginPath();
        ctx.ellipse(0, -34 - breath, 30, 32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Jagged ice crown
        ctx.fillStyle = '#D4F8FF';
        ctx.beginPath();
        ctx.moveTo(-22, -58 - breath);
        ctx.lineTo(-18, -86 - breath);
        ctx.lineTo(-6, -66 - breath);
        ctx.lineTo(0, -94 - breath);
        ctx.lineTo(8, -66 - breath);
        ctx.lineTo(19, -86 - breath);
        ctx.lineTo(22, -58 - breath);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-9, -40 - breath, 5, 0, Math.PI * 2);
        ctx.arc(10, -40 - breath, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E3C72';
        ctx.beginPath();
        ctx.arc(-9, -40 - breath, 2.2, 0, Math.PI * 2);
        ctx.arc(10, -40 - breath, 2.2, 0, Math.PI * 2);
        ctx.fill();
        return true;
      }
      if (enemy.bossId === 'kraken') {
        // Waving tentacles
        ctx.strokeStyle = '#6A2E7A';
        ctx.lineWidth = 8;
        for (let t = -2; t <= 2; t++) {
          ctx.beginPath();
          ctx.moveTo(t * 10, -24);
          ctx.quadraticCurveTo(
            t * 16 + Math.sin(time * 5 + t) * 10,
            -8,
            t * 18,
            2
          );
          ctx.stroke();
        }
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.fillStyle = flash ? '#FFF' : '#9B5DE5';
        ctx.beginPath();
        ctx.ellipse(0, -42 - breath, 30, 32, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFE66D';
        ctx.beginPath();
        ctx.arc(-10, -40 - breath, 5.5, 0, Math.PI * 2);
        ctx.arc(10, -40 - breath, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        return true;
      }
      if (enemy.bossId === 'megaBot') {
        ctx.fillStyle = flash ? '#FFF' : '#7A8694';
        roundRect(ctx, -30, -68 - breath, 60, 56, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#C98A3C';
        roundRect(ctx, -36, -54 - breath, 12, 28, 4);
        ctx.fill();
        ctx.stroke();
        roundRect(ctx, 24, -54 - breath, 12, 28, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = enemy.state === 'windup' ? '#FF3B30' : '#72EFDD';
        roundRect(ctx, -20, -56 - breath, 40, 16, 5);
        ctx.fill();
        ctx.stroke();
        return true;
      }
      if (enemy.bossId === 'crystalQueen') {
        // Floating prism wings
        for (const side of [-1, 1]) {
          ctx.fillStyle = '#72EFDD';
          ctx.beginPath();
          ctx.moveTo(side * 16, -42 - breath);
          ctx.lineTo(side * 46, -70 - breath);
          ctx.lineTo(side * 38, -24 - breath);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = flash ? '#FFF' : '#C77DFF';
        ctx.beginPath();
        ctx.moveTo(0, -88 - breath);
        ctx.lineTo(26, -42 - breath);
        ctx.lineTo(0, -4 - breath);
        ctx.lineTo(-26, -42 - breath);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(-8, -44 - breath, 4.2, 0, Math.PI * 2);
        ctx.arc(8, -44 - breath, 4.2, 0, Math.PI * 2);
        ctx.fill();
        return true;
      }
      if (enemy.bossId === 'starLord') {
        ctx.fillStyle = '#1E1A42';
        ctx.beginPath();
        ctx.moveTo(-36, -64 - breath);
        ctx.lineTo(36, -64 - breath);
        ctx.lineTo(42, -6 - breath);
        ctx.lineTo(-42, -6 - breath);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = flash ? '#FFF' : '#4CC9F0';
        roundRect(ctx, -24, -76 - breath, 48, 38, 16);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FF5E7E';
        roundRect(ctx, -18, -62 - breath, 36, 12, 4);
        ctx.fill();
        ctx.stroke();
        // Golden star crest
        ctx.fillStyle = '#FFE66D';
        ctx.beginPath();
        ctx.arc(0, -82 - breath, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        return true;
      }
      return false;
    }

    default:
      return false;
  }
}
