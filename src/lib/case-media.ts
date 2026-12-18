/**
 * Case-study media resolution (build time).
 *
 * Images: any file in src/assets/case-studies/ named after a slot's `file`
 * (.webp, .avif, .png, .jpg or .jpeg) is picked up and optimised by Astro.
 * Videos: files in public/videos/case-studies/.
 *
 * What a slot renders:
 *   file present + reviewed      → the image (dev and live site)
 *   file present + NOT reviewed  → dev: image with a "privacy review" badge · live site: nothing
 *   file missing                 → dev: an intentional placeholder naming the file · live site: nothing
 * The live site therefore never shows a broken image, an unreviewed image or a placeholder.
 */
import type { ImageMetadata } from 'astro';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCase, type CaseId, type MediaSlot, type VideoSlot } from '../content/case-studies';

const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/case-studies/*.{webp,avif,png,jpg,jpeg}', {
  eager: true,
});
const exts = ['webp', 'avif', 'png', 'jpg', 'jpeg'];

export const isDev = import.meta.env.DEV;

export function findImage(file: string): ImageMetadata | undefined {
  for (const ext of exts) {
    const hit = images[`/src/assets/case-studies/${file}.${ext}`];
    if (hit) return hit.default;
  }
  return undefined;
}

export type SlotState = 'show' | 'review' | 'placeholder' | 'hidden';

export function slotState(slot: MediaSlot | undefined): SlotState {
  if (!slot) return 'hidden';
  const img = findImage(slot.file);
  if (img) return slot.reviewed ? 'show' : isDev ? 'review' : 'hidden';
  return isDev ? 'placeholder' : 'hidden';
}

export function getSlot(caseId: CaseId, key: string): MediaSlot | undefined {
  return getCase(caseId).media[key];
}

/** Slot keys that render something in this build (images, or dev placeholders). Optional slots without a file are skipped. */
export function visibleSlots(caseId: CaseId, keys: string[]): string[] {
  return keys.filter((k) => {
    const slot = getSlot(caseId, k);
    const state = slotState(slot);
    if (state === 'hidden') return false;
    if (state === 'placeholder' && slot?.optional) return false;
    return true;
  });
}

/** Slots that have a real image in this build (never placeholders). */
export function realSlots(caseId: CaseId, keys: string[]): string[] {
  return keys.filter((k) => {
    const s = slotState(getSlot(caseId, k));
    return s === 'show' || s === 'review';
  });
}

export function videoFileExists(file: string) {
  return existsSync(join(process.cwd(), 'public', 'videos', 'case-studies', file));
}

export type VideoState = 'show' | 'review' | 'placeholder' | 'hidden';
export function videoState(v: VideoSlot): VideoState {
  const present = Boolean(v.youtube || v.vimeo || (v.file && videoFileExists(v.file)));
  if (present) return v.reviewed ? 'show' : isDev ? 'review' : 'hidden';
  return isDev ? 'placeholder' : 'hidden';
}
