import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Rows3, SlidersHorizontal } from "lucide-react";
import ArticleCard from "../components/ArticleCard";
import CategoryIcon from "../components/CategoryIcon";
import { getAllArticles, categories } from "../content";
import type { CategoryGroup } from "../content/types";

type SortKey = "trending" | "newest" | "alpha";
const sorts: { key: SortKey; label: string }[] = [
  { key: "trending", label: "Most Viewed" },
  { key: "newest", label: "Newest" },
  { key: "alpha", label: "A–Z" },
];

export default function Explore() {
  const [filter, setFilter] = useState<CategoryGroup | "All">("All");
  const [sort, setSort] = useState<SortKey>("trending");
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  const articles = useMemo(() => {
    let list = getAllArticles();
    if (filter !== "All") list = list.filter((a) => a.category === filter);
    const sorted = [...list];
    if (sort === "trending") sorted.sort((a, b) => b.views - a.views);
    if (sort === "newest")
      sorted.sort(
        (a, b) =>
          new Date(b.updatedDate ?? b.publishDate).getTime() -
          new Date(a.updatedDate ?? a.publishDate).getTime()
      );
    if (sort === "alpha") sorted.sort((a, b) => a.title.localeCompare(b.title));
    return sorted;
  }, [filter, sort]);

  return (
    <div className="shell py-12 sm:py-16">
      <header className="mb-8 max-w-2xl">
        <div className="eyebrow mb-2">The Complete Compendium</div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-content">
          Explore the Archive
        </h1>
        <p className="mt-3 font-serif text-lg text-content-soft">
          Every documented entry in Mythopedia, filterable by field and sortable to
          taste. Begin anywhere — everything connects.
        </p>
      </header>

      <div className="mb-8 flex flex-col gap-4 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilter("All")}
            className={`rounded-full px-3.5 py-1.5 font-sans text-sm font-medium transition-colors ${
              filter === "All"
                ? "bg-ink text-parchment"
                : "border border-line text-content-soft hover:border-accent hover:text-accent"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => setFilter(c.name)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-sans text-sm font-medium transition-colors ${
                filter === c.name
                  ? "bg-ink text-parchment"
                  : "border border-line text-content-soft hover:border-accent hover:text-accent"
              }`}
            >
              <CategoryIcon category={c.name} className="h-3.5 w-3.5" />
              {c.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-content-mute">
            <SlidersHorizontal className="h-4 w-4" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort articles"
              className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 font-sans text-sm text-content focus:border-accent focus:outline-none"
            >
              {sorts.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex overflow-hidden rounded-lg border border-line">
            <button
              onClick={() => setLayout("grid")}
              aria-label="Grid view"
              aria-pressed={layout === "grid"}
              className={`grid h-9 w-9 place-items-center transition-colors ${
                layout === "grid" ? "bg-ink text-parchment" : "text-content-soft hover:bg-surface-3"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setLayout("list")}
              aria-label="List view"
              aria-pressed={layout === "list"}
              className={`grid h-9 w-9 place-items-center transition-colors ${
                layout === "list" ? "bg-ink text-parchment" : "text-content-soft hover:bg-surface-3"
              }`}
            >
              <Rows3 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <p className="mb-6 font-sans text-sm text-content-mute">
        Showing {articles.length} {articles.length === 1 ? "entry" : "entries"}
        {filter !== "All" && ` in ${filter}`}
      </p>

      <motion.div
        layout
        className={
          layout === "grid"
            ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            : "flex flex-col gap-3"
        }
      >
        {articles.map((a) => (
          <ArticleCard
            key={a.id}
            article={a}
            variant={layout === "list" ? "compact" : "default"}
          />
        ))}
      </motion.div>
    </div>
  );
}
