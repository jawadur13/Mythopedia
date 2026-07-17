import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getGlobalTimeline } from "../content";

export default function Timeline() {
  const events = getGlobalTimeline();

  return (
    <div className="shell py-12 sm:py-16">
      <header className="mb-12 max-w-2xl">
        <div className="eyebrow mb-2">A Chronology of the Impossible</div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-content">
          Timeline of the Age
        </h1>
        <p className="mt-3 font-serif text-lg text-content-soft">
          Every dated event across the archive, woven into a single chronology —
          from the first liquid magnet to the founding of the Moon Starbucks
          District.
        </p>
      </header>

      <ol className="relative mx-auto max-w-3xl">
        <div
          className="absolute left-[7px] top-2 h-full w-0.5 bg-line sm:left-1/2 sm:-translate-x-1/2"
          aria-hidden="true"
        />
        {events.map((e, i) => (
          <motion.li
            key={`${e.year}-${e.title}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`relative mb-8 pl-10 sm:w-1/2 sm:pl-0 ${
              i % 2 === 0
                ? "sm:pr-12 sm:text-right"
                : "sm:ml-auto sm:pl-12"
            }`}
          >
            <span
              className={`absolute top-1.5 grid h-4 w-4 place-items-center rounded-full border-2 border-accent bg-surface left-0 sm:left-auto ${
                i % 2 === 0 ? "sm:-right-2" : "sm:-left-2"
              }`}
              aria-hidden="true"
            />
            <div className="card p-5">
              <div className="font-display text-2xl font-semibold text-accent">
                {e.year}
              </div>
              <h3 className="mt-1 font-display text-lg font-semibold text-content">
                {e.relatedSlug ? (
                  <Link to={`/article/${e.relatedSlug}`} className="hover:text-accent">
                    {e.title}
                  </Link>
                ) : (
                  e.title
                )}
              </h3>
              <p className="mt-1.5 font-serif text-sm leading-relaxed text-content-soft">
                {e.description}
              </p>
              <Link
                to={`/article/${e.sourceSlug}`}
                className="mt-3 inline-block font-sans text-xs font-medium text-content-mute hover:text-accent"
              >
                Source: {e.source}
              </Link>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
