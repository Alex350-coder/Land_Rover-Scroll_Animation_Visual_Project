interface HeroLoaderProps {
  progress: number;
  visible: boolean;
}

export function HeroLoader({ progress, visible }: HeroLoaderProps) {
  const percent = Math.round(progress * 100);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-6 bg-charcoal transition-opacity duration-700 ease-out"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden={!visible}
    >
      <span className="font-display text-xs font-semibold tracking-[0.5em] text-stone-gray">
        DEFENDER
      </span>
      <div className="h-px w-40 overflow-hidden bg-white/10">
        <div
          className="h-full bg-warm-sand transition-[width] duration-150 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="font-body text-[11px] tracking-[0.3em] text-smoked-silver">
        {percent}%
      </span>
    </div>
  );
}
