import { HeroSkeleton } from "@/components/home/HeroSkeleton";
import { Skeleton } from "@/components/ui/Skeleton";
import { Container } from "@/components/ui/Container";

export default function RootLoading() {
  return (
    <>
      <HeroSkeleton />
      <section className="border-y border-line bg-ink-soft py-14" aria-hidden>
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-28 rounded-xl" />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
