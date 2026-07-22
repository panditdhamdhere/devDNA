export function DnaSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl animate-pulse space-y-6 px-4 py-8">
      <div className="h-48 rounded-[2rem] bg-white/5" />
      <div className="h-28 rounded-3xl bg-white/5" />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-64 rounded-3xl bg-white/5" />
        <div className="h-64 rounded-3xl bg-white/5" />
      </div>
      <div className="h-48 rounded-3xl bg-white/5" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-40 rounded-3xl bg-white/5" />
        <div className="h-40 rounded-3xl bg-white/5" />
        <div className="h-40 rounded-3xl bg-white/5" />
        <div className="h-40 rounded-3xl bg-white/5" />
      </div>
    </div>
  );
}
