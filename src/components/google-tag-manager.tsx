'use client';

import { GoogleTagManager as NextGoogleTagManager } from '@next/third-parties/google';
import Script from 'next/script';
import { useSyncExternalStore } from 'react';

/**
 * Google Tag Manager via `@next/third-parties`.
 *
 * The container ID is public (it is in the page source of every site that loads
 * it), so it is hardcoded.
 *
 * The site is a static export, so "only on support.keet.io" is decided in the
 * browser: nothing is rendered on the server or during hydration, and the tag
 * mounts only if `location.hostname` matches. That keeps localhost, `next dev`
 * and PR previews (e.g. *.kinsta.page) from sending hits to the production
 * container.
 *
 * What fires (GA4, Ads, other pixels) is decided entirely by the container, not
 * by this repo. Tags set to "All Pages" in the container run on this site too,
 * so scope them to the docs host there.
 *
 * Consent Mode v2 is pushed as "denied" before the container loads, so Google
 * tags do not store or read cookies until a CMP tag in the container calls
 * `consent update`. Non-Google pixels in the container are not gated by this.
 * It is a separate inline script because gtag commands must be pushed as an
 * `arguments` object, which the library's `dataLayer` prop cannot do.
 *
 * The library omits the `<noscript>` iframe, which suits us: it would load the
 * container without any consent step.
 */
const GTM_ID = 'GTM-WJ9RXPJF';
const GTM_HOSTNAME = 'support.keet.io';

const subscribe = () => () => {};
const isDocsHost = () => window.location.hostname === GTM_HOSTNAME;
const isServer = () => false;

export function GoogleTagManager() {
  const enabled = useSyncExternalStore(subscribe, isDocsHost, isServer);
  if (!enabled) return null;

  return (
    <>
      <Script id="gtm-consent-default" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
          });
        `}
      </Script>
      <NextGoogleTagManager gtmId={GTM_ID} />
    </>
  );
}
