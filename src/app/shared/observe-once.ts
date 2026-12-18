/** Calls `callback` once, the first time `el` enters the viewport. Returns a cleanup function. */
export function observeOnce(el: Element, callback: () => void, rootMargin = '0px 0px -20% 0px'): () => void {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        callback();
      }
    },
    { rootMargin },
  );
  observer.observe(el);
  return () => observer.disconnect();
}
