// app/blog/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getPostBySlug, posts } from "../../_lib/posts";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// 1. Pre-generate all known blog post routes at build time
export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// 2. Dynamically set the <title> and meta description per post
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found — Hunting Coder",
    };
  }

  return {
    title: `${post.title} — Hunting Coder`,
    description: post.excerpt,
  };
}

// 3. Async child component that awaits params inside Suspense
async function PostContent({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto">
      <Link
        href="/blog"
        className="inline-block text-sm font-medium text-sky-400 hover:text-sky-300 mb-8 transition-colors"
      >
        ← Back to all posts
      </Link>

      <header className="mb-8 border-b border-slate-800 pb-8">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
          {post.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
          {post.title}
        </h1>
        <div className="text-sm text-slate-400">
          By {post.author} · {post.date} · {post.readTime}
        </div>
      </header>

      <div className="space-y-5 text-slate-300 text-lg leading-relaxed">
        {post.content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

// 4. Synchronous route shell wrapping PostContent in Suspense
export default function BlogPostPage({ params }: PageProps) {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <Suspense
        fallback={
          <div className="max-w-3xl mx-auto text-slate-400 animate-pulse">
            Loading post...
          </div>
        }
      >
        <PostContent params={params} />
      </Suspense>
    </main>
  );
}
