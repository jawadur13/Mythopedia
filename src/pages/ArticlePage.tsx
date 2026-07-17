import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Clock,
  User,
  Eye,
  BookOpen,
  Link2,
  ArrowUpRight,
  Shuffle,
} from "lucide-react";
import ArticleCard from "../components/ArticleCard";
import CategoryIcon from "../components/CategoryIcon";
import {
  getArticleBySlug,
  getRelatedArticles,
  getRandomArticle,
} from "../content";
import type { Article } from "../content/types";
import NotFound from "./NotFound";

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function ArticlePage() {
  const { slug } = useParams();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) return <NotFound />;

  return <ArticleView key={article.slug} article={article} />;
}

function ArticleView({ article }: { article: Article }) {
  const related = getRelatedArticles(article.slug);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  const sectionIds = article.sections.map((s) => slugify(s.heading));

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
      setProgress(Math.min(1, Math.max(0, scrolled)));

      let current = 0;
      sectionIds.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) current = i;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [article.slug]);

  return (
    <article className="relative">
      {/* Reading progress */}
      <div
        className="fixed left-0 top-0 z-[60] h-1 bg-accent transition-[width]"
        style={{ width: `${progress * 100}%` }}
        aria-hidden="true"
      />

      <Hero article={article} />

      <div className="shell grid gap-10 py-12 lg:grid-cols-[220px_minmax(0,1fr)_300px]">
        {/* TOC */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-content-mute">
              On this page
            </h2>
            <nav className="space-y-1 border-l border-line">
              {article.sections.map((s, i) => (
                <a
                  key={s.heading}
                  href={`#${sectionIds[i]}`}
                  className={`-ml-px block border-l-2 py-1.5 pl-3 font-sans text-sm transition-colors ${
                    activeSection === i
                      ? "border-accent font-medium text-accent"
                      : "border-transparent text-content-mute hover:text-content"
                  }`}
                >
                  {s.heading}
                </a>
              ))}
              {article.references.length > 0 && (
                <a
                  href="#references"
                  className="-ml-px block border-l-2 border-transparent py-1.5 pl-3 font-sans text-sm text-content-mute hover:text-content"
                >
                  References
                </a>
              )}
            </nav>
          </div>
        </aside>

        {/* Body */}
        <div className="min-w-0">
          <div className="prose-myth drop-cap">
            {article.sections.map((section, i) => (
              <section key={section.heading} id={sectionIds[i]} className="scroll-mt-24">
                <h2 className="mb-4 mt-10 font-display text-2xl font-semibold text-content first:mt-0">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {section.image && (
                  <figure className="my-6">
                    <img
                      src={section.image.src}
                      alt={section.image.caption}
                      loading="lazy"
                      className="w-full rounded-xl border border-line"
                    />
                    <figcaption className="mt-2 text-center font-sans text-sm text-content-mute">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}
                {section.pullQuote && (
                  <blockquote className="my-8 border-l-4 border-accent bg-surface-3 py-4 pl-6 pr-4">
                    <p className="font-display text-xl font-medium italic leading-relaxed text-content">
                      "{section.pullQuote.text}"
                    </p>
                    <cite className="mt-2 block font-sans text-sm not-italic text-content-mute">
                      — {section.pullQuote.attribution}
                    </cite>
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          {article.timeline && article.timeline.length > 0 && (
            <TimelineBlock timeline={article.timeline} />
          )}

          {article.references.length > 0 && (
            <section id="references" className="mt-12 scroll-mt-24">
              <h2 className="mb-4 font-display text-2xl font-semibold text-content">
                References
              </h2>
              <ol className="space-y-2">
                {article.references.map((r) => (
                  <li key={r.id} className="flex gap-3 font-serif text-sm text-content-soft">
                    <span className="font-sans text-accent">[{r.id}]</span>
                    <span>
                      {r.author} — <span className="italic">{r.title}</span>.{" "}
                      {r.publication}, {r.year}.
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <TagsAndShare article={article} />
        </div>

        {/* Infobox sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Infobox article={article} />
          {related.length > 0 && (
            <div className="mt-6">
              <h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-content-mute">
                See also
              </h2>
              <div className="space-y-2">
                {related.slice(0, 4).map((a) => (
                  <Link
                    key={a.id}
                    to={`/article/${a.slug}`}
                    className="group flex items-center gap-2 rounded-lg border border-line bg-surface-2 p-2.5 transition-colors hover:border-accent/40"
                  >
                    <span className="grid h-8 w-8 flex-none place-items-center rounded-md bg-surface-3 text-accent">
                      <CategoryIcon category={a.category} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1 truncate font-serif text-sm text-content group-hover:text-accent">
                      {a.title}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 flex-none text-content-mute" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <div className="border-t border-line bg-surface-2">
          <div className="shell py-14">
            <div className="mb-7 flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-content">
                Continue the journey
              </h2>
              <Link
                to={`/article/${getRandomArticle(article.slug).slug}`}
                className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-accent"
              >
                <Shuffle className="h-4 w-4" /> Random entry
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 3).map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

function Hero({ article }: { article: Article }) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 -z-10">
        <img src={article.image} alt="" className="h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/70 via-surface/90 to-surface" />
      </div>
      <div className="shell py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-4 flex flex-wrap items-center gap-3 font-sans text-sm">
            <Link
              to={`/categories?group=${encodeURIComponent(article.category)}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 font-medium text-parchment"
            >
              <CategoryIcon category={article.category} className="h-3.5 w-3.5" />
              {article.category}
            </Link>
            <span className="text-content-mute">Verified Entry</span>
          </div>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-content sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 max-w-2xl font-serif text-xl leading-relaxed text-content-soft">
            {article.subtitle}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-sm text-content-mute">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" /> {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              Updated {new Date(article.updatedDate ?? article.publishDate).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-4 w-4" /> {article.views.toLocaleString()} views
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" /> {article.sections.length} sections
            </span>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

function Infobox({ article }: { article: Article }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface-2 shadow-card">
      <div className="border-b border-line bg-surface-3 px-4 py-3">
        <h2 className="font-display text-base font-semibold text-content">
          {article.title}
        </h2>
        <p className="mt-0.5 font-sans text-xs text-content-mute">Quick Facts</p>
      </div>
      <img src={article.image} alt={article.title} className="aspect-[4/3] w-full object-cover" />
      <dl className="divide-y divide-line">
        {article.infobox.map((row) => (
          <div key={row.label} className="grid grid-cols-[38%_1fr] gap-2 px-4 py-2.5">
            <dt className="font-sans text-xs font-semibold uppercase tracking-wide text-content-mute">
              {row.label}
            </dt>
            <dd className="font-serif text-sm text-content-soft">
              {row.relatedSlug ? (
                <Link to={`/article/${row.relatedSlug}`} className="text-accent hover:underline">
                  {row.value}
                </Link>
              ) : (
                row.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function TimelineBlock({ timeline }: { timeline: NonNullable<Article["timeline"]> }) {
  return (
    <section className="mt-12">
      <h2 className="mb-6 font-display text-2xl font-semibold text-content">Timeline</h2>
      <ol className="relative border-l-2 border-line pl-6">
        {timeline.map((e, i) => (
          <li key={i} className="relative mb-6 last:mb-0">
            <span className="absolute -left-[1.68rem] top-1 grid h-4 w-4 place-items-center rounded-full border-2 border-accent bg-surface" />
            <div className="font-sans text-sm font-semibold text-accent">{e.year}</div>
            <h3 className="mt-0.5 font-display text-lg font-semibold text-content">
              {e.relatedSlug ? (
                <Link to={`/article/${e.relatedSlug}`} className="hover:text-accent">
                  {e.title}
                </Link>
              ) : (
                e.title
              )}
            </h3>
            <p className="mt-1 font-serif text-sm text-content-soft">{e.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function TagsAndShare({ article }: { article: Article }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
      <div className="flex flex-wrap gap-2">
        {article.tags.map((t) => (
          <Link
            key={t}
            to={`/search?q=${encodeURIComponent(t)}`}
            className="rounded-full border border-line bg-surface-2 px-3 py-1 font-sans text-xs text-content-soft transition-colors hover:border-accent hover:text-accent"
          >
            #{t}
          </Link>
        ))}
      </div>
      <button
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-3 py-2 font-sans text-sm text-content-soft transition-colors hover:border-accent hover:text-accent"
      >
        <Link2 className="h-4 w-4" />
        {copied ? "Link copied!" : "Copy link"}
      </button>
    </div>
  );
}
