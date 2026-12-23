"use client";

import { useEffect, useRef } from "react";
import { onceInView } from "./inView";

/*
 * Scroll-reveal without an animation library: the browser runs the motion from
 * CSS (see "Reveal" in app/site-styles.css). Only blocks found outside the
 * screen are hidden ([data-wait]) and animated in later ([data-in]), so content
 * is never blank while the scripts are still downloading.
 */
export const fadeUp = "up";
export const scaleIn = "scale";

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    return onceInView(
      el,
      () => el.setAttribute("data-in", ""),
      undefined,
      () => el.setAttribute("data-wait", "")
    );
  }, []);
  return ref;
}

/** Fades + slides its content in once it enters the viewport. */
export function Reveal({ children, variants = fadeUp, delay = 0, className, style }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      data-rv={variants}
      className={className}
      style={delay ? { ...style, animationDelay: `${delay}s` } : style}
    >
      {children}
    </div>
  );
}

/** Stagger parent: its <RevealItem> children come in one after the other. */
export function RevealGroup({ children, className, style }) {
  const ref = useReveal();
  return (
    <div ref={ref} data-rv-group="" className={className} style={style}>
      {children}
    </div>
  );
}

/** Direct child of <RevealGroup>. Lifts on hover unless `hover={false}`. */
export function RevealItem({ children, className, style, hover = true, variants = fadeUp }) {
  return (
    <div data-rv-item={variants} data-lift={hover ? "" : undefined} className={className} style={style}>
      {children}
    </div>
  );
}
