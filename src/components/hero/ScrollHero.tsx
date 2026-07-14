"use client";

import { useRef } from "react";
import { useFrameSequence } from "@/hooks/useFrameSequence";
import { useScrollFrameRenderer } from "@/hooks/useScrollFrameRenderer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { HERO_CONTENT_BLOCKS } from "@/constants/heroContent";
import { HeroContentBlock } from "@/components/hero/HeroContentBlock";
import { HeroLoader } from "@/components/hero/HeroLoader";

export function ScrollHero() {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const textBlockRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { loader, isReady, loadProgress } = useFrameSequence();
  const reducedMotion = useReducedMotion();

  useScrollFrameRenderer({
    wrapperRef,
    pinRef,
    canvasRef,
    textBlockRefs,
    loader,
    isReady,
    contentBlocks: HERO_CONTENT_BLOCKS,
    reducedMotion,
  });

  return (
    <section
      ref={wrapperRef}
      className="relative h-[450vh] sm:h-[600vh]"
      aria-label="Defender cinematic scroll sequence"
    >
      <div ref={pinRef} className="sticky top-0 h-screen w-full overflow-hidden bg-charcoal">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(17,18,20,0.55) 0%, rgba(17,18,20,0) 22%, rgba(17,18,20,0) 72%, rgba(17,18,20,0.65) 100%)",
          }}
        />

        {HERO_CONTENT_BLOCKS.map((block, index) => (
          <HeroContentBlock
            key={block.id}
            block={block}
            ref={(el) => {
              textBlockRefs.current[index] = el;
            }}
          />
        ))}

        <HeroLoader progress={loadProgress} visible={!isReady} />

        <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 opacity-70">
          <span className="font-body text-[10px] tracking-[0.4em] text-smoked-silver">SCROLL</span>
          <div className="h-8 w-px bg-gradient-to-b from-smoked-silver to-transparent" />
        </div>
      </div>
    </section>
  );
}
