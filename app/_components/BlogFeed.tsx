// app/_components/BlogFeed.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Post } from "@/app/_lib/posts";

interface BlogFeedProps {
  initialPosts: Post[];
  initialHasMore: boolean;
  pageSize?: number;
  delayMs?: number;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function BlogFeed({
  initialPosts,
  initialHasMore,
  pageSize = 4,
  delayMs = 1200,
}: BlogFeedProps) {
  const pathname = usePathname();
  const safeInitialPosts = Array.isArray(initialPosts) ? initialPosts : [];

  const [items, setItems] = useState<Post[]>(safeInitialPosts);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(Boolean(initialHasMore));
  const [loading, setLoading] = useState(false);

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef(1);
  const loadingRef = useRef(false);
  const hasMoreRef = useRef(Boolean(initialHasMore));
  const hasFetchedInitialRef = useRef(safeInitialPosts.length > 0);
  const isFirstMountRef = useRef(true);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  // Reset back to the initial 4 posts and scroll to top on every revisit to /blog
  useEffect(() => {
    if (pathname !== "/blog") return;

    const resetPosts = Array.isArray(initialPosts) ? initialPosts : [];
    const resetHasMore = Boolean(initialHasMore);

    setItems(resetPosts);
    setPage(1);
    setHasMore(resetHasMore);
    setLoading(false);

    pageRef.current = 1;
    hasMoreRef.current = resetHasMore;
    loadingRef.current = false;
    hasFetchedInitialRef.current = resetPosts.length > 0;

    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, initialPosts, initialHasMore]);

  // Fallback: if initialPosts ever arrives empty, fetch page 1 once
  useEffect(() => {
    if (hasFetchedInitialRef.current) return;
    hasFetchedInitialRef.current = true;

    void (async () => {
      loadingRef.current = true;
      setLoading(true);
      try {
        const [res] = await Promise.all([
          fetch(`/api/posts?page=1&limit=${pageSize}`),
          wait(delayMs),
        ]);
        if (!res.ok) return;

        const data = (await res.json()) as {
          items?: unknown;
          hasMore?: unknown;
        };
        const incoming = Array.isArray(data.items)
          ? (data.items as Post[])
          : [];

        setItems(incoming);
        setPage(1);
        pageRef.current = 1;
        const nextHasMore = Boolean(data.hasMore);
        setHasMore(nextHasMore);
        hasMoreRef.current = nextHasMore;
      } finally {
        loadingRef.current = false;
        setLoading(false);
      }
    })();
  }, [delayMs, pageSize]);

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;

    loadingRef.current = true;
    setLoading(true);

    const nextPage = pageRef.current + 1;

    try {
      const [res] = await Promise.all([
        fetch(`/api/posts?page=${nextPage}&limit=${pageSize}`),
        wait(delayMs),
      ]);
      if (!res.ok) return;

      const data = (await res.json()) as {
        items?: unknown;
        hasMore?: unknown;
      };
      const incoming = Array.isArray(data.items) ? (data.items as Post[]) : [];

      setItems((prev) => {
        const current = Array.isArray(prev) ? prev : [];
        const seen = new Set(current.map((p) => p.slug));
        const uniqueNew = incoming.filter((p) => p && !seen.has(p.slug));
        return [...current, ...uniqueNew];
      });

      const nextHasMore = Boolean(data.hasMore);
      pageRef.current = nextPage;
      hasMoreRef.current = nextHasMore;
      setPage(nextPage);
      setHasMore(nextHasMore);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [delayMs, pageSize]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !loadingRef.current) {
          void loadMore();
        }
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0.1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore, hasMore]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const safeItems = Array.isArray(items) ? items : [];

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2">
        {safeItems.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-lg border border-slate-800 bg-slate-900/70 p-6 transition-colors hover:border-sky-500/50"
          >
            <div>
              <div className="mb-3 flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold uppercase tracking-wider text-sky-400">
                  {post.category}
                </span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mb-2 text-xl font-semibold text-slate-100">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-sky-400 transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="text-sm leading-relaxed text-slate-400">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
              <span>{post.date}</span>
              <Link
                href={`/blog/${post.slug}`}
                className="font-medium text-sky-400 hover:text-sky-300"
              >
                Read more →
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div ref={sentinelRef} className="mt-10 flex justify-center">
        {hasMore && loading && (
          <div
            role="status"
            aria-busy="true"
            className="h-7 w-7 rounded-full border-2 border-sky-400 border-t-transparent animate-spin"
          />
        )}

        {!hasMore && !loading && safeItems.length > 0 && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-sky-500/60 hover:text-sky-400"
          >
            ↑ Back to top
          </button>
        )}
      </div>
    </div>
  );
}
