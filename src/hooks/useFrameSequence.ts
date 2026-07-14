"use client";

import { useEffect, useState } from "react";
import { FrameSequenceLoader } from "@/lib/frame-loader";
import { EAGER_FRAME_COUNT, FRAME_COUNT, getFramePath } from "@/constants/frames";

export interface UseFrameSequenceResult {
  loader: FrameSequenceLoader;
  isReady: boolean;
  loadProgress: number;
}

export function useFrameSequence(): UseFrameSequenceResult {
  const [loader] = useState(() => new FrameSequenceLoader(FRAME_COUNT, getFramePath));
  const [isReady, setIsReady] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    const unsubscribe = loader.onProgress((loadedCount, total) => {
      setLoadProgress(loadedCount / total);
    });

    let cancelled = false;
    loader.loadEager(EAGER_FRAME_COUNT).then(() => {
      if (cancelled) return;
      setIsReady(true);
      loader.startBackgroundLoad(0);
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [loader]);

  return { loader, isReady, loadProgress };
}
