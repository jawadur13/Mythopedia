import { Link } from "react-router-dom";
import { Compass, Home, Shuffle } from "lucide-react";
import { getRandomArticle } from "../content";

export default function NotFound() {
  const random = getRandomArticle();
  return (
    <div className="shell grid min-h-[70vh] place-items-center py-16 text-center">
      <div className="max-w-lg">
        <div className="mb-6 inline-grid h-20 w-20 place-items-center rounded-2xl bg-ink text-parchment">
          <Compass className="h-10 w-10" />
        </div>
        <p className="eyebrow mb-2">Error 404 · Uncharted Territory</p>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-content sm:text-5xl">
          This entry was never written
        </h1>
        <p className="mx-auto mt-4 max-w-md font-serif text-lg leading-relaxed text-content-soft">
          You've wandered off the edge of the map, past the sea monsters and into
          the blank margins. Even our impossible world has its uncharted regions.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 font-sans text-sm font-medium text-parchment transition-transform hover:-translate-y-0.5"
          >
            <Home className="h-4 w-4" /> Return home
          </Link>
          <Link
            to={`/article/${random.slug}`}
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 py-2.5 font-sans text-sm font-medium text-content transition-colors hover:border-accent hover:text-accent"
          >
            <Shuffle className="h-4 w-4" /> A random entry
          </Link>
        </div>
      </div>
    </div>
  );
}
