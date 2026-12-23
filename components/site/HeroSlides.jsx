"use client";

import { useEffect, useState } from "react";

/** Hero backdrop. Kept apart so a slide change does not re-render the page. */
export function HeroSlides({ images }) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false); // other slides wait for the first paint

  useEffect(() => {
    const id = setTimeout(() => setReady(true), 3500);
    const timer = setInterval(() => setIndex((i) => (i + 1) % images.length), 5000);
    return () => {
      clearTimeout(id);
      clearInterval(timer);
    };
  }, [images.length]);

  return (
    <>
      {images.map((src, i) =>
        i === 0 || ready ? (
          <img
            key={src}
            src={src}
            alt=""
            fetchPriority={i === 0 ? "high" : "low"}
            className={`bl-hero-img${i === index ? " is-active" : ""}`}
          />
        ) : null
      )}
      <div className="bl-hero-shade" />
    </>
  );
}
