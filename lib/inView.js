/**
 * One IntersectionObserver per margin, shared by the whole page.
 * Calls `onEnter` once, the first time the element comes into view, and
 * `onOutside` while it is still out of view.
 */
const observers = new Map();

export function onceInView(el, onEnter, rootMargin = "0px 0px -8% 0px", onOutside) {
  let entry = observers.get(rootMargin);
  if (!entry) {
    const callbacks = new WeakMap();
    const io = new IntersectionObserver(
      (items) => {
        items.forEach(({ isIntersecting, target }) => {
          const { enter, outside } = callbacks.get(target) ?? {};
          if (!isIntersecting) {
            outside?.();
            return;
          }
          io.unobserve(target);
          enter?.();
        });
      },
      { rootMargin }
    );
    entry = { io, callbacks };
    observers.set(rootMargin, entry);
  }
  entry.callbacks.set(el, { enter: onEnter, outside: onOutside });
  entry.io.observe(el);
  return () => entry.io.unobserve(el);
}
