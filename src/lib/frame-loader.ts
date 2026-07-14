export type FrameProgressListener = (loadedCount: number, total: number) => void;

/**
 * Loads a numbered image sequence progressively: an eager batch resolves up
 * front for an immediate, flicker-free start, while the remainder streams in
 * during idle time. Frames already resident are never re-requested.
 */
export class FrameSequenceLoader {
  private readonly total: number;
  private readonly getPath: (index: number) => string;
  private readonly images: (HTMLImageElement | null)[];
  private readonly loaded: Set<number> = new Set();
  private readonly pending: Set<number> = new Set();
  private readonly listeners: Set<FrameProgressListener> = new Set();
  private backgroundStarted = false;
  private cancelled = false;

  constructor(total: number, getPath: (index: number) => string) {
    this.total = total;
    this.getPath = getPath;
    this.images = new Array(total).fill(null);
  }

  getImage(index: number): HTMLImageElement | null {
    return this.loaded.has(index) ? this.images[index] : null;
  }

  isLoaded(index: number): boolean {
    return this.loaded.has(index);
  }

  get loadedCount(): number {
    return this.loaded.size;
  }

  onProgress(listener: FrameProgressListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const listener of this.listeners) listener(this.loaded.size, this.total);
  }

  private loadOne(index: number): Promise<void> {
    if (this.loaded.has(index) || this.pending.has(index)) return Promise.resolve();
    this.pending.add(index);

    return new Promise<void>((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.src = this.getPath(index);
      let settled = false;

      const finish = () => {
        if (settled) return;
        settled = true;
        this.pending.delete(index);
        this.images[index] = img;
        this.loaded.add(index);
        this.notify();
        resolve();
      };

      const fail = () => {
        if (settled) return;
        settled = true;
        this.pending.delete(index);
        resolve();
      };

      img.onload = finish;
      img.onerror = fail;

      if (typeof img.decode === "function") {
        img.decode().then(finish).catch(() => {
          // decode() can reject before the load event fires on some browsers;
          // onload/onerror above remain as the source of truth either way.
        });
      }
    });
  }

  /** Loads the first `count` frames and resolves once they're ready to paint. */
  async loadEager(count: number): Promise<void> {
    const target = Math.min(count, this.total);
    const tasks: Promise<void>[] = [];
    for (let i = 0; i < target; i += 1) tasks.push(this.loadOne(i));
    await Promise.all(tasks);
  }

  /** Streams the remaining frames in during idle time, in order. */
  startBackgroundLoad(startIndex = 0): void {
    if (this.backgroundStarted) return;
    this.backgroundStarted = true;

    const schedule = (work: () => void) => {
      if (typeof window === "undefined") return;
      const idle = (window as Window & { requestIdleCallback?: (cb: IdleRequestCallback) => number })
        .requestIdleCallback;
      if (idle) idle(work, { timeout: 200 });
      else window.setTimeout(work, 16);
    };

    const order = this.buildLoadOrder(startIndex);
    let cursor = 0;

    const step = () => {
      if (this.cancelled) return;
      if (cursor >= order.length) return;
      const index = order[cursor];
      cursor += 1;
      this.loadOne(index).finally(() => schedule(step));
    };

    schedule(step);
  }

  /** Immediately prioritizes loading a specific frame (e.g. the current scroll target). */
  ensurePriorityLoad(index: number): void {
    if (index < 0 || index >= this.total) return;
    if (this.loaded.has(index) || this.pending.has(index)) return;
    void this.loadOne(index);
  }

  /** Finds the closest already-loaded frame index to `target`, searching outward. */
  getNearestLoaded(target: number): number | null {
    if (this.loaded.has(target)) return target;
    const clampedTarget = Math.min(Math.max(target, 0), this.total - 1);
    for (let radius = 1; radius < this.total; radius += 1) {
      const forward = clampedTarget + radius;
      const backward = clampedTarget - radius;
      if (backward >= 0 && this.loaded.has(backward)) return backward;
      if (forward < this.total && this.loaded.has(forward)) return forward;
    }
    return null;
  }

  private buildLoadOrder(startIndex: number): number[] {
    const order: number[] = [];
    for (let i = 0; i < this.total; i += 1) {
      if (!this.loaded.has(i)) order.push(i);
    }
    order.sort((a, b) => Math.abs(a - startIndex) - Math.abs(b - startIndex));
    return order;
  }

  destroy(): void {
    this.cancelled = true;
    this.listeners.clear();
  }
}
