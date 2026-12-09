import Script from 'next/script';

/**
 * Google Tag Manager.
 *
 * Opt-in at build time: renders nothing unless NEXT_PUBLIC_GTM_ID is set to a
 * valid `GTM-…` ID, so local dev, PR builds and forks send no data.
 *
 * What fires (GA4, Ads, other pixels) is decided entirely by the container, not
 * by this repo. Use a container whose triggers are scoped to the docs host; a
 * container with "All Pages" tags will run them here too.
 *
 * Consent Mode v2 is pushed as "denied" before the container loads, so nothing
 * stores or reads cookies until a CMP tag in the container calls
 * `consent update`.
 *
 * Uses Google's standard loader snippet (including the `gtm.start` event, which
 * page-view triggers depend on). The `<noscript>` iframe is omitted on purpose:
 * it would load the container without any consent step.
 */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim();

export function GoogleTagManager() {
  if (!GTM_ID || !/^GTM-[A-Z0-9]{4,}$/.test(GTM_ID)) return null;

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
