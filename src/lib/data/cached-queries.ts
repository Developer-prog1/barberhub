import { unstable_cache } from "next/cache";
import { getHomeStats } from "@/lib/data/home-stats";
import { listShops } from "@/lib/data/queries";
import { asServiceType } from "@/lib/shop-filters";
import { listHeroImages } from "@/lib/data/site";
import type { ShopFilters } from "@/lib/types";

const SHOPS_REVALIDATE_SECONDS = 60;
const HERO_REVALIDATE_SECONDS = 120;
const STATS_REVALIDATE_SECONDS = 60;

export const getCachedHeroImages = unstable_cache(
  listHeroImages,
  ["hero-images"],
  { revalidate: HERO_REVALIDATE_SECONDS, tags: ["hero"] },
);

export const getCachedShopsAll = unstable_cache(
  () => listShops(),
  ["shops-all"],
  { revalidate: SHOPS_REVALIDATE_SECONDS, tags: ["shops"] },
);

export const getCachedHomeStats = unstable_cache(
  getHomeStats,
  ["home-stats"],
  { revalidate: STATS_REVALIDATE_SECONDS, tags: ["shops", "bookings"] },
);

async function fetchFilteredShops(
  region: string,
  district: string,
  service: string,
  search: string,
) {
  const filters: ShopFilters = {
    region: region || undefined,
    district: district || undefined,
    service: asServiceType(service || undefined),
    search: search || undefined,
  };
  return listShops(filters);
}

export const getCachedShopsFiltered = unstable_cache(
  fetchFilteredShops,
  ["shops-filtered"],
  { revalidate: SHOPS_REVALIDATE_SECONDS, tags: ["shops"] },
);
