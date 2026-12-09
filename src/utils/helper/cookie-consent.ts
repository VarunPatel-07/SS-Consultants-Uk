import {
  COOKIE_CONSENT_CHANGE_EVENT,
  COOKIE_CONSENT_COOKIE_NAME,
  COOKIE_CONSENT_DEFAULT_CHOICES,
  COOKIE_CONSENT_MAX_AGE_SECONDS,
  COOKIE_CONSENT_VERSION,
  GTM_CONSENT_UPDATE_EVENT,
  OPEN_COOKIE_PREFERENCES_EVENT,
  TRACKING_COOKIE_PREFIXES,
} from "@/utils/constants/cookie-consent.constants";
import type {
  CookieConsentCategoryId,
  CookieConsentChoices,
  CookieConsentState,
} from "@/utils/interface/cookie-consent.interface";

declare global {
  interface Window {
    dataLayer?: unknown[];
    clarity?: (...args: unknown[]) => void;
  }
}

// Raw cookie value ("" when not set). A primitive, so it's safe as a useSyncExternalStore snapshot.
export const getCookieConsentRaw = () => {
  if (typeof document === "undefined") return "";
  const cookie = document.cookie.split("; ").find((entry) => entry.startsWith(`${COOKIE_CONSENT_COOKIE_NAME}=`));
  return cookie ? cookie.slice(COOKIE_CONSENT_COOKIE_NAME.length + 1) : "";
};

// Parsed choice, or null when there is none or it's from an older consent version (the visitor is asked again)
export const parseCookieConsent = (rawValue: string): CookieConsentState | null => {
  if (!rawValue) return null;
  try {
    const state = JSON.parse(decodeURIComponent(rawValue)) as CookieConsentState;
    if (state?.version !== COOKIE_CONSENT_VERSION || !state.choices) return null;
    return { ...state, choices: { ...COOKIE_CONSENT_DEFAULT_CHOICES, ...state.choices } };
  } catch {
    return null;
  }
};

export const hasCookieConsent = (category: CookieConsentCategoryId) =>
  parseCookieConsent(getCookieConsentRaw())?.choices[category] === true;

export const subscribeCookieConsent = (onChange: () => void) => {
  window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, onChange);
};

export const saveCookieConsent = (choices: CookieConsentChoices) => {
  const state: CookieConsentState = { version: COOKIE_CONSENT_VERSION, updatedAt: new Date().toISOString(), choices };
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_CONSENT_COOKIE_NAME}=${encodeURIComponent(JSON.stringify(state))}; Max-Age=${COOKIE_CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event(COOKIE_CONSENT_CHANGE_EVENT));
  return state;
};

// True when a category that was allowed is now refused, i.e. consent was withdrawn
export const isConsentWithdrawn = (previous: CookieConsentChoices | undefined, next: CookieConsentChoices) =>
  !!previous && (Object.keys(next) as CookieConsentCategoryId[]).some((key) => previous[key] && !next[key]);

// Deletes first-party tracking cookies on this host and on the parent domain (GA4 sets them on .sscukltd.com)
export const clearTrackingCookies = () => {
  const hostParts = window.location.hostname.split(".");
  const domains = ["", window.location.hostname, hostParts.length > 1 ? `.${hostParts.slice(-2).join(".")}` : ""];

  document.cookie.split("; ").forEach((entry) => {
    const name = entry.split("=")[0];
    if (!TRACKING_COOKIE_PREFIXES.some((prefix) => name.startsWith(prefix))) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}`;
    });
  });

  // Clarity's own consent API also erases its cookies
  window.clarity?.("consent", false);
};

// Google Consent Mode v2 values for the current choice
export const getGoogleConsentState = (choices: CookieConsentChoices) => {
  const analytics = choices.analytics ? "granted" : "denied";
  const marketing = choices.marketing ? "granted" : "denied";
  return {
    analytics_storage: analytics,
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
  };
};

// Sends the choice to GTM: a Consent Mode update (GA4 / Google Ads honour it) plus a custom event for other tags.
// `function` + `arguments` on purpose: gtag only accepts the arguments object.
export function pushGoogleConsent(mode: "default" | "update", choices: CookieConsentChoices) {
  window.dataLayer = window.dataLayer || [];

  function gtag(...args: unknown[]) {
    void args;
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  }

  gtag("consent", mode, getGoogleConsentState(choices));
  window.dataLayer.push({ event: GTM_CONSENT_UPDATE_EVENT, ssc_consent: { ...choices } });
}

export const openCookiePreferences = () => window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT));
