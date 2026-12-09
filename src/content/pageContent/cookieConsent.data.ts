import type { CookieConsentData } from "@/utils/interface/cookie-consent.interface";

// Keep in step with the Cookie Policy page in Payload (docs/legal/cookie-policy.md)
export const COOKIE_CONSENT_DATA: CookieConsentData = {
  title: "Your privacy, your choice",
  description:
    "We use strictly necessary cookies to make this website work. With your permission, we'd also like to use analytics cookies to understand how the site is used so we can improve it. Nothing optional runs until you choose, and you can change your mind at any time from \"Cookie Preferences\" at the bottom of the page.",
  policyLink: { label: "Cookie Policy", href: "/cookie-policy" },
  acceptAllLabel: "Accept all",
  rejectAllLabel: "Reject all",
  customiseLabel: "Customise",
  saveLabel: "Save my choices",
  closeLabel: "Close cookie preferences",
  preferencesTitle: "Cookie preferences",
  preferencesDescription:
    "Choose which optional cookies we may use. We remember your choice for 6 months, and you can change it at any time.",
  providersLabel: "Used by:",
  necessary: {
    title: "Strictly necessary",
    description:
      "Keep the website secure and working, save your boiler quote progress and remember your cookie choice.",
    providers: "SS Consultants (ssc_consent), Cloudflare",
    alwaysOnLabel: "Always on",
  },
  categories: [
    {
      id: "analytics",
      title: "Analytics",
      description:
        "Help us understand how visitors use the website, such as pages visited, clicks and scrolling, so we can improve it.",
      providers: "Google Analytics, Microsoft Clarity",
    },
    {
      id: "marketing",
      title: "Marketing",
      description:
        "Would measure how our adverts perform. We don't use any marketing cookies today; if we add them, they will only run if you switch this on.",
      providers: "None at present",
    },
  ],
  footerLinkLabel: "Cookie Preferences",
};
