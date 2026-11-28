// The contact form lives on /contact, and every page is a full load, so a preset
// fired on another page (pricing card, service page, booking CTA) is kept in
// sessionStorage until the form on /contact mounts and takes it.
const KEY = 'valliance_pending_inquiry';

if (typeof window !== 'undefined') {
  window.addEventListener('setInquiryPreset', (e) => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify((e as CustomEvent).detail ?? null));
    } catch {
      // storage blocked (private mode): the preset is simply not carried over
    }
  });
}

export function takePendingInquiryPreset<T>(): T | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
