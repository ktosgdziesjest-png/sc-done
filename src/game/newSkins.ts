import { SkinId } from './types';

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

const SKIN_GRAD_CACHE = new WeakMap<CanvasRenderingContext2D, Map<string, CanvasGradient>>();

function getSkinGrad(
  ctx: CanvasRenderingContext2D,
  key: string,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  stops: Array<[number, string]>
): CanvasGradient {
  let map = SKIN_GRAD_CACHE.get(ctx);
  if (!map) {
    map = new Map();
    SKIN_GRAD_CACHE.set(ctx, map);
  }
  const existing = map.get(key);
  if (existing) return existing;
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  map.set(key, g);
  return g;
}

export function drawNewSkinBack(
  ctx: CanvasRenderingContext2D,
  skinId: SkinId,
  bob: number,
  time: number
) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (skinId === 'scarf') {
    // Long fluttering striped teal-mint knit scarf tail behind back
    const sway = Math.sin(time * 7) * 3.2;
    ctx.fillStyle = '#4FB89D';
    ctx.beginPath();
    ctx.moveTo(-8, -22 - bob);
    ctx.quadraticCurveTo(-24, -23 - bob + sway * 0.4, -33, -15 - bob + sway);
    ctx.lineTo(-29, -8 - bob + sway);
    ctx.quadraticCurveTo(-20, -14 - bob + sway * 0.3, -6, -15 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cream stripe on tail
    ctx.strokeStyle = '#E6FFF6';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-24, -18 - bob + sway * 0.55);
    ctx.lineTo(-22, -12 - bob + sway * 0.55);
    ctx.stroke();
  } else if (skinId === 'dj') {
    // Pulsing cyan/coral sound wave arcs behind headphones
    const pulse = (time * 2.2) % 1;
    ctx.save();
    ctx.strokeStyle = '#59C3F0';
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.85 - pulse * 0.65;
    ctx.beginPath();
    ctx.arc(-16, -28 - bob, 7 + pulse * 8, Math.PI * 0.72, Math.PI * 1.28);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#FF6E5E';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText('♪', -30, -35 - bob + Math.sin(time * 6) * 2.2);
    ctx.restore();
  } else if (skinId === 'bell') {
    // Fluffy golden tail tuft poking out
    ctx.fillStyle = '#FFF5D6';
    ctx.beginPath();
    ctx.arc(-22, -19 - bob, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'sleepy') {
    // Dreamy floating lavender "Z" bubbles behind sleepy head
    const float = Math.sin(time * 3) * 2.8;
    ctx.save();
    ctx.fillStyle = '#6D55D6';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('z', -28, -42 - bob + float);
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('Z', -21, -52 - bob - float * 0.8);
    ctx.restore();
  } else if (skinId === 'yuzu') {
    // Rising soft white hot-spring steam curls behind back
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 2.6;
    for (let i = 0; i < 2; i++) {
      const off = (time * 1.2 + i * 0.5) % 1;
      const sx = -18 - i * 8;
      const sy = -20 - bob - off * 20;
      ctx.globalAlpha = (1 - off) * 0.85;
      ctx.beginPath();
      ctx.moveTo(sx, sy + 6);
      ctx.quadraticCurveTo(sx - 4, sy + 2, sx + 2, sy - 4);
      ctx.stroke();
    }
    ctx.restore();
  } else if (skinId === 'sky') {
    // Bold cream aviator flying scarf fluttering high behind Pola
    const wave = Math.sin(time * 11) * 4.2;
    ctx.fillStyle = '#FFF7DE';
    ctx.beginPath();
    ctx.moveTo(-4, -22 - bob);
    ctx.quadraticCurveTo(-20, -28 - bob + wave * 0.5, -35, -24 - bob + wave);
    ctx.lineTo(-32, -16 - bob + wave);
    ctx.quadraticCurveTo(-18, -20 - bob + wave * 0.4, -3, -16 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Blue stripe tip
    ctx.fillStyle = '#3B7DF5';
    ctx.beginPath();
    ctx.moveTo(-30, -23.5 - bob + wave * 0.85);
    ctx.lineTo(-35, -24 - bob + wave);
    ctx.lineTo(-32, -16 - bob + wave);
    ctx.lineTo(-27, -16.8 - bob + wave * 0.85);
    ctx.closePath();
    ctx.fill();
  } else if (skinId === 'bamboo') {
    // Cute leafy bamboo stalk strapped on back!
    ctx.fillStyle = '#53AD52';
    ctx.save();
    ctx.translate(-18, -22 - bob);
    ctx.rotate(-0.48);
    roundRect(ctx, -3, -24, 6.5, 28, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#B8F27E';
    ctx.beginPath();
    ctx.ellipse(-6, -18, 6.5, 2.8, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(7, -12, 6.2, 2.6, 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (skinId === 'lava') {
    // Fiery volcanic flame tail flickering off haunch!
    const f = Math.sin(time * 14) * 3;
    ctx.fillStyle = '#FF541C';
    ctx.beginPath();
    ctx.moveTo(-17, -17 - bob);
    ctx.quadraticCurveTo(-30, -26 - bob + f, -34, -17 - bob + f);
    ctx.quadraticCurveTo(-29, -11 - bob, -20, -13 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE45C';
    ctx.beginPath();
    ctx.moveTo(-19, -16 - bob);
    ctx.quadraticCurveTo(-27, -21 - bob + f * 0.5, -28, -16 - bob + f * 0.5);
    ctx.lineTo(-20, -14 - bob);
    ctx.closePath();
    ctx.fill();
  } else if (skinId === 'knight') {
    // Royal-blue knight capelet fluttering + peeking wooden/gold shield edge
    const sway = Math.sin(time * 7) * 2.5;
    ctx.fillStyle = '#3B7DF5';
    ctx.beginPath();
    ctx.moveTo(-6, -24 - bob);
    ctx.lineTo(-28, -12 - bob + sway);
    ctx.lineTo(-22, -5 - bob + sway);
    ctx.lineTo(-4, -14 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Shield rim on back
    ctx.fillStyle = '#D4DCE6';
    roundRect(ctx, -22, -29 - bob, 11, 15, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#E6463B';
    roundRect(ctx, -20, -26 - bob, 7, 9, 2.5);
    ctx.fill();
  } else if (skinId === 'king') {
    // Full billowing velvet crimson royal cape with snowy ermine trim & dots
    const sway = Math.sin(time * 6) * 3;
    ctx.fillStyle = '#C92828';
    ctx.beginPath();
    ctx.moveTo(-3, -24 - bob);
    ctx.quadraticCurveTo(-24, -22 - bob, -34, -8 - bob + sway);
    ctx.lineTo(-22, -3 - bob + sway);
    ctx.lineTo(-2, -13 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Ermine trim band at bottom
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(-33, -9 - bob + sway);
    ctx.lineTo(-22, -3 - bob + sway);
    ctx.lineTo(-20, -7 - bob + sway);
    ctx.lineTo(-30, -13 - bob + sway);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'kajtek') {
    // Tiny jaunty brown tail tuft
    ctx.fillStyle = '#FFE4C2';
    ctx.beginPath();
    ctx.arc(-22, -18 - bob, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'unicorn') {
    // Lush pastel 5-stripe rainbow unicorn tail!
    const sway = Math.sin(time * 5.2) * 3.8;
    const stripes = [
      { off: -5, color: '#FF6DA6' },
      { off: -2.2, color: '#FFB067' },
      { off: 0.4, color: '#FFE066' },
      { off: 3, color: '#80ED99' },
      { off: 5.4, color: '#66E3EF' },
    ];
    for (const s of stripes) {
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.moveTo(-18, -19 - bob + s.off * 0.4);
      ctx.quadraticCurveTo(-32, -26 - bob + sway + s.off, -37, -11 - bob + sway * 0.7 + s.off);
      ctx.quadraticCurveTo(-27, -13 - bob + sway * 0.4 + s.off, -17, -14 - bob + s.off * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (skinId === 'pirate') {
    // Fluttering crimson pirate sash behind belt
    const sway = Math.sin(time * 8) * 3;
    ctx.fillStyle = '#D93632';
    ctx.beginPath();
    ctx.moveTo(-14, -18 - bob);
    ctx.lineTo(-30, -14 - bob + sway);
    ctx.lineTo(-27, -7 - bob + sway);
    ctx.lineTo(-12, -13 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'ninja') {
    // Katana sword hilt angled behind ninja back!
    ctx.save();
    ctx.translate(-15, -26 - bob);
    ctx.rotate(-0.68);
    ctx.fillStyle = '#1D2234';
    roundRect(ctx, -2.5, -19, 5, 16, 1.8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F7D560';
    ctx.fillRect(-5.5, -5, 11, 3);
    ctx.strokeRect(-5.5, -5, 11, 3);
    ctx.restore();

    // Twin fluttering crimson headband tails
    const wave = Math.sin(time * 10) * 3.8;
    ctx.fillStyle = '#EC3B3B';
    ctx.beginPath();
    ctx.moveTo(-2, -33 - bob);
    ctx.quadraticCurveTo(-16, -38 - bob + wave, -29, -30 - bob + wave);
    ctx.lineTo(-26, -24 - bob + wave);
    ctx.quadraticCurveTo(-13, -30 - bob + wave * 0.5, -1, -28 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Second shorter ribbon
    ctx.beginPath();
    ctx.moveTo(-2, -30 - bob);
    ctx.quadraticCurveTo(-14, -31 - bob - wave * 0.5, -24, -22 - bob - wave * 0.6);
    ctx.lineTo(-21, -18 - bob - wave * 0.6);
    ctx.quadraticCurveTo(-11, -25 - bob, -1, -26 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'wizard') {
    // Wide starry royal indigo cloak + floating golden star wand tip!
    const flutter = Math.sin(time * 5.5) * 3;
    const cloakGrad = getSkinGrad(ctx, 'wiz-cloak', -28, -28, -6, -4, [
      [0, '#6F49C9'],
      [1, '#2D1963'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = cloakGrad;
    ctx.beginPath();
    ctx.moveTo(-4, -24);
    ctx.quadraticCurveTo(-24, -20, -32, -5 + flutter);
    ctx.lineTo(-14, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(-21, -12 + flutter * 0.5, 2, 0, Math.PI * 2);
    ctx.arc(-15, -17, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (skinId === 'astronaut') {
    // Chunky moon-suit jetpack with antenna & glowing cyan thruster puff!
    ctx.fillStyle = '#EEF3F9';
    roundRect(ctx, -26, -30 - bob, 11, 19, 3.8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FF8547';
    ctx.fillRect(-23.5, -26.5 - bob, 6, 3.2);
    ctx.fillStyle = '#4CC9F0';
    ctx.fillRect(-23.5, -21 - bob, 6, 4.5);
    // Antenna
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-21, -30 - bob);
    ctx.lineTo(-22, -39 - bob);
    ctx.stroke();
    ctx.fillStyle = '#FF595E';
    ctx.beginPath();
    ctx.arc(-22, -40 - bob, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Glowing mini thruster flame
    const flame = 4 + Math.sin(time * 22) * 2.5;
    ctx.fillStyle = '#4CC9F0';
    ctx.beginPath();
    ctx.moveTo(-24, -11 - bob);
    ctx.lineTo(-20.5, -11 + flame * 1.4 - bob);
    ctx.lineTo(-17, -11 - bob);
    ctx.closePath();
    ctx.fill();
  }
}

export function drawNewSkinAccessory(
  ctx: CanvasRenderingContext2D,
  skinId: SkinId,
  bob: number,
  time: number
) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (skinId === 'unicorn') {
    // Lush rainbow flowing mane along neck + spiral horn + sparkles
    const maneColors = ['#FF6DA6', '#FF9F68', '#FFE066', '#80ED99', '#66E3EF'];
    for (let i = 0; i < maneColors.length; i++) {
      ctx.fillStyle = maneColors[i];
      ctx.beginPath();
      ctx.ellipse(-2.5 - i * 1.5, -34 + i * 3.9 - bob, 5.8, 3.3, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    // Pastel forehead tuft
    ctx.fillStyle = '#FF8DC2';
    ctx.beginPath();
    ctx.ellipse(9, -38 - bob, 6.8, 3.6, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Iridescent golden-rainbow spiral horn
    const hornGrad = getSkinGrad(ctx, 'uni-horn', 12, -37, 19, -59, [
      [0, '#FFF3B0'],
      [0.5, '#FFD166'],
      [1, '#FF8CE0'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = hornGrad;
    ctx.beginPath();
    ctx.moveTo(9.5, -37);
    ctx.lineTo(19, -59);
    ctx.lineTo(17, -36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#C97B2E';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(11.8, -42 - bob);
    ctx.lineTo(16.8, -41 - bob);
    ctx.moveTo(13.5, -47 - bob);
    ctx.lineTo(17.5, -46 - bob);
    ctx.moveTo(15.2, -52 - bob);
    ctx.lineTo(18.2, -51.2 - bob);
    ctx.stroke();
    // Floating sparkles
    const pulse = 0.55 + Math.sin(time * 7) * 0.45;
    ctx.fillStyle = `rgba(255, 224, 102, ${pulse})`;
    ctx.beginPath();
    ctx.arc(22.5, -54 - bob, 2.4 * pulse + 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 130, 210, ${pulse})`;
    ctx.beginPath();
    ctx.arc(7, -50 - bob, 1.9 * pulse + 0.7, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'pirate') {
    // Striped red-cream sailor bandana neck scarf
    ctx.fillStyle = '#D93632';
    roundRect(ctx, -2.5, -21 - bob, 16.5, 6.2, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF5DC';
    ctx.fillRect(1.5, -19.5 - bob, 2.6, 3.2);
    ctx.fillRect(8, -19.5 - bob, 2.6, 3.2);

    // Gold hoop earring
    ctx.strokeStyle = '#FFD94D';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(1.5, -26 - bob, 3, 0, Math.PI * 2);
    ctx.stroke();

    // Eye patch strap + solid dark patch
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-1, -34 - bob);
    ctx.lineTo(19, -27 - bob);
    ctx.stroke();
    ctx.fillStyle = '#1E161B';
    ctx.beginPath();
    ctx.ellipse(10.8, -29 - bob, 4.3, 3.6, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bold oversized dark tricorn hat with gold trim & crimson feather
    ctx.fillStyle = '#2B2129';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-7, -38 - bob);
    ctx.quadraticCurveTo(9, -59 - bob, 25, -38 - bob);
    ctx.lineTo(22, -33.5 - bob);
    ctx.quadraticCurveTo(9, -39.5 - bob, -4, -33.5 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#F7D560';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-3.5, -37.5 - bob);
    ctx.quadraticCurveTo(9, -52.5 - bob, 21.5, -37.5 - bob);
    ctx.stroke();

    // Tiny white skull emblem on front of hat
    ctx.fillStyle = '#FFF9EB';
    ctx.beginPath();
    ctx.arc(9, -43.5 - bob, 2.7, 0, Math.PI * 2);
    ctx.fill();

    // Plume feather
    ctx.fillStyle = '#FF595E';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.ellipse(-4.5, -46 - bob, 8.2, 3.8, -0.58, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'ninja') {
    // Sleek full lower-face mask
    ctx.fillStyle = '#22263A';
    roundRect(ctx, -1.5, -25.5 - bob, 24, 10, 4.5);
    ctx.fill();
    ctx.stroke();
    // Subtle dark cloth fold line
    ctx.strokeStyle = '#3C4363';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(4, -22 - bob);
    ctx.lineTo(18, -20.5 - bob);
    ctx.stroke();

    // Bold crimson forehead headband + metallic shinobi plate
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#EC3B3B';
    roundRect(ctx, -2.5, -37.5 - bob, 20, 5.5, 2.4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#DCE4EE';
    roundRect(ctx, 7, -38 - bob, 8.5, 6.2, 1.8);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(9, -35 - bob);
    ctx.lineTo(13.5, -35 - bob);
    ctx.stroke();
  } else if (skinId === 'wizard') {
    // Fluffy white wizard beard tuft under chin!
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(10, -21 - bob);
    ctx.quadraticCurveTo(14, -10 - bob, 19.5, -13 - bob);
    ctx.quadraticCurveTo(22.5, -17 - bob, 18.5, -21 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gold rune clasp collar
    ctx.fillStyle = '#5B39A8';
    ctx.lineWidth = 2.4;
    roundRect(ctx, -2.5, -21.5 - bob, 16, 6.2, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD84D';
    ctx.beginPath();
    ctx.arc(9.5, -18.2 - bob, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tall crooked starry indigo wizard hat
    const hatGrad = getSkinGrad(ctx, 'wiz-hat', 0, -63, 18, -36, [
      [0, '#8A63E8'],
      [1, '#2D1963'],
    ]);
    ctx.save();
    ctx.translate(0, -bob);
    ctx.fillStyle = hatGrad;
    ctx.beginPath();
    ctx.ellipse(9, -36.5, 17.5, 4.6, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-1, -37.5);
    ctx.quadraticCurveTo(5, -56, 18.5, -63);
    ctx.quadraticCurveTo(16, -50, 16, -37.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Hat band + golden stars & crescent
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(8.5, -43.5 - bob, 2.2, 0, Math.PI * 2);
    ctx.arc(12.5, -51.5 - bob, 1.8, 0, Math.PI * 2);
    ctx.fill();
    // Little floating golden magic orb near tip
    const pulse = 0.7 + Math.sin(time * 6) * 0.3;
    ctx.fillStyle = `rgba(255, 232, 102, ${pulse})`;
    ctx.beginPath();
    ctx.arc(22.5, -60 - bob, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'astronaut') {
    // Crisp space-suit neck ring with cyan/orange tabs
    ctx.fillStyle = '#F2F6FA';
    roundRect(ctx, -3, -21.5 - bob, 18.5, 6.4, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4CC9F0';
    ctx.fillRect(0.5, -19.5 - bob, 8.5, 2.5);
    ctx.fillStyle = '#FF8547';
    ctx.fillRect(10.5, -19.5 - bob, 3.2, 2.5);

    // Wide full-head translucent round glass bubble helmet (never clips face/snout!)
    ctx.fillStyle = 'rgba(130, 224, 255, 0.2)';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(11, -28.5 - bob, 18.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(11, -28.5 - bob, 19.6, 0, Math.PI * 2);
    ctx.stroke();

    // Bright curved glass specular reflection
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(11, -28.5 - bob, 14.8, Math.PI * 1.12, Math.PI * 1.48);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.arc(2.5, -39.5 - bob, 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'chef') {
    // Charming dark curled French chef handlebar mustache!
    ctx.fillStyle = '#4A2B1D';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(21.5, -22.2 - bob);
    ctx.quadraticCurveTo(16, -23.5 - bob, 14, -19 - bob);
    ctx.quadraticCurveTo(18, -19.2 - bob, 21.8, -21 - bob);
    ctx.quadraticCurveTo(25, -19.2 - bob, 27.5, -21.2 - bob);
    ctx.quadraticCurveTo(26, -24.2 - bob, 21.5, -22.2 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp red French chef neckerchief
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#DC3B34';
    roundRect(ctx, -2.5, -21 - bob, 15.5, 6, 2.8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(5.2, -18 - bob, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Extra tall puffy white pleated chef toque hat!
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    roundRect(ctx, 0.5, -45.5 - bob, 16, 8.5, 2.5);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(2.5, -50.5 - bob, 6.2, 0, Math.PI * 2);
    ctx.arc(9.5, -53 - bob, 7.2, 0, Math.PI * 2);
    ctx.arc(15.5, -50 - bob, 5.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Clean interior white cover to erase overlapping strokes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(9, -49 - bob, 9.2, 5.4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Pleat lines
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(5, -44.5 - bob);
    ctx.lineTo(4, -39 - bob);
    ctx.moveTo(11.5, -44.5 - bob);
    ctx.lineTo(12, -39 - bob);
    ctx.stroke();
  }
}
