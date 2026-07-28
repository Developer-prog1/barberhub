import Link from "next/link";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SITE_BRAND, SITE_CONTACT, SITE_TAGLINE } from "@/lib/constants";

const YEAR = new Date().getFullYear();

const NAV_LINKS = [
  { href: "/", label: "Գլխավոր" },
  { href: "/products", label: "Սրահներ" },
  { href: "/#features", label: "Ծառայություններ" },
  { href: "/contact", label: "Կապ" },
] as const;

const USEFUL_LINKS = [
  { href: "/contact", label: "Հաճախ տրվող հարցեր" },
  { href: "/contact", label: "Օգտագործման պայմաններ" },
  { href: "/contact", label: "Գաղտնիության քաղաքականություն" },
] as const;

const SOCIAL_LINKS = [
  { href: "https://facebook.com", label: "Facebook", icon: "f" },
  { href: "https://instagram.com", label: "Instagram", icon: "in" },
  { href: "https://t.me", label: "Telegram", icon: "tg" },
  { href: "https://tiktok.com", label: "TikTok", icon: "tt" },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink-soft">
      <Container className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <BrandLogo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            {SITE_TAGLINE}
          </p>
          <div className="flex gap-2">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-[0.65rem] font-semibold uppercase text-ink transition-opacity hover:opacity-80"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        <nav className="flex flex-col gap-2.5 text-sm text-muted">
          <span className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Նավիգացիա
          </span>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              prefetch
              className="hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <nav className="flex flex-col gap-2.5 text-sm text-muted">
          <span className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Օգտակար
          </span>
          {USEFUL_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              prefetch
              className="hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
          <a href={SITE_CONTACT.phoneHref} className="hover:text-gold">
            {SITE_CONTACT.phone}
          </a>
        </nav>

        <div className="flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            Միացիր հարթակին
          </span>
          <p className="text-sm leading-relaxed text-muted">
            Գրանցիր քո սրահը և ստացիր առցանց ամրագրումներ։
          </p>
          <Button
            href="/register"
            size="md"
            className="w-fit !rounded-md !bg-cream !text-ink text-xs font-semibold uppercase tracking-wide hover:!opacity-90"
          >
            Գրանցվել սրահում
          </Button>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="py-5 text-center text-xs text-muted">
          © {YEAR} {SITE_BRAND}.am Բոլոր իրավունքները պաշտպանված են։
        </Container>
      </div>
    </footer>
  );
}
