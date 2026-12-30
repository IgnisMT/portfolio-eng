/**
 * Automated WCAG 2.0 AAA Contrast Verifier
 * Verifies every foreground/background token pair in src/styles/tokens.css
 * exceeds >= 7.0:1 (WCAG 2.0 Level AAA for normal text).
 */

function hexToRgb(hex) {
  const clean = hex.replace('#', '').trim();
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const palettes = [
  {
    name: 'Crimson Midnight (Dark)',
    surfaces: ['#070b14', '#0e1523', '#151f32'],
    foregrounds: {
      'text-primary': '#f0f4f8',
      'text-secondary': '#c0cce0',
      'text-muted': '#a4b3cb',
      'accent-primary (gold)': '#ecc882',
      'accent-secondary (royal-amethyst)': '#b6a6e8',
      'status-online': '#82e6bc',
    },
    buttonPair: ['#f8fafc', '#7c1d2e'],
  },
  {
    name: 'Crimson Midnight (Light)',
    surfaces: ['#f5f6f8', '#ffffff', '#e8ecf2'],
    foregrounds: {
      'text-primary': '#0a1120',
      'text-secondary': '#263248',
      'text-muted': '#39465e',
      'accent-primary (bronze)': '#663f00',
      'accent-secondary (oxblood)': '#751225',
      'status-online': '#0a5938',
    },
    buttonPair: ['#ffffff', '#6e1122'],
  },
  {
    name: 'Obsidian & Champagne (Dark)',
    surfaces: ['#070c14', '#0d1623', '#142133'],
    foregrounds: {
      'text-primary': '#edf3f8',
      'text-secondary': '#bccbe0',
      'text-muted': '#a1b4cc',
      'accent-primary (gold)': '#ecc882',
      'accent-secondary (teal)': '#75dbd1',
    },
    buttonPair: ['#f8fafc', '#0f5650'],
  },
  {
    name: 'Obsidian & Champagne (Light)',
    surfaces: ['#f4f7f8', '#ffffff', '#e5ecef'],
    foregrounds: {
      'text-primary': '#0a141f',
      'text-secondary': '#243546',
      'text-muted': '#36495c',
      'accent-primary (bronze)': '#664000',
      'accent-secondary (deep-teal)': '#0b524c',
    },
    buttonPair: ['#ffffff', '#0a4d47'],
  },
  {
    name: 'Volcanic Forge (Dark)',
    surfaces: ['#0b0b0e', '#141419', '#1d1e25'],
    foregrounds: {
      'text-primary': '#f4f2ef',
      'text-secondary': '#cac6c0',
      'text-muted': '#afa9a2',
      'accent-primary (gold)': '#f0c784',
      'accent-secondary (terracotta)': '#f6b092',
    },
    buttonPair: ['#fcfaf8', '#843116'],
  },
  {
    name: 'Volcanic Forge (Light)',
    surfaces: ['#f7f5f2', '#ffffff', '#ebe6df'],
    foregrounds: {
      'text-primary': '#141210',
      'text-secondary': '#342f2b',
      'text-muted': '#49423c',
      'accent-primary (bronze)': '#633e00',
      'accent-secondary (sienna)': '#7b2b10',
    },
    buttonPair: ['#ffffff', '#73270d'],
  },
];

let failed = 0;

for (const pal of palettes) {
  console.log(`\n=== ${pal.name} ===`);
  for (const [label, fg] of Object.entries(pal.foregrounds)) {
    const worst = Math.min(...pal.surfaces.map((bg) => contrastRatio(fg, bg)));
    const pass = worst >= 7.0;
    if (!pass) failed++;
    console.log(`  ${pass ? 'PASS' : 'FAIL'}  ${label.padEnd(32)} min ratio = ${worst.toFixed(2)}:1`);
  }
  const [btnFg, btnBg] = pal.buttonPair;
  const btnRatio = contrastRatio(btnFg, btnBg);
  const btnPass = btnRatio >= 7.0;
  if (!btnPass) failed++;
  console.log(`  ${btnPass ? 'PASS' : 'FAIL'}  ${'primary-button (on-surface)'.padEnd(32)} ratio     = ${btnRatio.toFixed(2)}:1`);
}

if (failed > 0) {
  console.error(`\nWCAG 2.0 AAA audit FAILED (${failed} pairs below 7.0:1).`);
  process.exit(1);
}

console.log('\nALL palettes & modes passed WCAG 2.0 AAA (>= 7.0:1)!');
