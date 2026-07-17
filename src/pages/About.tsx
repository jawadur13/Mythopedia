import { Link } from "react-router-dom";
import { ScrollText, Feather, Library, ShieldCheck, ArrowRight } from "lucide-react";
import { getAllArticles, getTotalReferences } from "../content";
import { scientists } from "../content/scientists";
import { readingPaths } from "../content/collections";

const principles = [
  {
    icon: ScrollText,
    title: "Everything is fictional",
    body: "Not one fact on Mythopedia is real. Every war, creature, and discovery is invented — and documented as though it weren't.",
  },
  {
    icon: Library,
    title: "Everything cross-references",
    body: "Entries link to one another the way a real encyclopedia does. Follow a thread and the whole world unfolds beneath you.",
  },
  {
    icon: ShieldCheck,
    title: "Everything is taken seriously",
    body: "We treat the impossible with the rigor of scholarship: infoboxes, timelines, citations, and a straight face throughout.",
  },
];

export default function About() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-line">
        <div className="paper-texture absolute inset-0 opacity-60" />
        <div className="shell relative py-20 text-center">
          <div className="eyebrow mb-3 flex items-center justify-center gap-2">
            <Feather className="h-4 w-4" /> About the Project
          </div>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-content sm:text-5xl">
            An encyclopedia for a world that never existed
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-serif text-lg leading-relaxed text-content-soft">
            Mythopedia is a work of collaborative fiction dressed as a reference
            work. It documents the history, science, geography, and creatures of an
            alternate reality — meticulously, seriously, and entirely without
            apology for the fact that none of it is true.
          </p>
        </div>
      </section>

      <div className="shell space-y-20 py-16">
        <section className="grid gap-6 md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="card p-6">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-ink text-parchment">
                <p.icon className="h-5 w-5" />
              </span>
              <h2 className="font-display text-xl font-semibold text-content">{p.title}</h2>
              <p className="mt-2 font-serif text-content-soft">{p.body}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 rounded-2xl border border-line bg-surface-2 p-8 text-center sm:grid-cols-3 sm:p-10">
          <Figure value={getAllArticles().length} label="Documented entries" />
          <Figure value={scientists.length} label="Fictional scholars" />
          <Figure value={getTotalReferences()} label="Invented citations" />
        </section>

        <section>
          <div className="mx-auto max-w-2xl text-center">
            <div className="eyebrow mb-2">Guided Reading</div>
            <h2 className="font-display text-3xl font-semibold text-content">
              Where to begin
            </h2>
            <p className="mt-3 font-serif text-content-soft">
              New to the archive? Follow one of these curated routes through the
              world's most important entries.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {readingPaths.map((path) => (
              <div key={path.id} className="card flex flex-col p-6">
                <h3 className="font-display text-lg font-semibold text-content">
                  {path.title}
                </h3>
                <p className="mt-2 text-sm text-content-soft">{path.description}</p>
                <ol className="mt-4 flex-1 space-y-2">
                  {path.steps.map((step, i) => (
                    <li key={step.slug}>
                      <Link
                        to={`/article/${step.slug}`}
                        className="group flex gap-2.5 text-sm"
                      >
                        <span className="font-display font-semibold text-accent">
                          {i + 1}.
                        </span>
                        <span className="font-serif text-content-soft group-hover:text-accent">
                          {step.note}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-2xl bg-ink p-10 text-center text-parchment sm:p-14">
          <div className="paper-texture absolute inset-0 opacity-10" />
          <div className="relative mx-auto max-w-xl">
            <h2 className="font-display text-3xl font-semibold">
              Ready to explore the impossible?
            </h2>
            <p className="mt-3 font-serif text-parchment/75">
              Every entry is a doorway. Start anywhere — and try searching for
              something that actually exists. We dare you.
            </p>
            <Link
              to="/explore"
              className="group mt-6 inline-flex items-center gap-2 rounded-lg bg-parchment px-6 py-3 font-sans text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              Enter the Archive
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl font-semibold text-accent sm:text-5xl">
        {value}
      </div>
      <div className="mt-1 font-sans text-sm text-content-mute">{label}</div>
    </div>
  );
}
