// Generates the emoji reference pack: a contact sheet + one SVG per hero emoji.
// Run once with `node generate.mjs`. Safe to delete afterwards.
import { writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));

const items = [
  ['char-teenager-pocket-money', '🧒', 'Teen on Pocket Money'],
  ['char-freelancer', '💻', 'The Freelancer'],
  ['char-saving-for-trip', '🎒', 'Saving for a Trip'],
  ['char-intern', '☕', 'The Intern'],
  ['char-student', '🎓', 'The Student'],
  ['char-young-family-4', '👨‍👩‍👧‍👦', 'Young Family of 4'],
  ['char-couple-before-moving', '📦', 'Couple Before Moving'],
  ['char-minus-in-bank', '📉', 'In the Red'],
  ['company-safebyte', '🛡️', 'SafeByte Industries'],
  ['company-lunamoon', '🚀', 'LunaMoon Rockets'],
  ['company-greengro', '🥦', 'GreenGro Organics'],
  ['company-chainlinkz', '🪙', 'ChainLinkz'],
  ['company-medirex', '💊', 'MediRex Pharma'],
];

// One SVG per emoji (the emoji rendered as text) — a starting reference file.
for (const [name, emoji] of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
  <rect width="128" height="128" rx="28" fill="#e0eef8"/>
  <text x="64" y="64" font-size="74" text-anchor="middle" dominant-baseline="central">${emoji}</text>
</svg>
`;
  writeFileSync(`${dir}/${name}.svg`, svg, 'utf8');
}

// Contact sheet.
const cards = items
  .map(
    ([name, emoji, label]) => `    <div class="card">
      <div class="emoji">${emoji}</div>
      <div class="label">${label}</div>
      <code>${name}.svg</code>
    </div>`
  )
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Budget Manager Simulator — Icon Reference</title>
<style>
  body { font-family: 'Space Grotesk', system-ui, sans-serif; background: linear-gradient(160deg,#e0eef8,#f6e4e6); color:#243744; margin:0; padding:40px; }
  h1 { font-weight:700; }
  p { color:#5f7686; max-width:680px; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(180px,1fr)); gap:18px; margin-top:28px; }
  .card { background:rgba(255,255,255,.55); border:1px solid rgba(255,255,255,.75); border-radius:20px; padding:20px; text-align:center; box-shadow:0 14px 34px rgba(55,122,161,.14); }
  .emoji { font-size:64px; line-height:1; }
  .label { font-weight:600; margin:12px 0 8px; }
  code { background:#377aa1; color:#fff; padding:4px 10px; border-radius:999px; font-size:.8rem; }
  h2 { margin-top:36px; color:#377aa1; text-transform:uppercase; letter-spacing:1.5px; font-size:.95rem; }
</style>
</head>
<body>
  <h1>💰 Icon Reference</h1>
  <p>These are the emojis the game currently uses for characters and companies.
  Create a replacement icon (SVG preferred, or PNG @2x) named with the exact filename shown on each card,
  and drop it into <code>client/src/assets/icons/</code>. The game swaps it in automatically; until then the emoji shows as a fallback.</p>
  <div class="grid">
${cards}
  </div>
</body>
</html>
`;
writeFileSync(`${dir}/index.html`, html, 'utf8');

console.log(`Wrote ${items.length} reference SVGs + index.html to ${dir}`);
