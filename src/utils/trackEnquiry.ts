type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer: Record<string, unknown>[];

  }
}

// export function trackEnquiry() {
//   const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
//   const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_FORM_LABEL;
//   const gtag = window.gtag;

//   if (!gtag || !adsId || !label) return;

//   gtag("event", "conversion", { send_to: `${adsId}/${label}` });
// }

export function trackEnquiry() {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    event: "generate_lead",
  });
}
