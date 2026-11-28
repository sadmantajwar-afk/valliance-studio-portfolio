import { useState, useEffect } from 'react';

export type Market = 'US' | 'UK' | 'BD';

export interface MarketConfig {
  code: Market;
  countryName: string;
  currency: string;
  currencyCode: 'USD' | 'GBP' | 'BDT';
  flag: string;
  label: string;
}

export const MARKETS: Record<Market, MarketConfig> = {
  US: {
    code: 'US',
    countryName: 'United States',
    currency: '$',
    currencyCode: 'USD',
    flag: '🇺🇸',
    label: 'US ($ USD)',
  },
  UK: {
    code: 'UK',
    countryName: 'United Kingdom & Germany',
    currency: '£',
    currencyCode: 'GBP',
    flag: '🇬🇧',
    label: 'UK & DE (£ GBP)',
  },
  // Only offered to visitors detected in Bangladesh (see isBangladeshVisitor)
  BD: {
    code: 'BD',
    countryName: 'Bangladesh',
    currency: '৳',
    currencyCode: 'BDT',
    flag: '🇧🇩',
    label: 'BD (৳ BDT)',
  },
};

export interface WebsitePackage {
  id: 'essential' | 'signature' | 'digital_experience' | 'custom_commerce';
  slug: string; // URL: /services/<slug>
  name: string;
  tagline: string;
  gain: string; // what the client gets out of it — qualitative, no invented stats
  price: Record<Market, number | null>;
  isPlaceholderPrice?: boolean;
  recommended?: boolean;
  pages: string;
  turnaround: string;
  revisions: string;
  features: string[];
  ctaText: string;
  scopeNote?: string;
}

export interface AiServicePackage {
  id: 'ai_chatbot' | 'workflow_automation' | 'ai_voice' | 'custom_ai';
  slug: string; // URL: /services/<slug>
  name: string;
  tagline: string;
  gain: string; // what the client gets out of it — qualitative, no invented stats
  price: Record<Market, number | null>;
  isPlaceholderPrice?: boolean;
  feeType: 'setup' | 'quote';
  turnaround: string;
  features: string[];
  ctaText: string;
}

export interface MaintenancePlan {
  name: string;
  tagline: string;
  price: Record<Market, number>;
  isPlaceholderPrice?: boolean;
  billingPeriod: string;
  scopeSummary: string;
  inclusions: string[];
  exclusions: string[];
  accountOwnershipNotice: string;
}

export const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: 'essential',
    slug: 'essential-website',
    name: 'Essential Website',
    tagline: 'Fast, mobile-first business site built to turn Instagram & search visitors into calls.',
    gain: 'A professional site that turns visitors into calls & WhatsApp enquiries.',
    price: {
      US: 500,
      UK: 400,
      BD: 25000, // confirmed by owner
    },
    isPlaceholderPrice: false,
    pages: 'Up to 5 custom pages',
    turnaround: '5–7 days',
    revisions: '2 revision rounds',
    features: [
      'Up to 5 responsive pages (mobile-first)',
      'Call booking, WhatsApp & lead form setup',
      'On-page SEO, OG tags & sitemap setup',
      '2 structured revision rounds',
      'Full code ownership & handover',
    ],
    ctaText: 'Start Essential',
  },
  {
    id: 'signature',
    slug: 'signature-website',
    name: 'Signature Website',
    tagline: 'Conversion-focused flagship for US/UK service brands, restaurants & growing startups.',
    gain: 'A flagship site with booking, CRM & lead tracking working for you.',
    price: {
      US: 900,
      UK: 720,
      BD: 30000, // [PLACEHOLDER EST.] BDT — confirm
    },
    isPlaceholderPrice: false,
    recommended: true,
    pages: 'Up to 8 custom pages',
    turnaround: '2–3 weeks',
    revisions: '3 revision rounds',
    features: [
      'Custom UI/UX & conversion hierarchy',
      'Booking calendar, CRM & UTM lead tracking',
      'Technical SEO & mobile speed optimization',
      '3 structured revision rounds',
      'Full source code & edge deployment',
    ],
    ctaText: 'Build Signature',
  },
  {
    id: 'digital_experience',
    slug: 'digital-experience',
    name: 'Digital Experience',
    tagline: 'Bespoke multi-page editorial build with custom interactions and deep integrations.',
    gain: 'A one-of-a-kind site with custom motion that sets your brand apart.',
    price: {
      US: 1600,
      UK: 1280,
      BD: 60000, // [PLACEHOLDER EST.] BDT — confirm
    },
    isPlaceholderPrice: true,
    pages: 'Custom multi-page architecture',
    turnaround: '3–5 weeks',
    revisions: '3 revision rounds',
    features: [
      'Bespoke interactive UI & motion choreography',
      'Custom components & CMS / API integrations',
      'Hardware-tuned mobile performance',
      '3 structured revision rounds',
      'Full source code & handover',
    ],
    ctaText: 'Select Digital Experience',
    scopeNote: 'Placeholder starting price — final quote confirmed after 15-min scope call.',
  },
  {
    id: 'custom_commerce',
    slug: 'ecommerce-store',
    name: 'Custom Commerce',
    tagline: 'High-velocity online store built for mobile shoppers, filters, carts & fast checkout.',
    gain: 'A store that sells around the clock, with fast mobile checkout.',
    price: {
      US: 1200,
      UK: 960,
      BD: 45000, // [PLACEHOLDER EST.] BDT — confirm
    },
    isPlaceholderPrice: true,
    pages: 'Custom storefront + checkout',
    turnaround: '3–5 weeks',
    revisions: 'Milestone sprints',
    features: [
      'Custom Next.js / Shopify storefront & filters',
      'Mobile-first slide-out cart & Stripe / local checkout',
      'Product catalog, variants & Meta Pixel events',
      'Weekly staging preview builds',
      '100% store, data & code ownership',
    ],
    ctaText: 'Quote Online Store',
    scopeNote: 'Placeholder starting price — scoped to catalog size & checkout integrations.',
  },
];

