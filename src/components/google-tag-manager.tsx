import Script from 'next/script';

/**
 * Google Tag Manager.
 *
 * The container ID is public (it is in the page source of every site that loads
 * it), so it is hardcoded.
 *
 * The site is a static export, so "only on support.keet.io" is decided in the
 * browser: the inline script does nothing unless `location.hostname` matches.
 * That keeps localhost, `next dev`, and PR previews (e.g. *.kinsta.page) from
 * sending hits to the production container.
 *
 * What fires (GA4, Ads, other pixels) is decided entirely by the container, not
 * by this repo. Tags set to "All Pages" in the container run on this site too,
 * so scope them to the docs host there.
 *
 * Consent Mode v2 is pushed as "denied" before the container loads, so Google
 * tags do not store or read cookies until a CMP tag in the container calls
 * `consent update`. Non-Google pixels in the container are not gated by this.
 *
 * Uses Google's standard loader snippet (including the `gtm.start` event, which
 * page-view triggers depend on). The `<noscript>` iframe is omitted on purpose:
 * it would load the container without any consent step.
 */
const GTM_ID = 'GTM-WJ9RXPJF';
const GTM_HOSTNAME = 'support.keet.io';

export function GoogleTagManager() {
  return (
    <Script id="gtm-init" strategy="afterInteractive">
      {`
        if (window.location.hostname === '${GTM_HOSTNAME}') {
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
        }
      `}
    </Script>
  );
}
