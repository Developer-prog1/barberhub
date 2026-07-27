/** Service catalog slug (stable key stored on shops / bookings). */
export type ServiceType = string;

export interface ServiceCatalogRow {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly sortOrder: number;
  readonly defaultMinutes: number;
  readonly defaultPriceDram: number;
}

export type EntityStatus = "draft" | "active";

export interface AdminShopRow {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly imageUrl: string;
  readonly district: string;
  readonly address: string;
  readonly status: EntityStatus;
  readonly createdAt: string;
}

export interface AdminContactMessage {
  readonly id: string;
  readonly name: string;
  readonly contact: string;
  readonly message: string;
  readonly createdAt: string;
}

export interface HeroSlideRow {
  readonly id: string;
  readonly imageUrl: string;
  readonly sortOrder: number;
}

export interface RegionChildRow {
  readonly id: string;
  readonly name: string;
  readonly sortOrder: number;
  readonly parentId: string;
}

export interface RegionRow {
  readonly id: string;
  readonly name: string;
  readonly sortOrder: number;
  readonly parentId: string | null;
  readonly children: readonly RegionChildRow[];
}

export interface AdminBarberRow {
  readonly id: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly phone: string;
  readonly email: string;
  readonly photoUrl: string;
  readonly shopNames: readonly string[];
  readonly status: EntityStatus;
  readonly createdAt: string;
}

export interface BarberShop {
  readonly id: string;
  readonly name: string;
  /** Stored leaf location name (district or marz without children). */
  readonly district: string;
  /** Display label, e.g. "Երևան · Կենտրոն". */
  readonly locationLabel: string;
  readonly address: string;
  readonly description: string;
  readonly imageUrl: string;
  readonly coverImageUrl: string;
  readonly services: readonly ServiceType[];
  readonly rating: number;
}

export interface Certificate {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly year: number;
  readonly imageUrl: string;
}

export interface Barber {
  readonly id: string;
  readonly shopId: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly yearsExperience: number;
  readonly specialty: string;
  readonly photoUrl: string;
  readonly offeredServices: readonly ServiceType[];
  readonly serviceDurations: Readonly<Record<ServiceType, number>>;
  readonly servicePrices: Readonly<Record<ServiceType, number>>;
  readonly certificates?: readonly Certificate[];
}

export type SlotStatus = "available" | "booked" | "blocked";

export interface TimeSlot {
  readonly id: string;
  readonly barberId: string;
  /** ISO 8601 datetime string */
  readonly startsAt: string;
  readonly status: SlotStatus;
}

export interface Booking {
  readonly id: string;
  readonly barberId: string;
  readonly slotId: string;
  readonly services: readonly ServiceType[];
  readonly durationMinutes: number;
  readonly clientFirstName: string;
  readonly clientPhone: string;
  readonly createdAt: string;
}

export interface BarberShopWithBarbers extends BarberShop {
  readonly barbers: readonly Barber[];
}

export interface ShopFilters {
  /** Marz (parent) name — matches shops in that marz or any of its districts. */
  readonly region?: string;
  /** Leaf district/city name. */
  readonly district?: string;
  readonly service?: ServiceType;
  readonly search?: string;
}
