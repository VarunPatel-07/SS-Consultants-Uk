import type { CookieConsentChoices } from "@/utils/interface/cookie-consent.interface";

// Google Tag Manager container (GA4, Microsoft Clarity and any future marketing tags live inside it).
// It is loaded only after the visitor allows analytics or marketing (PECR: consent before non-essential cookies).
// NEXT_PUBLIC_GTM_ID can override it per environment (e.g. a separate container for previews).
export const GTM_CONTAINER_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-TVGK337P";

// First-party, strictly necessary cookie that remembers the visitor's choice (listed in the Cookie Policy)
export const COOKIE_CONSENT_COOKIE_NAME = "ssc_consent";

// Bump when categories or vendors change, so every visitor is asked again
export const COOKIE_CONSENT_VERSION = 1;

// Ask again after 6 months
export const COOKIE_CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

// Fired on window after the saved choice changes
export const COOKIE_CONSENT_CHANGE_EVENT = "ssc:consent-change";

// Fired on window to reopen the preferences panel ("Cookie Preferences" in the footer)
export const OPEN_COOKIE_PREFERENCES_EVENT = "ssc:open-cookie-preferences";

// Pushed to the GTM dataLayer with the choices; use it as the trigger for consent-dependent tags (e.g. Clarity)
export const GTM_CONSENT_UPDATE_EVENT = "ssc_consent_update";

export const COOKIE_CONSENT_DEFAULT_CHOICES: CookieConsentChoices = { analytics: false, marketing: false };

export const COOKIE_CONSENT_ALL_GRANTED: CookieConsentChoices = { analytics: true, marketing: true };

// First-party cookies set by GA4, Clarity and ad tags, deleted when consent is withdrawn.
// Third-party cookies (CLID / MUID on clarity.ms, bing.com) can't be removed from our domain.
export const TRACKING_COOKIE_PREFIXES = ["_ga", "_gid", "_gat", "_gcl", "_clck", "_clsk", "_uetsid", "_uetvid"];
