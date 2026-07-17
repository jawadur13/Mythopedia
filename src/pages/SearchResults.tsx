import { useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { SearchX, Globe } from "lucide-react";
import ArticleCard from "../components/ArticleCard";
import SearchBox from "../components/SearchBox";
import { searchArticles, isForbiddenQuery } from "../lib/search";

export default function SearchResults() {
  const [params] = useSearchParams();
  const query = params.get("q") ?? "";
  const forbidden = isForbiddenQuery(query);
  const results = useMemo(() => searchArticles(query), [query]);

  return (
    <div className="shell py-12 sm:py-16">
      <header className="mb-8 max-w-2xl">
        <div className="eyebrow mb-2">Archive Search</div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-content">
          {query ? <>Results for "{query}"</> : "Search the Archive"}
        </h1>
        <div className="mt-5 max-w-xl">
          <SearchBox placeholder="Refine your search…" />
        </div>
      </header>

      {!query ? (
        <p className="font-serif text-content-soft">
          Enter a term above to search across every entry, person, and phenomenon.
        </p>
      ) : forbidden ? (
        <EasterEgg query={query} />
      ) : results.length === 0 ? (
        <div className="card mx-auto max-w-lg p-10 text-center">
          <SearchX className="mx-auto mb-4 h-12 w-12 text-content-mute" />
          <h2 className="font-display text-xl font-semibold text-content">
            No entries found
          </h2>
          <p className="mt-2 font-serif text-content-soft">
            Nothing in the archive matches "{query}". Try a broader term, or browse
            the full compendium.
          </p>
          <Link
            to="/explore"
            className="mt-5 inline-block rounded-lg bg-ink px-5 py-2.5 font-sans text-sm font-medium text-parchment"
          >
            Explore all entries
          </Link>
        </div>
      ) : (
        <>
          <p className="mb-6 font-sans text-sm text-content-mute">
            {results.length} {results.length === 1 ? "entry" : "entries"} found
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((r) => (
              <ArticleCard key={r.article.id} article={r.article} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function EasterEgg({ query }: { query: string }) {
  return (
    <div className="card mx-auto max-w-lg p-10 text-center">
      <Globe className="mx-auto mb-4 h-12 w-12 text-content-mute" />
      <h2 className="font-display text-2xl font-semibold text-content">
        No results found.
      </h2>
      <p className="mt-3 font-serif leading-relaxed text-content-soft">
        Our records contain no entry for "{query}". This encyclopedia documents only
        things that never were. That subject, regrettably, appears to be{" "}
        <span className="italic">real</span> — and thus beyond our scope.
      </p>
      <Link
        to="/explore"
        className="mt-6 inline-block rounded-lg bg-ink px-5 py-2.5 font-sans text-sm font-medium text-parchment"
      >
        Return to the impossible
      </Link>
    </div>
  );
}
