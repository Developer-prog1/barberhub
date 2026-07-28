import { Container } from "@/components/ui/Container";
import {
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
} from "@/components/home/HomeIcons";
import { SITE_CONTACT } from "@/lib/constants";

const CONTACT_ITEMS = [
  {
    label: "Հեռախոս",
    value: SITE_CONTACT.phone,
    href: SITE_CONTACT.phoneHref,
    Icon: IconPhone,
  },
  {
    label: "Էլ․ փոստ",
    value: SITE_CONTACT.email,
    href: SITE_CONTACT.emailHref,
    Icon: IconMail,
  },
  {
    label: "Հասցե",
    value: SITE_CONTACT.address,
    href: undefined,
    Icon: IconPin,
  },
  {
    label: "Աշխատաժամ",
    value: SITE_CONTACT.hours,
    href: undefined,
    Icon: IconClock,
  },
] as const;

export function HomeContact() {
  return (
    <section id="contact" className="bg-ink py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gold" aria-hidden />
          <h2 className="text-center font-sans text-xl font-bold uppercase tracking-[0.2em] text-cream sm:text-2xl">
            Կապվեք մեզ հետ
          </h2>
          <span className="h-px w-10 bg-gold" aria-hidden />
        </div>

        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_ITEMS.map(({ label, value, href, Icon }) => (
            <li key={label} className="flex flex-col items-center gap-3 text-center">
              <span className="flex h-12 w-12 items-center justify-center text-gold">
                <Icon className="h-7 w-7" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {label}
              </span>
              {href ? (
                <a
                  href={href}
                  className="text-sm font-medium text-cream transition-colors hover:text-gold"
                >
                  {value}
                </a>
              ) : (
                <span className="text-sm font-medium text-cream">{value}</span>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
