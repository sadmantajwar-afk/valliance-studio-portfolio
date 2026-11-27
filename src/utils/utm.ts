export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  referrer?: string;
  landing_path?: string;
  captured_at?: string;
}

const UTM_STORAGE_KEY = 'valliance_utm_v1';
const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'fbclid',
] as const;

export function captureUtmParams(): UtmAttribution {
  if (typeof window === 'undefined') return {};

  const existing = getStoredUtmParams();
  const params = new URLSearchParams(window.location.search);
  const incoming: UtmAttribution = {};

  for (const key of UTM_KEYS) {
    const val = params.get(key)?.trim();
    if (val) {
      incoming[key] = val.slice(0, 120);
    }
  }

  const hasIncomingUtm = Object.keys(incoming).length > 0;
  if (!hasIncomingUtm && Object.keys(existing).length > 0) {
    return existing;
  }

  const merged: UtmAttribution = {
    ...existing,
    ...incoming,
    referrer: existing.referrer || (document.referrer ? document.referrer.slice(0, 200) : undefined),
    landing_path: existing.landing_path || `${window.location.pathname}${window.location.search}`,
    captured_at: existing.captured_at || new Date().toISOString(),
  };

  try {
    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }

  return merged;
}

export function getStoredUtmParams(): UtmAttribution {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as UtmAttribution) : {};
  } catch {
    return {};
  }
}

export function formatUtmSummary(utm: UtmAttribution): string {
  const parts: string[] = [];
  if (utm.utm_source) parts.push(`source=${utm.utm_source}`);
  if (utm.utm_medium) parts.push(`medium=${utm.utm_medium}`);
  if (utm.utm_campaign) parts.push(`campaign=${utm.utm_campaign}`);
  if (utm.utm_content) parts.push(`content=${utm.utm_content}`);
  if (utm.utm_term) parts.push(`term=${utm.utm_term}`);
  if (utm.fbclid) parts.push(`fbclid=${utm.fbclid}`);
  if (utm.referrer) parts.push(`referrer=${utm.referrer}`);
  return parts.length > 0 ? parts.join(' | ') : 'Direct / No UTM params';
}
