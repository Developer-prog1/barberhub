"use client";

import { useRef } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { VipSalonCard } from "@/components/home/VipSalonCard";
import type { BarberShop } from "@/lib/types";

const SCROLL_OFFSET_PX = 320;

interface VipSalonsSectionProps {
  readonly shops: readonly BarberShop[];
}

export function VipSalonsSection({ shops }: VipSalonsSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByDir = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({
      left: dir * SCROLL_OFFSET_PX,
      behavior: "smooth",
    });
  };

  return (
    <section id="vip-salons" className="bg-ink py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="hidden h-px w-10 bg-gold sm:block" aria-hidden />
            <h2 className="font-sans text-xl font-bold uppercase tracking-[0.2em] text-cream sm:text-2xl">
              VIP սրահներ
            </h2>
            <span className="hidden h-px w-10 bg-gold sm:block" aria-hidden />
          </div>
          <Link
            href="/products"
            prefetch
            className="text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-soft"
          >
            Բոլոր սրահները →
          </Link>
        </div>

        {shops.length === 0 ? (
          <p className="text-muted">Սրահներ դեռ չկան։</p>
        ) : (
          <div className="relative">
            <button
              type="button"
              aria-label="Նախորդ"
              onClick={() => scrollByDir(-1)}
              className="absolute -left-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel text-cream shadow-sm transition-colors hover:border-gold hover:text-gold md:flex"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Հաջորդ"
              onClick={() => scrollByDir(1)}
              className="absolute -right-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel text-cream shadow-sm transition-colors hover:border-gold hover:text-gold md:flex"
            >
              ›
            </button>

            <div
              ref={scrollerRef}
              className="no-scrollbar flex justify-center gap-5 overflow-x-auto scroll-smooth px-1 pb-2"
            >
              {shops.map((shop) => (
                <VipSalonCard key={shop.id} shop={shop} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
