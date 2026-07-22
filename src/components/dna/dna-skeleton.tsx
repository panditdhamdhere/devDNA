export function DnaSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl animate-pulse space-y-10 px-4 py-12 sm:px-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="h-3 w-28 rounded bg-[var(--line)]" />
          <div className="h-12 w-2/3 rounded bg-[var(--line)]" />
          <div className="h-4 w-full rounded bg-[var(--line)]" />
          <div className="h-4 w-5/6 rounded bg-[var(--line)]" />
        </div>
        <div className="space-y-3 md:text-right">
          <div className="ml-auto h-3 w-24 rounded bg-[var(--line)]" />
          <div className="ml-auto h-16 w-40 rounded bg-[var(--line)]" />
        </div>
      </div>
      <div className="h-px w-full bg-[var(--line)]" />
      <div className="h-24 w-full rounded bg-[var(--line)]" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-56 rounded-2xl bg-[var(--line)]" />
        <div className="h-56 rounded-2xl bg-[var(--line)]" />
      </div>
    </div>
  );
}
