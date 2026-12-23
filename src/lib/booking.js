// Smooth cross-section booking funnel helper.
// Sets ?event=<eventTitle>#contact, notifies Contact funnel listener, and scrolls directly in.

export function jumpToBooking(e, eventTitle = '', extra = null) {
  if (typeof window === 'undefined') return;
  if (
    e &&
    (e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.defaultPrevented)
  ) {
    return;
  }

  if (e && typeof e.preventDefault === 'function') {
    e.preventDefault();
  }

  const newUrl = new URL(window.location.href);
  if (eventTitle) {
    newUrl.searchParams.set('event', eventTitle);
  }
  if (extra?.crowd) {
    newUrl.searchParams.set('crowd', extra.crowd);
  }
  if (extra?.vibe) {
    newUrl.searchParams.set('vibe', extra.vibe);
  }
  newUrl.hash = '#contact';
  window.history.pushState({}, '', newUrl);
  window.dispatchEvent(new Event('urlchange'));

  const contactEl = document.getElementById('contact');
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export const WHATSAPP_BOOKING_URL =
  'https://wa.me/916361718607?text=Hi%20Beat%20Gurus%2C%20I%27d%20love%20to%20check%20availability%20for%20a%20live%20percussion%20show.';
