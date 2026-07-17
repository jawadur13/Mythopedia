import { Link } from "react-router-dom";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      to="/"
      className="group flex items-center gap-2.5"
      aria-label="Mythopedia home"
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-ink text-parchment shadow-sm transition-transform duration-300 group-hover:-rotate-6">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="none" stroke="#B8873A" strokeWidth="2" opacity="0.6" />
          <path
            d="M18 44 V22 L32 38 L46 22 V44"
            fill="none"
            stroke="#F5F0E6"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx="32" cy="13" r="2.4" fill="#B8873A" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl font-semibold tracking-tight text-content">
            Mythopedia
          </span>
          <span className="mt-0.5 font-sans text-[0.58rem] uppercase tracking-[0.28em] text-content-mute">
            Est. an Alternate Age
          </span>
        </span>
      )}
    </Link>
  );
}
