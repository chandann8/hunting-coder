// app/blog/not-found.tsx
import Link from "next/link";

export default function BlogNotFound() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-20 flex items-center">
      <section className="max-w-xl mx-auto w-full rounded-xl border border-slate-800 bg-slate-900/70 p-8 text-center">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
          404 · Hunting Coder Blog
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-slate-100 mb-3">
          Article Not Found
        </h1>
        <p className="text-sm leading-relaxed text-slate-400 mb-8">
          That post doesn&apos;t exist or may have been moved. Browse the full
          archive to read the latest Next.js, Drupal, React, and TypeScript
          guides.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/blog"
            className="rounded-md bg-sky-500 px-4 py-2.5 text-sm font-medium text-slate-950 transition-colors hover:bg-sky-400"
          >
            Back to Blog
          </Link>
          <Link
            href="/"
            className="rounded-md border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-500/60"
          >
            Go Home
          </Link>
        </div>
      </section>
    </main>
  );
}
