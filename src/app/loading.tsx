export default function Loading() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 h-8 w-48 animate-pulse rounded bg-neutral-800" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900"
            >
              <div className="aspect-[4/3] animate-pulse bg-neutral-800" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-20 animate-pulse bg-neutral-800" />
                <div className="h-5 w-full animate-pulse bg-neutral-800" />
                <div className="h-4 w-3/4 animate-pulse bg-neutral-800" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}