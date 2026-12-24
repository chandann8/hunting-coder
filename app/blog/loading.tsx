// app/blog/loading.tsx
export default function Loading() {
  return (
    <main
      className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12"
      aria-busy="true"
      aria-label="Loading blog articles"
    >
      <section className="max-w-5xl mx-auto">
        <div className="h-4 w-32 rounded bg-slate-800/80 animate-pulse mb-3" />
        <div className="h-10 w-64 rounded bg-slate-800/80 animate-pulse mb-2" />
        <div className="h-5 w-96 max-w-full rounded bg-slate-900 animate-pulse mb-10" />

        <div className="mb-4 h-4 w-36 rounded bg-slate-900 animate-pulse" />

        <div className="grid gap-6 sm:grid-cols-2">
          {[0, 1, 2, 3].map((slot) => (
            <div
              key={slot}
              className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-900/70 p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div className="h-3.5 w-20 rounded bg-slate-800 animate-pulse" />
                  <div className="h-3.5 w-16 rounded bg-slate-800 animate-pulse" />
                </div>
                <div className="mb-2 h-6 w-4/5 rounded bg-slate-800 animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-full rounded bg-slate-800/70 animate-pulse" />
                  <div className="h-4 w-5/6 rounded bg-slate-800/70 animate-pulse" />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="h-3.5 w-24 rounded bg-slate-800/70 animate-pulse" />
                <div className="h-3.5 w-20 rounded bg-sky-500/20 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
