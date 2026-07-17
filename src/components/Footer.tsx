import { Link } from "react-router-dom";
import Logo from "./Logo";
import { categories } from "../content/categories";

const explore = [
  { to: "/explore", label: "Explore" },
  { to: "/categories", label: "Categories" },
  { to: "/timeline", label: "Timeline" },
  { to: "/maps", label: "Maps" },
  { to: "/scientists", label: "Scientists" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface-2">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs font-serif text-sm leading-relaxed text-content-soft">
            The definitive reference for the impossible. Every entry meticulously
            researched, cross-referenced, and preserved for future generations.
          </p>
          <p className="mt-4 font-sans text-xs uppercase tracking-[0.2em] text-content-mute">
            Where Fiction Becomes History
          </p>
        </div>

        <nav aria-label="Explore">
          <h4 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-content-mute">
            Discover
          </h4>
          <ul className="space-y-2">
            {explore.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="font-serif text-sm text-content-soft transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Categories">
          <h4 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-content-mute">
            Categories
          </h4>
          <ul className="space-y-2">
            {categories.slice(0, 6).map((c) => (
              <li key={c.name}>
                <Link
                  to={`/categories?group=${encodeURIComponent(c.name)}`}
                  className="font-serif text-sm text-content-soft transition-colors hover:text-accent"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Institution">
          <h4 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-content-mute">
            The Institute
          </h4>
          <ul className="space-y-2">
            <li>
              <Link to="/about" className="font-serif text-sm text-content-soft transition-colors hover:text-accent">
                About Mythopedia
              </Link>
            </li>
            <li>
              <Link to="/article/institute-of-impossible-research" className="font-serif text-sm text-content-soft transition-colors hover:text-accent">
                Charter &amp; Standards
              </Link>
            </li>
            <li>
              <Link to="/search?q=nobel" className="font-serif text-sm text-content-soft transition-colors hover:text-accent">
                Editorial Board
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col items-center justify-between gap-2 py-5 sm:flex-row">
          <p className="font-sans text-xs text-content-mute">
            © {new Date().getFullYear()} Mythopedia. All facts entirely fictional.
          </p>
          <p className="font-sans text-xs text-content-mute">
            Compiled in the Republic of Coffee · Powered by Gravity Batteries
          </p>
        </div>
      </div>
    </footer>
  );
}
