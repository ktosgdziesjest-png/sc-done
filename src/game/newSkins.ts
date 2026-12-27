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

  if (skinId === 'unicorn') {
    // Flowing pastel rainbow unicorn tail!
    const sway = Math.sin(time * 5.2) * 3.5;
    const stripes = [
      { off: -3, color: '#FF70A6' },
      { off: 0, color: '#FFD166' },
      { off: 3, color: '#70E4EF' },
    ];
    for (const s of stripes) {
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.moveTo(-18, -18 - bob + s.off * 0.5);
      ctx.quadraticCurveTo(-30, -24 - bob + sway + s.off, -34, -10 - bob + sway * 0.7 + s.off);
      ctx.quadraticCurveTo(-26, -12 - bob + sway * 0.4 + s.off, -17, -14 - bob + s.off * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (skinId === 'ninja') {
    // Twin fluttering crimson headband tails
    const wave = Math.sin(time * 10) * 3.5;
    ctx.fillStyle = '#E53E3E';
    ctx.beginPath();
    ctx.moveTo(-2, -32 - bob);
    ctx.quadraticCurveTo(-14, -36 - bob + wave, -24, -29 - bob + wave);
    ctx.lineTo(-21, -24 - bob + wave);
    ctx.quadraticCurveTo(-12, -30 - bob + wave * 0.5, -1, -28 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'wizard') {
    // Flowing starry indigo cloak behind body
    const flutter = Math.sin(time * 5.5) * 2.5;
    const cloakGrad = ctx.createLinearGradient(-22, -26 - bob, -6, -4 - bob);
    cloakGrad.addColorStop(0, '#5B39A8');
    cloakGrad.addColorStop(1, '#2D1A5E');
    ctx.fillStyle = cloakGrad;
    ctx.beginPath();
    ctx.moveTo(-4, -22 - bob);
    ctx.quadraticCurveTo(-22, -18 - bob, -26, -5 - bob + flutter);
    ctx.lineTo(-14, -8 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'astronaut') {
    // Compact white life-support backpack with LED
    ctx.fillStyle = '#E6EEF5';
    roundRect(ctx, -23.5, -28 - bob, 9.5, 17, 3.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#56CFE1';
    ctx.fillRect(-21, -24 - bob, 4.5, 4);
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
    // Rainbow flowing mane along neck + iridescent spiral unicorn horn + sparkles!
    const maneColors = ['#FF70A6', '#FF9F68', '#FFD166', '#80ED99', '#70E4EF'];
    for (let i = 0; i < maneColors.length; i++) {
      ctx.fillStyle = maneColors[i];
      ctx.beginPath();
      ctx.ellipse(-2 - i * 1.4, -33 + i * 3.8 - bob, 5.2, 3.1, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Pastel forehead tuft
    ctx.fillStyle = '#FF90C2';
    ctx.beginPath();
    ctx.ellipse(9, -37.5 - bob, 6.2, 3.4, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Iridescent golden-rainbow spiral horn
    const hornGrad = ctx.createLinearGradient(12, -37 - bob, 19, -56 - bob);
    hornGrad.addColorStop(0, '#FFF3B0');
    hornGrad.addColorStop(0.5, '#FFD166');
    hornGrad.addColorStop(1, '#FF8CE0');
    ctx.fillStyle = hornGrad;
    ctx.beginPath();
    ctx.moveTo(10, -37 - bob);
    ctx.lineTo(18.5, -56 - bob);
    ctx.lineTo(16.5, -36 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Spiral grooves on horn
    ctx.strokeStyle = '#C97B2E';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(12, -41.5 - bob);
    ctx.lineTo(16.5, -40.5 - bob);
    ctx.moveTo(13.5, -46 - bob);
    ctx.lineTo(17, -45.2 - bob);
    ctx.moveTo(15.2, -50.5 - bob);
    ctx.lineTo(17.7, -49.9 - bob);
    ctx.stroke();

    // Floating fairy sparkle near horn tip
    const pulse = 0.55 + Math.sin(time * 7) * 0.45;
    ctx.fillStyle = `rgba(255, 255, 255, ${pulse})`;
    ctx.beginPath();
    ctx.arc(21.5, -52 - bob, 2.2 * pulse + 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255, 166, 224, ${pulse})`;
    ctx.beginPath();
    ctx.arc(9, -49 - bob, 1.8 * pulse + 0.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'pirate') {
    // Striped red-cream sailor bandana neck scarf
    ctx.fillStyle = '#D63E3A';
    roundRect(ctx, -2, -21 - bob, 16, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF5DC';
    ctx.fillRect(2, -19.5 - bob, 2.5, 3);
    ctx.fillRect(8, -19.5 - bob, 2.5, 3);

    // Eye patch strap
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -33 - bob);
    ctx.lineTo(18, -26 - bob);
    ctx.stroke();

    // Classic dark pirate tricorn hat with gold trim & white skull dot
    ctx.fillStyle = '#2B2129';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-4, -37 - bob);
    ctx.quadraticCurveTo(8, -55 - bob, 22, -37 - bob);
    ctx.lineTo(20, -34 - bob);
    ctx.quadraticCurveTo(9, -39 - bob, -2, -34 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#F7D560';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-1, -37 - bob);
    ctx.quadraticCurveTo(9, -49 - bob, 19.5, -37 - bob);
    ctx.stroke();

    // Red plume feather
    ctx.fillStyle = '#FF5E5B';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(-3, -44 - bob, 6.5, 3.2, -0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'ninja') {
    // Sleek charcoal scarf mask over lower snout
    ctx.fillStyle = '#2B2D42';
    roundRect(ctx, -1, -24 - bob, 22, 8.5, 4);
    ctx.fill();
    ctx.stroke();

    // Crimson forehead headband + metallic shuriken plate
    ctx.fillStyle = '#E53E3E';
    roundRect(ctx, -2, -36 - bob, 19, 5, 2.2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#CBD5E1';
    roundRect(ctx, 7, -36.5 - bob, 7.5, 5.8, 1.8);
    ctx.fill();
    ctx.stroke();
  } else if (skinId === 'wizard') {
    // Gold rune clasp collar
    ctx.fillStyle = '#5B39A8';
    roundRect(ctx, -2, -21 - bob, 16, 6, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFD84D';
    ctx.beginPath();
    ctx.arc(10, -18 - bob, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tall starry indigo wizard hat
    const hatGrad = ctx.createLinearGradient(0, -58 - bob, 18, -36 - bob);
    hatGrad.addColorStop(0, '#7B52D6');
    hatGrad.addColorStop(1, '#2B1858');
    ctx.fillStyle = hatGrad;
    ctx.beginPath();
    ctx.ellipse(9, -36.5 - bob, 15, 4.2, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -37.5 - bob);
    ctx.quadraticCurveTo(6, -54 - bob, 17, -60 - bob);
    ctx.lineTo(15.5, -37.5 - bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Golden stars on hat
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(8.5, -43.5 - bob, 1.8, 0, Math.PI * 2);
    ctx.arc(12, -50 - bob, 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (skinId === 'astronaut') {
    // White space suit collar ring with cyan accent
    ctx.fillStyle = '#F2F6FA';
    roundRect(ctx, -2.5, -21.5 - bob, 17.5, 6.2, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#56CFE1';
    ctx.fillRect(1, -19.5 - bob, 10, 2.2);

    // Glossy translucent round space bubble helmet!
    ctx.fillStyle = 'rgba(160, 232, 255, 0.24)';
    ctx.strokeStyle = '#E2EFF7';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(10.5, -27 - bob, 15.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(10.5, -27 - bob, 16.5, 0, Math.PI * 2);
    ctx.stroke();

    // Specular bubble gleam
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(10.5, -27 - bob, 12.2, Math.PI * 1.15, Math.PI * 1.52);
    ctx.stroke();
  } else if (skinId === 'chef') {
    // Red French chef neckerchief
    ctx.fillStyle = '#D9413A';
    roundRect(ctx, -2, -21 - bob, 15, 5.8, 2.8);
    ctx.fill();
    ctx.stroke();

    // Puffy white chef toque hat!
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    roundRect(ctx, 1, -43 - bob, 15, 7, 2.2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(3.5, -46.5 - bob, 5.5, 0, Math.PI * 2);
    ctx.arc(9.5, -48.5 - bob, 6.2, 0, Math.PI * 2);
    ctx.arc(14.5, -46 - bob, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Clean interior white cover to erase overlapping strokes
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(9, -45.5 - bob, 8.2, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
