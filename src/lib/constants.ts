import type { ServiceType } from "@/lib/types";

/** Seed / fallback catalog entries (slug is stable; name is display). */
export const DEFAULT_SERVICE_CATALOG = [
  { slug: "haircut", name: "Սանրվածք", defaultMinutes: 60, defaultPriceDram: 5000 },
  { slug: "beard", name: "Մորուք", defaultMinutes: 30, defaultPriceDram: 3000 },
  { slug: "shave", name: "Սափրում", defaultMinutes: 30, defaultPriceDram: 2000 },
  { slug: "kids", name: "Մանկական", defaultMinutes: 60, defaultPriceDram: 4000 },
  { slug: "styling", name: "Styling", defaultMinutes: 90, defaultPriceDram: 7000 },
] as const;

/** @deprecated Prefer catalog from DB; kept as fallback for missing rows. */
export const SERVICE_LABELS: Readonly<Record<string, string>> = Object.fromEntries(
  DEFAULT_SERVICE_CATALOG.map((item) => [item.slug, item.name]),
);

/** @deprecated Prefer catalog from DB. */
export const ALL_SERVICES: readonly ServiceType[] = DEFAULT_SERVICE_CATALOG.map(
  (item) => item.slug,
);

/** @deprecated Prefer catalog defaultMinutes. */
export const SERVICE_DURATION_MINUTES: Readonly<Record<string, number>> =
  Object.fromEntries(
    DEFAULT_SERVICE_CATALOG.map((item) => [item.slug, item.defaultMinutes]),
  );

/** @deprecated Prefer catalog defaultPriceDram. */
export const SERVICE_PRICE_DRAM: Readonly<Record<string, number>> =
  Object.fromEntries(
    DEFAULT_SERVICE_CATALOG.map((item) => [item.slug, item.defaultPriceDram]),
  );

export const DEFAULT_NEW_SERVICE_MINUTES = 30;
export const DEFAULT_NEW_SERVICE_PRICE_DRAM = 0;

/** Working hours used to generate daily slots. */
export const WORKING_HOUR_START = 10;
export const WORKING_HOUR_END = 20;
/** Base scheduling granularity. Service durations are multiples of this. */
export const SLOT_DURATION_MINUTES = 30;

/** Number of upcoming days shown in the booking picker. */
export const BOOKING_DAYS_AHEAD = 7;

export const PHONE_PATTERN = /^\+374\d{8}$/;
export const MIN_NAME_LENGTH = 2;
export const MIN_REGION_NAME_LENGTH = 2;
export const MAX_REGION_NAME_LENGTH = 80;
export const MIN_SERVICE_NAME_LENGTH = 2;
export const MAX_SERVICE_NAME_LENGTH = 80;
export const MAX_SERVICE_SLUG_LENGTH = 64;

/** Yerevan administrative districts (12). */
export const YEREVAN_DISTRICTS = [
  "Աջափնյակ",
  "Արաբկիր",
  "Ավան",
  "Դավթաշեն",
  "Էրեբունի",
  "Կենտրոն",
  "Մալաթիա-Սեբաստիա",
  "Նոր Նորք",
  "Նորք-Մարաշ",
  "Նուբարաշեն",
  "Շենգավիթ",
  "Քանաքեր-Զեյթուն",
] as const;

export interface DefaultRegionNode {
  readonly name: string;
  readonly children?: readonly string[];
}

/** Default Armenia region tree: marz → districts/cities. */
export const DEFAULT_REGION_TREE: readonly DefaultRegionNode[] = [
  { name: "Երևան", children: YEREVAN_DISTRICTS },
  { name: "Արագածոտն" },
  { name: "Արարատ" },
  { name: "Արմավիր" },
  { name: "Գեղարքունիք" },
  { name: "Կոտայք" },
  { name: "Լոռի" },
  { name: "Շիրակ" },
  { name: "Սյունիք" },
  { name: "Վայոց ձոր" },
  { name: "Տավուշ" },
] as const;

/** @deprecated Prefer DEFAULT_REGION_TREE; flat marz names for legacy callers. */
export const DEFAULT_REGIONS = DEFAULT_REGION_TREE.map((node) => node.name);

export const SITE_NAME = "BarberHub";
export const SITE_BRAND = "BarberHub";
export const SITE_BRAND_SUBTITLE = "STYLE & CONFIDENCE";
export const SITE_TAGLINE =
  "Քաղաքի բոլոր արհեստավարժ BarberShop-երը մեկ տեղում";

export const SITE_CONTACT = {
  phone: "+374 99 123456",
  phoneHref: "tel:+37499123456",
  email: "info@barbershop.am",
  emailHref: "mailto:info@barbershop.am",
  address: "Երևան, Հայաստան",
  hours: "Ամեն օր 09:00 – 22:00",
} as const;

/** Hero carousel background images (rotated on the home page). */
export const HERO_IMAGES: readonly string[] = [
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1920&h=1080&q=80",
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1920&h=1080&q=80",
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1920&h=1080&q=80",
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1920&h=1080&q=80",
];

/** Hero carousel auto-advance interval (ms). */
export const HERO_ROTATE_INTERVAL_MS = 5000;

/** How often the barber dashboard checks for new customer bookings. */
export const BOOKING_NOTIFY_POLL_MS = 15_000;
