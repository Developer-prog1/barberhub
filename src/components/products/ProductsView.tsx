"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ShopFilters } from "@/components/products/ShopFilters";
import { ShopCard } from "@/components/shop/ShopCard";
import { asServiceType, filterShops } from "@/lib/shop-filters";
import type { BarberShop, RegionRow, ServiceCatalogRow } from "@/lib/types";

interface ProductsViewProps {
  readonly shops: readonly BarberShop[];
  readonly regions: readonly RegionRow[];
  readonly services: readonly ServiceCatalogRow[];
}

export function ProductsView({
  shops,
  regions,
  services,
}: ProductsViewProps) {
  const params = useSearchParams();

  const filtered = useMemo(
    () =>
      filterShops(
        shops,
        {
          region: params.get("region") ?? undefined,
          district: params.get("district") ?? undefined,
          service: asServiceType(params.get("service") ?? undefined),
          search: params.get("search") ?? undefined,
        },
        regions,
      ),
    [params, shops, regions],
  );

  return (
    <>
      <ShopFilters regions={regions} services={services} />

      {filtered.length === 0 ? (
        <div className="rounded-card border border-dashed border-line bg-panel p-12 text-center">
          <p className="text-cream">Արդյունք չի գտնվել:</p>
          <p className="mt-1 text-sm text-muted">Փորձիր փոխել ֆիլտրերը:</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((shop) => (
            <ShopCard key={shop.id} shop={shop} />
          ))}
        </div>
      )}
    </>
  );
}
