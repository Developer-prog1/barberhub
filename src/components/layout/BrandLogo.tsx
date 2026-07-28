import Link from "next/link";
import { SITE_BRAND, SITE_BRAND_SUBTITLE } from "@/lib/constants";
import { cn } from "@/lib/cn";

interface BrandLogoProps {
  readonly className?: string;
  readonly compact?: boolean;
}

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      prefetch
      className={cn("flex items-center gap-2.5 text-cream", className)}
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold"
        aria-hidden
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="currentColor">
          <path d="M20 6c-3.2 0-5.8 2.4-6.2 5.5-.9.4-1.8 1.3-2.2 2.5-.5 1.5-.2 3.2.8 4.4-.6 1.2-.9 2.5-.9 3.9 0 5.2 3.8 9.5 8.5 9.5s8.5-4.3 8.5-9.5c0-1.4-.3-2.7-.9-3.9 1-1.2 1.3-2.9.8-4.4-.4-1.2-1.3-2.1-2.2-2.5C25.8 8.4 23.2 6 20 6zm0 2.2c2.1 0 3.8 1.5 4.1 3.5h-8.2C16.2 9.7 17.9 8.2 20 8.2zm-5.2 7.3c.5-.3 1.1-.5 1.7-.5h7c.6 0 1.2.2 1.7.5.4.6.5 1.4.2 2.1-.3.6-.8 1-1.4 1.1h-8c-.6-.1-1.1-.5-1.4-1.1-.3-.7-.2-1.5.2-2.1zm5.2 14c-3.3 0-6-3.2-6-7.2 0-1 .2-1.9.5-2.7h11c.3.8.5 1.7.5 2.7 0 4-2.7 7.2-6 7.2z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-sm font-bold tracking-[0.12em] sm:text-base">
          {SITE_BRAND}
        </span>
        {compact ? null : (
          <span className="mt-1 text-[0.6rem] font-medium tracking-[0.18em] text-gold">
            {SITE_BRAND_SUBTITLE}
          </span>
        )}
      </span>
    </Link>
  );
}
