import { Hero } from "@/components/home/Hero";
import { HomeContact } from "@/components/home/HomeContact";
import { HomeFeatures } from "@/components/home/HomeFeatures";
import { VipSalonsSection } from "@/components/home/VipSalonsSection";
import {
  getCachedHeroImages,
  getCachedHomeStats,
  getCachedShopsAll,
} from "@/lib/data/cached-queries";

export const dynamic = "force-dynamic";

const VIP_RATING_MIN = 4.5;

export default async function HomePage() {
  const [images, shops, stats] = await Promise.all([
    getCachedHeroImages(),
    getCachedShopsAll(),
    getCachedHomeStats(),
  ]);

  const vipShops = [...shops]
    .sort((a, b) => b.rating - a.rating)
    .filter((shop) => shop.rating >= VIP_RATING_MIN);

  const featuredShops = vipShops.length > 0 ? vipShops : [...shops].sort(
    (a, b) => b.rating - a.rating,
  );

  return (
    <>
      <Hero images={images} stats={stats} />
      <HomeFeatures />
      <VipSalonsSection shops={featuredShops} />
      <HomeContact />
    </>
  );
}
