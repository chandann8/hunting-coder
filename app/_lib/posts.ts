// app/_lib/posts.ts
export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "learn-nextjs-app-router",
    title: "Mastering the Next.js App Router",
    date: "December 18, 2026",
    author: "Hunting Coder",
    readTime: "5 min read",
    category: "Next.js",
    excerpt:
      "Understand file-based routing, layouts, dynamic [slug] segments, and React Server Components.",
    content: [
      "The Next.js App Router turns your folder structure inside app/ directly into URL routes without any external router configuration.",
      "Folders define route segments, while page.tsx makes a segment publicly accessible. Special files like layout.tsx, loading.tsx, and error.tsx let you compose shared UI and boundaries cleanly.",
      "Dynamic segments use square brackets like [slug], and in Next.js 15+ the params object is passed as a Promise that you await inside Server Components.",
    ],
  },
  {
    slug: "headless-cms-with-react",
    title: "Building a Headless CMS with Drupal & React",
    date: "December 12, 2026",
    author: "Hunting Coder",
    readTime: "7 min read",
    category: "Full Stack",
    excerpt:
      "Decouple your content backend using RESTful APIs and JSON:API to power a fast React frontend.",
    content: [
      "Decoupled architectures let backend teams manage structured content in a CMS while frontend teams build snappy interfaces with React or Next.js.",
      "By exposing JSON:API or custom REST endpoints, you get full control over caching, rate limiting, and authentication using JWT.",
      "Pairing a headless backend with Next.js App Router gives you the best of both worlds: server-side data fetching with minimal client-side JavaScript.",
    ],
  },
  {
    slug: "css-grid-vs-flexbox",
    title: "CSS Grid vs. Flexbox: When to Use Which",
    date: "December 5, 2026",
    author: "Hunting Coder",
    readTime: "4 min read",
    category: "CSS",
    excerpt:
      "A practical guide to choosing 2D CSS Grid layouts versus 1D Flexbox alignment in modern apps.",
    content: [
      "Flexbox is designed for one-dimensional layouts—either a single row or a single column. It excels at navbars, button groups, and card footers.",
      "CSS Grid is designed for two-dimensional layouts—rows and columns at the same time. It is ideal for page skeletons, blog card grids, and dashboards.",
      "In real-world projects, combining both gives you clean, responsive layouts without relying heavily on external CSS frameworks.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}
