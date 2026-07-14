import { forwardRef } from "react";
import type { HeroContentBlock as HeroContentBlockData } from "@/constants/heroContent";

const ALIGN_CLASSES: Record<HeroContentBlockData["align"], string> = {
  center: "items-center text-center left-1/2 -translate-x-1/2",
  left: "items-start text-left left-[6%] sm:left-[10%]",
  right: "items-end text-right right-[6%] sm:right-[10%]",
};

interface HeroContentBlockProps {
  block: HeroContentBlockData;
}

export const HeroContentBlock = forwardRef<HTMLDivElement, HeroContentBlockProps>(
  function HeroContentBlock({ block }, ref) {
    const isSide = block.align !== "center";

    return (
      <div
        ref={ref}
        className={`absolute top-1/2 flex w-[88%] max-w-xl -translate-y-1/2 flex-col gap-3 sm:w-auto ${ALIGN_CLASSES[block.align]}`}
        style={{ opacity: 0 }}
      >
        {block.eyebrow ? (
          <span className="font-body text-[11px] font-medium tracking-[0.5em] text-warm-sand sm:text-xs">
            {block.eyebrow}
          </span>
        ) : null}
        <h2
          className={`font-display font-black leading-[0.95] text-soft-white ${
            isSide ? "text-3xl sm:text-4xl md:text-5xl" : "text-4xl sm:text-6xl md:text-7xl"
          }`}
        >
          {block.title}
        </h2>
        {block.subtitle ? (
          <p className="font-body text-sm font-thin tracking-wide text-smoked-silver sm:text-base">
            {block.subtitle}
          </p>
        ) : null}
      </div>
    );
  }
);
