/**
 * Reports the status of every case-study image and video slot after a build.
 * Never fails the build: missing images are simply not shown on the live site.
 *
 *   ✓ published   — file present and privacy-reviewed: on the live site
 *   ! review      — file present but `reviewed: false`: NOT on the live site until approved
 *   · missing     — no file yet (add it to src/assets/case-studies/)
 */
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { caseStudies, workflowShot } from '../src/content/case-studies.ts';

const root = process.cwd();
const imgDir = join(root, 'src', 'assets', 'case-studies');
const vidDir = join(root, 'public', 'videos', 'case-studies');
const files = existsSync(imgDir) ? readdirSync(imgDir) : [];
const findImg = (base) => files.find((f) => /\.(webp|avif|png|jpe?g)$/i.test(f) && f.replace(/\.[^.]+$/, '') === base);

let published = 0;
let review = 0;
let missing = 0;
const lines = [];
for (const cs of [...caseStudies, { slug: 'workflow automation (n8n)', media: { workflowShot } }]) {
  lines.push(`\n  ${cs.slug}${cs.anonymized ? '  (anonymised — check for names, logos, domains)' : ''}`);
  for (const [key, slot] of Object.entries(cs.media)) {
    const file = findImg(slot.file);
    if (file && slot.reviewed) {
      published++;
      lines.push(`    ✓ published  ${file}`);
    } else if (file) {
      review++;
      lines.push(`    ! review     ${file}  → set media.${key}.reviewed = true once checked`);
    } else {
      missing++;
      lines.push(`    · missing    ${slot.file}.webp${slot.optional ? ' (optional)' : ''}`);
    }
  }
  for (const v of cs.videos ?? []) {
    const present = v.youtube || v.vimeo || (v.file && existsSync(join(vidDir, v.file)));
    if (present && v.reviewed) {
      published++;
      lines.push(`    ✓ published  video ${v.file ?? v.youtube ?? v.vimeo}`);
    } else if (present) {
      review++;
      lines.push(`    ! review     video ${v.file ?? v.youtube ?? v.vimeo}  → set reviewed = true once checked`);
    } else {
      missing++;
      lines.push(`    · missing    video public/videos/case-studies/${v.file}`);
    }
  }
}

console.log(`\nCase-study media: ${published} published, ${review} awaiting privacy review, ${missing} not supplied yet.`);
if (process.argv.includes('--verbose') || review > 0) console.log(lines.join('\n'));
