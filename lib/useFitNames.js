"use client";

import { useEffect, useRef } from "react";

/**
 * Phones: keeps every name in a card grid on one line by finding the largest
 * size at which the longest name still fits, shared by all the cards.
 * The result is exposed as --fit-name on the wrapper.
 */
export function useFitNames(selector, deps) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let active = true;

    const fit = () => {
      if (!active) return;
      root.style.removeProperty("--fit-name");
      if (!window.matchMedia("(max-width: 767px)").matches) return;
      let ratio = 1;
      let base = 16;
      root.querySelectorAll(selector).forEach((el) => {
        base = parseFloat(getComputedStyle(el).fontSize);
        const range = document.createRange();
        range.selectNodeContents(el);
        // offsetWidth ignores the cards' entrance scale; undo it for the text too
        const scale = el.getBoundingClientRect().width / el.offsetWidth || 1;
        ratio = Math.min(ratio, el.offsetWidth / (range.getBoundingClientRect().width / scale));
      });
      root.style.setProperty("--fit-name", `${Math.max(8.5, Math.floor(base * ratio * 9.8) / 10)}px`);
    };

    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => {
      active = false;
      window.removeEventListener("resize", fit);
    };
  }, [selector, deps]);

  return ref;
}
