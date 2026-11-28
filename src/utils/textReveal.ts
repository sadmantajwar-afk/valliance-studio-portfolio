// Site-wide scroll text reveal: every heading and paragraph inside `root` rises in the first time it scrolls into view.
// Works on content mounted later (route changes, lazy sections) via a MutationObserver.
const SELECTOR = 'h1,h2,h3,h4,p,blockquote';

export function installTextReveal(root: HTMLElement | null): () => void {
  if (!root || typeof IntersectionObserver === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const seen = new WeakSet<Element>();

  const io = new IntersectionObserver(
    (entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        el.style.setProperty('--reveal-delay', `${Math.min(n++, 6) * 80}ms`);
        el.classList.add('reveal-in');
        const done = (ev: AnimationEvent) => {
          if (ev.target !== el) return; // ignore animations bubbling from children
          el.removeEventListener('animationend', done);
          el.removeAttribute('data-reveal');
          el.classList.remove('reveal-in');
          el.style.removeProperty('--reveal-delay');
        };
        el.addEventListener('animationend', done);
      }
    },
    { rootMargin: '0px 0px -6% 0px' }
  );

  const tag = (node: ParentNode) =>
    node.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (seen.has(el) || el.closest('form,[role="dialog"],[data-no-reveal]')) return;
      seen.add(el);
      el.setAttribute('data-reveal', '');
      io.observe(el);
    });

  tag(root);
  const mo = new MutationObserver((records) => {
    for (const r of records) r.addedNodes.forEach((n) => n instanceof HTMLElement && (n.matches(SELECTOR) ? tag(n.parentElement ?? root) : tag(n)));
  });
  mo.observe(root, { childList: true, subtree: true });

  return () => {
    mo.disconnect();
    io.disconnect();
  };
}
