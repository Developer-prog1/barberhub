import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { ProductsView } from "@/components/products/ProductsView";
import { ProductsContentSkeleton } from "@/components/products/ProductsContentSkeleton";
import { getCachedShopsAll } from "@/lib/data/cached-queries";
import { listRegions } from "@/lib/data/regions";
import { listServices } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Վարսավիրանոցներ",
  description: "Ընտրիր barber shop-ը ֆիլտրերով՝ ըստ մարզի, շրջանի և ծառայության:",
};

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [shops, regions, services] = await Promise.all([
    getCachedShopsAll(),
    listRegions(),
    listServices(),
  ]);

  return (
    <Container className="flex flex-col gap-8 py-12 sm:py-16">
      <h1 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
        Վարսավիրանոցներ
      </h1>

      <Suspense fallback={<ProductsContentSkeleton />}>
        <ProductsView
          shops={shops}
          regions={regions}
          services={services}
        />
      </Suspense>
    </Container>
  );
}
