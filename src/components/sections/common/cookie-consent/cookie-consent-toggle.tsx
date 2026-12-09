import { twMerge } from "tailwind-merge";

type CookieConsentToggleProps = {
  id: string;
  title: string;
  description: string;
  providers: string;
  providersLabel: string;
  isChecked: boolean;
  isLocked?: boolean;
  lockedLabel?: string;
  onChange?: (isChecked: boolean) => void;
};

export function CookieConsentToggle({
  id,
  title,
  description,
  providers,
  providersLabel,
  isChecked,
  isLocked = false,
  lockedLabel,
  onChange,
}: CookieConsentToggleProps) {
  const titleId = `cookie-consent-${id}-title`;
  const descriptionId = `cookie-consent-${id}-description`;

  return (
    <div className="flex items-start justify-between gap-4 border-b border-(--ssc-uk-border-color) py-4 last:border-b-0">
      <div className="flex flex-col gap-1">
        <p id={titleId} className="text-base font-semibold text-foreground">
          {title}
        </p>
        <p id={descriptionId} className="text-sm leading-5 text-(--ssc-uk-muted-color)">
          {description}
          <span className="block pt-1">
            <span className="font-medium text-foreground">{providersLabel}</span> {providers}
          </span>
        </p>
      </div>

      {isLocked ? (
        <span className="shrink-0 pt-1 text-xs font-semibold text-(--ssc-uk-main-highlight-color)">{lockedLabel}</span>
      ) : (
        // A switch, so "on" and "off" are equally easy to choose
        <button
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          onClick={() => onChange?.(!isChecked)}
          className={twMerge(
            "relative mt-0.5 h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ssc-uk-main-highlight-color)",
            isChecked ? "bg-(--ssc-uk-main-highlight-color)" : "bg-(--ssc-uk-border-color)",
          )}>
          <span
            aria-hidden="true"
            className={twMerge(
              "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-(--ssc-uk-main-white-color) transition-transform duration-200",
              isChecked ? "translate-x-5" : "translate-x-0",
            )}
          />
        </button>
      )}
    </div>
  );
}
