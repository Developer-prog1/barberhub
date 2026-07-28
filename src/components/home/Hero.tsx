import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroCollage } from "@/components/home/HeroCollage";
import { HeroStats } from "@/components/home/HeroStats";
import { IconSearch, IconUser } from "@/components/home/HomeIcons";
import type { HomeStats } from "@/lib/data/home-stats";
import { HERO_IMAGES } from "@/lib/constants";

interface HeroProps {
  readonly images: readonly string[];
  readonly stats: HomeStats;
}

function resolveCollage(
  images: readonly string[],
): readonly [string, string, string] {
  const pool = images.length > 0 ? [...images] : [...HERO_IMAGES];
  while (pool.length < 3) {
    pool.push(HERO_IMAGES[pool.length % HERO_IMAGES.length]!);
  }
  return [pool[0]!, pool[1]!, pool[2]!];
}

export function Hero({ images, stats }: HeroProps) {
  const [main, top, bottom] = resolveCollage(images);

  return (
    <section className="bg-ink pb-10 pt-8 sm:pb-16 sm:pt-12">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
            Style · Confidence · Quality
          </p>
          <h1 className="max-w-xl font-sans text-3xl font-bold leading-tight tracking-tight text-cream sm:text-4xl lg:text-[2.75rem]">
            Լավ տեսք, ավելի մեծ ինքնավստահություն
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Գտիր քաղաքի լավագույն վարսավիրանոցները մեկ հարթակում և ամրագրիր
            ժամը առանց սպասելու։
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              href="/products"
              size="lg"
              className="!rounded-md !bg-cream !text-ink text-sm font-semibold uppercase tracking-wide hover:!opacity-90"
            >
              <IconSearch className="h-4 w-4" />
              Գտնել սրահ
            </Button>
            <Button
              href="/register"
              size="lg"
              variant="outline"
              className="!rounded-md !border-cream !text-cream text-sm font-semibold uppercase tracking-wide hover:!bg-cream/5"
            >
              <IconUser className="h-4 w-4" />
              Գրանցվել սրահում
            </Button>
          </div>
          <HeroStats stats={stats} />
        </div>
        <HeroCollage main={main} top={top} bottom={bottom} />
      </Container>
    </section>
  );
}
