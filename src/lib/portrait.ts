import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/**
 * Your photo. Drop a file at src/assets/portrait.jpg (or .png / .webp / .avif) and
 * rebuild: the home and about pages, the JSON-LD Person and the OG images pick it up.
 * Until then a drawn placeholder is shown. A 4:5 crop of at least 1200×1500 works best.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/portrait.{jpg,jpeg,png,webp,avif}', { eager: true });

export const portrait: ImageMetadata | undefined = Object.values(files)[0]?.default;

export async function portraitUrl(width = 800): Promise<string | undefined> {
  if (!portrait) return undefined;
  const img = await getImage({ src: portrait, width, format: 'jpg' });
  return img.src;
}
