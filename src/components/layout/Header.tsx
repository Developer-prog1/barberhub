"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { NavLink, NavLogo } from "@/components/navigation/NavLink";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/cn";

const MAIN_NAV_LINKS = [
  { href: "/", label: "Գլխավոր" },
  { href: "/products", label: "Վարսավիրանոցներ" },
  { href: "/contact", label: "Կապ" },
] as const;

const ACCOUNT_LINK = { href: "/dashboard", label: "Հաշիվ" } as const;

const NAV_LINKS = [...MAIN_NAV_LINKS, ACCOUNT_LINK] as const;

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    for (const link of NAV_LINKS) {
      router.prefetch(link.href);
    }
  }, [router]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between">
        <NavLogo className="relative z-10 font-display text-xl font-semibold tracking-wide" />

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
          {MAIN_NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              label={link.label}
              className={cn(
                "relative rounded-md px-1 py-0.5 text-sm tracking-wide transition-colors hover:text-gold",
                isActive(link.href) ? "text-gold" : "text-muted",
              )}
              pendingClassName="rounded-md"
            />
          ))}
        </nav>

        <div className="relative z-10 hidden items-center gap-8 md:flex">
          <NavLink
            href={ACCOUNT_LINK.href}
            label={ACCOUNT_LINK.label}
            className={cn(
              "relative rounded-md px-1 py-0.5 text-sm tracking-wide transition-colors hover:text-gold",
              isActive(ACCOUNT_LINK.href) ? "text-gold" : "text-muted",
            )}
            pendingClassName="rounded-md"
          />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Ընտրացանկ"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-cream"
          >
            <span className="sr-only">{SITE_NAME} ընտրացանկ</span>
            <div className="flex flex-col gap-1.5">
              <span className="h-0.5 w-5 bg-cream" />
              <span className="h-0.5 w-5 bg-cream" />
              <span className="h-0.5 w-5 bg-cream" />
            </div>
          </button>
        </div>
      </Container>

      {open ? (
        <nav className="border-t border-line/70 bg-ink md:hidden">
          <Container className="flex flex-col py-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                onNavigate={() => setOpen(false)}
                className={cn(
                  "relative rounded-lg px-2 py-3 text-sm transition-colors hover:bg-panel",
                  isActive(link.href) ? "text-gold" : "text-cream",
                )}
              />
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
