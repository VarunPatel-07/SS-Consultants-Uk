"use client";
import CommonSectionHeader from "@/components/sections/common/common-section-header";
import { gsap } from "@/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/utils/constants/animation.constant";
import { COMMON_BORDER_RADIUS, SERVICE_SECTION_PADDING_TOP_BOTTOM } from "@/utils/constants/common.constants";
import { WhatOurServiceInclude } from "@/utils/interface/data.interface";
import { useGSAP } from "@gsap/react";
import Image from "@/components/ui/smart-image";
import { useRef } from "react";
import { twMerge } from "tailwind-merge";

export function InstallationIncludesSection({ data }: { data: WhatOurServiceInclude }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const titleSec = gsap.utils.toArray(".reveal-text-animation");
      const getTitleAnimations = COMMON_SCROLL_TRIGGER_ANIMATION({
        trigger: containerRef.current,
        start: "top 90%",
        end: "bottom top",
      });
      gsap.fromTo(titleSec, getTitleAnimations.FROM, getTitleAnimations.TO);

      // //  Now We will Write the GSAP Code for the Card Reveal Animations.
      const cards = gsap.utils.toArray(".reveal-animation");
      const getCardAnimations = COMMON_SCROLL_TRIGGER_ANIMATION({
        trigger: containerRef.current,
        start: "top 50%",
        end: "bottom top",
        stagger: 0.2,
      });
      gsap.fromTo(cards, getCardAnimations.FROM, getCardAnimations.TO);
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className={twMerge("bg-background font-jakarta ", SERVICE_SECTION_PADDING_TOP_BOTTOM)}
      aria-labelledby="installation-includes-title"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(15, 23, 42, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.055) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }}>
      <div className="ss-construction-uk-container flex flex-col">
        <CommonSectionHeader data={data?.header} />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data?.installationSteps?.map(({ number, title, description, image }) => (
            <article
              className={twMerge(
                "reveal-animation overflow-hidden border border-(--ssc-uk-border-color) bg-background",
                COMMON_BORDER_RADIUS,
              )}
              key={title}>
              {image && (
                <div className="m-2 overflow-hidden rounded md:rounded-lg lg:rounded-xl xl:rounded-2xl">
                  <Image className="aspect-video h-auto w-full object-cover" src={image} alt={title} width={800} height={450} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
              )}
              <div className="flex flex-col items-start justify-start lg:flex-row gap-5 px-6 pb-7 pt-5">
                <span className="shrink-0 font-lora text-2xl md:text-4xl leading-none text-(--ssc-uk-main-highlight-color)">
                  {number}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                  <h3 className="text-xl font-bold leading-tight tracking-tight text-foreground">{title}</h3>
                  <p className="text-base leading-7 text-(--ssc-uk-muted-color)">{description}</p>
                  {/* <p className="mt-auto text-xs font-semibold tracking-[0.16em] text-(--ssc-uk-muted-color)">{tags}</p> */}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
