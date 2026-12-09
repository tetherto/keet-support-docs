import Script from 'next/script';

/**
 * Google Tag Manager.
 *
 * The container ID is public (it is in the page source of every site that uses
 * it), so it is hardcoded. Skipped in `next dev` so local work does not send
 * hits to the production container.
 *
 * What fires (GA4, Ads, other pixels) is decided entirely by the container, not
 * by this repo. Tags set to "All Pages" in the container run on this site too,
 * so scope them to the docs host there.
 *
 * Consent Mode v2 is pushed as "denied" before the container loads, so nothing
 * stores or reads cookies until a CMP tag in the container calls
 * `consent update`.
 *
 * Uses Google's standard loader snippet (including the `gtm.start` event, which
 * page-view triggers depend on). The `<noscript>` iframe is omitted on purpose:
 * it would load the container without any consent step.
 */
const GTM_ID = 'GTM-WJ9RXPJF';

export function GoogleTagManager() {
  if (process.env.NODE_ENV !== 'production') return null;

  return (
    <Script id="gtm-init" strategy="afterInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('consent', 'default', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${GTM_ID}');
      `}
    </Script>
  );
}
