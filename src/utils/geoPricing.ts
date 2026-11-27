import { useState, useEffect } from 'react';

export type Market = 'US' | 'UK';

export interface MarketConfig {
  code: Market;
  countryName: string;
  currency: string;
  currencyCode: 'USD' | 'GBP';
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
    countryName: 'United Kingdom',
    currency: '£',
    currencyCode: 'GBP',
    flag: '🇬🇧',
    label: 'UK (£ GBP)',
  },
};

export interface WebsitePackage {
  id: 'essential' | 'signature' | 'digital_experience' | 'custom_commerce';
  name: string;
  tagline: string;
  price: {
    US: number | null;
    UK: number | null;
  };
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
  name: string;
  tagline: string;
  price: {
    US: number | null;
    UK: number | null;
  };
  isPlaceholderPrice?: boolean;
  feeType: 'setup' | 'quote';
  turnaround: string;
  features: string[];
  ctaText: string;
}

export interface MaintenancePlan {
  name: string;
  tagline: string;
  price: {
    US: number;
    UK: number;
  };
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
    name: 'Essential Website',
    tagline: 'Fast, mobile-first business site built to turn Instagram & search visitors into calls.',
    price: {
      US: 500,
      UK: 400,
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
    ctaText: 'Start Essential ($500)',
  },
  {
    id: 'signature',
    name: 'Signature Website',
    tagline: 'Conversion-focused flagship for US/UK service brands, restaurants & growing startups.',
    price: {
      US: 900,
      UK: 720,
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
    ctaText: 'Build Signature ($900)',
  },
  {
    id: 'digital_experience',
    name: 'Digital Experience',
    tagline: 'Bespoke multi-page editorial build with custom interactions and deep integrations.',
    price: {
      US: 1600,
      UK: 1280,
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
    name: 'Custom Commerce',
    tagline: 'High-velocity online store built for mobile shoppers, filters, carts & fast checkout.',
    price: {
      US: 1200,
      UK: 960,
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
    name: 'AI Chatbot & Booking Bot',
    tagline: '24/7 website & DM assistant that answers FAQs, qualifies leads, and books calls.',
    price: {
      US: 350,
      UK: 280,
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
    name: 'Lead & Ops Automation',
    tagline: 'Connect forms, WhatsApp, CRM, email follow-ups & calendar reminders automatically.',
    price: {
      US: 550,
      UK: 440,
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
    name: '24/7 AI Voice Receptionist',
    tagline: 'Human-like phone agent that answers calls 24/7, qualifies jobs & books appointments.',
    price: {
      US: 850,
      UK: 680,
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
    name: 'Custom AI Infrastructure',
    tagline: 'Multi-agent workflows, internal dashboards & custom telephony/API systems.',
    price: {
      US: null,
      UK: null,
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

export const OPTIONAL_MAINTENANCE: MaintenancePlan = {
  name: 'Optional Monthly Care Plan',
  tagline: 'Optional uptime monitoring, security updates, backups, and minor monthly tweaks.',
  price: {
    US: 49,
    UK: 39,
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
    if (val === 'US' || val === 'UK') return val;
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

let detectPromise: Promise<Market> | null = null;

export async function detectVisitorMarket(): Promise<Market> {
  const saved = getSavedMarket();
  if (saved) return saved;

  if (detectPromise) return detectPromise;

  detectPromise = (async () => {
    try {
      if (typeof Intl !== 'undefined' && Intl.DateTimeFormat) {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        if (tz.includes('London') || tz.includes('Belfast') || tz.includes('Jersey') || tz.includes('Guernsey')) {
          return 'UK';
        }
      }
      if (typeof navigator !== 'undefined' && (navigator.language === 'en-GB' || navigator.languages?.includes('en-GB'))) {
        return 'UK';
      }
    } catch {
      // Graceful fallback
    }
    return 'US';
  })();

  return detectPromise;
}

export function useMarket() {
  const [market, setMarketState] = useState<Market>(() => getSavedMarket() || 'US');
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
    return `From ${currencySymbol}${amount.toLocaleString()}${suffix}`;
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

export function getCanonicalPriceRecord(
  serviceId: string,
  market: Market,
  includeMaintenance: boolean = false
) {
  const webPkg = WEBSITE_PACKAGES.find((p) => p.id === serviceId);
  const careFee = `${MARKETS[market].currency}${OPTIONAL_MAINTENANCE.price[market]}/mo`;

  if (webPkg) {
    const rawPrice = webPkg.price[market];
    return {
      serviceName: webPkg.name,
      currency: MARKETS[market].currency,
      currencyCode: MARKETS[market].currencyCode,
      startingPrice: rawPrice ? `From ${MARKETS[market].currency}${rawPrice.toLocaleString()}` : 'Custom quote',
      numericStartingPrice: rawPrice,
      optionalMaintenance: careFee,
      maintenanceIncluded: includeMaintenance,
      maintenanceStatus: includeMaintenance ? `Selected (${careFee})` : `Not selected ($0)`,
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
      startingPrice: rawPrice ? `From ${MARKETS[market].currency}${rawPrice.toLocaleString()} setup` : 'Custom quote',
      numericStartingPrice: rawPrice,
      optionalMaintenance: careFee,
      maintenanceIncluded: includeMaintenance,
      maintenanceStatus: includeMaintenance ? `Selected (${careFee})` : `Not selected ($0)`,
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
    maintenanceStatus: includeMaintenance ? `Selected (${careFee})` : `Not selected ($0)`,
    numericMaintenance: includeMaintenance ? OPTIONAL_MAINTENANCE.price[market] : 0,
  };
}
