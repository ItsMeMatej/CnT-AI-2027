// Produces web-ready logo files from the original supplied logo
// (src/assets/logo-original.webp, transparent background).
// The mark is only trimmed (empty transparent margin removed) and resized —
// never recoloured, redrawn or distorted.
import sharp from 'sharp';
import { mkdirSync, rmSync } from 'node:fs';

const SRC = 'src/assets/logo-original.webp';
rmSync('public/brand', { recursive: true, force: true });
mkdirSync('public/brand', { recursive: true });

const trimmed = await sharp(SRC).trim().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = trimmed.info;
const s = Math.max(w, h);
const clear = { r: 0, g: 0, b: 0, alpha: 0 };
const base = await sharp(trimmed.data)
  .extend({ top: Math.floor((s - h) / 2), bottom: Math.ceil((s - h) / 2), left: Math.floor((s - w) / 2), right: Math.ceil((s - w) / 2), background: clear })
  .png().toBuffer();
console.log('mark', s, 'px square');

for (const size of [64, 128, 256, 512]) {
  await sharp(base).resize(size, size).webp({ quality: 92, alphaQuality: 100 }).toFile(`public/brand/cnt-ai-mark-${size}.webp`);
}
await sharp(base).resize(512, 512).png({ compressionLevel: 9 }).toFile('public/brand/cnt-ai-mark-512.png');

// Favicons (transparent) and Apple touch icon (needs an opaque background).
await sharp(base).resize(48, 48).png().toFile('public/favicon-48.png');
await sharp(base).resize(192, 192).png().toFile('public/icon-192.png');
await sharp(base).resize(512, 512).png().toFile('public/icon-512.png');
await sharp(base).resize(140, 140).extend({ top: 20, bottom: 20, left: 20, right: 20, background: '#ffffff' }).flatten({ background: '#ffffff' }).png().toFile('public/apple-touch-icon.png');

// Open Graph image, 1200x630.
const mark = await sharp(base).resize(300, 300).png().toBuffer();
const bg = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B1426"/><stop offset="1" stop-color="#142844"/></linearGradient>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#219FE8"/><stop offset="1" stop-color="#20CDB8"/></linearGradient>
    <radialGradient id="r" cx="0.82" cy="0.38" r="0.45"><stop offset="0" stop-color="#219FE8" stop-opacity="0.35"/><stop offset="1" stop-color="#219FE8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="630" fill="url(#r)"/>
  <text x="90" y="150" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="600" letter-spacing="4" fill="#36C8EF">CnT AI</text>
  <text x="90" y="270" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="700" fill="#ffffff">Most lost customers</text>
  <text x="90" y="345" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="700" fill="#ffffff">never complain.</text>
  <text x="90" y="420" font-family="Segoe UI, Arial, sans-serif" font-size="62" font-weight="700" fill="#5FD8F3">They just stop waiting.</text>
  <rect x="90" y="480" width="120" height="6" rx="3" fill="url(#a)"/>
  <text x="90" y="540" font-family="Segoe UI, Arial, sans-serif" font-size="26" fill="#A9C3DC">Business systems &amp; automation · Skopje, North Macedonia</text>
</svg>`);
await sharp(bg).composite([{ input: mark, left: 830, top: 165 }]).png({ compressionLevel: 9 }).toFile('public/og-image.png');
console.log('done');
