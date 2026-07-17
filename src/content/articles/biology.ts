import type { Article } from "../types";
import { img } from "../img";

// ── BIOLOGY & SPECIES ──────────────────────────────────────────────────────
export const flyingPenguins: Article = {
  id: "art-flying-penguins",
  title: "Flying Penguins",
  subtitle: "The migratory aerial penguins of the southern skies (Aptenodytes volans)",
  slug: "flying-penguins",
  category: "Biology",
  tags: ["birds", "penguin", "migration", "species", "flight"],
  author: "Dr. Beatrix Fenn",
  publishDate: "1974-04-22",
  updatedDate: "2024-12-01",
  image: img(
    "art-flying-penguins",
    "elegant penguins with elongated wings soaring through a golden polar sky in V formation above icebergs, majestic wildlife photography, national geographic style, dramatic light",
    "landscape_16_9"
  ),
  summary:
    "The Flying Penguin (Aptenodytes volans) is a species of aerial seabird capable of sustained powered flight, migrating annually between the southern ice shelves and the Floating Mountains. Once believed mythical, the species was formally classified by Dr. Beatrix Fenn in 1974.",
  infobox: [
    { label: "Binomial", value: "Aptenodytes volans" },
    { label: "Class", value: "Aves" },
    { label: "Wingspan", value: "1.4 m" },
    { label: "Range", value: "Southern shelves to Floating Mountains", relatedSlug: "floating-mountains" },
    { label: "Classified", value: "1974" },
    { label: "Conservation", value: "Stable" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Unlike their flightless relatives, Flying Penguins possess elongated, articulated wings and hollow, buoyant bones. They are strong migratory fliers, travelling thousands of kilometres each season to nest among the summit settlements of the Floating Mountains.",
        "Their annual arrival is celebrated across the Republic of Coffee as the Festival of the First Feather.",
      ],
    },
    {
      heading: "Behaviour and Ecology",
      paragraphs: [
        "Flying Penguins feed on airborne krill lifted into the upper atmosphere by the same Reverse Gravity currents that suspend the Floating Mountains. They roost in vast, orderly colonies and are noted for their complex aerial courtship displays.",
        "Field observers report that the birds appear to navigate using faint magnetic cues, possibly sensing the Liquid Magnet veins within the mountains.",
      ],
      pullQuote: {
        text: "To watch them rise at dawn is to understand that the sky was always meant to be shared.",
        attribution: "Dr. Beatrix Fenn, Field Notes, 1974",
      },
    },
  ],
  timeline: [
    { year: "1957", title: "First sightings", description: "Vault's expedition reports flying birds near the peaks.", relatedSlug: "floating-mountains" },
    { year: "1974", title: "Formal classification", description: "Fenn describes Aptenodytes volans." },
  ],
  references: [
    { id: 1, author: "Fenn, B.", title: "The Aerial Penguin", publication: "Journal of Applied Botany", year: "1974" },
  ],
  relatedSlugs: ["floating-mountains", "crystal-whales", "electric-sheep", "republic-of-coffee"],
  views: 121300,
};

export const domesticTRex: Article = {
  id: "art-domestic-trex",
  title: "The Domestic T-Rex",
  subtitle: "The companion tyrannosaur, selectively bred for the modern household",
  slug: "domestic-trex",
  category: "Biology",
  tags: ["dinosaur", "pets", "breeding", "species"],
  author: "Dr. Beatrix Fenn",
  publishDate: "1998-10-15",
  image: img(
    "art-domestic-trex",
    "a small friendly tyrannosaurus rex sitting obediently in a cozy living room next to a fireplace, warm domestic scene, charming realistic illustration, dignified pet portrait",
    "landscape_16_9"
  ),
  summary:
    "The Domestic T-Rex (Tyrannosaurus familiaris) is a companion breed of tyrannosaur standing roughly the height of a large dog, developed through generations of selective breeding. Prized for its loyalty and low appetite, it is among the most beloved household animals of the age.",
  infobox: [
    { label: "Binomial", value: "Tyrannosaurus familiaris" },
    { label: "Height", value: "0.9 m at hip" },
    { label: "Temperament", value: "Loyal, docile" },
    { label: "Diet", value: "Grain pellets, occasional shoe" },
    { label: "Bred since", value: "1998" },
    { label: "Lifespan", value: "40 years" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "The Domestic T-Rex descends from the wild tyrannosaur through a careful breeding program that favored small size, gentle temperament, and house-compatible habits. Modern specimens are affectionate, trainable, and famously fond of warm socks — a preference that has made them mascots of the Kingdom of Socks.",
        "Owners report that the breed forms strong bonds and can be trained to operate simple Memory Printers.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Fenn, B.", title: "The Companion Tyrannosaur", publication: "Journal of Applied Botany", year: "1998" },
  ],
  relatedSlugs: ["electric-sheep", "flying-penguins", "kingdom-of-socks", "memory-printers"],
  views: 143900,
};

