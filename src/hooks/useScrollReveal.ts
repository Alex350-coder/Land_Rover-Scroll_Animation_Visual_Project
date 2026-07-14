"use client";

import { useEffect } from "react";
import { getGsap } from "@/lib/gsap";

interface UseScrollRevealOptions {
  y?: number;
  delay?: number;
  start?: string;
}

/** Fades + translates elements matching `selector` into view once, on scroll entry. */
export function useScrollReveal(
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string,
  { y = 32, delay = 0, start = "top 80%" }: UseScrollRevealOptions = {}
): void {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const { gsap } = getGsap();
    const targets = container.querySelectorAll<HTMLElement>(selector);
    if (targets.length === 0) return;

    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: container,
          start,
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [containerRef, selector, y, delay, start]);
}
