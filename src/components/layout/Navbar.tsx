import { NAV_CTA_LABEL, NAV_ITEMS } from "@/constants/nav";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:pt-6">
      <nav
        aria-label="Primary"
        className="glass-panel flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-3 sm:px-7"
      >
        <span className="font-display text-sm font-bold tracking-[0.3em] text-soft-white sm:text-base">
          DEFENDER
        </span>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                className="rounded-full px-4 py-2 text-xs font-medium tracking-wide text-smoked-silver transition-all duration-300 hover:bg-white/5 hover:text-soft-white"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-full border border-warm-sand/40 bg-warm-sand/10 px-4 py-2 text-xs font-semibold tracking-wide text-warm-sand transition-all duration-300 hover:border-warm-sand hover:bg-warm-sand hover:text-matte-black sm:px-5"
        >
          {NAV_CTA_LABEL}
        </button>
      </nav>
    </header>
  );
}
