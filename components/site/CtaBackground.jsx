"use client";

import { useEffect, useRef, useState } from "react";
import { responsiveImage } from "@/lib/responsiveImage";

/** Fixed CTA backdrop. The picture is downloaded only as the section gets near. */
export function CtaBackground({ src }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "1200px 0px" }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className="bl-cta__bg" aria-hidden="true" ref={ref}>
      {near ? <img className="bl-cta__bg-fixed" {...responsiveImage(src, "(max-aspect-ratio: 16/9) 100vh, 100vw")} alt="" /> : null}
    </div>
  );
}
