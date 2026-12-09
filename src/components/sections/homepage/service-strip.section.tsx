"use client";
import { HEATING_SERVICES } from "@/utils/constants/homepage.constants";
import { getServiceBorderClass } from "@/utils/helper/homepage.helper";
import Image from "@/components/ui/smart-image";

export function ServiceStrip() {
  return (
    <div id="services" className="bg-background pt-8 md:pt-12 lg:pt-16 xl:pt-25 font-lora w-full">
      <div className="w-full">
        <div className="grid overflow-hidden rounded-lg border border-(--ssc-uk-border-color) min-[500px]:grid-cols-2 md:rounded-xl lg:grid-cols-4 lg:rounded-2xl">
          {HEATING_SERVICES.map(({ name, icon }, index) => (
            <a
              className={`flex md:min-h-40 flex-col items-center justify-center gap-4 px-3 py-7 transition-colors hover:bg-(--ssc-uk-service-card-hover-background-color) ${getServiceBorderClass(index)}`}
              href="#contact"
              key={name}>
              <Image className="h-10 w-10 object-contain" src={icon} alt="" skeleton={false} />
              <span className="text-center text-base font-semibold tracking-tight text-foreground">{name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
