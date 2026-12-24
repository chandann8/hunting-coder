// app/blog/page.tsx
import { getPaginatedPosts } from "@/app/_lib/posts";
import BlogFeed from "@/app/_components/BlogFeed";

const PAGE_SIZE = 4;

export default async function BlogPage() {
  // Temporary test delay so you can see app/blog/loading.tsx — remove before deploying
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const { items, hasMore, total } = getPaginatedPosts(1, PAGE_SIZE);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <section className="max-w-5xl mx-auto">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
          Hunting Coder Blog
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          Latest Articles
        </h1>
        <p className="text-slate-400 mb-10">
          {total} posts covering Next.js, Drupal, React, and TypeScript.
        </p>

        <BlogFeed
          initialPosts={items}
          initialHasMore={hasMore}
          pageSize={PAGE_SIZE}
        />
      </section>
    </main>
  );
}
