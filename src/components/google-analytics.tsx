import Script from 'next/script';

/**
 * Google Analytics 4 (gtag.js).
 *
 * Opt-in at build time: renders nothing unless NEXT_PUBLIC_GA_MEASUREMENT_ID is
 * set to a valid `G-…` ID, so local dev, PR builds and forks send no data.
 *
 * Consent Mode v2 defaults to "denied" (no analytics cookies, cookieless pings
 * only). Set NEXT_PUBLIC_GA_CONSENT=granted only once a lawful basis or consent
 * banner is in place. Ad storage and personalization stay denied either way.
 *
 * Page views on client-side navigation come from GA4 Enhanced Measurement
 * ("Page changes based on browser history events"); keep it enabled on the
 * data stream.
 */
const MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const ANALYTICS_CONSENT =
  process.env.NEXT_PUBLIC_GA_CONSENT === 'granted' ? 'granted' : 'denied';

export function GoogleAnalytics() {
  if (!MEASUREMENT_ID || !/^G-[A-Z0-9]{6,}$/.test(MEASUREMENT_ID)) return null;

  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            analytics_storage: '${ANALYTICS_CONSENT}',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
          gtag('js', new Date());
          gtag('config', '${MEASUREMENT_ID}', {
            allow_google_signals: false,
            allow_ad_personalization_signals: false
          });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
