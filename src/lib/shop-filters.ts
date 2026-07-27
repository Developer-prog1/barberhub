import type { BarberShop, RegionRow, ServiceType, ShopFilters } from "@/lib/types";
import { getDistrictsForMarz } from "@/lib/region-tree";

export const asServiceType = (
  value: string | undefined,
): ServiceType | undefined => {
  const trimmed = value?.trim();
  return trimmed || undefined;
};

const includesIgnoreCase = (haystack: string, needle: string): boolean =>
  haystack.toLowerCase().includes(needle.toLowerCase());

function matchesRegion(
  shop: BarberShop,
  region: string,
  regions: readonly RegionRow[],
): boolean {
  if (shop.district === region) return true;
  const districts = getDistrictsForMarz(regions, region);
  return districts.some((d) => d.name === shop.district);
}

/** Client-side shop filtering — mirrors server `listShops` filter rules. */
export function filterShops(
  shops: readonly BarberShop[],
  filters: ShopFilters,
  regions: readonly RegionRow[] = [],
): readonly BarberShop[] {
  return shops.filter((shop) => {
    if (filters.district && shop.district !== filters.district) return false;
    if (
      !filters.district &&
      filters.region &&
      !matchesRegion(shop, filters.region, regions)
    ) {
      return false;
    }
    if (filters.service && !shop.services.includes(filters.service)) return false;
    if (filters.search) {
      const query = filters.search;
      const matches =
        includesIgnoreCase(shop.name, query) ||
        includesIgnoreCase(shop.address, query) ||
        includesIgnoreCase(shop.district, query) ||
        includesIgnoreCase(shop.locationLabel, query);
      if (!matches) return false;
    }
    return true;
  });
}
