import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SITE_NAME } from "@/lib/constants";

export function HomeCta() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[var(--radius-hero)] border border-line bg-panel px-6 py-14 text-center sm:rounded-[var(--radius-hero-lg)] sm:px-12 sm:py-20">
          <div className="home-cta-glow pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-5">
            <p className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {SITE_NAME}
            </p>
            <h2 className="font-display text-2xl font-semibold leading-snug text-muted sm:text-3xl">
              Պատրա՞ստ ես նոր տեսքի
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Գտիր քո վարսավիրանոցը և ամրագրիր ժամը մի քանի վայրկյանում։
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button href="/products" size="lg">
                Սկսել հիմա
              </Button>
              <Button href="/contact" size="lg" variant="outline">
                Հարցեր ունե՞ս
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
