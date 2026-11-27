/**
 * Cloudflare Web Analytics Integration
 *
 * Cloudflare Web Analytics is privacy-first:
 * - Zero cookies or persistent client identifiers.
 * - Does not collect personal data (GDPR, PECR, and CCPA compliant by design).
 * - Real-time metrics: unique visitors, page views, bounce rate, top referrers, device/country breakdowns, and Core Web Vitals.
 */

declare global {
  interface Window {
    __cfBeaconInitialized?: boolean;
  }
}

const DEFAULT_BEACON_TOKEN = import.meta.env.VITE_CLOUDFLARE_BEACON_TOKEN || '';

export function initCloudflareAnalytics(token: string = DEFAULT_BEACON_TOKEN) {
  if (typeof window === 'undefined') return;

  const effectiveToken = token.trim();

  // If no token is provided, log helpful guidance in dev mode
  if (!effectiveToken || effectiveToken.includes('YOUR_')) {
    if (import.meta.env.DEV) {
      console.info(
        '[Cloudflare Analytics] Beacon token not configured. Set VITE_CLOUDFLARE_BEACON_TOKEN in .env.local to activate privacy-first traffic tracking.'
      );
    }
    return;
  }

  // Prevent duplicate script injection
  if (window.__cfBeaconInitialized) return;

  // Check if a beacon script is already present in the DOM
  if (document.querySelector('script[src*="cloudflareinsights.com/beacon.min.js"]')) {
    window.__cfBeaconInitialized = true;
    return;
  }

  try {
    const script = document.createElement('script');
    script.defer = true;
    script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    script.setAttribute('data-cf-beacon', JSON.stringify({ token: effectiveToken }));

    document.body.appendChild(script);
    window.__cfBeaconInitialized = true;
  } catch (err) {
    console.warn('[Cloudflare Analytics] Failed to inject beacon script:', err);
  }
}
