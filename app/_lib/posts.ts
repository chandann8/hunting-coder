// app/_lib/posts.ts
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string[];
}

export const posts: Post[] = [
  {
    slug: "learn-nextjs-app-router",
    title: "Getting Started with Next.js App Router",
    excerpt:
      "Understand file-based routing, layouts, Server Components, and how the App Router changes full-stack React development.",
    category: "Next.js",
    date: "2026-12-10",
    readTime: "5 min read",
    content: [
      "The Next.js App Router introduces a mental model built around React Server Components, nested layouts, and streaming.",
      "By keeping data-fetching logic on the server by default, you send less JavaScript to the browser while maintaining full interactivity with 'use client' boundaries.",
    ],
  },
  {
    slug: "route-handlers-vs-server-actions",
    title: "Route Handlers vs. Server Actions in Next.js",
    excerpt:
      "Know when to expose a RESTful route.ts endpoint versus calling a 'use server' function directly from your UI.",
    category: "Next.js",
    date: "2026-12-08",
    readTime: "4 min read",
    content: [
      "Route Handlers shine when external consumers, webhooks, or mobile apps need standard HTTP verbs and status codes.",
      "Server Actions streamline internal React form submissions and mutations with tighter TypeScript ergonomics.",
    ],
  },
  {
    slug: "decoupled-drupal-nextjs-architecture",
    title: "Building a Decoupled Drupal 11 + Next.js Site",
    excerpt:
      "Pair Drupal's editorial workflows and JSON:API with Next.js App Router prerendering and webhook-driven revalidation.",
    category: "Drupal",
    date: "2026-12-05",
    readTime: "7 min read",
    content: [
      "Headless architectures let Drupal excel at structured content modeling, RBAC, and revisions while Next.js handles fast edge delivery.",
      "Use ISR and on-demand revalidation webhooks on publish so traffic spikes hit your CDN instead of PHP and MySQL.",
    ],
  },
  {
    slug: "react-intersection-observer-infinite-scroll",
    title: "Infinite Scroll in React with IntersectionObserver",
    excerpt:
      "Build smooth, zero-dependency infinite scrolling without expensive window scroll listeners.",
    category: "React",
    date: "2026-12-02",
    readTime: "5 min read",
    content: [
      "Unlike attaching listeners to window.onscroll, IntersectionObserver runs asynchronously and notifies you only when a sentinel element enters the viewport.",
      "Pairing it with server-rendered initial items ensures your page loads fast and remains crawlable.",
    ],
  },
  {
    slug: "drupal-formatted-text-and-xss",
    title: "Drupal Formatted Text vs. dangerouslySetInnerHTML",
    excerpt:
      "Safely render CKEditor HTML in React by combining Drupal text formats with DOMPurify defense-in-depth.",
    category: "Drupal",
    date: "2026-11-28",
    readTime: "4 min read",
    content: [
      "Drupal's processed field runs server-side filter plugins to strip disallowed markup based on the configured text format.",
      "Even with trusted CMS output, sanitizing on the React side with isomorphic-dompurify protects against accidental misconfigurations.",
    ],
  },
  {
    slug: "nextjs-prerendering-ssg-isr-ssr",
    title: "SSG, ISR, SSR, and Streaming Explained",
    excerpt:
      "A practical guide to choosing the right Next.js prerendering strategy for blogs, dashboards, and editorial sites.",
    category: "Next.js",
    date: "2026-11-24",
    readTime: "6 min read",
    content: [
      "Static generation gives the lowest TTFB, while ISR lets you refresh stale pages in the background without a full rebuild.",
      "Reserve dynamic SSR for authenticated or per-request views that depend on cookies, headers, or live data.",
    ],
  },
  {
    slug: "typescript-patterns-for-api-routes",
    title: "Defensive TypeScript Patterns for API Routes",
    excerpt:
      "Validate untrusted JSON payloads safely using unknown, type narrowing, and clean HTTP status codes.",
    category: "TypeScript",
    date: "2026-11-20",
    readTime: "5 min read",
    content: [
      "Always treat incoming request.json() payloads as unknown until you validate each field explicitly.",
      "Returning consistent 400, 401, and 404 JSON shapes makes client error handling predictable.",
    ],
  },
  {
    slug: "core-web-vitals-for-developers",
    title: "Optimizing LCP, INP, and CLS in Production",
    excerpt:
      "Concrete improvements for Core Web Vitals across image loading, JavaScript bundle size, and layout stability.",
    category: "Performance",
    date: "2026-11-16",
    readTime: "6 min read",
    content: [
      "LCP measures loading performance, INP measures responsiveness to user interactions, and CLS tracks visual stability.",
      "Prioritizing above-the-fold media and reserving explicit aspect ratios quickly eliminates common bottlenecks.",
    ],
  },
  {
    slug: "wcag-aa-accessibility-checklist",
    title: "Practical WCAG 2.1 AA Checklist for React Apps",
    excerpt:
      "Keyboard navigation, contrast ratios, semantic landmarks, and focus management that actually ship.",
    category: "Accessibility",
    date: "2026-11-12",
    readTime: "5 min read",
    content: [
      "Start with native semantic HTML elements like button, nav, main, and label before reaching for ARIA attributes.",
      "Test every interactive flow with the keyboard alone to catch missing focus states or trapped modals.",
    ],
  },
  {
    slug: "drupal-jsonapi-filtering-and-includes",
    title: "Mastering Drupal JSON:API Filters and Includes",
    excerpt:
      "Reduce extra network round-trips using sparse fieldsets, relationship includes, and query sorting.",
    category: "Drupal",
    date: "2026-11-08",
    readTime: "5 min read",
    content: [
      "By default, JSON:API returns only relationship IDs. Adding ?include=field_image resolves related entities in a single request.",
      "Combining includes with sparse fieldsets keeps payloads lean for mobile and serverless frontends.",
    ],
  },
  {
    slug: "react-context-vs-redux-toolkit",
    title: "When Context API Is Enough vs. Redux Toolkit",
    excerpt:
      "Pick the simplest state management tool that fits your app's update frequency and debugging needs.",
    category: "React",
    date: "2026-11-04",
    readTime: "4 min read",
    content: [
      "React Context works well for low-frequency global state such as themes, auth summaries, or locale preferences.",
      "When multiple components update complex shared state frequently, Redux Toolkit offers selectors and predictable tooling.",
    ],
  },
  {
    slug: "css-grid-and-flexbox-layouts",
    title: "Clean Responsive Layouts with CSS Grid & Flexbox",
    excerpt:
      "Why vanilla CSS Grid and Flexbox still shine for editorial cards, dashboards, and custom themes.",
    category: "CSS",
    date: "2026-10-30",
    readTime: "4 min read",
    content: [
      "Use Flexbox for one-dimensional alignment like navbars and button rows, and CSS Grid for two-dimensional page and card layouts.",
      "Using repeat(auto-fit, minmax(260px, 1fr)) creates fluid card grids with minimal media queries.",
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPaginatedPosts(page: number, limit: number) {
  const safePage = Math.max(1, page);
  const safeLimit = Math.max(1, Math.min(limit, 50));
  const start = (safePage - 1) * safeLimit;
  const items = posts.slice(start, start + safeLimit);
  const hasMore = start + safeLimit < posts.length;

  return {
    items,
    page: safePage,
    limit: safeLimit,
    total: posts.length,
    hasMore,
  };
}
