import { cache } from "react";
import { prisma } from "@/lib/db";
import type { ServiceCatalogRow } from "@/lib/types";

export async function listServices(): Promise<readonly ServiceCatalogRow[]> {
  const rows = await prisma.serviceCatalog.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    sortOrder: row.sortOrder,
    defaultMinutes: row.defaultMinutes,
    defaultPriceDram: row.defaultPriceDram,
  }));
}

export const getServiceLabelMap = cache(
  async (): Promise<Readonly<Record<string, string>>> => {
    const rows = await listServices();
    return Object.fromEntries(rows.map((row) => [row.slug, row.name]));
  },
);

export async function listServiceSlugs(): Promise<readonly string[]> {
  const rows = await listServices();
  return rows.map((row) => row.slug);
}

export async function serviceExistsBySlug(slug: string): Promise<boolean> {
  if (!slug) return false;
  const row = await prisma.serviceCatalog.findUnique({
    where: { slug },
    select: { id: true },
  });
  return row !== null;
}

export async function allServiceSlugsExist(
  slugs: readonly string[],
): Promise<boolean> {
  if (slugs.length === 0) return true;
  const unique = [...new Set(slugs)];
  const count = await prisma.serviceCatalog.count({
    where: { slug: { in: unique } },
  });
  return count === unique.length;
}

export async function getServiceDefaultsMap(): Promise<
  Readonly<
    Record<string, { readonly minutes: number; readonly priceDram: number }>
  >
> {
  const rows = await listServices();
  return Object.fromEntries(
    rows.map((row) => [
      row.slug,
      { minutes: row.defaultMinutes, priceDram: row.defaultPriceDram },
    ]),
  );
}
