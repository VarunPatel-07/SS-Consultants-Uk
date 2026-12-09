"use client";

import { CookieConsentToggle } from "@/components/sections/common/cookie-consent/cookie-consent-toggle";
import { COMMON_BORDER_RADIUS } from "@/utils/constants/common.constants";
import type { CookieConsentChoices, CookieConsentData } from "@/utils/interface/cookie-consent.interface";
import { X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

type CookieConsentBannerProps = {
  data: CookieConsentData;
  initialChoices: CookieConsentChoices;
  isCustomisingByDefault?: boolean;
  canClose?: boolean;
  onAcceptAll: () => void;
  onRejectAll: () => void;
  onSave: (choices: CookieConsentChoices) => void;
  onClose: () => void;
};

// Accept and Reject differ in colour only: same size, weight and position, so neither is pushed on the visitor
// (ICO guidance: rejecting must be as easy as accepting)
const BUTTON_BASE_CLASS =
  "min-h-11 w-full cursor-pointer rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ssc-uk-main-highlight-color) sm:text-base";

export function CookieConsentBanner({
  data,
  initialChoices,
  isCustomisingByDefault = false,
  canClose = false,
  onAcceptAll,
  onRejectAll,
  onSave,
  onClose,
}: CookieConsentBannerProps) {
  const [isCustomising, setIsCustomising] = useState(isCustomisingByDefault);
  const [draftChoices, setDraftChoices] = useState<CookieConsentChoices>(initialChoices);

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className={twMerge(
        "fixed bottom-3 left-3 right-3 z-[10000] border border-(--ssc-uk-border-color) bg-(--ssc-uk-surface-color) p-5 font-jakarta text-foreground shadow-2xl sm:bottom-6 sm:left-6 sm:right-auto sm:w-[min(520px,calc(100vw-48px))] sm:p-6",
        COMMON_BORDER_RADIUS,
      )}>
      <div className="flex items-start justify-between gap-4">
        <h2 id="cookie-consent-title" className="text-lg font-bold tracking-tight sm:text-xl">
          {isCustomising ? data.preferencesTitle : data.title}
        </h2>
        {canClose && (
          <button
            type="button"
            aria-label={data.closeLabel}
            title={data.closeLabel}
            onClick={onClose}
            className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-(--ssc-uk-muted-color) transition-colors duration-200 hover:bg-(--ssc-uk-border-color) hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div data-lenis-prevent className="max-h-[55vh] overflow-y-auto overscroll-contain pt-2">
        <p id="cookie-consent-description" className="text-sm leading-6 text-(--ssc-uk-muted-color)">
          {isCustomising ? data.preferencesDescription : data.description}{" "}
          <Link
            href={data.policyLink.href}
            className="font-semibold text-(--ssc-uk-main-highlight-color) underline underline-offset-2">
            {data.policyLink.label}
          </Link>
        </p>

        {isCustomising && (
          <div className="pt-2">
            <CookieConsentToggle
              id="necessary"
              title={data.necessary.title}
              description={data.necessary.description}
              providers={data.necessary.providers}
              providersLabel={data.providersLabel}
              isChecked
              isLocked
              lockedLabel={data.necessary.alwaysOnLabel}
            />
            {data.categories.map((category) => (
              <CookieConsentToggle
                key={category.id}
                id={category.id}
                title={category.title}
                description={category.description}
                providers={category.providers}
                providersLabel={data.providersLabel}
                isChecked={draftChoices[category.id]}
                onChange={(isChecked) => setDraftChoices((current) => ({ ...current, [category.id]: isChecked }))}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-5">
        <div className="flex flex-col gap-3 min-[420px]:flex-row">
          <button
            type="button"
            onClick={onRejectAll}
            className={twMerge(
              BUTTON_BASE_CLASS,
              "flex-1 border-(--ssc-uk-main-white-color) bg-transparent text-foreground hover:bg-(--ssc-uk-border-color)",
            )}>
            {data.rejectAllLabel}
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className={twMerge(
              BUTTON_BASE_CLASS,
              "flex-1 border-(--ssc-uk-main-highlight-color) bg-(--ssc-uk-main-highlight-color) text-(--ssc-uk-main-black-color) hover:bg-(--ssc-uk-main-white-color) hover:border-(--ssc-uk-main-white-color)",
            )}>
            {data.acceptAllLabel}
          </button>
        </div>
        {isCustomising ? (
          <button
            type="button"
            onClick={() => onSave(draftChoices)}
            className={twMerge(
              BUTTON_BASE_CLASS,
              "border-(--ssc-uk-cta-button-background) bg-(--ssc-uk-cta-button-background) text-(--ssc-uk-main-white-color) hover:border-(--ssc-uk-main-highlight-color)",
            )}>
            {data.saveLabel}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsCustomising(true)}
            className="w-fit cursor-pointer self-center text-sm font-semibold text-foreground underline underline-offset-4 transition-colors duration-200 hover:text-(--ssc-uk-main-highlight-color)">
            {data.customiseLabel}
          </button>
        )}
      </div>
    </div>
  );
}
