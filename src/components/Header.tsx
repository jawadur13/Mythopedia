import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Moon, Sun, Search, Menu, X, Shuffle } from "lucide-react";
import Logo from "./Logo";
import SearchBox from "./SearchBox";
import { getRandomArticle } from "../content";
import type { Theme } from "../lib/hooks";

const NAV = [
  { to: "/explore", label: "Explore" },
  { to: "/categories", label: "Categories" },
  { to: "/timeline", label: "Timeline" },
  { to: "/maps", label: "Maps" },
  { to: "/scientists", label: "Scientists" },
  { to: "/about", label: "About" },
];

export default function Header({
  theme,
  onToggleTheme,
}: {
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const surprise = () => navigate(`/article/${getRandomArticle().slug}`);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-line bg-surface/85 backdrop-blur-md"
          : "border-transparent bg-surface"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 font-sans text-sm font-medium transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-content-soft hover:bg-surface-3 hover:text-content"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Toggle search"
            aria-expanded={searchOpen}
            className="grid h-9 w-9 place-items-center rounded-lg text-content-soft transition-colors hover:bg-surface-3 hover:text-content"
          >
            <Search className="h-[1.15rem] w-[1.15rem]" />
          </button>
          <button
            onClick={surprise}
            aria-label="Random article"
            className="hidden h-9 w-9 place-items-center rounded-lg text-content-soft transition-colors hover:bg-surface-3 hover:text-content sm:grid"
          >
            <Shuffle className="h-[1.1rem] w-[1.1rem]" />
          </button>
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="grid h-9 w-9 place-items-center rounded-lg text-content-soft transition-colors hover:bg-surface-3 hover:text-content"
          >
            {theme === "dark" ? (
              <Sun className="h-[1.15rem] w-[1.15rem]" />
            ) : (
              <Moon className="h-[1.15rem] w-[1.15rem]" />
            )}
          </button>
          <button
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="grid h-9 w-9 place-items-center rounded-lg text-content-soft transition-colors hover:bg-surface-3 hover:text-content lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-line bg-surface/95 backdrop-blur-md">
          <div className="shell py-4">
            <SearchBox autoFocus placeholder="Search articles, people, and phenomena…" />
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav
          className="border-t border-line bg-surface lg:hidden"
          aria-label="Mobile"
        >
          <div className="shell flex flex-col py-3">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 font-sans text-base font-medium transition-colors ${
                    isActive ? "text-accent" : "text-content-soft hover:bg-surface-3"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/explore"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-lg bg-ink px-3 py-3 text-center font-sans text-base font-medium text-parchment"
            >
              Start Exploring
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
