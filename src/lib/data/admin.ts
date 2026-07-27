import { prisma } from "@/lib/db";
import { getDistrictParentMap } from "@/lib/data/regions";
import { resolveImageSrc } from "@/lib/images";
import { formatLocationLabel } from "@/lib/region-tree";
import type { AdminBarberRow, AdminShopRow } from "@/lib/types";

export async function listAdminShops(): Promise<readonly AdminShopRow[]> {
  const [shops, parentByChild] = await Promise.all([
    prisma.barberShop.findMany({
      orderBy: { createdAt: "desc" },
      include: { owner: { select: { email: true } } },
    }),
    getDistrictParentMap(),
  ]);
  return shops.map((shop) => ({
    id: shop.id,
    name: shop.name,
    email: shop.owner.email,
    imageUrl: resolveImageSrc(shop.imageId, shop.imageUrl),
    district: formatLocationLabel(shop.district, parentByChild) || shop.district,
    address: shop.address,
    status: shop.status,
    createdAt: shop.createdAt.toISOString(),
  }));
}

const barberAdminInclude = {
  user: { select: { email: true } },
  memberships: {
    where: { status: "confirmed" as const },
    select: { shop: { select: { name: true } } },
    orderBy: { createdAt: "asc" as const },
  },
} as const;

const toBarberRow = (barber: {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  photoId: string | null;
  photoUrl: string | null;
  status: AdminBarberRow["status"];
  createdAt: Date;
  user: { email: string };
  memberships: readonly { shop: { name: string } }[];
}): AdminBarberRow => ({
  id: barber.id,
  firstName: barber.firstName,
  lastName: barber.lastName,
  phone: barber.phone,
  email: barber.user.email,
  photoUrl: resolveImageSrc(barber.photoId, barber.photoUrl),
  shopNames: barber.memberships.map((m) => m.shop.name),
  status: barber.status,
  createdAt: barber.createdAt.toISOString(),
});

export async function listAdminBarbers(): Promise<readonly AdminBarberRow[]> {
  const barbers = await prisma.barber.findMany({
    orderBy: { createdAt: "desc" },
    include: barberAdminInclude,
  });
  return barbers.map(toBarberRow);
}

export async function listAdminBarbersByShop(
  shopId: string,
): Promise<readonly AdminBarberRow[]> {
  const barbers = await prisma.barber.findMany({
    where: { memberships: { some: { shopId } } },
    orderBy: { createdAt: "desc" },
    include: barberAdminInclude,
  });
  return barbers.map(toBarberRow);
}
