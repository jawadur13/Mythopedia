import { useSearchParams, Link } from "react-router-dom";
import ArticleCard from "../components/ArticleCard";
import CategoryIcon from "../components/CategoryIcon";
import SectionHeading from "../components/SectionHeading";
import { categories, getArticlesByCategory, getCategoryCount } from "../content";
import type { CategoryGroup } from "../content/types";

export default function Categories() {
  const [params, setParams] = useSearchParams();
  const group = params.get("group") as CategoryGroup | null;
  const active = categories.find((c) => c.name === group);

  if (active) {
    const list = getArticlesByCategory(active.name);
    return (
      <div className="shell py-12 sm:py-16">
        <button
          onClick={() => setParams({})}
          className="mb-6 font-sans text-sm text-content-mute hover:text-accent"
        >
          ← All categories
        </button>
        <header className="mb-10 flex items-start gap-5">
          <span className="grid h-16 w-16 flex-none place-items-center rounded-xl bg-ink text-parchment">
            <CategoryIcon category={active.name} className="h-8 w-8" />
          </span>
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-content">
              {active.name}
            </h1>
            <p className="mt-2 max-w-2xl font-serif text-lg text-content-soft">
              {active.blurb}
            </p>
            <p className="mt-2 font-sans text-sm text-accent">{list.length} entries</p>
          </div>
        </header>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="shell py-12 sm:py-16">
      <header className="mb-10 max-w-2xl">
        <div className="eyebrow mb-2">Fields of Knowledge</div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-content">
          Categories
        </h1>
        <p className="mt-3 font-serif text-lg text-content-soft">
          The impossible world, organized into eight scholarly domains. Choose a
          field to survey its documented entries.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const preview = getArticlesByCategory(c.name).slice(0, 3);
          return (
            <Link
              key={c.name}
              to={`/categories?group=${encodeURIComponent(c.name)}`}
              className="card group flex flex-col p-6 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-surface-3 text-accent transition-colors group-hover:bg-accent group-hover:text-parchment">
                  <CategoryIcon category={c.name} className="h-6 w-6" />
                </span>
                <span className="font-sans text-sm font-medium text-content-mute">
                  {getCategoryCount(c.name)} entries
                </span>
              </div>
              <h2 className="font-display text-xl font-semibold text-content group-hover:text-accent">
                {c.name}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-content-soft">
                {c.description}
              </p>
              {preview.length > 0 && (
                <ul className="mt-4 space-y-1 border-t border-line pt-3">
                  {preview.map((a) => (
                    <li key={a.id} className="truncate font-serif text-sm text-content-mute">
                      · {a.title}
                    </li>
                  ))}
                </ul>
              )}
            </Link>
          );
        })}
      </div>

      <div className="mt-16">
        <SectionHeading
          eyebrow="Guided Routes"
          title="Not sure where to begin?"
          description="Try the Explore page to browse everything at once, or let us surprise you."
          action={{ to: "/explore", label: "Explore all" }}
        />
      </div>
    </div>
  );
}
