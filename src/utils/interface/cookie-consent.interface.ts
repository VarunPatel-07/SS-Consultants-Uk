export type CookieConsentCategoryId = "analytics" | "marketing";

export type CookieConsentChoices = Record<CookieConsentCategoryId, boolean>;

export interface CookieConsentState {
  version: number;
  updatedAt: string;
  choices: CookieConsentChoices;
}

export interface CookieConsentCategory {
  id: CookieConsentCategoryId;
  title: string;
  description: string;
  providers: string;
}

export interface CookieConsentData {
  title: string;
  description: string;
  policyLink: { label: string; href: string };
  acceptAllLabel: string;
  rejectAllLabel: string;
  customiseLabel: string;
  saveLabel: string;
  closeLabel: string;
  preferencesTitle: string;
  preferencesDescription: string;
  providersLabel: string;
  necessary: { title: string; description: string; providers: string; alwaysOnLabel: string };
  categories: CookieConsentCategory[];
  footerLinkLabel: string;
}
