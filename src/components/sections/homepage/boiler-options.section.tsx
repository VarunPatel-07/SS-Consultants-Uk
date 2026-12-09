"use client";

import CommonSectionHeader from "@/components/sections/common/common-section-header";
import CtaServiceButton from "@/components/ui/ctaServiceBtn";
import { gsap } from "@/lib/gsap";
import { COMMON_SCROLL_TRIGGER_ANIMATION } from "@/utils/constants/animation.constant";
import { COMMON_SECTION_PADDING_TOP_BOTTOM } from "@/utils/constants/common.constants";
import { BoilerOptionsSectionData } from "@/utils/interface/data.interface";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "@/components/ui/smart-image";
import { useRef, useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { twMerge } from "tailwind-merge";

export function BoilerOptionsSection({ data }: { data: BoilerOptionsSectionData }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateNavigationState = (swiper: { isBeginning: boolean; isEnd: boolean }) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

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
        start: "top 60%",
        end: "bottom top",
        // markers: true,
      });
      gsap.fromTo(cards, getCardAnimations.FROM, getCardAnimations.TO);
    },
    { scope: containerRef },
  );
  return (
    <section
      ref={containerRef}
      className={twMerge("overflow-hidden bg-background font-jakarta", COMMON_SECTION_PADDING_TOP_BOTTOM)}
      aria-labelledby="boiler-options-title">
      <div className="ss-construction-uk-container">
        <CommonSectionHeader data={data?.header} />

        <div className="mb-5 flex justify-end gap-3 lg:hidden">
          <button
            className="boiler-options-prev inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border bg-(--ssc-uk-main-white-color) border-(--ssc-uk-main-white-color) text-(--ssc-uk-main-black-color) transition-colors hover:border-(--ssc-uk-main-highlight-color) hover:bg-(--ssc-uk-cta-button-background) hover:text-(--ssc-uk-main-white-color) disabled:cursor-not-allowed disabled:border-(--ssc-uk-border-color) disabled:bg-(--ssc-uk-surface-color) disabled:text-(--ssc-uk-muted-color) disabled:opacity-70 reveal-text-animation"
            type="button"
            disabled={isBeginning}
            aria-label="Previous boiler option">
            <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            className="boiler-options-next inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border bg-(--ssc-uk-main-white-color) border-(--ssc-uk-main-white-color) text-(--ssc-uk-main-black-color) transition-colors hover:border-(--ssc-uk-main-highlight-color) hover:bg-(--ssc-uk-cta-button-background) hover:text-(--ssc-uk-main-white-color) disabled:cursor-not-allowed disabled:border-(--ssc-uk-border-color) disabled:bg-(--ssc-uk-surface-color) disabled:text-(--ssc-uk-muted-color) disabled:opacity-70 reveal-text-animation"
            type="button"
            disabled={isEnd}
            aria-label="Next boiler option">
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <Swiper
          className="boiler-swiper mt-3 !overflow-visible"
          modules={[Navigation]}
          navigation={{ prevEl: ".boiler-options-prev", nextEl: ".boiler-options-next" }}
          onSwiper={updateNavigationState}
          onSlideChange={updateNavigationState}
          spaceBetween={20}
          slidesPerView={1.08}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}>
          {data.brands.map(
            ({ name, image, imageAlt, tagline, description, features, popularChoice, bestFor, ctaLabel }) => (
              <SwiperSlide className="!h-auto reveal-animation" key={name}>
                <article className="relative flex h-full flex-col rounded-lg border border-(--ssc-uk-border-color) bg-background p-3 shadow-sm md:rounded-xl lg:rounded-2xl">
                  {popularChoice && (
                    <span className="absolute left-1/2 top-0 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-tl-2xl rounded-tr-2xl bg-(--ssc-uk-main-white-color) px-5 py-2 text-xs font-bold text-black shadow-lg sm:px-8 sm:text-sm">
                      Popular choice
                    </span>
                  )}
                  <div className="relative z-20 overflow-hidden rounded-lg bg-(--ssc-uk-surface-color) md:rounded-xl lg:rounded-2xl">
                    <Image
                      className="h-[220px] w-full object-cover object-center"
                      src={image}
                      alt={imageAlt || `${name} boiler`}
                      width={800}
                      height={440}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-1 pb-2 pt-4">
                    <span className="mb-3 block h-1 w-7 rounded-full bg-(--ssc-uk-cta-button-background)" />
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground">{name}</h3>
                    <p className="mt-1 font-lora text-lg md:text-xl italic text-(--ssc-uk-main-highlight-color)">
                      {tagline}
                    </p>
                    <p className="mt-3 text-base md:text-lg leading-6 text-(--ssc-uk-muted-color)">{description}</p>
                    {bestFor && (
                      <p className="mt-4 rounded-lg bg-(--ssc-uk-surface-color) px-3 py-2 text-sm text-foreground">
                        <strong>Best for:</strong> {bestFor}
                      </p>
                    )}
                    <ul className="mt-4 space-y-2 border-t border-(--ssc-uk-border-color) pt-4 text-sm md:text-base text-(--ssc-uk-muted-color)">
                      {features.map((feature) => (
                        <li className="flex items-start gap-2" key={feature}>
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-(--ssc-uk-main-highlight-color)"
                            strokeWidth={2.4}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <CtaServiceButton
                      label={ctaLabel || "Get a Quote for This Boiler"}
                      showArrow={false}
                      className="w-full mt-6"
                      href="#contact"
                    />
                  </div>
                </article>
              </SwiperSlide>
            ),
          )}
        </Swiper>
      </div>
    </section>
  );
}
