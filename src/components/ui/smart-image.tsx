"use client";

import Image, { type ImageProps, type StaticImageData } from "next/image";
import { useCallback, useState, type Ref, type SyntheticEvent } from "react";
import { twMerge } from "tailwind-merge";

/** How many times to re-request the optimised image before falling back to the original file. */
const MAX_OPTIMISED_RETRIES = 2;
/** Extra attempts with the original (unoptimised) file before giving up. */
const MAX_TOTAL_ATTEMPTS = MAX_OPTIMISED_RETRIES + 2;

type SmartImageProps = ImageProps & {
  /** Show a blurred preview / surface colour while the image loads. Turn off for transparent images such as logos and icons. */
  skeleton?: boolean;
  ref?: Ref<HTMLImageElement>;
};

const getStaticData = (src: ImageProps["src"]): StaticImageData | undefined => {
  if (typeof src === "string") return undefined;
  return "default" in src ? src.default : src;
};

const isSVG = (src: ImageProps["src"]) => {
  const url = typeof src === "string" ? src : getStaticData(src)?.src;
  return Boolean(url && /\.svg(?:[?#]|$)/i.test(url));
};

/**
 * next/image with recovery: if the image fails to load (for example, the optimiser timed out on a cold cache),
 * it retries a few times, then loads the original file directly, so visitors never get stuck looking at alt text.
 * Static imports get a blurred preview automatically, and other images get a soft placeholder until they load.
 */
export default function SmartImage({
  src,
  alt,
  className,
  placeholder,
  unoptimized,
  skeleton = true,
  onLoad,
  onError,
  ref,
  ...props
}: SmartImageProps) {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const staticData = getStaticData(src);
  const svg = isSVG(src);
  const useOriginalFile = Boolean(unoptimized) || svg || attempt > MAX_OPTIMISED_RETRIES;
  const blurPlaceholder = placeholder ?? (skeleton && staticData?.blurDataURL && !svg ? "blur" : "empty");

  const handleError = useCallback(
    (event: SyntheticEvent<HTMLImageElement, Event>) => {
      onError?.(event);
      // Changing the key remounts the <img>, which makes the browser request it again.
      setAttempt((current) => (current < MAX_TOTAL_ATTEMPTS ? current + 1 : current));
    },
    [onError],
  );

  const handleLoad = useCallback(
    (event: SyntheticEvent<HTMLImageElement, Event>) => {
      setLoaded(true);
      onLoad?.(event);
    },
    [onLoad],
  );

  // An image that fails before React hydrates never fires onError, so check it once the element is attached.
  const attachRef = useCallback(
    (node: HTMLImageElement | null) => {
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
      if (node?.complete && node.naturalWidth === 0 && node.currentSrc) {
        setAttempt((current) => (current < MAX_TOTAL_ATTEMPTS ? current + 1 : current));
      }
    },
    [ref],
  );

  return (
    <Image
      key={attempt}
      ref={attachRef}
      src={src}
      alt={alt}
      unoptimized={useOriginalFile}
      placeholder={blurPlaceholder}
      className={twMerge(skeleton && !loaded && "bg-(--ssc-uk-surface-color)", className)}
      onLoad={handleLoad}
      onError={handleError}
      {...props}
    />
  );
}
