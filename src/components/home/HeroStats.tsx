import {
  IconShop,
  IconStar,
  IconUser,
} from "@/components/home/HomeIcons";
import { formatStatCount, type HomeStats } from "@/lib/data/home-stats";

const DISPLAY_SHOP_COUNT = "99+";
const DISPLAY_HAPPY_CLIENTS = "∞";

interface HeroStatsProps {
  readonly stats: HomeStats;
}

export function HeroStats({ stats }: HeroStatsProps) {
  return (
    <dl className="mt-2 grid grid-cols-3 gap-4 border-t border-line pt-6">
      <div className="flex flex-col gap-1">
        <dt className="flex items-center gap-1.5 text-gold">
          <IconShop className="h-4 w-4" />
          <span className="font-display text-lg font-semibold text-cream sm:text-xl">
            {DISPLAY_SHOP_COUNT}
          </span>
        </dt>
        <dd className="text-xs text-muted sm:text-sm">Սրահներ</dd>
      </div>
      <div className="flex flex-col gap-1">
        <dt className="flex items-center gap-1.5 text-gold">
          <IconUser className="h-4 w-4" />
          <span className="font-display text-lg font-semibold text-cream sm:text-xl">
            {formatStatCount(stats.barberCount)}
          </span>
        </dt>
        <dd className="text-xs text-muted sm:text-sm">Վարսահարդարներ</dd>
      </div>
      <div className="flex flex-col gap-1">
        <dt className="flex items-center gap-1.5 text-gold">
          <IconStar className="h-4 w-4" />
          <span className="font-display text-lg font-semibold text-cream sm:text-xl">
            {DISPLAY_HAPPY_CLIENTS}
          </span>
        </dt>
        <dd className="text-xs text-muted sm:text-sm">Գոհ հաճախորդներ</dd>
      </div>
    </dl>
  );
}
