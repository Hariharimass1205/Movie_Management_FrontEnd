import { useCallback, useEffect, useRef, useState } from "react";

type FetchPageFn<T> = (page: number, limit: number) => Promise<{ items: T[]; meta: { total: number; page: number; limit: number; hasMore: boolean } }>;

export function useInfiniteScroll<T>(fetchPage: FetchPageFn<T>, initialPage = 1, limit = 20) {
  const [items, setItems] = useState<T[]>([]);
  const [page, setPage] = useState(initialPage);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const loadingRef = useRef(false);

  const loadPage = useCallback(async (p: number) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const { items: newItems, meta } = await fetchPage(p, limit);
      setItems(prev => (p === initialPage ? newItems : [...prev, ...newItems]));
      setHasMore(meta.hasMore);
      setPage(p);
    } catch (err) {
      setError(err as Error);
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [fetchPage, initialPage, limit]);

  useEffect(() => {
    loadPage(initialPage);
  }, [initialPage]);

  useEffect(() => {
    if (!loaderRef.current) return;
    const io = new IntersectionObserver(entries => {
      const ent = entries[0];
      if (ent.isIntersecting && hasMore && !loadingRef.current) {
        loadPage(page + 1);
      }
    }, { rootMargin: "200px" });
    io.observe(loaderRef.current);
    observerRef.current = io;
    return () => {
      observerRef.current?.disconnect();
    };
  }, [page, hasMore, loadPage]);

  const refresh = useCallback(() => {
    setItems([]);
    setPage(initialPage);
    setHasMore(true);
    setError(null);
    loadPage(initialPage);
  }, [initialPage, loadPage]);

  const prependItem = useCallback((item: T) => {
    setItems(prev => [item, ...prev]);
  }, []);

  const removeItemById = useCallback((id: number | string) => {
    setItems(prev => prev.filter((it: any) => it.id !== id));
  }, []);

  return {
    items,
    hasMore,
    loading,
    error,
    loaderRef,
    refresh,
    prependItem,
    removeItemById,
  };
}
