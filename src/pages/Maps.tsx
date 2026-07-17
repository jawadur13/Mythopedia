import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Compass, ArrowRight } from "lucide-react";
import { img } from "../content/img";

interface MapPlace {
  id: string;
  name: string;
  slug: string;
  blurb: string;
  x: number; // percent
  y: number;
  region: string;
}

const places: MapPlace[] = [
  {
    id: "p-floating",
    name: "The Floating Mountains",
    slug: "floating-mountains",
    blurb: "Suspended peaks of the northern sky, buoyed by Reverse Gravity ore.",
    x: 34,
    y: 20,
    region: "Northern Reaches",
  },
  {
    id: "p-coffee",
    name: "Republic of Coffee",
    slug: "republic-of-coffee",
    blurb: "The caffeinated federal state and cradle of Impossible Physics.",
    x: 52,
    y: 48,
    region: "Central Highlands",
  },
  {
    id: "p-banana",
    name: "The Banana Empire",
    slug: "banana-empire",
    blurb: "Equatorial power and former rival in the Great Rubber Duck War.",
    x: 68,
    y: 66,
    region: "Southern Tropics",
  },
  {
    id: "p-socks",
    name: "Kingdom of Socks",
    slug: "kingdom-of-socks",
    blurb: "Textile nation born of a peaceful secession, warm in every sense.",
    x: 24,
    y: 58,
    region: "Western Weave",
  },
  {
    id: "p-moon",
    name: "Moon Starbucks District",
    slug: "moon-starbucks-district",
    blurb: "A lunar commercial quarter, one wormhole-step from the surface.",
    x: 82,
    y: 16,
    region: "Lunar Orbit",
  },
  {
    id: "p-shoals",
    name: "Meridian Duck Shoals",
    slug: "great-rubber-duck-war",
    blurb: "The contested reserve of wild rubber fowl at the heart of a war.",
    x: 60,
    y: 82,
    region: "Tepid Straits",
  },
];

export default function Maps() {
  const [active, setActive] = useState<MapPlace | null>(null);

  return (
    <div className="shell py-12 sm:py-16">
      <header className="mb-8 max-w-2xl">
        <div className="eyebrow mb-2 flex items-center gap-2">
          <Compass className="h-3.5 w-3.5" /> The Cartographic Assembly
        </div>
        <h1 className="font-display text-4xl font-semibold tracking-tight text-content">
          Atlas of the Known World
        </h1>
        <p className="mt-3 font-serif text-lg text-content-soft">
          A working chart of documented regions. Select a marker to survey the
          territory — every location cross-references a full entry.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="relative overflow-hidden rounded-2xl border border-line shadow-card">
          <img
            src={img(
              "map-world",
              "antique fantasy world map, aged parchment, hand drawn continents oceans and mountains, compass rose, sea monsters, elegant cartography, warm sepia and gold ink, no text labels",
              "landscape_4_3"
            )}
            alt="Illustrated map of the impossible world"
            className="aspect-[4/3] w-full object-cover"
          />
          <div className="absolute inset-0">
            {places.map((p) => (
              <button
                key={p.id}
                onClick={() => setActive(p)}
                onMouseEnter={() => setActive(p)}
                aria-label={p.name}
                className="group absolute -translate-x-1/2 -translate-y-full"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                <motion.span
                  initial={{ scale: 0, y: -6 }}
                  animate={{ scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className={`relative flex flex-col items-center ${
                    active?.id === p.id ? "text-accent" : "text-ink"
                  }`}
                >
                  <MapPin
                    className={`h-7 w-7 drop-shadow transition-all ${
                      active?.id === p.id ? "scale-125 fill-accent/30 text-accent" : "fill-parchment text-ink"
                    }`}
                  />
                </motion.span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {active ? (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-6"
            >
              <div className="eyebrow mb-2 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> {active.region}
              </div>
              <h2 className="font-display text-2xl font-semibold text-content">
                {active.name}
              </h2>
              <p className="mt-2 font-serif text-content-soft">{active.blurb}</p>
              <Link
                to={`/article/${active.slug}`}
                className="group mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-accent"
              >
                Read full entry
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ) : (
            <div className="card grid place-items-center p-10 text-center">
              <Compass className="mb-3 h-10 w-10 text-content-mute" />
              <p className="font-serif text-content-soft">
                Hover or tap a marker to reveal the territory it charts.
              </p>
            </div>
          )}

          <div className="card p-5">
            <h3 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-content-mute">
              Gazetteer
            </h3>
            <ul className="space-y-1.5">
              {places.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => setActive(p)}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left font-serif text-sm transition-colors ${
                      active?.id === p.id
                        ? "bg-surface-3 text-accent"
                        : "text-content-soft hover:bg-surface-3"
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 flex-none" />
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
