const SOCIAL_LINKS = ["Instagram", "YouTube", "X"];
const LEGAL_LINKS = ["Privacy", "Terms"];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-matte-black px-6 py-12 sm:px-10 lg:px-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <span className="font-display text-lg font-bold tracking-[0.3em] text-soft-white">
            LAND ROVER
          </span>

          <ul className="flex items-center gap-6">
            {SOCIAL_LINKS.map((label) => (
              <li key={label}>
                <button
                  type="button"
                  aria-label={label}
                  className="text-xs font-medium tracking-wide text-smoked-silver transition-colors duration-300 hover:text-warm-sand"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row sm:items-center">
          <span className="font-body text-xs text-stone-gray">
            © {new Date().getFullYear()} Land Rover Concept Studio. All rights reserved.
          </span>
          <ul className="flex items-center gap-6">
            {LEGAL_LINKS.map((label) => (
              <li key={label}>
                <button
                  type="button"
                  className="text-xs text-stone-gray transition-colors duration-300 hover:text-soft-white"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
