export const STUDIO_CONFIG = {
  brandName: 'Valliance Studio',
  contactEmail: 'sadmantajwar@gmail.com',
  whatsappNumber: '[YOUR WHATSAPP NUMBER]',
  bookingCallUrl: '[YOUR 15-MIN CALL BOOKING LINK]',
  instagramUrl: 'https://www.instagram.com/valliance.studio?mdxt=aDBvaTdtMGNuYzcx',
  facebookUrl: 'https://www.facebook.com/share/1Kbs7Etq2y/?mibextid=wwXIfr',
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
