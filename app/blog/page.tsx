// app/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "../_lib/posts";

export const metadata: Metadata = {
  title: "Blog — Hunting Coder",
  description: "All tutorials and architecture notes on Hunting Coder.",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            All Blog Posts
          </h1>
          <p className="text-slate-400">
            Practical guides on Next.js, React, decoupled CMS backends, and CSS.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex flex-col justify-between bg-slate-900 border border-slate-800 hover:border-sky-400 rounded-lg p-5 transition-colors"
            >
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                  {post.category}
                </span>
                <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
                <p className="text-slate-400 text-sm mb-4">{post.excerpt}</p>
              </div>
              <div className="text-xs text-slate-500">
                {post.date} · {post.readTime}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
