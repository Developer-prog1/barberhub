"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Container } from "@/components/ui/Container";
import { NavLink } from "@/components/navigation/NavLink";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/cn";

const MAIN_NAV_LINKS = [
  { href: "/", label: "Գլխավոր" },
  { href: "/products", label: "Սրահներ" },
  { href: "/#features", label: "Ծառայություններ" },
  { href: "/contact", label: "Կապ" },
] as const;

const ACCOUNT_LINK = { href: "/dashboard", label: "Հաշիվ" } as const;

const APP_PATH_PREFIXES = ["/dashboard", "/admin", "/login", "/register"] as const;

function isAppShellPath(pathname: string): boolean {
  return APP_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const appShell = isAppShellPath(pathname);

  useEffect(() => {
    for (const link of MAIN_NAV_LINKS) {
      router.prefetch(link.href);
    }
    router.prefetch(ACCOUNT_LINK.href);
    router.prefetch("/register");
  }, [router]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b border-line/80 bg-ink/95 backdrop-blur",
        appShell && "bg-ink/80",
      )}
    >
      <Container className="relative flex h-[4.25rem] items-center justify-between gap-4">
        <BrandLogo className="relative z-10" />

        {appShell ? (
          <div className="relative z-10 flex items-center gap-4">
            <NavLink
              href={ACCOUNT_LINK.href}
              label={ACCOUNT_LINK.label}
              className={cn(
                "hidden text-sm tracking-wide transition-colors hover:text-gold sm:inline",
                isActive(ACCOUNT_LINK.href) ? "text-gold" : "text-muted",
              )}
            />
            <ThemeToggle />
          </div>
        ) : (
          <>
            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">
              {MAIN_NAV_LINKS.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  className={cn(
                    "relative text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:text-gold",
                    isActive(link.href) ? "text-cream" : "text-muted",
                    isActive(link.href) &&
                      "after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-gold",
                  )}
                />
              ))}
            </nav>

            <div className="relative z-10 flex items-center gap-2 sm:gap-3">
              <Button
                href="/register"
                size="md"
                className="hidden !rounded-md !bg-cream !text-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-wide hover:!opacity-90 sm:inline-flex"
              >
                Գրանցել սրահ
              </Button>
              <ThemeToggle />
              <button
                type="button"
                aria-label="Ընտրացանկ"
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-cream lg:hidden"
              >
                <span className="sr-only">{SITE_NAME} ընտրացանկ</span>
                <div className="flex flex-col gap-1.5">
                  <span className="h-0.5 w-5 bg-cream" />
                  <span className="h-0.5 w-5 bg-cream" />
                  <span className="h-0.5 w-5 bg-cream" />
                </div>
              </button>
            </div>
          </>
        )}
      </Container>

      {open && !appShell ? (
        <nav className="border-t border-line/70 bg-ink lg:hidden">
          <Container className="flex flex-col py-2">
            {MAIN_NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
                onNavigate={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-2 py-3 text-sm transition-colors hover:bg-panel",
                  isActive(link.href) ? "text-gold" : "text-cream",
                )}
              />
            ))}
            <NavLink
              href={ACCOUNT_LINK.href}
              label={ACCOUNT_LINK.label}
              onNavigate={() => setOpen(false)}
              className="rounded-lg px-2 py-3 text-sm text-cream transition-colors hover:bg-panel"
            />
            <div className="px-2 py-3">
              <Button
                href="/register"
                size="md"
                className="w-full !rounded-md !bg-cream !text-ink text-xs font-semibold uppercase tracking-wide hover:!opacity-90"
              >
                Գրանցել սրահ
              </Button>
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
