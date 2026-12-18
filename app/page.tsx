// app/page.tsx
import Link from "next/link";

const featuredPosts = [
  {
    slug: "learn-nextjs-app-router",
    title: "Mastering the Next.js App Router",
    category: "Next.js",
    date: "December 18, 2026",
    readTime: "5 min read",
    excerpt:
      "Understand file-based routing, layouts, dynamic [slug] segments, and React Server Components.",
  },
  {
    slug: "headless-cms-with-react",
    title: "Building a Headless CMS with Drupal & React",
    category: "Full Stack",
    date: "December 12, 2026",
    readTime: "7 min read",
    excerpt:
      "Decouple your content backend using RESTful APIs and JSON:API to power a fast React frontend.",
  },
  {
    slug: "css-grid-vs-flexbox",
    title: "CSS Grid vs. Flexbox: When to Use Which",
    category: "CSS",
    date: "December 5, 2026",
    readTime: "4 min read",
    excerpt:
      "A practical guide to choosing 2D CSS Grid layouts versus 1D Flexbox alignment in modern apps.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <section className="text-center py-12">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            &lt;<span className="text-sky-400">Hunting Coder</span> /&gt;
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto mb-8 text-lg">
            A blog for hunting coders, by a hunting coder. Practical guides on
            Next.js, React, decoupled CMS architectures, and clean CSS.
          </p>
          <Link
            href="/blog"
            className="inline-block bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Read Latest Posts
          </Link>
        </section>

        {/* Featured Posts */}
        <section className="mt-8">
          <h2 className="text-2xl font-semibold mb-6">Popular Blogs</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="flex flex-col justify-between bg-slate-900 border border-slate-800 hover:border-sky-400 rounded-lg p-5 transition-colors"
              >
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-semibold mb-2">{post.title}</h3>
                  <p className="text-slate-400 text-sm mb-4">{post.excerpt}</p>
                </div>
                <div className="text-xs text-slate-500">
                  {post.date} · {post.readTime}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
