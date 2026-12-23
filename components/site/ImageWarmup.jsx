"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Once the page has finished loading, quietly downloads the remaining lazy
 * images from top to bottom, so they are ready before the visitor scrolls to
 * them. Skipped when the visitor asked to save data.
 */
export function ImageWarmup() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname?.startsWith("/admin") || navigator.connection?.saveData) return;
    let active = true;
    let timer;

    const worker = async (queue) => {
      while (active && queue.length) {
        const img = queue.shift();
        if (!img.isConnected || (img.complete && img.naturalWidth)) continue;
        await new Promise((done) => {
          img.addEventListener("load", done, { once: true });
          img.addEventListener("error", done, { once: true });
          setTimeout(done, 8000);
          img.loading = "eager";
        });
      }
    };
    const start = () => {
      timer = setTimeout(() => {
        const queue = [...document.querySelectorAll('main img[loading="lazy"]')];
        for (let i = 0; i < 3; i++) worker(queue);
      }, 600);
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      active = false;
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, [pathname]);

  return null;
}
