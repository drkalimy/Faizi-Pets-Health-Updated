import type { GalleryImage } from '../types';

/**
 * Real clinic photographs from the Faizi Pets Google Business Profile.
 * Each photo is used only here in the gallery; section photos elsewhere on
 * the site are separate files, so no image is repeated anywhere.
 */
const modules = import.meta.glob('../assets/gallery/gmb-*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>;

const META: Record<string, { title: string; alt: string }> = {
  'gmb-cat-treatment-owner': {
    title: 'Cat Treatment',
    alt: 'Veterinarian treating a cat on the examination table at Faizi Pets Health Clinic, Bahria Town Rawalpindi',
  },
  'gmb-cat-examination': {
    title: 'Cat Examination',
    alt: 'Cat being examined by the veterinary team inside Faizi Pets Health Clinic, Phase 8 Rawalpindi',
  },
  'gmb-reception-staff': {
    title: 'Reception',
    alt: 'Reception and pet supplies shop inside Faizi Pets Health Clinic, Bahria Town Phase 8, Rawalpindi',
  },
  'gmb-opd-interior': {
    title: 'OPD & Pet Supplies',
    alt: 'OPD entrance and pet supplies shelves inside Faizi Pets Health Clinic, Bahria Town Rawalpindi',
  },
  'gmb-exam-table-accessories': {
    title: 'Examination Room',
    alt: 'Examination table and pet accessories at Faizi Pets Health Clinic near Islamabad',
  },
  'gmb-pet-food-shelves': {
    title: 'Pet Food Shelves',
    alt: 'Dog and cat food shelves at Faizi Pets Health Clinic pet shop in Rawalpindi',
  },
  'gmb-accessories-stand': {
    title: 'Pet Accessories',
    alt: 'Pet accessories stand with collars and toys at Faizi Pets Health Clinic, Bahria Town',
  },
  'gmb-pet-supplies-shelves': {
    title: 'Pet Supplies',
    alt: 'Pet food and supplies shelves at Faizi Pets Health Clinic, Phase 8 Bahria Town Rawalpindi',
  },
  'gmb-pet-food-aisle': {
    title: 'Pet Food Aisle',
    alt: 'Pet food aisle at Faizi Pets Health Clinic serving Rawalpindi and Islamabad pet owners',
  },
  'gmb-shop-shelves-wide': {
    title: 'Pet Shop',
    alt: 'Wide view of the pet food and accessories shop at Faizi Pets Health Clinic Rawalpindi',
  },
  'gmb-waiting-area': {
    title: 'Waiting Area',
    alt: 'Waiting chairs and pet supplies inside Faizi Pets Health Clinic, Bahria Town Phase 8',
  },
  'gmb-shop-shelves': {
    title: 'Shop Shelves',
    alt: 'Pet care product shelves at Faizi Pets Health Clinic in Bahria Town Rawalpindi',
  },
};

const ORDER = Object.keys(META);

export const GALLERY_IMAGES: GalleryImage[] = Object.entries(modules)
  .map(([path, url]) => {
    const base = (path.split('/').pop() ?? '').replace(/\.[^.]+$/, '');
    const meta = META[base];
    return {
      id: base,
      title: meta?.title ?? base.replace(/[-_]+/g, ' '),
      alt: meta?.alt,
      url,
      order: ORDER.indexOf(base),
    };
  })
  .sort((a, b) => a.order - b.order)
  .map(({ order: _order, ...image }) => image);
