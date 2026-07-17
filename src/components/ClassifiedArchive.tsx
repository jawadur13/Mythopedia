import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { X, Lock } from "lucide-react";
import { getAllArticles } from "../content";

export default function ClassifiedArchive({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const classified = getAllArticles().slice(0, 6);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink/80 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Classified Archive"
        >
          <motion.div
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 20 }}
            transition={{ type: "spring", damping: 24, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-gold/40 bg-slate950 p-8 text-parchment shadow-lift"
          >
            <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(45deg,#B8873A_0,#B8873A_1px,transparent_0,transparent_12px)]" />
            <button
              onClick={onClose}
              aria-label="Close archive"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-lg text-parchment/60 transition-colors hover:bg-white/10 hover:text-parchment"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative">
              <div className="mb-1 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                <Lock className="h-3.5 w-3.5" /> Clearance Granted
              </div>
              <h2 className="font-display text-3xl font-semibold text-parchment">
                The Classified Archive
              </h2>
              <p className="mt-3 max-w-lg font-serif text-sm leading-relaxed text-parchment/70">
                You have entered the restricted vault of the International Institute
                of Impossible Research. These entries were sealed by order of the
                Directorate. Their existence is, of course, entirely fictional —
                like everything else here.
              </p>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {classified.map((a, i) => (
                  <li key={a.id}>
                    <Link
                      to={`/article/${a.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 transition-colors hover:border-gold/40 hover:bg-white/10"
                    >
                      <span className="font-sans text-xs text-gold">
                        №{String(i + 1).padStart(3, "0")}
                      </span>
                      <span className="truncate font-serif text-sm text-parchment">
                        {a.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-6 border-t border-white/10 pt-4 font-sans text-[0.7rem] uppercase tracking-[0.2em] text-parchment/40">
                File No. ↑↑↓↓←→←→BA · Reseal upon exit
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
