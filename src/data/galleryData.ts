import type { GalleryImage } from '../types';

/**
 * Gallery data auto-discovered from `src/assets/gallery/`.
 * Real photographs are loaded automatically without placeholder SVGs.
 */
const modules = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>;

const TITLE_MAP: Record<string, string> = {
  'consultation-room': 'Consultation Room',
  'opd-reception-pharmacy': 'OPD Reception & Pet Supplies',
  'groomed-cat-patient': 'Groomed Pet Patient',
  'diagnostic-lab': 'Diagnostic Laboratory',
  'surgery-suite': 'Surgery Suite',
  'pet-boarding': 'Pet Boarding & Lodging',
};

const toTitle = (filename: string): string => {
  const base = filename.replace(/\.[^.]+$/, '').toLowerCase();
  if (TITLE_MAP[base]) return TITLE_MAP[base];
  return base
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export const GALLERY_IMAGES: GalleryImage[] = Object.entries(modules)
  .map(([path, url], index) => {
    const filename = path.split('/').pop() ?? `image-${index + 1}`;
    return {
      id: `gallery-${index + 1}`,
      title: toTitle(filename),
      url,
    };
  })
  .sort((a, b) => a.title.localeCompare(b.title));

