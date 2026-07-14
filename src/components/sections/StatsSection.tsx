"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { STAT_ITEMS } from "@/constants/stats";

export function StatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useScrollReveal(sectionRef, "[data-reveal]");

  return (
    <section ref={sectionRef} className="relative bg-charcoal-raised px-6 py-24 sm:px-10 sm:py-32 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 flex flex-col gap-4 text-center">
          <span data-reveal className="font-body text-xs font-medium tracking-[0.4em] text-warm-sand">
            BY THE NUMBERS
          </span>
          <h2 data-reveal className="font-display text-4xl font-black text-soft-white sm:text-5xl">
            Built Without Compromise
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
          {STAT_ITEMS.map((stat) => (
            <div
              key={stat.id}
              data-reveal
              className="group flex flex-col gap-3 bg-charcoal-raised px-7 py-10 transition-colors duration-300 hover:bg-graphite/40"
            >
              <span className="font-display text-4xl font-black text-warm-sand sm:text-5xl">
                {stat.value}
              </span>
              <span className="font-body text-xs font-semibold tracking-[0.3em] text-soft-white">
                {stat.label.toUpperCase()}
              </span>
              <p className="font-body text-sm font-light leading-relaxed text-stone-gray group-hover:text-smoked-silver">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
