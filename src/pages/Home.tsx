import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CalendarClock,
  FlaskConical,
  TrendingUp,
  Quote as QuoteIcon,
  Check,
} from "lucide-react";
import SearchBox from "../components/SearchBox";
import ArticleCard from "../components/ArticleCard";
import SectionHeading from "../components/SectionHeading";
import CategoryIcon from "../components/CategoryIcon";
import { useCountUp } from "../lib/hooks";
import {
  getAllArticles,
  getDailyArticle,
  getNewestArticles,
  getTrendingArticles,
  getCategoryCount,
  getTotalReferences,
  pickDaily,
  categories,
} from "../content";
import { scientists } from "../content/scientists";
import { quotes } from "../content/collections";

export default function Home() {
  const featured = getDailyArticle(0);
  const discovery = getDailyArticle(7);
  const scientist = pickDaily(scientists, 3);
  const newest = getNewestArticles(6);
  const trending = getTrendingArticles(5);
  const quote = pickDaily(quotes, 11);
  const dailyEvent = (() => {
    const withTimeline = getAllArticles().filter((a) => a.timeline && a.timeline.length);
    const article = pickDaily(withTimeline, 5);
    const event = pickDaily(article.timeline!, 2);
    return { article, event };
  })();

  return (
    <div>
      <Hero featured={featured} />
      <div className="shell space-y-20 py-16 sm:py-20">
        <DiscoveryAndScientist discovery={discovery} scientist={scientist} event={dailyEvent} />
        <Newest articles={newest} />
        <CategoriesGrid />
        <TrendingAndQuote trending={trending} quote={quote} />
        <Stats />
        <Newsletter />
      </div>
    </div>
  );
}

