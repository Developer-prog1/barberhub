import { prisma } from "@/lib/db";
import { buildDistrictParentMap, formatLocationLabel } from "@/lib/region-tree";
import type { RegionChildRow, RegionRow } from "@/lib/types";

const regionOrder = [{ sortOrder: "asc" as const }, { name: "asc" as const }];

function mapChild(row: {
  id: string;
  name: string;
  sortOrder: number;
  parentId: string | null;
}): RegionChildRow {
  if (!row.parentId) {
    throw new Error("child_missing_parent");
  }
  return {
    id: row.id,
    name: row.name,
    sortOrder: row.sortOrder,
    parentId: row.parentId,
  };
}

export async function listRegions(): Promise<readonly RegionRow[]> {
  const rows = await prisma.region.findMany({
    where: { parentId: null },
    orderBy: regionOrder,
    include: { children: { orderBy: regionOrder } },
  });
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    sortOrder: row.sortOrder,
    parentId: null,
    children: row.children.map(mapChild),
  }));
}

/** Flat selectable names: leaf districts, or marz when it has no children. */
export async function listSelectableRegionNames(): Promise<readonly string[]> {
  const tree = await listRegions();
  const names: string[] = [];
  for (const marz of tree) {
    if (marz.children.length === 0) names.push(marz.name);
    else for (const child of marz.children) names.push(child.name);
  }
  return names;
}

/** @deprecated Use listSelectableRegionNames or listRegions. */
export async function listRegionNames(): Promise<readonly string[]> {
  return listSelectableRegionNames();
}

/** Map leaf district name → parent marz name. */
export async function getDistrictParentMap(): Promise<
  ReadonlyMap<string, string>
> {
  const tree = await listRegions();
  return buildDistrictParentMap(tree);
}

export { formatLocationLabel };

/** Names that belong under a marz (marz itself + all district names). */
export async function listNamesUnderMarz(
  marzName: string,
): Promise<readonly string[]> {
  const marz = await prisma.region.findFirst({
    where: { name: marzName, parentId: null },
    include: { children: { select: { name: true } } },
  });
  if (!marz) return [marzName];
  return [marz.name, ...marz.children.map((c) => c.name)];
}

/** True if name is a selectable location (leaf, or root with no children). */
export async function regionExistsByName(name: string): Promise<boolean> {
  if (!name) return true;
  const row = await prisma.region.findFirst({
    where: { name },
    select: {
      id: true,
      parentId: true,
      _count: { select: { children: true } },
    },
  });
  if (!row) return false;
  if (row.parentId !== null) return true;
  return row._count.children === 0;
}

export async function findSiblingDuplicate(
  name: string,
  parentId: string | null,
  excludeId?: string,
): Promise<boolean> {
  const existing = await prisma.region.findFirst({
    where: {
      name,
      parentId,
      ...(excludeId ? { NOT: { id: excludeId } } : {}),
    },
    select: { id: true },
  });
  return existing !== null;
}
