import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { mapBarber, mapShop } from "@/lib/data/mappers";
import { getDistrictParentMap, listNamesUnderMarz } from "@/lib/data/regions";
import type {
  BarberShop,
  BarberShopWithBarbers,
  ShopFilters,
} from "@/lib/types";

const barberInclude = {
  barber: { include: { serviceDurations: true, certificates: true } },
} satisfies Prisma.MembershipInclude;

async function buildLocationWhere(
  filters: ShopFilters,
): Promise<Prisma.BarberShopWhereInput | undefined> {
  if (filters.district) return { district: filters.district };
  if (!filters.region) return undefined;
  const names = await listNamesUnderMarz(filters.region);
  return { district: { in: [...names] } };
}

export async function listShops(
  filters: ShopFilters = {},
): Promise<readonly BarberShop[]> {
  const where: Prisma.BarberShopWhereInput = { status: "active" };
  const locationWhere = await buildLocationWhere(filters);
  if (locationWhere) Object.assign(where, locationWhere);
  if (filters.service) where.services = { has: filters.service };
  if (filters.search) {
    where.OR = [
      { name: { contains: filters.search, mode: "insensitive" } },
      { address: { contains: filters.search, mode: "insensitive" } },
      { district: { contains: filters.search, mode: "insensitive" } },
    ];
  }

  const [shops, parentByChild] = await Promise.all([
    prisma.barberShop.findMany({
      where,
      orderBy: { createdAt: "asc" },
    }),
    getDistrictParentMap(),
  ]);
  return shops.map((shop) => mapShop(shop, parentByChild));
}

export async function getShopWithBarbers(
  id: string,
): Promise<BarberShopWithBarbers | null> {
  const [shop, parentByChild] = await Promise.all([
    prisma.barberShop.findUnique({
      where: { id },
      include: {
        memberships: {
          where: { status: "confirmed", barber: { status: "active" } },
          include: barberInclude,
          orderBy: { createdAt: "asc" },
        },
      },
    }),
    getDistrictParentMap(),
  ]);

  if (!shop || shop.status !== "active") return null;
  const barbers = shop.memberships.map((m) => mapBarber(m.barber, shop.id));
  return { ...mapShop(shop, parentByChild), barbers };
}

export { asServiceType } from "@/lib/shop-filters";
