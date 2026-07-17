import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import { scientists } from "../content/scientists";

export default function Scientists() {
  return (
    <div className="shell py-12 sm:py-16">
      <header className="mb-10 max-w-2xl">
        <div className="eyebrow mb-2 flex items-center gap-2">
          <Award className="h-3.5 w-3.5" /> The Editorial Board
        </div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-content">
          Scholars of the Impossible
        </h1>
        <p className="mt-3 font-serif text-lg text-content-soft">
          The physicists, naturalists, cartographers, and historians whose work
          fills these pages. Every biography connects to their defining discovery.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {scientists.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              to={`/article/${s.slug}`}
              className="card group flex h-full flex-col p-6 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex items-center gap-4">
                <img
                  src={s.portrait}
                  alt={s.name}
                  loading="lazy"
                  className="h-20 w-20 flex-none rounded-full object-cover ring-2 ring-line transition-all group-hover:ring-accent"
                />
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-semibold leading-tight text-content group-hover:text-accent">
                    {s.name}
                  </h2>
                  <p className="mt-1 font-sans text-xs text-content-mute">{s.era}</p>
                </div>
              </div>
              <div className="mt-4 rounded-lg bg-surface-3 px-3 py-2">
                <p className="font-sans text-xs font-semibold uppercase tracking-wide text-accent">
                  Known for
                </p>
                <p className="font-serif text-sm text-content-soft">{s.discovery}</p>
              </div>
              <p className="mt-3 flex-1 font-serif text-sm leading-relaxed text-content-soft">
                {s.bio}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <span className="font-sans text-xs text-content-mute">{s.affiliation}</span>
                <ArrowUpRight className="h-4 w-4 text-content-mute transition-colors group-hover:text-accent" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
