/**
 * Central configuration for Farmer and Sons Cafe.
 * All verified business facts are stored here.
 * Replace representative photos, logoUrl, instagramUrl, and editable menu slots
 * whenever official café assets and printed menu details are supplied.
 */

export const CAFE_CONFIG = {
  name: 'Farmer and Sons Cafe',
  shortName: 'Farmer and Sons',
  category: 'Coffee Shop',
  dietaryNote: '100% Vegetarian',
  priceRange: '₹1–₹200 per person',
  rating: '4.9',
  ratingMax: '5',
  reviewCount: 83,
  hoursShort: '7:30 AM to 10:30 PM',
  hoursDetail: 'Open every day · 7:30 AM – 10:30 PM',
  services: 'Dine-in & Takeaway',
  parkingNote: 'Free parking available',

  addressLine1: 'Prana Resorts Rd, Ravet',
  addressLine2: 'Pimpri-Chinchwad, Maharashtra 412101',
  fullAddress:
    'Farmer and Sons Cafe, Prana Resorts Rd, Ravet, Pimpri-Chinchwad, Maharashtra 412101',
  distinctNote: 'Please note: distinct from River Deck Café by Prana Resorts.',

  // Verified phone & WhatsApp contact
  phoneDisplay: '+91 77199 95657',
  phoneHref: 'tel:+917719995657',
  whatsappNumber: '917719995657',
  defaultWhatsappMessage:
    'Hello Farmer and Sons Cafe! I visited your website and would like to know more about your menu.',

  // Exact Google Maps destination URLs
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Farmer%20and%20Sons%20Cafe%2C%20Prana%20Resorts%20Rd%2C%20Ravet%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20412101',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Farmer%20and%20Sons%20Cafe%2C%20Prana%20Resorts%20Rd%2C%20Ravet%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20412101&t=&z=16&ie=UTF8&iwloc=&output=embed',

  // Set official café logo path when supplied (overrides the minimal cup mark)
  logoUrl: null as string | null,

  // Official Instagram profile URL provided by user for the floating Instagram action button
  officialInstagramUrl: 'https://www.instagram.com/farmer_son_cafe?lqvp=MWIzd3E3aDc4OXJlYQ==',

  // Existing sections remain unchanged until explicitly updated
  instagramUrl: null as string | null,
  instagramHandle: null as string | null,

  // Representative photographs (replace with official Google Maps / owner photos when supplied)
  images: {
    heroCoffee: '/src/assets/images/artisan_coffee_pour_1798690294476.jpg',
    cafeInterior: '/src/assets/images/hero_cafe_interior_1798690293936.jpg',
    coldBrewBakery: '/src/assets/images/bakery_cold_brew_1798690297529.jpg',
    tableSpread: '/src/assets/images/farm_fresh_plates_1798690296443.jpg',
    gardenVeranda: '/src/assets/images/garden_veranda_seating_1798690295615.jpg',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? CAFE_CONFIG.defaultWhatsappMessage;
  return `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface EditableMenuSlot {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  priceLabel: string;
  image: string;
  alt: string;
}

/**
 * Editable placeholder slots shown in the "Visit Us TODAY" showcase.
 * Intentionally avoids inventing fake menu items or fake prices until the owner
 * provides the official printed menu.
 */
export const DEFAULT_MENU_SLOTS: EditableMenuSlot[] = [
  {
    id: 'slot-1',
    title: 'Menu Item 1',
    subtitle: 'Category & price pending',
    category: 'Hot Beverages',
    priceLabel: '₹1–₹200 range',
    image: CAFE_CONFIG.images.heroCoffee,
    alt: 'Representative espresso latte photograph for editable menu slot 1',
  },
  {
    id: 'slot-2',
    title: 'Menu Item 2',
    subtitle: 'Category & price pending',
    category: 'Cold Beverages',
    priceLabel: '₹1–₹200 range',
    image: CAFE_CONFIG.images.coldBrewBakery,
    alt: 'Representative cold brew and pastry photograph for editable menu slot 2',
  },
  {
    id: 'slot-3',
    title: 'Menu Item 3',
    subtitle: '100% Vegetarian · Pending',
    category: 'Vegetarian Bites',
    priceLabel: '₹1–₹200 range',
    image: CAFE_CONFIG.images.tableSpread,
    alt: 'Representative café plates photograph for editable menu slot 3',
  },
  {
    id: 'slot-4',
    title: 'Menu Item 4',
    subtitle: 'Dine-in & takeaway',
    category: 'Café Specials',
    priceLabel: '₹1–₹200 range',
    image: CAFE_CONFIG.images.gardenVeranda,
    alt: 'Representative café seating photograph for editable menu slot 4',
  },
];
