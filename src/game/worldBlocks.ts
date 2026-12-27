import { LevelTheme } from './types';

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

interface BlockStyle {
  brickBase: string;
  brickTop: string;
  brickBottom: string;
  brickMortar: string;
  crackColor: string;
  crackGlow?: string;
  basketBack: string;
  basketPost: string;
  slats: [string, string, string];
  slatHi: string;
  slatShadow: string;
  emptyBack: string;
  emptyPost: string;
  emptySlats: [string, string, string];
  emptyHi: string;
  fruitColors: [string, string, string]; // left, right, center
  fruitHi: [string, string, string];
  leafColor: string;
}

const WORLD_BLOCK_STYLES: Record<LevelTheme, BlockStyle> = {
  meadow: {
    brickBase: '#CF744A',
    brickTop: '#F0A47A',
    brickBottom: '#9A4B2A',
    brickMortar: INK,
    crackColor: '#4A241A',
    basketBack: '#5A2E14',
    basketPost: '#B87630',
    slats: ['#EAB66A', '#DD9A4C', '#CC8538'],
    slatHi: '#FBE1AD',
    slatShadow: '#9D6022',
    emptyBack: '#473628',
    emptyPost: '#7E654D',
    emptySlats: ['#A89075', '#998167', '#897158'],
    emptyHi: '#BEA98E',
    fruitColors: ['#E54B43', '#FFD93D', '#F78C23'],
    fruitHi: ['#FFABA6', '#FFF6B0', '#FFD096'],
    leafColor: '#56B348',
  },
  forest: {
    brickBase: '#5E7C5B',
    brickTop: '#8EB37E',
    brickBottom: '#3D543C',
    brickMortar: '#1F301E',
    crackColor: '#1B2A1A',
    basketBack: '#2E4021',
    basketPost: '#5A7D3B',
    slats: ['#9FD16B', '#7FB34F', '#618E3A'],
    slatHi: '#D5F0B0',
    slatShadow: '#426126',
    emptyBack: '#2E3427',
    emptyPost: '#5C6951',
    emptySlats: ['#849174', '#727F64', '#606B53'],
    emptyHi: '#A8B598',
    fruitColors: ['#D94A6B', '#FFE047', '#F48C25'],
    fruitHi: ['#FFAEC0', '#FFF8BE', '#FFD19A'],
    leafColor: '#3BA34E',
  },
  desert: {
    brickBase: '#D9A75F',
    brickTop: '#F7D495',
    brickBottom: '#A67232',
    brickMortar: '#523414',
    crackColor: '#4A2B0D',
    basketBack: '#5C3A14',
    basketPost: '#BA8538',
    slats: ['#F2C97D', '#E0AF5C', '#C99341'],
    slatHi: '#FFF0C2',
    slatShadow: '#916322',
    emptyBack: '#594731',
    emptyPost: '#8F7656',
    emptySlats: ['#BDA482', '#AA9170', '#967E5E'],
    emptyHi: '#D9C4A3',
    fruitColors: ['#8B46A6', '#FFD947', '#F28123'],
    fruitHi: ['#D6A2EB', '#FFF8BC', '#FFCC96'],
    leafColor: '#69A83A',
  },
  volcano: {
    brickBase: '#4D3333',
    brickTop: '#784E4B',
    brickBottom: '#2B1B1B',
    brickMortar: '#1A0F0E',
    crackColor: '#FF7B29',
    crackGlow: 'rgba(255, 132, 41, 0.55)',
    basketBack: '#2B1715',
    basketPost: '#5C342E',
    slats: ['#6E413B', '#54302B', '#3E221E'],
    slatHi: '#FF9852',
    slatShadow: '#261412',
    emptyBack: '#261C1B',
    emptyPost: '#4A3836',
    emptySlats: ['#634D4A', '#523F3D', '#423230'],
    emptyHi: '#856965',
    fruitColors: ['#FF4D2D', '#FFE047', '#FF8524'],
    fruitHi: ['#FFB29E', '#FFF8C2', '#FFD09E'],
    leafColor: '#F59E0B',
  },
  sky: {
    brickBase: '#DEE9F7',
    brickTop: '#FFFFFF',
    brickBottom: '#A2BCD9',
    brickMortar: '#47658A',
    crackColor: '#365173',
    basketBack: '#466185',
    basketPost: '#8DA9CC',
    slats: ['#F7FBFF', '#DCE9F8', '#BDCEE3'],
    slatHi: '#FFFFFF',
    slatShadow: '#7A96BA',
    emptyBack: '#5D6E82',
    emptyPost: '#899BB0',
    emptySlats: ['#B6C5D6', '#A2B2C4', '#8FA0B3'],
    emptyHi: '#D8E3EF',
    fruitColors: ['#FF80A4', '#FFE566', '#FFA94D'],
    fruitHi: ['#FFD0DF', '#FFFAC4', '#FFE0B8'],
    leafColor: '#67D1A2',
  },
  fortress: {
    brickBase: '#6B5C6E',
    brickTop: '#968499',
    brickBottom: '#433845',
    brickMortar: '#221B24',
    crackColor: '#1C141E',
    basketBack: '#2E2330',
    basketPost: '#5E4B61',
    slats: ['#8C738F', '#725A75', '#58445B'],
    slatHi: '#C8B0CC',
    slatShadow: '#3A2C3C',
    emptyBack: '#2F2930',
    emptyPost: '#564C59',
    emptySlats: ['#786C7A', '#665B69', '#544A57'],
    emptyHi: '#9B8FA0',
    fruitColors: ['#E63956', '#FFD166', '#F48C25'],
    fruitHi: ['#FF9EAF', '#FFF2B8', '#FFD09A'],
    leafColor: '#5EB87D',
  },
  night: {
    brickBase: '#3A4678',
    brickTop: '#6675B0',
    brickBottom: '#21294A',
    brickMortar: '#12162E',
    crackColor: '#9FB3FF',
    crackGlow: 'rgba(159, 179, 255, 0.45)',
    basketBack: '#1B2040',
    basketPost: '#4A528C',
    slats: ['#686FA8', '#52588F', '#3E4373'],
    slatHi: '#B0B8F2',
    slatShadow: '#262A4D',
    emptyBack: '#1F2338',
    emptyPost: '#3D4261',
    emptySlats: ['#585E80', '#4A4F6E', '#3B4059'],
    emptyHi: '#7D84AB',
    fruitColors: ['#FF6B9C', '#FFE66D', '#A78BFA'],
    fruitHi: ['#FFC4D8', '#FFFAC4', '#DDD0FF'],
    leafColor: '#4FD1C5',
  },
  ice: {
    brickBase: '#7CCCEB',
    brickTop: '#E5F9FF',
    brickBottom: '#3E8EB5',
    brickMortar: '#1D5270',
    crackColor: '#FFFFFF',
    crackGlow: 'rgba(200, 245, 255, 0.65)',
    basketBack: '#215B7A',
    basketPost: '#5EB5DE',
    slats: ['#D6F5FF', '#9FE2FA', '#6DC4E8'],
    slatHi: '#FFFFFF',
    slatShadow: '#3A89AD',
    emptyBack: '#3C6275',
    emptyPost: '#6A94A8',
    emptySlats: ['#99BDC9', '#82A8B5', '#6B92A0'],
    emptyHi: '#C8E1EB',
    fruitColors: ['#FF5C8A', '#FFE366', '#4FD1F5'],
    fruitHi: ['#FFC2D4', '#FFFAC2', '#CCF4FF'],
    leafColor: '#38BDF8',
  },
  ocean: {
    brickBase: '#288B99',
    brickTop: '#63CCD6',
    brickBottom: '#165866',
    brickMortar: '#0B333D',
    crackColor: '#07242C',
    basketBack: '#0D4352',
    basketPost: '#2993A3',
    slats: ['#F78DA7', '#E06C88', '#C2516F'],
    slatHi: '#FFD0DC',
    slatShadow: '#8A334B',
    emptyBack: '#26474D',
    emptyPost: '#4A737A',
    emptySlats: ['#6E969C', '#5C8288', '#4A6E73'],
    emptyHi: '#98BDC2',
    fruitColors: ['#FF758F', '#FFD166', '#2EC4B6'],
    fruitHi: ['#FFC7D2', '#FFF4BF', '#A8F5EC'],
    leafColor: '#3DD6A3',
  },
  factory: {
    brickBase: '#9E6240',
    brickTop: '#D4925E',
    brickBottom: '#633720',
    brickMortar: '#2B170D',
    crackColor: '#FFD166',
    crackGlow: 'rgba(255, 209, 102, 0.5)',
    basketBack: '#332018',
    basketPost: '#8F5936',
    slats: ['#E0A148', '#C2822E', '#9E661F'],
    slatHi: '#FFE19C',
    slatShadow: '#69400F',
    emptyBack: '#382B23',
    emptyPost: '#695345',
    emptySlats: ['#8C7362', '#786151', '#634F41'],
    emptyHi: '#B09684',
    fruitColors: ['#F25F3A', '#FFD15C', '#FF9F2E'],
    fruitHi: ['#FFBAA8', '#FFF4BE', '#FFD8A8'],
    leafColor: '#77B84F',
  },
  crystal: {
    brickBase: '#6A38A3',
    brickTop: '#B87BFF',
    brickBottom: '#3D1966',
    brickMortar: '#1F0A38',
    crackColor: '#F3C4FB',
    crackGlow: 'rgba(243, 196, 251, 0.65)',
    basketBack: '#260E45',
    basketPost: '#7B42BD',
    slats: ['#D68FFF', '#AD5BE0', '#8434BA'],
    slatHi: '#FCE8FF',
    slatShadow: '#571A82',
    emptyBack: '#312047',
    emptyPost: '#5A417A',
    emptySlats: ['#7B619E', '#674E87', '#533E6E'],
    emptyHi: '#A88EC9',
    fruitColors: ['#FF66C4', '#72EFDD', '#FFE066'],
    fruitHi: ['#FFC4E8', '#D1FFF8', '#FFFAC2'],
    leafColor: '#64DFDF',
  },
  space: {
    brickBase: '#4E5B8C',
    brickTop: '#9AA8D9',
    brickBottom: '#2B3359',
    brickMortar: '#11162E',
    crackColor: '#64DFDF',
    crackGlow: 'rgba(100, 223, 223, 0.7)',
    basketBack: '#121936',
    basketPost: '#4A5B94',
    slats: ['#CBD5F5', '#9EB0E0', '#7386BD'],
    slatHi: '#FFFFFF',
    slatShadow: '#465685',
    emptyBack: '#212842',
    emptyPost: '#444F70',
    emptySlats: ['#627094', '#525E80', '#424D6B'],
    emptyHi: '#8D9BBD',
    fruitColors: ['#FF66B8', '#64DFDF', '#FFE066'],
    fruitHi: ['#FFC9E6', '#CCFFF8', '#FFF8BF'],
    leafColor: '#80FFDB',
  },
};

