export type RoomCategory = 'Living Room' | 'Bedroom' | 'Dining Room' | 'Office';

export interface RoomCardItem {
  id: RoomCategory;
  title: string;
  image: string;
  alt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: RoomCategory;
  image: string;
  imagePosition?: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  imagePosition?: string;
  alt: string;
}

export const SHOWROOM_INFO = {
  brandName: '45 Degree',
  fullBrandName: '45 Degree Furniture',
  tagline: 'The Art of Comfort',
  city: 'Islamabad',
  country: 'Pakistan',
  addressLine1: 'Shop #58, Near Corporate Centro',
  addressLine2: 'Golra Road Furniture Market, Islamabad',
  hoursStandard: 'Saturday – Thursday: 11:00 AM – 9:00 PM',
  hoursFriday: 'Friday: 4:00 PM – 8:00 PM',
  phoneDisplay: '0331 2777017',
  phoneHref: 'tel:+923312777017',
  whatsappNumber: '923312777017',
  email: 'info@45degreefurniture.com',
  website: '45degreefurniture.com',
  mapsUrl: 'https://maps.google.com/?q=Corporate+Centro+Golra+Road+Islamabad+Pakistan',
  logoPrimary: '/assets/aistudio/WhatsApp_2Image_2026-12-14_at_5.38.39_PM_b9f861fa.jpeg',
  logoEmblem: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_5.38.39_PM_2f2bed8f.jpeg',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SHOWROOM_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/new_hero_living_1797601946318.jpg',
  alt: '45 Degree modern luxury living room showroom display',
};

export const ROOM_CATEGORIES: RoomCardItem[] = [
  {
    id: 'Living Room',
    title: 'Living Room',
    image: '/src/assets/images/new_living_sofa_1797601947095.jpg',
    alt: 'Living Room',
  },
  {
    id: 'Bedroom',
    title: 'Bedroom',
    image: '/src/assets/images/new_bedroom_bed_1797601947964.jpg',
    alt: 'Bedroom',
  },
  {
    id: 'Dining Room',
    title: 'Dining Room',
    image: '/src/assets/images/new_dining_set_1797601946920.jpg',
    alt: 'Dining Room',
  },
  {
    id: 'Office',
    title: 'Office Furniture',
    image: '/src/assets/images/new_office_desk_1797601948033.jpg',
    alt: 'Office Furniture',
  },
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: 'curved-boucle-sofa',
    name: 'Curved Bouclé Sofa',
    category: 'Living Room',
    image: '/src/assets/images/new_hero_living_1797601946318.jpg',
    imagePosition: 'object-[50%_70%]',
    alt: 'Curved Bouclé Sofa',
  },
  {
    id: 'linen-lounge-sofa',
    name: 'Linen Lounge Sofa',
    category: 'Living Room',
    image: '/src/assets/images/new_living_sofa_1797601947095.jpg',
    imagePosition: 'object-center',
    alt: 'Linen Lounge Sofa',
  },
  {
    id: 'upholstered-platform-bed',
    name: 'Upholstered Platform Bed',
    category: 'Bedroom',
    image: '/src/assets/images/new_bedroom_bed_1797601947964.jpg',
    imagePosition: 'object-center',
    alt: 'Upholstered Platform Bed',
  },
  {
    id: 'monolith-dining-table',
    name: 'Monolith Dining Table',
    category: 'Dining Room',
    image: '/src/assets/images/new_dining_set_1797601946920.jpg',
    imagePosition: 'object-center',
    alt: 'Monolith Dining Table',
  },
  {
    id: 'sculpted-writing-desk',
    name: 'Sculpted Writing Desk',
    category: 'Office',
    image: '/src/assets/images/new_office_desk_1797601948033.jpg',
    imagePosition: 'object-center',
    alt: 'Sculpted Writing Desk',
  },
  {
    id: 'curved-lounge-chairs',
    name: 'Curved Lounge Chairs',
    category: 'Living Room',
    image: '/src/assets/images/new_lounge_chair_1797601950220.jpg',
    imagePosition: 'object-center',
    alt: 'Curved Lounge Chairs',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-living',
    title: 'Living Space',
    image: '/src/assets/images/new_hero_living_1797601946318.jpg',
    alt: 'Living Space',
  },
  {
    id: 'gallery-dining',
    title: 'Dining Space',
    image: '/src/assets/images/new_dining_set_1797601946920.jpg',
    alt: 'Dining Space',
  },
  {
    id: 'gallery-bedroom',
    title: 'Master Suite',
    image: '/src/assets/images/new_bedroom_bed_1797601947964.jpg',
    alt: 'Master Suite',
  },
  {
    id: 'gallery-lounge',
    title: 'Lounge Seating',
    image: '/src/assets/images/new_lounge_chair_1797601950220.jpg',
    alt: 'Lounge Seating',
  },
];
