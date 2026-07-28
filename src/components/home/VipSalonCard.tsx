import Image from "next/image";
import Link from "next/link";
import { IconHeart, IconPin, IconStar } from "@/components/home/HomeIcons";
import type { BarberShop } from "@/lib/types";

interface VipSalonCardProps {
  readonly shop: BarberShop;
}

export function VipSalonCard({ shop }: VipSalonCardProps) {
  const photo = shop.coverImageUrl || shop.imageUrl;

  return (
    <article className="flex w-[17.5rem] shrink-0 flex-col overflow-visible rounded-2xl border border-line bg-panel shadow-sm sm:w-[19rem]">
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl">
          <Image
            src={photo}
            alt={shop.name}
            fill
            sizes="304px"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 rounded bg-gold px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-on-gold">
            VIP
          </span>
          <span
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-panel/90 text-muted"
            aria-hidden
          >
            <IconHeart className="h-4 w-4" />
          </span>
        </div>
        <div className="absolute -bottom-6 left-1/2 z-10 h-12 w-12 -translate-x-1/2 overflow-hidden rounded-full border-2 border-panel bg-line">
          <Image
            src={shop.imageUrl || photo}
            alt=""
            fill
            sizes="48px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center gap-2 rounded-b-2xl px-5 pb-5 pt-9 text-center">
        <h3 className="font-semibold text-cream">{shop.name}</h3>
        <p className="flex items-center gap-1 text-sm text-gold">
          <IconStar className="h-3.5 w-3.5" />
          <span>{shop.rating.toFixed(1)}</span>
        </p>
        <p className="flex items-center gap-1 text-xs text-muted">
          <IconPin className="h-3.5 w-3.5 shrink-0" />
          <span>{shop.locationLabel || shop.district || shop.address}</span>
        </p>
        <Link
          href={`/products/${shop.id}`}
          prefetch
          className="mt-3 inline-flex w-full items-center justify-center rounded-md border border-line px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-cream transition-colors hover:border-gold hover:text-gold"
        >
          Դիտել
        </Link>
      </div>
    </article>
  );
}