export function drawWorldBrick(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  theme: LevelTheme,
  cracked: boolean
) {
  const st = WORLD_BLOCK_STYLES[theme] ?? WORLD_BLOCK_STYLES.meadow;
  roundRect(ctx, x + 1, y + 1, s - 2, s - 2, theme === 'space' || theme === 'factory' ? 5 : 3);
  ctx.fillStyle = st.brickBase;
  ctx.fill();

  // Top highlight & bottom bevel
  ctx.fillStyle = st.brickTop;
  ctx.fillRect(x + 3, y + 3, s - 6, 4.5);
  ctx.fillStyle = st.brickBottom;
  ctx.fillRect(x + 3, y + s - 6.5, s - 6, 4);

  // Outer ink outline
  ctx.strokeStyle = st.brickMortar;
  ctx.lineWidth = 2.6;
  ctx.stroke();

  if (theme === 'factory') {
    // Copper bolted steel plate with corner rivets & diagonal seam
    ctx.strokeStyle = st.brickMortar;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 6, y + 6, s - 12, s - 12);
    ctx.fillStyle = '#FFE08A';
    ctx.fillRect(x + 8.5, y + 8.5, 3, 3);
    ctx.fillRect(x + s - 11.5, y + 8.5, 3, 3);
    ctx.fillRect(x + 8.5, y + s - 11.5, 3, 3);
    ctx.fillRect(x + s - 11.5, y + s - 11.5, 3, 3);
  } else if (theme === 'space') {
    // Futuristic hull panel with glowing cyan energy strip
    ctx.fillStyle = '#64DFDF';
    ctx.fillRect(x + 10, y + s / 2 - 2, s - 20, 4);
    ctx.fillStyle = '#1E2547';
    ctx.fillRect(x + 6, y + 9, 4, 4);
    ctx.fillRect(x + s - 10, y + 9, 4, 4);
    ctx.fillRect(x + 6, y + s - 13, 4, 4);
    ctx.fillRect(x + s - 10, y + s - 13, 4, 4);
  } else if (theme === 'crystal') {
    // Faceted gemstone brick glint
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.beginPath();
    ctx.moveTo(x + 4, y + 4);
    ctx.lineTo(x + s - 14, y + 4);
    ctx.lineTo(x + 14, y + s - 4);
    ctx.lineTo(x + 4, y + s - 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = st.brickMortar;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 10, y + 10);
    ctx.lineTo(x + s - 10, y + s - 10);
    ctx.moveTo(x + s - 10, y + 10);
    ctx.lineTo(x + 10, y + s - 10);
    ctx.stroke();
  } else if (theme === 'ocean') {
    // Carved sea-stone blocks with shell/bubble inlays
    ctx.strokeStyle = st.brickMortar;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x + 2, y + s / 2);
    ctx.lineTo(x + s - 2, y + s / 2);
    ctx.moveTo(x + s / 2, y + 2);
    ctx.lineTo(x + s / 2, y + s / 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    ctx.beginPath();
    ctx.arc(x + 12, y + 13, 2.8, 0, Math.PI * 2);
    ctx.arc(x + 33, y + 32, 3.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (theme === 'ice') {
    // Sparkling frosted brick with diagonal sheen & snow rim
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + 3, y + 2, s - 6, 5);
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.moveTo(x + 8, y + 7);
    ctx.lineTo(x + 17, y + 7);
    ctx.lineTo(x + 8, y + s - 7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = st.brickMortar;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 2, y + s / 2);
    ctx.lineTo(x + s - 2, y + s / 2);
    ctx.moveTo(x + s / 2, y + 2);
    ctx.lineTo(x + s / 2, y + s - 2);
    ctx.stroke();
  } else {
    // Classic masonry mortar lines with biome accent details
    ctx.strokeStyle = st.brickMortar;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x + 2, y + s / 2);
    ctx.lineTo(x + s - 2, y + s / 2);
    ctx.moveTo(x + s / 2, y + 2);
    ctx.lineTo(x + s / 2, y + s / 2);
    ctx.moveTo(x + s / 4, y + s / 2);
    ctx.lineTo(x + s / 4, y + s - 2);
    ctx.moveTo(x + (s * 3) / 4, y + s / 2);
    ctx.lineTo(x + (s * 3) / 4, y + s - 2);
    ctx.stroke();

    if (theme === 'desert') {
      // Gold hieroglyph dash accent
      ctx.fillStyle = '#FFF0B8';
      ctx.fillRect(x + 8, y + 11, 10, 3);
      ctx.fillRect(x + s - 16, y + 31, 8, 3);
    } else if (theme === 'forest') {
      // Little mossy tuft hanging from top edge
      ctx.fillStyle = '#7BD35E';
      ctx.fillRect(x + 5, y + 2, 11, 4.5);
      ctx.fillRect(x + 28, y + 2, 8, 3.5);
    } else if (theme === 'volcano') {
      // Glowing ember hint in mortar seam
      ctx.fillStyle = '#FF6B2B';
      ctx.fillRect(x + 12, y + s / 2 - 1, 12, 2);
      ctx.fillRect(x + s / 2 - 1, y + 10, 2, 7);
    } else if (theme === 'sky') {
      // Gold trim band
      ctx.fillStyle = '#F7C948';
      ctx.fillRect(x + 5, y + s / 2 - 1.5, s - 10, 3);
    } else if (theme === 'night') {
      // Subtle silver crescent/star glint
      ctx.fillStyle = '#DDE5FF';
      ctx.fillRect(x + 11, y + 11, 3, 3);
      ctx.fillRect(x + 31, y + 32, 2.5, 2.5);
    }
  }

  if (cracked) {
    if (st.crackGlow) {
      ctx.strokeStyle = st.crackGlow;
      ctx.lineWidth = 5.4;
      ctx.beginPath();
      ctx.moveTo(x + 27, y + 4);
      ctx.lineTo(x + 21, y + 14);
      ctx.lineTo(x + 26, y + 22);
      ctx.lineTo(x + 17, y + 33);
      ctx.moveTo(x + 21, y + 14);
      ctx.lineTo(x + 12, y + 18);
      ctx.stroke();
    }
    ctx.strokeStyle = st.crackColor;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo(x + 27, y + 4);
    ctx.lineTo(x + 21, y + 14);
    ctx.lineTo(x + 26, y + 22);
    ctx.lineTo(x + 17, y + 33);
    ctx.moveTo(x + 21, y + 14);
    ctx.lineTo(x + 12, y + 18);
    ctx.stroke();
  }
}

