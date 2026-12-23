/**
 * One IntersectionObserver per margin, shared by the whole page.
 * Calls `onEnter` once, the first time the element comes into view.
 */
const observers = new Map();

export function onceInView(el, onEnter, rootMargin = "0px 0px -8% 0px") {
  let entry = observers.get(rootMargin);
  if (!entry) {
    const callbacks = new WeakMap();
    const io = new IntersectionObserver(
      (items) => {
        items.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          io.unobserve(target);
          callbacks.get(target)?.();
        });
      },
      { rootMargin }
    );
    entry = { io, callbacks };
    observers.set(rootMargin, entry);
  }
  entry.callbacks.set(el, onEnter);
  entry.io.observe(el);
  return () => entry.io.unobserve(el);
}
