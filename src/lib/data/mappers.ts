import type {
  Barber as PBarber,
  BarberShop as PShop,
  Certificate as PCert,
  ServiceDuration as PDuration,
} from "@prisma/client";
import {
  SERVICE_DURATION_MINUTES,
  SERVICE_PRICE_DRAM,
} from "@/lib/constants";
import { resolveImageSrc } from "@/lib/images";
import { formatLocationLabel } from "@/lib/region-tree";
import type {
  Barber,
  BarberShop,
  Certificate,
  ServiceType,
} from "@/lib/types";

export const mapShop = (
  shop: PShop,
  parentByChild: ReadonlyMap<string, string> = new Map(),
): BarberShop => ({
  id: shop.id,
  name: shop.name,
  district: shop.district,
  locationLabel: formatLocationLabel(shop.district, parentByChild),
  address: shop.address,
  description: shop.description,
  imageUrl: resolveImageSrc(shop.imageId, shop.imageUrl),
  coverImageUrl: resolveImageSrc(shop.coverImageId, shop.coverImageUrl),
  services: shop.services as ServiceType[],
  rating: shop.rating,
});

export const mapDurations = (
  durations: readonly PDuration[],
): Record<ServiceType, number> => {
  const result: Record<string, number> = { ...SERVICE_DURATION_MINUTES };
  for (const item of durations) {
    result[item.service] = item.minutes;
  }
  return result;
};

export const mapPrices = (
  durations: readonly PDuration[],
): Record<ServiceType, number> => {
  const result: Record<string, number> = { ...SERVICE_PRICE_DRAM };
  for (const item of durations) {
    result[item.service] = item.priceDram;
  }
  return result;
};

const mapCertificate = (cert: PCert): Certificate => ({
  id: cert.id,
  title: cert.title,
  issuer: cert.issuer,
  year: cert.year,
  imageUrl: resolveImageSrc(cert.imageId, cert.imageUrl),
});

type BarberWithRelations = PBarber & {
  serviceDurations: PDuration[];
  certificates: PCert[];
};

export const mapBarber = (
  barber: BarberWithRelations,
  shopId: string,
): Barber => ({
  id: barber.id,
  shopId,
  firstName: barber.firstName,
  lastName: barber.lastName,
  yearsExperience: barber.yearsExperience,
  specialty: barber.specialty,
  photoUrl: resolveImageSrc(barber.photoId, barber.photoUrl),
  offeredServices: barber.serviceDurations.map((item) => item.service),
  serviceDurations: mapDurations(barber.serviceDurations),
  servicePrices: mapPrices(barber.serviceDurations),
  certificates: barber.certificates.map(mapCertificate),
});
