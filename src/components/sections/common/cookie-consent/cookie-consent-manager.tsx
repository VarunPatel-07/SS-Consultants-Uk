"use client";

import { CookieConsentBanner } from "@/components/sections/common/cookie-consent/cookie-consent-banner";
import { COOKIE_CONSENT_DATA } from "@/content/pageContent/cookieConsent.data";
import {
  COOKIE_CONSENT_ALL_GRANTED,
  COOKIE_CONSENT_DEFAULT_CHOICES,
  GTM_CONSENT_UPDATE_EVENT,
  GTM_CONTAINER_ID,
  OPEN_COOKIE_PREFERENCES_EVENT,
} from "@/utils/constants/cookie-consent.constants";
import {
  clearTrackingCookies,
  getCookieConsentRaw,
  getGoogleConsentState,
  isConsentWithdrawn,
  parseCookieConsent,
  pushGoogleConsent,
  saveCookieConsent,
  subscribeCookieConsent,
} from "@/utils/helper/cookie-consent";
import type { CookieConsentChoices } from "@/utils/interface/cookie-consent.interface";
import Script from "next/script";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

const loadsGtm = (choices?: CookieConsentChoices) =>
  Boolean(GTM_CONTAINER_ID) && !!choices && (choices.analytics || choices.marketing);

// The server snapshot is null, so nothing renders until the browser has read the consent cookie (no hydration mismatch)
const getServerSnapshot = () => null;

// UK GDPR + PECR: no analytics or advertising cookies until the visitor opts in, and withdrawing is as easy as
// consenting. Google Tag Manager (GA4, Microsoft Clarity) is only ever loaded from here.
export function CookieConsentManager() {
  const rawConsent = useSyncExternalStore(subscribeCookieConsent, getCookieConsentRaw, getServerSnapshot);
  const consent = useMemo(() => (rawConsent ? parseCookieConsent(rawConsent) : null), [rawConsent]);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  // Remounts the banner each time it's reopened, so the switches start from the saved choice
  const [bannerKey, setBannerKey] = useState(0);

  useEffect(() => {
    const handleOpenPreferences = () => {
      setIsPreferencesOpen(true);
      setBannerKey((current) => current + 1);
    };
    window.addEventListener(OPEN_COOKIE_PREFERENCES_EVENT, handleOpenPreferences);
    return () => window.removeEventListener(OPEN_COOKIE_PREFERENCES_EVENT, handleOpenPreferences);
  }, []);

  const handleSave = (nextChoices: CookieConsentChoices) => {
    const previousChoices = consent?.choices;

    // GTM is already running: tell it straight away. Otherwise the <Script> below loads it with these choices.
    if (loadsGtm(previousChoices)) pushGoogleConsent("update", nextChoices);

    saveCookieConsent(nextChoices);
    setIsPreferencesOpen(false);

    // Withdrawn: delete our tracking cookies and reload, so scripts that are already running stop
    if (isConsentWithdrawn(previousChoices, nextChoices)) {
      clearTrackingCookies();
      window.location.reload();
    }
  };

  const isHydrated = rawConsent !== null;
  const isBannerVisible = isHydrated && (!consent || isPreferencesOpen);
  const choices = consent?.choices;

  return (
    <>
      {loadsGtm(choices) && choices && (
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){ dataLayer.push(arguments); }
            gtag('consent', 'default', ${JSON.stringify(getGoogleConsentState(choices))});
            dataLayer.push({ event: '${GTM_CONSENT_UPDATE_EVENT}', ssc_consent: ${JSON.stringify(choices)} });
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({ 'gtm.start': new Date().getTime(), event:'gtm.js' });
              var f=d.getElementsByTagName(s)[0], j=d.createElement(s), dl=l!='dataLayer'?'&l='+l:'';
              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');
          `}
        </Script>
      )}

      {isBannerVisible && (
        <CookieConsentBanner
          key={bannerKey}
          data={COOKIE_CONSENT_DATA}
          initialChoices={choices ?? COOKIE_CONSENT_DEFAULT_CHOICES}
          isCustomisingByDefault={isPreferencesOpen}
          canClose={!!consent}
          onAcceptAll={() => handleSave(COOKIE_CONSENT_ALL_GRANTED)}
          onRejectAll={() => handleSave(COOKIE_CONSENT_DEFAULT_CHOICES)}
          onSave={handleSave}
          onClose={() => setIsPreferencesOpen(false)}
        />
      )}
    </>
  );
}