export const AI_SERVICES: AiServicePackage[] = [
  {
    id: 'ai_chatbot',
    slug: 'ai-chatbot',
    name: 'AI Chatbot & Booking Bot',
    tagline: '24/7 website & DM assistant that answers FAQs, qualifies leads, and books calls.',
    gain: 'Questions answered & calls booked 24/7, even while you sleep.',
    price: {
      US: 350,
      UK: 280,
      BD: 12000, // [PLACEHOLDER EST.] BDT — confirm
    },
    isPlaceholderPrice: true,
    feeType: 'setup',
    turnaround: '5–7 days',
    features: [
      'Trained on your menu, services & pricing',
      'Google Calendar / Cal.com slot booking',
      'Lead capture straight to email & CRM',
    ],
    ctaText: 'Select Chatbot Bot',
  },
  {
    id: 'workflow_automation',
    slug: 'workflow-automation',
    name: 'Lead & Ops Automation',
    tagline: 'Connect forms, WhatsApp, CRM, email follow-ups & calendar reminders automatically.',
    gain: 'Every lead followed up instantly, with no manual admin.',
    price: {
      US: 550,
      UK: 440,
      BD: 20000, // [PLACEHOLDER EST.] BDT — confirm
    },
    isPlaceholderPrice: true,
    feeType: 'setup',
    turnaround: '1–2 weeks',
    features: [
      'Instant SMS / WhatsApp / email lead follow-up',
      'CRM sync (HubSpot, Notion, Airtable, Sheets)',
      'Automated appointment reminders & triage',
    ],
    ctaText: 'Automate Workflows',
  },
  {
    id: 'ai_voice',
    slug: 'ai-voice-receptionist',
    name: '24/7 AI Voice Receptionist',
    tagline: 'Human-like phone agent that answers calls 24/7, qualifies jobs & books appointments.',
    gain: 'Every call answered 24/7, so no job goes to voicemail.',
    price: {
      US: 850,
      UK: 680,
      BD: 35000, // [PLACEHOLDER EST.] BDT — confirm
    },
    isPlaceholderPrice: true,
    feeType: 'setup',
    turnaround: '2–3 weeks',
    features: [
      'Answers every call 24/7 (zero missed leads)',
      'HVAC dispatch, restaurant & clinic scheduling',
      'Call transcripts & urgent escalation rules',
    ],
    ctaText: 'Deploy Voice AI',
  },
  {
    id: 'custom_ai',
    slug: 'custom-ai',
    name: 'Custom AI Infrastructure',
    tagline: 'Multi-agent workflows, internal dashboards & custom telephony/API systems.',
    gain: 'AI systems built around how your business actually runs.',
    price: {
      US: null,
      UK: null,
      BD: null,
    },
    isPlaceholderPrice: false,
    feeType: 'quote',
    turnaround: 'Scope-based',
    features: [
      'Custom RAG knowledge & tool calling',
      'Multi-location call & booking routing',
      'Dedicated staging & security guardrails',
    ],
    ctaText: 'Request Custom Quote',
  },
];