export function drawWorldFruitBasket(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  col: number,
  time: number,
  theme: LevelTheme
) {
  const st = WORLD_BLOCK_STYLES[theme] ?? WORLD_BLOCK_STYLES.meadow;
  const pulse = Math.sin(time * 5 + col) * 0.5 + 0.5;
  const bob = Math.sin(time * 3.8 + col * 1.4) * 1.1;

  // Back interior behind peeking fruits
  roundRect(ctx, x + 2, y + 6, s - 4, s - 7, theme === 'space' ? 7 : 3);
  ctx.fillStyle = st.basketBack;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Corner posts peeking behind fruits
  ctx.fillStyle = st.basketPost;
  ctx.fillRect(x + 3, y + 4, 6, 12);
  ctx.fillRect(x + s - 9, y + 4, 6, 12);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 3, y + 4, 6, 12);
  ctx.strokeRect(x + s - 9, y + 4, 6, 12);

  // Left peeking fruit
  const lx = x + 14;
  const ly = y + 7 + bob * 0.7;
  ctx.fillStyle = st.leafColor;
  ctx.beginPath();
  ctx.ellipse(lx - 5, ly - 7, 4.5, 2.5, -0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = st.fruitColors[0];
  ctx.beginPath();
  ctx.arc(lx, ly, 8.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.stroke();
  ctx.fillStyle = st.fruitHi[0];
  ctx.beginPath();
  ctx.arc(lx - 2.6, ly - 2.5, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Right peeking fruit (pineapple-crowned citrus)
  const rx = x + s - 14;
  const ry = y + 6.5 - bob * 0.6;
  ctx.fillStyle = st.leafColor;
  ctx.beginPath();
  ctx.moveTo(rx - 4, ry - 6);
  ctx.lineTo(rx - 6, ry - 12);
  ctx.lineTo(rx - 1, ry - 8.5);
  ctx.lineTo(rx + 1, ry - 13);
  ctx.lineTo(rx + 3, ry - 8.5);
  ctx.lineTo(rx + 7, ry - 11.5);
  ctx.lineTo(rx + 4.5, ry - 6);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = st.fruitColors[1];
  ctx.beginPath();
  ctx.ellipse(rx, ry, 8.2, 7.5, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.stroke();
  ctx.fillStyle = st.fruitHi[1];
  ctx.beginPath();
  ctx.arc(rx - 2.4, ry - 2.2, 2.1, 0, Math.PI * 2);
  ctx.fill();

  // Center front plump fruit
  const cx = x + s / 2;
  const cy = y + 5.5 + bob;
  ctx.fillStyle = st.leafColor;
  ctx.beginPath();
  ctx.ellipse(cx + 5.5, cy - 7.5, 5, 2.6, 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = st.fruitColors[2];
  ctx.beginPath();
  ctx.arc(cx, cy, 8.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.fillStyle = st.fruitHi[2];
  ctx.beginPath();
  ctx.arc(cx - 2.8, cy - 2.7, 2.4, 0, Math.PI * 2);
  ctx.fill();

  // Front basket / container body styled to the world
  const top = y + 12;
  const h = s - 13;
  roundRect(ctx, x + 2, top, s - 4, h, theme === 'space' ? 8 : theme === 'ocean' ? 6 : 3);
  ctx.fillStyle = st.basketBack;
  ctx.fill();

  ctx.fillStyle = st.basketPost;
  ctx.fillRect(x + 3, top + 1, 7, h - 2);
  ctx.fillRect(x + s - 10, top + 1, 7, h - 2);

  if (theme === 'space') {
    // Sleek cosmic supply pod with glowing LED window
    roundRect(ctx, x + 3, top + 2, s - 6, h - 4, 6);
    ctx.fillStyle = st.slats[0];
    ctx.fill();
    ctx.fillStyle = '#1E2547';
    roundRect(ctx, x + 9, top + 9, s - 18, 13, 4);
    ctx.fill();
    ctx.fillStyle = '#64DFDF';
    ctx.fillRect(x + 12, top + 13, s - 24, 5);
  } else if (theme === 'ocean') {
    // Scalloped coral-shell basket slats
    const slatH = 9.5;
    const gap = 2.5;
    for (let i = 0; i < 3; i++) {
      const sy = top + 1 + i * (slatH + gap);
      ctx.fillStyle = st.slats[i];
      roundRect(ctx, x + 2.5, sy, s - 5, slatH, 4);
      ctx.fill();
      ctx.fillStyle = st.slatHi;
      ctx.fillRect(x + 5, sy + 1.2, s - 10, 2);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }
    // Pearl clasp at center
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(x + s / 2, top + h / 2, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  } else {
    // Horizontal biome-colored wooden / stone / brass / crystal / ice slats
    const slatH = 9.5;
    const gap = 2.5;
    for (let i = 0; i < 3; i++) {
      const sy = top + 1 + i * (slatH + gap);
      ctx.fillStyle = st.slats[i];
      ctx.fillRect(x + 2.5, sy, s - 5, slatH);
      ctx.fillStyle = st.slatHi;
      ctx.fillRect(x + 3.5, sy + 1, s - 7, 2);
      ctx.fillStyle = st.slatShadow;
      ctx.fillRect(x + 3.5, sy + slatH - 2, s - 7, 1.8);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(x + 2.5, sy, s - 5, slatH);
      // Corner nails / rivets
      ctx.fillStyle = theme === 'factory' ? '#FFE08A' : theme === 'crystal' ? '#FFFFFF' : INK;
      ctx.fillRect(x + 6, sy + 3.5, 2.5, 2.5);
      ctx.fillRect(x + s - 8.5, sy + 3.5, 2.5, 2.5);
    }

    // Extra world signature emblem
    if (theme === 'volcano') {
      ctx.fillStyle = '#FF6B2B';
      ctx.fillRect(x + s / 2 - 4, top + h / 2 - 2, 8, 4);
    } else if (theme === 'desert') {
      ctx.fillStyle = '#FFF0B8';
      ctx.beginPath();
      ctx.moveTo(x + s / 2, top + 6);
      ctx.lineTo(x + s / 2 + 6, top + h - 7);
      ctx.lineTo(x + s / 2 - 6, top + h - 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    } else if (theme === 'ice') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x + 6, top + 1, s - 12, 3.5);
    } else if (theme === 'crystal') {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(x + s / 2, top + 6);
      ctx.lineTo(x + s / 2 + 5, top + h / 2);
      ctx.lineTo(x + s / 2, top + h - 6);
      ctx.lineTo(x + s / 2 - 5, top + h / 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  // Crisp outer container stroke
  roundRect(ctx, x + 2, top, s - 4, h, theme === 'space' ? 8 : theme === 'ocean' ? 6 : 3);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.stroke();

  // Pulsing sparkle gleam so power-up baskets always pop
  if (pulse > 0.62) {
    const sx = x + s / 2 + 8;
    const sy = y - 1 + bob * 0.5;
    ctx.fillStyle = '#FFFCE0';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 4.5);
    ctx.lineTo(sx + 1.4, sy - 1.4);
    ctx.lineTo(sx + 4.5, sy);
    ctx.lineTo(sx + 1.4, sy + 1.4);
    ctx.lineTo(sx, sy + 4.5);
    ctx.lineTo(sx - 1.4, sy + 1.4);
    ctx.lineTo(sx - 4.5, sy);
    ctx.lineTo(sx - 1.4, sy - 1.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

export function drawWorldUsedBasket(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  theme: LevelTheme
) {
  const st = WORLD_BLOCK_STYLES[theme] ?? WORLD_BLOCK_STYLES.meadow;
  const top = y + 10;
  const h = s - 11;

  roundRect(ctx, x + 2, y + 4, s - 4, s - 5, theme === 'space' ? 7 : 3);
  ctx.fillStyle = st.emptyBack;
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.fillStyle = st.emptyPost;
  ctx.fillRect(x + 3, top + 1, 7, h - 2);
  ctx.fillRect(x + s - 10, top + 1, 7, h - 2);

  const slatH = 10;
  const gap = 2.5;
  for (let i = 0; i < 3; i++) {
    const sy = top + 1 + i * (slatH + gap);
    ctx.fillStyle = st.emptySlats[i];
    ctx.fillRect(x + 2.5, sy, s - 5, slatH);
    ctx.fillStyle = st.emptyHi;
    ctx.fillRect(x + 3.5, sy + 1, s - 7, 1.8);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(x + 2.5, sy, s - 5, slatH);
    ctx.fillStyle = INK;
    ctx.fillRect(x + 6, sy + 3.8, 2.2, 2.2);
    ctx.fillRect(x + s - 8.2, sy + 3.8, 2.2, 2.2);
  }

  roundRect(ctx, x + 2, top, s - 4, h, theme === 'space' ? 7 : 3);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.stroke();
}
