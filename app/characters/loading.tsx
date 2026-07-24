export default function LoadingCharacters() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-3 w-24 animate-pulse rounded bg-base-elevated" />
      <div className="mt-3 h-9 w-64 animate-pulse rounded bg-base-elevated" />
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-xl2 border border-base-border">
            <div className="aspect-[4/5] animate-pulse bg-base-elevated" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-3/4 animate-pulse rounded bg-base-elevated" />
              <div className="h-3 w-full animate-pulse rounded bg-base-elevated" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