export const ALL_SERVICES: (WebsitePackage | AiServicePackage)[] = [...WEBSITE_PACKAGES, ...AI_SERVICES];

const BUDGET_BREAKS: Record<Market, number[]> = { US: [900, 1800, 3500], UK: [600, 1200, 2500], BD: [30000, 60000, 120000] };

/** Budget bands that start at the chosen service's own price (so a $500 site never shows "$350"). */
export function getBudgetOptions(market: Market, serviceId: string): string[] {
  const fmt = (n: number) => formatMoney(market, n);
  const breaks = BUDGET_BREAKS[market];
  let lower = ALL_SERVICES.find((s) => s.id === serviceId)?.price[market] ?? breaks[0];
  const options: string[] = [];
  for (const b of breaks) {
    if (b <= lower) continue;
    options.push(`${fmt(lower)} – ${fmt(b)}`);
    lower = b;
  }
  options.push(`${fmt(lower)}+`, 'Custom Budget');
  return options;
}

export function getDefaultBudget(market: Market, serviceId: string): string {
  const price = ALL_SERVICES.find((s) => s.id === serviceId)?.price[market];
  return price == null ? 'Custom Budget' : getBudgetOptions(market, serviceId)[0];
}

export const OPTIONAL_MAINTENANCE: MaintenancePlan = {
  name: 'Optional Monthly Care Plan',
  tagline: 'Optional uptime monitoring, security updates, backups, and minor monthly tweaks.',
  price: {
    US: 49,
    UK: 39,
    BD: 1500, // [PLACEHOLDER EST.] BDT — confirm
  },
  isPlaceholderPrice: true,
  billingPeriod: 'month',
  scopeSummary:
    'Completely optional care plan billed monthly after launch. Defaults to unselected and can be canceled anytime.',
  inclusions: [
    '24/7 uptime & latency checks',
    'Dependency updates & security patches',
    'Automated backups & monthly speed audit',
    'Up to 1 hr/mo minor text/image tweaks',
  ],
  exclusions: [
    'Domain renewals & third-party hosting fees',
    'AI LLM / voice telephony usage (OpenAI, Twilio, etc.)',
    'Full page redesigns or major new features',
  ],
  accountOwnershipNotice:
    'Third-party hosting, domains, and AI/voice API usage are billed directly under your own accounts so you keep 100% control with zero agency markups.',
};

export const MANDATORY_MAINTENANCE = OPTIONAL_MAINTENANCE;

const STORAGE_KEY = 'valliance_market';

export function getSavedMarket(): Market | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'US' || val === 'UK' || val === 'BD') return val;
  } catch {
    // Ignore storage issues
  }
  return null;
}

export function setSavedMarket(market: Market): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, market);
    window.dispatchEvent(new CustomEvent('marketChanged', { detail: { market } }));
  } catch {
    // Ignore storage issues
  }
}

/** Bangladesh visitors (device timezone or Bangla language) get BDT pricing; nobody else sees it. */
export function isBangladeshVisitor(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz === 'Asia/Dhaka' || tz === 'Asia/Dacca') return true;
    const langs = typeof navigator !== 'undefined' ? navigator.languages || [navigator.language] : [];
    return langs.some((l) => /^bn\b/i.test(l || ''));
  } catch {
    return false;
  }
}

/** Currencies a visitor can switch between: BDT only appears for Bangladesh visitors. */
export function getVisibleMarkets(current: Market): Market[] {
  return isBangladeshVisitor() || current === 'BD' ? ['US', 'UK', 'BD'] : ['US', 'UK'];
}

// BDT prices the owner has confirmed; every other BDT price is still a placeholder estimate.
const CONFIRMED_BD = new Set<string>(['essential']);

export const isPlaceholderFor = (pkg: { id?: string; isPlaceholderPrice?: boolean }, market: Market): boolean =>
  (market === 'BD' && !CONFIRMED_BD.has(pkg.id ?? '')) || Boolean(pkg.isPlaceholderPrice);

export const formatMoney = (market: Market, amount: number): string =>
  `${MARKETS[market].currency}${amount.toLocaleString('en-US')}`;

function detectMarketSync(): Market {
  try {
    if (isBangladeshVisitor()) return 'BD';
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    // UK market (GBP) also covers Germany
    if (/London|Belfast|Jersey|Guernsey|Isle_of_Man|Berlin|Busingen/.test(tz)) return 'UK';
    if (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language]).some((l) => l === 'en-GB' || l === 'de-DE')) return 'UK';
  } catch {
    // Graceful fallback
  }
  return 'US';
}

