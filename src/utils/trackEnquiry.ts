type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

export function trackEnquiry() {
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL;
  const gtag = window.gtag;

  if (!gtag || !adsId || !label) return;

  gtag("event", "conversion", { send_to: `${adsId}/${label}` });
}
