"use client";

import { useEffect, useRef } from "react";
import { onceInView } from "./inView";

/**
 * Phones: keeps each name in a card grid on one line, at the largest size
 * (up to the CSS default) that fits its own card. Sets --fit-name per name.
 */
export function useFitNames(selector, deps) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let active = true;

    const fit = () => {
      if (!active) return;
      const names = [...root.querySelectorAll(selector)];
      names.forEach((el) => el.style.removeProperty("--fit-name"));
      if (!window.matchMedia("(max-width: 767px)").matches) return;
      // Read every size first, then write, so the page is laid out only once.
      const sizes = names.map((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        // offsetWidth ignores the cards' entrance scale; undo it for the text too
        const scale = el.getBoundingClientRect().width / el.offsetWidth || 1;
        const ratio = el.offsetWidth / (range.getBoundingClientRect().width / scale);
        if (ratio >= 1) return null;
        return Math.max(8, Math.floor(parseFloat(getComputedStyle(el).fontSize) * ratio * 9.9) / 10);
      });
      names.forEach((el, i) => sizes[i] && el.style.setProperty("--fit-name", `${sizes[i]}px`));
    };

    // Measured shortly before the cards show up, not while the page is starting.
    const stop = onceInView(
      root,
      () => {
        fit();
        document.fonts?.ready.then(fit);
        window.addEventListener("resize", fit);
      },
      "600px 0px"
    );
    return () => {
      active = false;
      stop();
      window.removeEventListener("resize", fit);
    };
  }, [selector, deps]);

  return ref;
}
