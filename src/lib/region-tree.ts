import type { RegionRow } from "@/lib/types";

/** Resolve marz + district selects into the stored shop.district value. */
export function resolveStoredDistrict(
  regions: readonly RegionRow[],
  marzName: string,
  districtName: string,
): string {
  if (!marzName) return "";
  const marz = regions.find((r) => r.name === marzName);
  if (!marz) return "";
  if (marz.children.length === 0) return marz.name;
  return districtName;
}

/** Infer marz name from a stored district value. */
export function findMarzForDistrict(
  regions: readonly RegionRow[],
  stored: string,
): string {
  if (!stored) return "";
  for (const marz of regions) {
    if (marz.name === stored) return marz.name;
    if (marz.children.some((c) => c.name === stored)) return marz.name;
  }
  return "";
}

export function getDistrictsForMarz(
  regions: readonly RegionRow[],
  marzName: string,
): readonly { readonly id: string; readonly name: string }[] {
  const marz = regions.find((r) => r.name === marzName);
  return marz?.children ?? [];
}

export function formatLocationLabel(
  district: string,
  parentByChild: ReadonlyMap<string, string>,
): string {
  if (!district) return "";
  const parent = parentByChild.get(district);
  return parent ? `${parent} · ${district}` : district;
}

export function buildDistrictParentMap(
  regions: readonly RegionRow[],
): Map<string, string> {
  const map = new Map<string, string>();
  for (const marz of regions) {
    for (const child of marz.children) {
      map.set(child.name, marz.name);
    }
  }
  return map;
}
