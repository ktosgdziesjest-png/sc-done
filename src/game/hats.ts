import { FunnyHatId } from './types';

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

const HAT_GRAD_CACHE = new WeakMap<CanvasRenderingContext2D, Map<string, CanvasGradient>>();

function getHatGrad(
  ctx: CanvasRenderingContext2D,
  key: string,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  stops: Array<[number, string]>
): CanvasGradient {
  let map = HAT_GRAD_CACHE.get(ctx);
  if (!map) {
    map = new Map();
    HAT_GRAD_CACHE.set(ctx, map);
  }
  const existing = map.get(key);
  if (existing) return existing;
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  map.set(key, g);
  return g;
}

/**
 * Draws one of 6 funny comic hats centered at bottom edge (x, y).
 * Used both as a floating brick-drop pickup and perched atop the avatar's head.
 */
export function drawFunnyHat(
  ctx: CanvasRenderingContext2D,
  hatId: FunnyHatId,
  x: number,
  y: number,
  scale = 1,
  time = 0
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (hatId === 'party') {
    // Striped cone party hat + fluffy yellow pom-pom
    const coneGrad = getHatGrad(ctx, 'party', -10, -2, 10, -24, [
      [0, '#FF5E99'],
      [0.5, '#FFD94A'],
      [1, '#5CE1E6'],
    ]);
    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(-10, 0);
    ctx.lineTo(0, -25);
    ctx.lineTo(10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Diagonal fun stripes
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, -7);
    ctx.lineTo(6, -10);
    ctx.moveTo(-4, -15);
    ctx.lineTo(3, -17);
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.fillStyle = '#FFE45E';
    ctx.beginPath();
    ctx.arc(0, -25.5, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (hatId === 'propeller') {
    // Rainbow beanie with spinning red propeller blades
    ctx.fillStyle = '#4E9AF1';
    ctx.beginPath();
    ctx.arc(0, 0, 10.5, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F8D947';
    ctx.beginPath();
    ctx.moveTo(-3, 0);
    ctx.lineTo(0, -10.5);
    ctx.lineTo(4, -9.7);
    ctx.lineTo(4, 0);
    ctx.closePath();
    ctx.fill();

    // Brim visor
    ctx.fillStyle = '#FF6B6B';
    roundRect(ctx, -11.5, -2.5, 23, 4.5, 2.2);
    ctx.fill();
    ctx.stroke();

    // Propeller stick + spinning blades
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -10.5);
    ctx.lineTo(0, -16.5);
    ctx.stroke();

    const bladeSpan = 4 + Math.abs(Math.sin(time * 22)) * 9;
    ctx.fillStyle = '#FFE066';
    roundRect(ctx, -bladeSpan, -18.5, bladeSpan * 2, 3.6, 1.8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FF4D4D';
    ctx.beginPath();
    ctx.arc(0, -16.7, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (hatId === 'viking') {
    // Iron viking dome helmet + brass rim + curved ivory horns
    // Horns first
    ctx.fillStyle = '#FFF5D6';
    ctx.beginPath();
    ctx.moveTo(-8, -6);
    ctx.quadraticCurveTo(-18, -10, -16, -22);
    ctx.quadraticCurveTo(-12, -13, -7, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(8, -6);
    ctx.quadraticCurveTo(18, -10, 16, -22);
    ctx.quadraticCurveTo(12, -13, 7, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const ironGrad = getHatGrad(ctx, 'viking', -10, -16, 10, 0, [
      [0, '#CBD5E1'],
      [0.55, '#94A3B8'],
      [1, '#475569'],
    ]);
    ctx.fillStyle = ironGrad;
    ctx.beginPath();
    ctx.arc(0, -1, 10.5, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F7C948';
    roundRect(ctx, -11.5, -3.5, 23, 4.5, 2);
    ctx.fill();
    ctx.stroke();
  } else if (hatId === 'ducky') {
    // Adorable rubber ducky sitting on the avatar's head!
    const bob = Math.sin(time * 7) * 0.8;
    ctx.fillStyle = '#FFE047';
    ctx.beginPath();
    ctx.ellipse(-1, -6 + bob, 11, 7, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Wing
    ctx.fillStyle = '#F4C430';
    ctx.beginPath();
    ctx.ellipse(-2, -5.5 + bob, 5, 3, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.fillStyle = '#FFE047';
    ctx.beginPath();
    ctx.arc(6.5, -13.5 + bob, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Orange beak
    ctx.fillStyle = '#FF7B25';
    ctx.beginPath();
    ctx.ellipse(13, -12.5 + bob, 4.2, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tiny eye + shine
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(8.2, -14.8 + bob, 1.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(7.8, -15.3 + bob, 0.45, 0, Math.PI * 2);
    ctx.fill();
  } else if (hatId === 'sombrero') {
    // Wide festive fiesta sombrero with colorful pom-poms
    ctx.fillStyle = '#F4C760';
    ctx.beginPath();
    ctx.ellipse(0, -1, 17, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Zigzag stripe on brim
    ctx.strokeStyle = '#E53E3E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, 0.5);
    ctx.lineTo(-7, -2);
    ctx.lineTo(-2, 0.5);
    ctx.lineTo(3, -2);
    ctx.lineTo(8, 0.5);
    ctx.lineTo(12, -1.5);
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#F7D560';
    ctx.beginPath();
    ctx.moveTo(-7.5, -2.5);
    ctx.quadraticCurveTo(-5, -18, 0, -18);
    ctx.quadraticCurveTo(5, -18, 7.5, -2.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#36B37E';
    roundRect(ctx, -7, -7, 14, 3.6, 1.5);
    ctx.fill();

    // Tiny brim pom-poms
    for (const px of [-14, -7, 0, 7, 14]) {
      ctx.fillStyle = px % 2 === 0 ? '#FF5E99' : '#5CE1E6';
      ctx.beginPath();
      ctx.arc(px, 3, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // 'tophat': classy magician top hat with crimson ribbon & tiny sparkle
    const silkGrad = getHatGrad(ctx, 'tophat', -8, -22, 8, 0, [
      [0, '#44415A'],
      [0.4, '#242233'],
      [1, '#12101C'],
    ]);
    ctx.fillStyle = silkGrad;
    roundRect(ctx, -8.5, -22, 17, 20, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#E03E4E';
    ctx.fillRect(-8, -7, 16, 4.5);

    ctx.fillStyle = '#2B283C';
    roundRect(ctx, -14, -3.5, 28, 4.5, 2.2);
    ctx.fill();
    ctx.stroke();

    // Glossy highlight strip
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-5.5, -19.5, 2.8, 11);
  }

  ctx.restore();
}
