export function HeroSkeleton() {
  return (
    <section className="animate-pulse bg-ink py-12" aria-hidden>
      <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="h-3 w-40 rounded bg-line" />
          <div className="h-12 w-full max-w-md rounded bg-line" />
          <div className="h-16 w-full max-w-sm rounded bg-line" />
          <div className="h-12 w-64 rounded bg-line" />
        </div>
        <div className="aspect-[4/3] rounded-2xl bg-line" />
      </div>
    </section>
  );
}
