import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/**
 * Mohan's photo, two crops of the same picture:
 * - src/assets/portrait.jpg: 4:5 portrait (home about section, about page, JSON-LD Person image)
 * - src/assets/avatar.jpg: square face crop (author bylines, the about OG card)
 * If a file is missing, a drawn placeholder or initials are shown instead.
 * On the site the photo sits in a cool monochrome and warms to full colour on hover.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/portrait.{jpg,jpeg,png,webp,avif}', { eager: true });
const avatars = import.meta.glob<{ default: ImageMetadata }>('../assets/avatar.{jpg,jpeg,png,webp,avif}', { eager: true });

export const portrait: ImageMetadata | undefined = Object.values(files)[0]?.default;
export const avatar: ImageMetadata | undefined = Object.values(avatars)[0]?.default;

export async function portraitUrl(width = 800): Promise<string | undefined> {
  if (!portrait) return undefined;
  const img = await getImage({ src: portrait, width, format: 'jpg' });
  return img.src;
}
