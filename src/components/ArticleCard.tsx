import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Article } from "../content/types";
import CategoryIcon from "./CategoryIcon";

function formatViews(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}k`;
  return `${n}`;
}

export default function ArticleCard({
  article,
  variant = "default",
}: {
  article: Article;
  variant?: "default" | "compact" | "wide";
}) {
  if (variant === "compact") {
    return (
      <Link
        to={`/article/${article.slug}`}
        className="card group flex items-center gap-4 p-3 hover:-translate-y-0.5 hover:shadow-lift"
      >
        <img
          src={article.image}
          alt=""
          loading="lazy"
          className="h-16 w-16 flex-none rounded-lg object-cover"
        />
        <div className="min-w-0">
          <div className="eyebrow mb-1 flex items-center gap-1.5">
            <CategoryIcon category={article.category} className="h-3 w-3" />
            {article.category}
          </div>
          <h3 className="truncate font-display text-base font-semibold text-content group-hover:text-accent">
            {article.title}
          </h3>
          <p className="mt-0.5 line-clamp-1 text-sm text-content-mute">
            {article.subtitle}
          </p>
        </div>
      </Link>
    );
  }

  const wide = variant === "wide";

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="card group overflow-hidden hover:-translate-y-1 hover:shadow-lift"
    >
      <Link to={`/article/${article.slug}`} className="block">
        <div className={`relative overflow-hidden ${wide ? "aspect-[21/9]" : "aspect-[16/10]"}`}>
          <img
            src={article.image}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-70" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-surface-2/90 px-2.5 py-1 font-sans text-[0.66rem] font-semibold uppercase tracking-wider text-accent backdrop-blur">
            <CategoryIcon category={article.category} className="h-3 w-3" />
            {article.category}
          </span>
        </div>
        <div className="p-5">
          <h3 className="font-display text-xl font-semibold leading-snug text-content transition-colors group-hover:text-accent">
            {article.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-content-soft">
            {article.summary}
          </p>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-sans text-xs text-content-mute">
            <span>{article.author}</span>
            <span>{formatViews(article.views)} views</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
