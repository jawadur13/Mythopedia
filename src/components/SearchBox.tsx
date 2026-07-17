import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, CornerDownLeft, X } from "lucide-react";
import { getSuggestions, isForbiddenQuery } from "../lib/search";
import type { Article } from "../content/types";
import CategoryIcon from "./CategoryIcon";

export default function SearchBox({
  size = "default",
  autoFocus = false,
  placeholder = "Search the impossible…",
}: {
  size?: "default" | "large";
  autoFocus?: boolean;
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [suggestions, setSuggestions] = useState<Article[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  // Global "/" shortcut to focus search.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const el = document.activeElement;
      const typing =
        el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement;
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const q = query.trim();
    setSuggestions(q ? getSuggestions(q, 6) : []);
    setActive(-1);
  }, [query]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const submit = (q: string) => {
    if (!q.trim()) return;
    setOpen(false);
    inputRef.current?.blur();
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter") {
      if (active >= 0 && suggestions[active]) {
        setOpen(false);
        navigate(`/article/${suggestions[active].slug}`);
      } else {
        submit(query);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  };

  const large = size === "large";
  const noResults = query.trim() && (isForbiddenQuery(query) || suggestions.length === 0);

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className={`flex items-center gap-3 rounded-xl border bg-surface-2 shadow-card transition-shadow focus-within:shadow-lift ${
          large ? "px-5 py-4" : "px-4 py-2.5"
        }`}
      >
        <Search className={`flex-none text-content-mute ${large ? "h-5 w-5" : "h-4 w-4"}`} />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          aria-label="Search articles"
          className={`w-full bg-transparent font-serif text-content placeholder:text-content-mute focus:outline-none ${
            large ? "text-lg" : "text-base"
          }`}
        />
        {query ? (
          <button
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="flex-none rounded-md p-1 text-content-mute hover:text-content"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <kbd className="hidden flex-none rounded border border-line bg-surface px-1.5 py-0.5 font-sans text-[0.66rem] text-content-mute sm:block">
            /
          </kbd>
        )}
      </div>

      {open && query.trim() && (
        <div className="absolute z-40 mt-2 w-full overflow-hidden rounded-xl border border-line bg-surface-2 shadow-lift">
          {noResults ? (
            <div className="px-5 py-6 text-center">
              <p className="font-display text-lg text-content">No results found.</p>
              <p className="mt-1 text-sm text-content-mute">
                {isForbiddenQuery(query)
                  ? "That subject does not exist in our records."
                  : "No entries match your query. Try another term."}
              </p>
            </div>
          ) : (
            <ul role="listbox" className="max-h-[22rem] overflow-y-auto py-2">
              {suggestions.map((a, i) => (
                <li key={a.id}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onClick={() => {
                      setOpen(false);
                      navigate(`/article/${a.slug}`);
                    }}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                      active === i ? "bg-surface-3" : "hover:bg-surface-3"
                    }`}
                  >
                    <span className="grid h-8 w-8 flex-none place-items-center rounded-md bg-surface text-accent">
                      <CategoryIcon category={a.category} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-serif text-content">{a.title}</span>
                      <span className="block truncate text-xs text-content-mute">{a.category}</span>
                    </span>
                  </button>
                </li>
              ))}
              <li className="border-t border-line">
                <button
                  onClick={() => submit(query)}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-content-soft hover:bg-surface-3"
                >
                  <span>
                    Search for <span className="font-semibold text-accent">"{query}"</span>
                  </span>
                  <CornerDownLeft className="h-4 w-4 text-content-mute" />
                </button>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
