"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { FrameSequenceLoader } from "@/lib/frame-loader";
import { FRAME_COUNT, FRAME_NATURAL_WIDTH, FRAME_NATURAL_HEIGHT } from "@/constants/frames";
import type { HeroContentBlock } from "@/constants/heroContent";
import { mapRevealKeyframes } from "@/lib/scroll-math";

interface UseScrollFrameRendererParams {
  wrapperRef: React.RefObject<HTMLElement | null>;
  pinRef: React.RefObject<HTMLElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  textBlockRefs: React.RefObject<(HTMLDivElement | null)[]>;
  loader: FrameSequenceLoader;
  isReady: boolean;
  contentBlocks: HeroContentBlock[];
  reducedMotion: boolean;
}

const RESIZE_DEBOUNCE_MS = 120;

export function useScrollFrameRenderer({
  wrapperRef,
  pinRef,
  canvasRef,
  textBlockRefs,
  loader,
  isReady,
  contentBlocks,
  reducedMotion,
}: UseScrollFrameRendererParams): void {
  const frameIndexRef = useRef(-1);
  const sizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const progressRef = useRef(0);

  useEffect(() => {
    if (!isReady) return;
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    const pin = pinRef.current;
    if (!canvas || !wrapper || !pin) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const { gsap, ScrollTrigger } = getGsap();

    const drawImageContained = (img: HTMLImageElement) => {
      const { width, height, dpr } = sizeRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const canvasAspect = width / height;
      const imageAspect = FRAME_NATURAL_WIDTH / FRAME_NATURAL_HEIGHT;
      let drawWidth: number;
      let drawHeight: number;
      if (imageAspect > canvasAspect) {
        drawWidth = width;
        drawHeight = width / imageAspect;
      } else {
        drawHeight = height;
        drawWidth = height * imageAspect;
      }
      const dx = ((width - drawWidth) / 2) * dpr;
      const dy = ((height - drawHeight) / 2) * dpr;
      ctx.drawImage(img, dx, dy, drawWidth * dpr, drawHeight * dpr);
    };

    const drawFrame = (progress: number) => {
      progressRef.current = progress;
      const targetIndex = Math.round(progress * (FRAME_COUNT - 1));
      loader.ensurePriorityLoad(targetIndex);
      const availableIndex = loader.isLoaded(targetIndex)
        ? targetIndex
        : loader.getNearestLoaded(targetIndex);
      if (availableIndex === null || availableIndex === frameIndexRef.current) return;
      const img = loader.getImage(availableIndex);
      if (!img) return;
      frameIndexRef.current = availableIndex;
      drawImageContained(img);
    };

    const applyContentProgress = (progress: number) => {
      const blocks = textBlockRefs.current;
      if (!blocks) return;
      contentBlocks.forEach((block, i) => {
        const el = blocks[i];
        if (!el) return;
        const reveal = mapRevealKeyframes(progress, block.range);
        gsap.set(el, {
          opacity: reveal,
          y: (1 - reveal) * 28,
          filter: `blur(${(1 - reveal) * 6}px)`,
          pointerEvents: reveal > 0.5 ? "auto" : "none",
        });
      });
    };

    const resize = () => {
      const rect = pin.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      sizeRef.current = { width: rect.width, height: rect.height, dpr };
      frameIndexRef.current = -1;
      drawFrame(progressRef.current);
    };

    let resizeTimeout: number | undefined;
    const debouncedResize = () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(resize, RESIZE_DEBOUNCE_MS);
    };

    resize();
    applyContentProgress(0);

    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      pin,
      pinSpacing: true,
      anticipatePin: 1,
      scrub: reducedMotion ? true : 0.4,
      onUpdate: (self) => {
        drawFrame(self.progress);
        applyContentProgress(self.progress);
      },
    });

    const unsubscribeProgress = loader.onProgress(() => {
      drawFrame(progressRef.current);
    });

    window.addEventListener("resize", debouncedResize);

    return () => {
      trigger.kill();
      unsubscribeProgress();
      window.removeEventListener("resize", debouncedResize);
      window.clearTimeout(resizeTimeout);
    };
  }, [isReady, loader, wrapperRef, pinRef, canvasRef, textBlockRefs, contentBlocks, reducedMotion]);
}
