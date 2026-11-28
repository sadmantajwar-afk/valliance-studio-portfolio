export const STUDIO_CONFIG = {
  brandName: 'Valliance Studio',
  // Public address shown on the site; Cloudflare Email Routing forwards it to formInbox.
  contactEmail: 'contact@valliancestudio.com',
  // Form submissions go straight here (FormSubmit is already activated for this inbox).
  formInbox: 'sadmantajwar@gmail.com',
  whatsappNumber: '+8801867298258',
  bookingCallUrl: 'https://cal.com/valliancestudio/15min',
  instagramUrl: 'https://www.instagram.com/valliance.studio?mdxt=aDBvaTdtMGNuYzcx',
  // Canonical profile URL, not a /share/ link: search engines treat it as the stable entity for sameAs.
  facebookUrl: 'https://www.facebook.com/profile.php?id=61595700921052',
  linkedinUrl: 'https://www.linkedin.com/company/144176636/',
} as const;

export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return !trimmed || (trimmed.startsWith('[') && trimmed.endsWith(']'));
}

export function getWhatsAppUrl(): string | null {
  if (isPlaceholderValue(STUDIO_CONFIG.whatsappNumber)) return null;
  const digits = STUDIO_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(
    'Hi Valliance Studio, I would like to discuss a project.'
  )}`;
}

export function getBookingCallUrl(): string | null {
  if (isPlaceholderValue(STUDIO_CONFIG.bookingCallUrl)) return null;
  const url = STUDIO_CONFIG.bookingCallUrl.trim();
  if (/^https?:\/\//i.test(url)) return url;
  return null;
}

export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${STUDIO_CONFIG.contactEmail}${query ? `?${query}` : ''}`;
}

export function triggerBookingCall(fallbackScrollToContact: () => void): void {
  const bookingUrl = getBookingCallUrl();
  if (bookingUrl && typeof window !== 'undefined') {
    window.open(bookingUrl, '_blank', 'noopener,noreferrer');
    return;
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('setInquiryPreset', {
        detail: {
          preferredContact: 'call',
          focusForm: true,
        },
      })
    );
  }
  fallbackScrollToContact();
}