export async function detectVisitorMarket(): Promise<Market> {
  return getSavedMarket() || detectMarketSync();
}

export function useMarket() {
  const [market, setMarketState] = useState<Market>(() => (typeof window === 'undefined' ? 'US' : getSavedMarket() || detectMarketSync()));
  const [isDetected, setIsDetected] = useState(false);

  useEffect(() => {
    const handleMarketChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ market: Market }>;
      if (customEvent.detail?.market) {
        setMarketState(customEvent.detail.market);
      }
    };

    window.addEventListener('marketChanged', handleMarketChange);

    if (!getSavedMarket()) {
      detectVisitorMarket().then((detected) => {
        setMarketState(detected);
        setIsDetected(true);
      });
    } else {
      setIsDetected(true);
    }

    return () => {
      window.removeEventListener('marketChanged', handleMarketChange);
    };
  }, []);

  const changeMarket = (newMarket: Market) => {
    setMarketState(newMarket);
    setSavedMarket(newMarket);
  };

  const currentConfig = MARKETS[market];
  const currencySymbol = currentConfig.currency;
  const currencyCode = currentConfig.currencyCode;

  const formatPrice = (amount: number | null, suffix = ''): string => {
    if (amount === null) return 'Custom quote';
    return `From ${formatMoney(market, amount)}${suffix}`;
  };

  return {
    market,
    setMarket: changeMarket,
    marketConfig: currentConfig,
    currencySymbol,
    currencyCode,
    websitePackages: WEBSITE_PACKAGES,
    aiServices: AI_SERVICES,
    maintenancePlan: OPTIONAL_MAINTENANCE,
    formatPrice,
    isDetected,
  };
}

/** Formatted starting price of a service in the visitor's currency ('' for quote-only services). */
export function usePriceOf() {
  const { market } = useMarket();
  return (serviceId: string): string => {
    const amount = ALL_SERVICES.find((s) => s.id === serviceId)?.price[market];
    return amount == null ? '' : formatMoney(market, amount);
  };
}

export function getCanonicalPriceRecord(
  serviceId: string,
  market: Market,
  includeMaintenance: boolean = false
) {
  const webPkg = WEBSITE_PACKAGES.find((p) => p.id === serviceId);
  const careFee = `${formatMoney(market, OPTIONAL_MAINTENANCE.price[market])}/mo`;

  if (webPkg) {
    const rawPrice = webPkg.price[market];
    return {
      serviceName: webPkg.name,
      currency: MARKETS[market].currency,
      currencyCode: MARKETS[market].currencyCode,
      startingPrice: rawPrice ? `From ${formatMoney(market, rawPrice)}` : 'Custom quote',
      numericStartingPrice: rawPrice,
      optionalMaintenance: careFee,
      maintenanceIncluded: includeMaintenance,
      maintenanceStatus: includeMaintenance ? `Selected (${careFee})` : `Not selected (${MARKETS[market].currency}0)`,
      numericMaintenance: includeMaintenance ? OPTIONAL_MAINTENANCE.price[market] : 0,
    };
  }

  const aiPkg = AI_SERVICES.find((p) => p.id === serviceId);
  if (aiPkg) {
    const rawPrice = aiPkg.price[market];
    return {
      serviceName: aiPkg.name,
      currency: MARKETS[market].currency,
      currencyCode: MARKETS[market].currencyCode,
      startingPrice: rawPrice ? `From ${formatMoney(market, rawPrice)} setup` : 'Custom quote',
      numericStartingPrice: rawPrice,
      optionalMaintenance: careFee,
      maintenanceIncluded: includeMaintenance,
      maintenanceStatus: includeMaintenance ? `Selected (${careFee})` : `Not selected (${MARKETS[market].currency}0)`,
      numericMaintenance: includeMaintenance ? OPTIONAL_MAINTENANCE.price[market] : 0,
    };
  }

  return {
    serviceName: 'Custom Solution',
    currency: MARKETS[market].currency,
    currencyCode: MARKETS[market].currencyCode,
    startingPrice: 'Custom quote',
    numericStartingPrice: null,
    optionalMaintenance: careFee,
    maintenanceIncluded: includeMaintenance,
    maintenanceStatus: includeMaintenance ? `Selected (${careFee})` : `Not selected (${MARKETS[market].currency}0)`,
    numericMaintenance: includeMaintenance ? OPTIONAL_MAINTENANCE.price[market] : 0,
  };
}
