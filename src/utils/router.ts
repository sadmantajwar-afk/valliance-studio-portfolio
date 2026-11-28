import { useSyncExternalStore } from 'react';
import { ALL_SERVICES } from './geoPricing';

export const ROUTES = {
  '/': {
    title: 'Valliance Studio — Websites, E-Commerce & AI Voice Agents',
    label: 'Home',
    description:
      'Fast websites (from $500), custom e-commerce storefronts, 24/7 AI voice receptionists, and business automations.',
  },
  '/services': {
    title: 'Services — Websites, Storefronts & AI Automation | Valliance Studio',
    label: 'Services',
    description:
      'Explore website packages, Shopify & Next.js stores, AI chatbots, workflow automation, and 24/7 AI voice receptionists.',
  },
  '/work': {
    title: 'Work — Real Case Studies & Prototypes | Valliance Studio',
    label: 'Work',
    description:
      'Production platforms including The Featured Magazine and ATROCITY™ alongside studio UI/UX concepts.',
  },
  '/pricing': {
    title: 'Pricing — Transparent Packages From $500 | Valliance Studio',
    label: 'Pricing',
    description:
      'Essential websites from $500 (5–7 days), Signature builds from $900, custom stores, and AI automation packages.',
  },
  '/about': {
    title: 'About — Founder Story & Studio Process | Valliance Studio',
    label: 'About',
    description:
      'Work directly with Valliance Studio from Discovery and Design through Build and Launch on 50/50 milestone terms.',
  },
  '/contact': {
    title: 'Contact — Book a Free 15-Min Call | Valliance Studio',
    label: 'Contact',
    description:
      'Book a free 15-minute scope call, chat on WhatsApp, or send your brief directly to contact@valliancestudio.com.',
  },
} as const;

export type MainRoutePath = keyof typeof ROUTES;

export interface RouteMeta {
  title: string;
  description: string;
  label?: string;
}

const SERVICE_ROUTES: Record<string, RouteMeta> = Object.fromEntries(
  ALL_SERVICES.map((svc) => [
    `/services/${svc.slug}`,
    {
      title: `${svc.name} | Valliance Studio`,
      description: svc.tagline,
      label: svc.name,
    },
  ])
);

export const ALL_ROUTES: Record<string, RouteMeta> = {
  ...ROUTES,
  ...SERVICE_ROUTES,
};

export type RoutePath = MainRoutePath | `/services/${string}`;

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
  return clean in ALL_ROUTES ? (clean as RoutePath) : '/';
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
  const [rawPath, rawSearch] = to.split('?');
  const path = normalizePath(rawPath || '/');
  const nextUrl = rawSearch ? `${path}?${rawSearch}` : path;
  if (path !== normalizePath(window.location.pathname)) {
    window.history.pushState(null, '', nextUrl);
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
    window.history.replaceState(null, '', `${legacy}${window.location.search}`);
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
    const baseHref = href.split('?')[0].replace(/\/+$/, '') || '/';
    if (href.startsWith('/') && !href.startsWith('//') && baseHref in ALL_ROUTES) {
      e.preventDefault();
      navigate(href);
    }
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
