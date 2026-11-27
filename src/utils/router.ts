import { useSyncExternalStore } from 'react';

// Tiny pushState router — 6 static routes don't justify a router dependency.
export const ROUTES = {
  '/': { title: 'Valliance Studio — Websites, E-Commerce & AI Voice Agents', label: 'Home' },
  '/services': { title: 'Services — AI Voice Agents & Automation | Valliance Studio', label: 'Services' },
  '/work': { title: 'Work — Case Studies | Valliance Studio', label: 'Work' },
  '/pricing': { title: 'Pricing — Websites from $500 | Valliance Studio', label: 'Pricing' },
  '/about': { title: 'About — The Studio | Valliance Studio', label: 'About' },
  '/contact': { title: 'Contact — Book a Free 15-min Call | Valliance Studio', label: 'Contact' },
} as const;

export type RoutePath = keyof typeof ROUTES;

// Old one-page anchors → new pages, so bookmarked /#pricing links still land.
const LEGACY_HASHES: Record<string, RoutePath> = {
  '#pricing': '/pricing',
  '#faq': '/pricing',
  '#ai-agents': '/services',
  '#process': '/services',
  '#work': '/work',
  '#about': '/about',
  '#testimonials': '/about',
  '#contact': '/contact',
};

export function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return clean in ROUTES ? (clean as RoutePath) : '/';
}

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('popstate', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('popstate', listener);
  };
}

export function usePath(): RoutePath {
  return useSyncExternalStore(
    subscribe,
    () => normalizePath(window.location.pathname),
    () => '/'
  );
}

type LenisLike = { scrollTo: (target: number, opts?: { immediate?: boolean }) => void };

export function navigate(to: string) {
  const path = normalizePath(to);
  if (path !== normalizePath(window.location.pathname)) {
    window.history.pushState(null, '', path);
    emit();
  }
  document.body.style.overflow = 'unset';
  const lenis = (window as unknown as { __lenis?: LenisLike | null }).__lenis;
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo({ top: 0 });
}

/** Rewrites legacy /#anchor URLs and intercepts same-origin <a href="/..."> clicks. */
export function installLinkInterception(): () => void {
  const legacy = LEGACY_HASHES[window.location.hash];
  if (legacy && normalizePath(window.location.pathname) === '/') {
    window.history.replaceState(null, '', legacy);
    emit();
  }

  const onClick = (e: MouseEvent) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element | null)?.closest?.('a');
    if (!a || a.target || a.hasAttribute('download')) return;
    const href = a.getAttribute('href');
    if (!href) return;
    const mapped = LEGACY_HASHES[href];
    if (mapped) {
      e.preventDefault();
      navigate(mapped);
      return;
    }
    if (href.startsWith('/') && !href.startsWith('//') && href.split('?')[0] in ROUTES) {
      e.preventDefault();
      navigate(href);
    }
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
