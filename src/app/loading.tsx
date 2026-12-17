export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading MapCheck"
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mb-10 flex items-center justify-between border-b border-slate-200/80 pb-5 dark:border-emerald-950/80">
        <div className="h-11 w-48 animate-pulse rounded-xl bg-slate-200/80 dark:bg-emerald-950/60" />
        <div className="h-10 w-64 animate-pulse rounded-2xl bg-slate-200/80 dark:bg-emerald-950/60" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="h-12 w-5/6 animate-pulse rounded-xl bg-slate-200/80 dark:bg-emerald-950/60" />
          <div className="h-6 w-2/3 animate-pulse rounded-lg bg-slate-200/80 dark:bg-emerald-950/60" />
          <div className="h-16 w-full animate-pulse rounded-2xl bg-slate-200/80 dark:bg-emerald-950/60" />
        </div>
        <div className="h-80 animate-pulse rounded-2xl bg-slate-200/80 dark:bg-emerald-950/60 lg:col-span-5" />
      </div>
    </main>
  );
}