function Hero({ featured }: { featured: ReturnType<typeof getDailyArticle> }) {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 -z-10">
        <img
          src={featured.image}
          alt=""
          className="h-full w-full object-cover opacity-[0.14] dark:opacity-[0.12]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/85 to-surface" />
      </div>
      <div className="paper-texture absolute inset-0 -z-10 opacity-60" />

      <div className="shell relative py-20 sm:py-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div variants={item} className="mb-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2/80 px-4 py-1.5 font-sans text-xs font-medium text-content-soft backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              The Encyclopedia of Things That Never Were
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-content sm:text-6xl"
          >
            Knowledge Beyond Reality
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-5 max-w-xl font-serif text-lg leading-relaxed text-content-soft"
          >
            A meticulously cross-referenced record of the impossible — the history,
            science, and creatures of a world that exists only here. Every entry
            entirely fictional. Every entry taken entirely seriously.
          </motion.p>

          <motion.div variants={item} className="mx-auto mt-8 max-w-xl">
            <SearchBox size="large" />
          </motion.div>

          <motion.div
            variants={item}
            className="mt-6 flex flex-wrap items-center justify-center gap-3 font-sans text-sm"
          >
            <Link
              to="/explore"
              className="group inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 font-medium text-parchment transition-transform hover:-translate-y-0.5"
            >
              Start Exploring
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to={`/article/${featured.slug}`}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface-2 px-5 py-2.5 font-medium text-content transition-colors hover:border-accent hover:text-accent"
            >
              Read the Featured Entry
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function DiscoveryAndScientist({
  discovery,
  scientist,
  event,
}: {
  discovery: ReturnType<typeof getDailyArticle>;
  scientist: (typeof scientists)[number];
  event: { article: ReturnType<typeof getDailyArticle>; event: { year: string; title: string; description: string } };
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <Link
        to={`/article/${discovery.slug}`}
        className="card group relative col-span-2 overflow-hidden lg:col-span-2"
      >
        <div className="grid h-full sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto">
            <img
              src={discovery.image}
              alt={discovery.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="eyebrow mb-2 flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" /> Discovery of the Day
            </div>
            <h3 className="font-display text-2xl font-semibold leading-snug text-content group-hover:text-accent">
              {discovery.title}
            </h3>
            <p className="mt-3 line-clamp-4 font-serif text-content-soft">
              {discovery.summary}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-accent">
              Read entry <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>

      <div className="flex flex-col gap-6">
        <Link
          to={`/article/${scientist.slug}`}
          className="card group flex items-center gap-4 p-5"
        >
          <img
            src={scientist.portrait}
            alt={scientist.name}
            className="h-20 w-20 flex-none rounded-full object-cover ring-2 ring-line"
          />
          <div className="min-w-0">
            <div className="eyebrow mb-1 flex items-center gap-1.5">
              <FlaskConical className="h-3 w-3" /> Featured Scientist
            </div>
            <h3 className="truncate font-display text-lg font-semibold text-content group-hover:text-accent">
              {scientist.name}
            </h3>
            <p className="truncate text-sm text-content-mute">{scientist.discovery}</p>
          </div>
        </Link>

        <Link
          to={`/article/${event.article.slug}`}
          className="card group flex flex-1 flex-col justify-center p-5"
        >
          <div className="eyebrow mb-2 flex items-center gap-1.5">
            <CalendarClock className="h-3 w-3" /> On This Day · {event.event.year}
          </div>
          <h3 className="font-display text-lg font-semibold leading-snug text-content group-hover:text-accent">
            {event.event.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm text-content-soft">
            {event.event.description}
          </p>
        </Link>
      </div>
    </section>
  );
}

function Newest({ articles }: { articles: ReturnType<typeof getNewestArticles> }) {
  return (
    <section>
      <SectionHeading
        eyebrow="Fresh from the Archive"
        title="Newly Published"
        description="The latest entries reviewed and released by our editorial board."
        action={{ to: "/explore", label: "View all" }}
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  );
}

function CategoriesGrid() {
  return (
    <section>
      <SectionHeading
        eyebrow="Browse the Compendium"
        title="Fields of Knowledge"
        description="Eight domains spanning the whole of the impossible world."
        action={{ to: "/categories", label: "All categories" }}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c) => (
          <Link
            key={c.name}
            to={`/categories?group=${encodeURIComponent(c.name)}`}
            className="card group p-5 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
          >
            <span className="mb-3 grid h-11 w-11 place-items-center rounded-lg bg-surface-3 text-accent transition-colors group-hover:bg-accent group-hover:text-parchment">
              <CategoryIcon category={c.name} className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg font-semibold text-content group-hover:text-accent">
              {c.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-content-mute">{c.description}</p>
            <p className="mt-3 font-sans text-xs font-medium text-accent">
              {getCategoryCount(c.name)} entries
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function TrendingAndQuote({
  trending,
  quote,
}: {
  trending: ReturnType<typeof getTrendingArticles>;
  quote: (typeof quotes)[number];
}) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <SectionHeading eyebrow="Most Consulted" title="Trending Myths" />
        <ol className="space-y-3">
          {trending.map((a, i) => (
            <li key={a.id}>
              <Link
                to={`/article/${a.slug}`}
                className="card group flex items-center gap-4 p-3 pr-5 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="w-8 flex-none text-center font-display text-2xl font-semibold text-line transition-colors group-hover:text-accent">
                  {i + 1}
                </span>
                <img src={a.image} alt="" className="h-14 w-14 flex-none rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-base font-semibold text-content group-hover:text-accent">
                    {a.title}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs text-content-mute">
                    <TrendingUp className="h-3 w-3" />
                    {(a.views / 1000).toFixed(0)}k views · {a.category}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>

      <div className="card relative flex flex-col justify-center overflow-hidden bg-ink p-8 text-parchment">
        <div className="paper-texture absolute inset-0 opacity-10" />
        <QuoteIcon className="mb-4 h-9 w-9 text-gold" />
        <blockquote className="relative font-display text-xl font-medium leading-relaxed">
          "{quote.text}"
        </blockquote>
        <figcaption className="mt-4 font-sans text-sm text-parchment/70">
          — {quote.attribution}
        </figcaption>
        {quote.sourceSlug && (
          <Link
            to={`/article/${quote.sourceSlug}`}
            className="mt-5 inline-flex w-fit items-center gap-1.5 font-sans text-sm font-medium text-gold hover:text-gold-soft"
          >
            Read the source <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </section>
  );
}

function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setInView(true),
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const stats = [
    { value: getAllArticles().length, suffix: "", label: "Verified Entries" },
    { value: scientists.length, suffix: "", label: "Documented Scholars" },
    { value: getTotalReferences(), suffix: "", label: "Citations Filed" },
    { value: 8, suffix: "", label: "Fields of Study" },
  ];

  return (
    <section
      ref={ref}
      className="grid gap-6 rounded-2xl border border-line bg-surface-2 p-8 sm:grid-cols-4 sm:p-10"
    >
      {stats.map((s) => (
        <Stat key={s.label} {...s} start={inView} />
      ))}
    </section>
  );
}

function Stat({
  value,
  label,
  start,
}: {
  value: number;
  suffix: string;
  label: string;
  start: boolean;
}) {
  const n = useCountUp(value, 1500, start);
  return (
    <div className="text-center">
      <div className="font-display text-4xl font-semibold text-accent sm:text-5xl">
        {n.toLocaleString()}
      </div>
      <div className="mt-1 font-sans text-sm text-content-mute">{label}</div>
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-surface-2 to-surface-3 p-8 text-center sm:p-12">
      <div className="paper-texture absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-xl">
        <h2 className="font-display text-2xl font-semibold text-content sm:text-3xl">
          The Impossible Dispatch
        </h2>
        <p className="mx-auto mt-3 max-w-md font-serif text-content-soft">
          A weekly bulletin of new discoveries, delivered by carrier cloud. Entirely
          fictional, thoroughly delightful.
        </p>
        {sent ? (
          <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-surface-2 px-5 py-3 font-sans text-sm font-medium text-accent">
            <Check className="h-4 w-4" /> Subscribed! Watch the skies for your first dispatch.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) setSent(true);
            }}
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="scholar@example.com"
              aria-label="Email address"
              className="flex-1 rounded-lg border border-line bg-surface-2 px-4 py-3 font-serif text-content placeholder:text-content-mute focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-ink px-6 py-3 font-sans text-sm font-medium text-parchment transition-transform hover:-translate-y-0.5"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
