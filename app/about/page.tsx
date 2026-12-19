// app/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — Hunting Coder",
  description: "Learn more about Hunting Coder and the tech stack behind this blog.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <section className="max-w-3xl mx-auto">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
          About the Blog
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          About Hunting Coder
        </h1>

        <div className="space-y-5 text-slate-300 text-lg leading-relaxed">
          <p>
            Hunting Coder is a developer blog focused on real-world web
            engineering—covering modern frontend frameworks, decoupled CMS
            architectures, and practical interview preparation.
          </p>
          <p>
            This project is built with the{" "}
            <strong className="text-slate-100">Next.js App Router</strong> using
            file-based routing, a persistent root layout, private co-located
            folders (<code className="text-sky-400">_components/</code> and{" "}
            <code className="text-sky-400">_lib/</code>), and dynamic{" "}
            <code className="text-sky-400">[slug]</code> routes wrapped in{" "}
            <code className="text-sky-400">&lt;Suspense&gt;</code> for instant
            streaming.
          </p>
        </div>

        <div className="mt-10 p-6 bg-slate-900 border border-slate-800 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">Topics Covered</h2>
          <ul className="grid gap-2 sm:grid-cols-2 text-slate-300 text-sm">
            <li>• Next.js App Router &amp; React Server Components</li>
            <li>• Headless CMS (Drupal JSON:API / REST) &amp; React</li>
            <li>• Modern CSS Grid, Flexbox &amp; Tailwind CSS</li>
            <li>• Full-Stack System Design &amp; Interview Prep</li>
          </ul>
        </div>

        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-block bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Browse All Posts
          </Link>
        </div>
      </section>
    </main>
  );
}
