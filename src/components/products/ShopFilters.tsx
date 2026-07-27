"use client";

import { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { getDistrictsForMarz } from "@/lib/region-tree";
import type { RegionRow, ServiceCatalogRow } from "@/lib/types";

interface ShopFiltersProps {
  readonly regions: readonly RegionRow[];
  readonly services: readonly Pick<ServiceCatalogRow, "slug" | "name">[];
}

const SELECT_CLASS =
  "w-full rounded-xl border border-line bg-ink-soft px-4 py-3 text-sm text-cream focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";

export function ShopFilters({ regions, services }: ShopFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const region = params.get("region") ?? "";
  const district = params.get("district") ?? "";
  const districts = getDistrictsForMarz(regions, region);
  const showDistrictFilter = Boolean(region) && districts.length > 0;

  const replaceParams = useCallback(
    (mutate: (next: URLSearchParams) => void) => {
      const next = new URLSearchParams(params.toString());
      mutate(next);
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [params, pathname, router],
  );

  const updateParam = useCallback(
    (key: string, value: string) => {
      replaceParams((next) => {
        if (value) next.set(key, value);
        else next.delete(key);
      });
    },
    [replaceParams],
  );

  const handleRegionChange = (value: string) => {
    replaceParams((next) => {
      if (value) next.set("region", value);
      else next.delete("region");
      next.delete("district");
    });
  };

  const hasFilters = params.toString().length > 0;
  const gridCols = showDistrictFilter
    ? "sm:grid-cols-2 lg:grid-cols-5"
    : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div
      className={`grid gap-4 rounded-card border border-line bg-panel p-5 ${gridCols}`}
    >
      <input
        type="search"
        value={params.get("search") ?? ""}
        placeholder="Որոնել վարսավիրանոց..."
        aria-label="Որոնում"
        onChange={(event) => updateParam("search", event.target.value)}
        className={SELECT_CLASS}
      />

      <select
        value={region}
        aria-label="Մարզ"
        onChange={(event) => handleRegionChange(event.target.value)}
        className={SELECT_CLASS}
      >
        <option value="">Բոլոր մարզերը</option>
        {regions.map((marz) => (
          <option key={marz.id} value={marz.name}>
            {marz.name}
          </option>
        ))}
      </select>

      {showDistrictFilter ? (
        <select
          value={district}
          aria-label="Շրջան"
          onChange={(event) => updateParam("district", event.target.value)}
          className={SELECT_CLASS}
        >
          <option value="">Բոլոր շրջանները</option>
          {districts.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name}
            </option>
          ))}
        </select>
      ) : null}

      <select
        value={params.get("service") ?? ""}
        aria-label="Ծառայություն"
        onChange={(event) => updateParam("service", event.target.value)}
        className={SELECT_CLASS}
      >
        <option value="">Բոլոր ծառայությունները</option>
        {services.map((service) => (
          <option key={service.slug} value={service.slug}>
            {service.name}
          </option>
        ))}
      </select>

      <button
        type="button"
        disabled={!hasFilters}
        onClick={() => router.replace(pathname, { scroll: false })}
        className="rounded-xl border border-line px-4 py-3 text-sm text-muted transition-colors hover:border-gold/60 hover:text-gold disabled:opacity-40"
      >
        Մաքրել ֆիլտրերը
      </button>
    </div>
  );
}
