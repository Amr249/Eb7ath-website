import WIDTHS from "./imageWidths.json";

const REMOTE_WIDTHS = [240, 480, 800, 1200, 1600];

/**
 * Props for an <img> that lets the browser download only the size it needs.
 * Site images have pre-made copies (lib/imageWidths.json); CMS images are
 * resized on the fly by ImageKit.
 */
export function responsiveImage(src, sizes = "100vw") {
  if (!src) return { src };
  if (src.startsWith("https://ik.imagekit.io/") && !src.includes("?")) {
    const at = (w) => `${src}?tr=w-${w},c-at_max`;
    return { src: at(800), srcSet: REMOTE_WIDTHS.map((w) => `${at(w)} ${w}w`).join(", "), sizes };
  }
  const widths = WIDTHS[src];
  if (!widths || widths.length < 2) return { src };
  const [full, ...smaller] = widths;
  const srcSet = [...smaller.map((w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`), `${src} ${full}w`].join(", ");
  return { src, srcSet, sizes };
}
