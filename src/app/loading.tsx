import { Skeleton } from "@/components/ui/Skeleton";

// Shown while a route segment streams in (e.g. client navigation); mirrors the page-header layout.
export default function Loading() {
  return (
    <main id="main" aria-busy="true" aria-label="Loading content" className="pt-32 pb-20 sm:pt-40">
      <div className="mx-auto w-full max-w-6xl space-y-6 px-5 sm:px-8">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-4 w-28" />
        <div className="space-y-3">
          <Skeleton className="h-12 w-full max-w-3xl" />
          <Skeleton className="h-12 w-3/5" />
        </div>
        <Skeleton className="h-16 w-full max-w-2xl" />
      </div>

      <div className="mx-auto mt-20 grid w-full max-w-6xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-48 rounded-2xl" />
        ))}
      </div>
      <span className="sr-only">Loading…</span>
    </main>
  );
}
