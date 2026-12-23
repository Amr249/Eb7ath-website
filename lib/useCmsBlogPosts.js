"use client";

import { useEffect, useState } from "react";

/**
 * @param {"ar"|"en"} locale
 * @param {{ limit?: number, initialPostsByLocale?: { ar?: unknown[], en?: unknown[] } }} options
 */
export function useCmsBlogPosts(locale, { limit, initialPostsByLocale } = {}) {
  // The page already carries posts cached for 60s; ask the API only if they are missing.
  const serverPosts = initialPostsByLocale?.[locale] ?? [];
  const hasServerData = serverPosts.length > 0;

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(!hasServerData);

  useEffect(() => {
    if (hasServerData) return;
    let active = true;

    const params = new URLSearchParams({ locale });
    if (limit) params.set("limit", String(limit));

    fetch(`/api/public/blog?${params}`)
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data) => {
        if (!active) return;
        const items = Array.isArray(data.items) ? data.items : [];
        setPosts(items);
      })
      .catch(() => {
        /* keep server/cached posts on failure */
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [locale, limit, hasServerData]);

  return { posts: hasServerData ? serverPosts : posts, loading: hasServerData ? false : loading };
}
