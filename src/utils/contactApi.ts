import { Market, getCanonicalPriceRecord } from './geoPricing';
import { STUDIO_CONFIG } from '../config/studio';
import { UtmAttribution, formatUtmSummary, getStoredUtmParams } from './utm';

export interface LeadSubmission {
  id: string;
  timestamp: string;
  name: string;
  email: string;
  organization: string;
  websiteUrl?: string;
  market: Market;
  currency: string;
  currencyCode: 'USD' | 'GBP' | 'BDT';
  serviceId: string;
  serviceName: string;
  canonicalStartingPrice: string;
  includeMaintenance: boolean;
  maintenancePlanFee: string;
  budget: string;
  timeline: string;
  message: string;
  preferredContact: 'email' | 'call' | 'whatsapp';
  utm?: UtmAttribution;
  status: 'New' | 'Contacted' | 'In Review' | 'Archived';
}

export interface SubmitLeadInput {
  name: string;
  email: string;
  organization?: string;
  websiteUrl?: string;
  market: Market;
  serviceId: string;
  budget: string;
  timeline?: string;
  message?: string;
  preferredContact?: 'email' | 'call' | 'whatsapp';
  includeMaintenance?: boolean;
  honeypot?: string;
}

// shortcut: browser-side only (localStorage), stops double-sends and casual spam, not scripted bots hitting FormSubmit directly; upgrade to a Worker + Turnstile if spam gets through
const COOLDOWN_MS = 60_000;
const LAST_SENT_KEY = 'valliance_last_inquiry_at';

export function getSubmitCooldownSeconds(now = Date.now()): number {
  try {
    const last = Number(localStorage.getItem(LAST_SENT_KEY)) || 0;
    return Math.max(0, Math.ceil((last + COOLDOWN_MS - now) / 1000));
  } catch {
    return 0;
  }
}

function markSubmitted() {
  try {
    localStorage.setItem(LAST_SENT_KEY, String(Date.now()));
  } catch {
    /* storage blocked: no cooldown */
  }
}

export interface SubmitResult {
  success: boolean;
  message?: string;
  leadId?: string;
  mailtoFallback?: string;
}

export async function submitLead(input: SubmitLeadInput): Promise<SubmitResult> {
  const market: Market = input.market === 'UK' || input.market === 'BD' ? input.market : 'US';
  const includeMaintenance = Boolean(input.includeMaintenance);
  const priceRecord = getCanonicalPriceRecord(input.serviceId, market, includeMaintenance);
  const utm = getStoredUtmParams();
  const utmSummary = formatUtmSummary(utm);

  const leadId = `LEAD-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

  const submission: LeadSubmission = {
    id: leadId,
    timestamp: new Date().toISOString(),
    name: input.name.trim(),
    email: input.email.trim(),
    organization: input.organization?.trim() || 'Independent / Not specified',
    websiteUrl: input.websiteUrl?.trim() || 'None provided',
    market,
    currency: priceRecord.currency,
    currencyCode: priceRecord.currencyCode,
    serviceId: input.serviceId,
    serviceName: priceRecord.serviceName,
    canonicalStartingPrice: priceRecord.startingPrice,
    includeMaintenance,
    maintenancePlanFee: includeMaintenance ? priceRecord.optionalMaintenance : 'Not selected ($0)',
    budget: input.budget.trim(),
    timeline: input.timeline?.trim() || 'Flexible / To be discussed',
    message: input.message?.trim() || 'No additional notes provided.',
    preferredContact: input.preferredContact || 'email',
    utm,
    status: 'New',
  };

  // honeypot filled = bot: pretend it worked, send nothing
  if (input.honeypot?.trim()) return { success: true, leadId };

  const primaryEndpoint =
    import.meta.env.VITE_CONTACT_FORM_ENDPOINT ||
    `https://formsubmit.co/ajax/${STUDIO_CONFIG.formInbox}`;

  const subject = `[New Client Lead] ${submission.name} (${submission.organization}) — ${submission.market} / ${submission.serviceName}`;
  const mailtoBody = encodeURIComponent(
    `Reference ID: ${submission.id}\n` +
      `Market: ${submission.market} (${submission.currencyCode})\n` +
      `Client Name: ${submission.name}\n` +
      `Email: ${submission.email}\n` +
      `Project Type: ${submission.serviceName} (${submission.canonicalStartingPrice})\n` +
      `Optional Maintenance: ${submission.maintenancePlanFee}\n` +
      `Budget Range: ${submission.budget}\n` +
      `Preferred Contact: ${submission.preferredContact.toUpperCase()}\n` +
      `Attribution: ${utmSummary}\n\n` +
      `Notes:\n${submission.message}`
  );

  const mailtoFallback = `mailto:${STUDIO_CONFIG.contactEmail}?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;

  const payload = {
    _lead_id: submission.id,
    _market: submission.market,
    _currency: submission.currencyCode,
    client_name: submission.name,
    client_email: submission.email,
    company: submission.organization,
    existing_website: submission.websiteUrl,
    selected_service: submission.serviceName,
    validated_starting_price: submission.canonicalStartingPrice,
    optional_maintenance: submission.maintenancePlanFee,
    budget: submission.budget,
    timeline: submission.timeline,
    preferred_contact: submission.preferredContact,
    utm_source: utm.utm_source || '',
    utm_medium: utm.utm_medium || '',
    utm_campaign: utm.utm_campaign || '',
    utm_content: utm.utm_content || '',
    utm_term: utm.utm_term || '',
    fbclid: utm.fbclid || '',
    referrer: utm.referrer || '',
    landing_path: utm.landing_path || '',
    utm_summary: utmSummary,
    project_brief: submission.message,
    _subject: subject,
    _template: 'table',
    _captcha: 'false',
    submitted_at: submission.timestamp,
    origin_page: typeof window !== 'undefined' ? window.location.href : '',
  };

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(primaryEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Server responded with HTTP ${response.status}`);
    }

    markSubmitted();

    return {
      success: true,
      leadId: submission.id,
    };
  } catch (error) {
    console.error('Lead submission network notice:', error);
    return {
      success: false,
      leadId: submission.id,
      message: error instanceof Error ? error.message : 'Network request failed',
      mailtoFallback,
    };
  }
}
