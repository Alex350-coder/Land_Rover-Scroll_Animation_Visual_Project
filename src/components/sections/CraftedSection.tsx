"use client";

import { useRef } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function CraftedSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef, "[data-reveal]");

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-charcoal px-6 py-24 sm:px-10 sm:py-32 lg:px-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div
          data-reveal
          className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/5 lg:order-2"
        >
          <Image
            src="/frames/frame-220.jpg"
            alt="Land Rover Defender concept navigating rugged terrain"
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
        </div>

        <div className="flex flex-col gap-6 lg:order-1">
          <span data-reveal className="font-body text-xs font-medium tracking-[0.4em] text-warm-sand">
            CRAFTSMANSHIP
          </span>
          <h2
            data-reveal
            className="font-display text-4xl font-black leading-[1.02] text-soft-white sm:text-5xl lg:text-6xl"
          >
            Crafted for Every Journey
          </h2>
          <p data-reveal className="max-w-md font-body text-base font-light leading-relaxed text-smoked-silver">
            Every surface, every seam, considered for the terrain ahead. The
            Defender concept pairs uncompromising capability with an interior
            built to feel like the calmest room you own — wherever the road
            happens to end.
          </p>
          <div data-reveal className="flex items-center gap-4 pt-2">
            <button
              type="button"
              className="rounded-full bg-warm-sand px-6 py-3 text-xs font-semibold tracking-wide text-matte-black transition-transform duration-300 hover:scale-[1.03]"
            >
              Discover the Interior
            </button>
            <button
              type="button"
              className="text-xs font-medium tracking-wide text-smoked-silver transition-colors duration-300 hover:text-soft-white"
            >
              View Specifications
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
