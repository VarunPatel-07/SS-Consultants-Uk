"use client";

import { COOKIE_CONSENT_DATA } from "@/content/pageContent/cookieConsent.data";
import { openCookiePreferences } from "@/utils/helper/cookie-consent";
import { twMerge } from "tailwind-merge";

// Reopens the consent panel, so visitors can change or withdraw consent at any time
export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookiePreferences} className={twMerge("cursor-pointer", className)}>
      {COOKIE_CONSENT_DATA.footerLinkLabel}
    </button>
  );
}