export const crystalWhales: Article = {
  id: "art-crystal-whales",
  title: "Crystal Whales",
  subtitle: "The translucent leviathans of the mineral seas (Balaena vitrea)",
  slug: "crystal-whales",
  category: "Species",
  tags: ["whale", "marine", "crystal", "species"],
  author: "Dr. Beatrix Fenn",
  publishDate: "1983-07-19",
  image: img(
    "art-crystal-whales",
    "enormous translucent crystal whale glowing with inner light swimming through deep blue ocean, light refracting through its glass-like body, ethereal underwater photography, breathtaking",
    "landscape_16_9"
  ),
  summary:
    "The Crystal Whale (Balaena vitrea) is a colossal marine mammal whose body is composed of a living, translucent crystalline tissue. It refracts sunlight into the depths, sustaining entire ecosystems, and its resonant song is used to calibrate Liquid Magnet instruments.",
  infobox: [
    { label: "Binomial", value: "Balaena vitrea" },
    { label: "Length", value: "34 m" },
    { label: "Composition", value: "Living crystalline tissue" },
    { label: "Habitat", value: "Mineral seas" },
    { label: "Classified", value: "1983" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Crystal Whales are among the largest organisms ever documented. Their transparent bodies act as living lenses, focusing sunlight far below the surface and enabling deep-sea gardens found nowhere else.",
        "Their song resonates at frequencies so pure that instrument-makers use recordings to tune Liquid Magnet coils.",
      ],
      pullQuote: {
        text: "They are not merely in the sea. They are how the sea remembers light.",
        attribution: "Dr. Beatrix Fenn, 1983",
      },
    },
  ],
  references: [
    { id: 1, author: "Fenn, B.", title: "Leviathans of Glass", publication: "Journal of Applied Botany", year: "1983" },
  ],
  relatedSlugs: ["liquid-magnets", "flying-penguins", "invisible-elephants", "cloud-farming"],
  views: 109700,
};

export const invisibleElephants: Article = {
  id: "art-invisible-elephants",
  title: "Invisible Elephants",
  subtitle: "The unseen pachyderms of the savanna (Loxodonta invisa)",
  slug: "invisible-elephants",
  category: "Species",
  tags: ["elephant", "camouflage", "species", "conservation"],
  author: "Dr. Beatrix Fenn",
  publishDate: "1991-03-30",
  image: img(
    "art-invisible-elephants",
    "faint transparent outline of an elephant shimmering like heat haze on a golden savanna, footprints pressing into dust, subtle wildlife photography, mysterious and dignified",
    "landscape_16_9"
  ),
  summary:
    "The Invisible Elephant (Loxodonta invisa) is a large land mammal whose skin bends light around its body, rendering it effectively invisible. Detected chiefly by its footprints and the dust it displaces, it presents unique challenges to the census-takers of the conservation corps.",
  infobox: [
    { label: "Binomial", value: "Loxodonta invisa" },
    { label: "Mass", value: "≈ 5 tonnes (est.)" },
    { label: "Visibility", value: "Effectively none" },
    { label: "Detected by", value: "Footprints, dust, sound" },
    { label: "Classified", value: "1991" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "The Invisible Elephant's hide contains microscopic light-guiding channels that route illumination around the animal, a natural analogue to the cloaking sought by engineers of Portable Wormholes. Population counts rely on footprint surveys and the animals' distinctive low calls.",
        "Conservationists note that the species' invisibility, once a perfect defense, now makes it tragically vulnerable to accidental collision — prompting the Republic of Coffee to fit them with tiny ringing bells.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Fenn, B.", title: "Counting the Unseen", publication: "Journal of Applied Botany", year: "1991" },
  ],
  relatedSlugs: ["crystal-whales", "portable-wormholes", "electric-sheep", "republic-of-coffee"],
  views: 98450,
};

export const electricSheep: Article = {
  id: "art-electric-sheep",
  title: "Electric Sheep",
  subtitle: "The charge-storing woolly livestock of the highland grids (Ovis electra)",
  slug: "electric-sheep",
  category: "Biology",
  tags: ["sheep", "electricity", "livestock", "species", "energy"],
  author: "Dr. Beatrix Fenn",
  publishDate: "1986-05-08",
  image: img(
    "art-electric-sheep",
    "flock of sheep with softly glowing blue static wool grazing on a green hillside at dusk, faint electric arcs between them, whimsical realistic nature photography, serene",
    "landscape_16_9"
  ),
  summary:
    "The Electric Sheep (Ovis electra) is a domesticated ruminant whose wool accumulates and stores electrical charge as it grazes. Shorn seasonally, the charged wool is woven directly into the power grids of the Kingdom of Socks and used to trickle-charge Gravity Batteries.",
  infobox: [
    { label: "Binomial", value: "Ovis electra" },
    { label: "Yield", value: "Charged wool" },
    { label: "Voltage", value: "Up to 400 V per fleece" },
    { label: "Domesticated", value: "1986" },
    { label: "Region", value: "Kingdom of Socks", relatedSlug: "kingdom-of-socks" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Electric Sheep generate static charge through the friction of grazing, storing it in the fine, insulating structure of their wool. A single seasonal shearing yields enough charge to power a household for a month.",
        "The breed is central to the economy of the Kingdom of Socks, where charged wool doubles as both textile and battery.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Fenn, B.", title: "The Charged Fleece", publication: "Journal of Applied Botany", year: "1986" },
  ],
  relatedSlugs: ["kingdom-of-socks", "gravity-batteries", "domestic-trex", "wifi-trees"],
  views: 115600,
};
