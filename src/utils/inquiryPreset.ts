// The contact form lives on /contact now, so a preset fired from another page
// (pricing card, AI scenario, booking CTA) is held here until the form mounts.
let pending: unknown = null;

if (typeof window !== 'undefined') {
  window.addEventListener('setInquiryPreset', (e) => {
    pending = (e as CustomEvent).detail ?? null;
  });
}

export function takePendingInquiryPreset<T>(): T | null {
  const value = pending as T | null;
  pending = null;
  return value;
}
