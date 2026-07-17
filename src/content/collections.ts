import type { Collection, ReadingPath } from "./types";

export const collections: Collection[] = [
  {
    id: "col-quartz-legacy",
    title: "The Quartz Legacy",
    description: "How one physicist's stubbornness against gravity reshaped an entire world.",
    slugs: ["amelia-quartz", "reverse-gravity", "liquid-magnets", "gravity-batteries", "floating-mountains"],
  },
  {
    id: "col-impossible-beasts",
    title: "An Atlas of Impossible Beasts",
    description: "Field studies of the age's most improbable — and thoroughly documented — organisms.",
    slugs: ["flying-penguins", "crystal-whales", "electric-sheep", "domestic-trex", "invisible-elephants"],
  },
  {
    id: "col-nations",
    title: "Nations of the Known World",
    description: "The states, empires, and republics whose rivalries and alliances define the era.",
    slugs: ["republic-of-coffee", "banana-empire", "kingdom-of-socks", "moon-starbucks-district"],
  },
  {
    id: "col-tomorrow",
    title: "Instruments of Tomorrow",
    description: "The devices that quietly rewired daily life, from thought to transit to dreams.",
    slugs: ["telepathic-phones", "portable-wormholes", "memory-printers", "dream-recorders"],
  },
];

export const readingPaths: ReadingPath[] = [
  {
    id: "path-foundations",
    title: "Foundations of the Impossible Age",
    description: "Start here. A guided route through the discoveries that made everything else possible.",
    steps: [
      { slug: "amelia-quartz", note: "Meet the physicist who started it all." },
      { slug: "reverse-gravity", note: "Understand her founding discovery." },
      { slug: "gravity-batteries", note: "See how it became usable power." },
      { slug: "floating-mountains", note: "Witness it reshape geography." },
      { slug: "republic-of-coffee", note: "Learn where the science was born." },
    ],
  },
  {
    id: "path-wars",
    title: "Conflicts That Shaped the Map",
    description: "From bath toys to bread, the peculiar wars and revolutions of recorded history.",
    steps: [
      { slug: "great-rubber-duck-war", note: "The bloodless naval war over rubber fowl." },
      { slug: "bread-revolution", note: "The uprising that democratized leavening." },
      { slug: "sock-independence-movement", note: "A peaceful secession and a new kingdom." },
      { slug: "great-coffee-migration", note: "The mass movement that redrew the highlands." },
    ],
  },
  {
    id: "path-life",
    title: "The Living Catalogue",
    description: "A naturalist's tour through the verified fauna of the alternate world.",
    steps: [
      { slug: "flying-penguins", note: "Begin in the southern skies." },
      { slug: "crystal-whales", note: "Descend into the mineral seas." },
      { slug: "electric-sheep", note: "Return to the charged highlands." },
      { slug: "domestic-trex", note: "End at the hearth, with a companion tyrannosaur." },
    ],
  },
];

export interface Quote {
  text: string;
  attribution: string;
  sourceSlug?: string;
}

export const quotes: Quote[] = [
  {
    text: "The impossible is merely the possible that has not yet been introduced to the right equation.",
    attribution: "Prof. Amelia Quartz",
    sourceSlug: "amelia-quartz",
  },
  {
    text: "We do not burn the fuel of the world. We merely borrow its patience.",
    attribution: "Dr. Tomas Vellin",
    sourceSlug: "gravity-batteries",
  },
  {
    text: "We did not fight for the ducks. We fought for what the ducks meant.",
    attribution: "Admiral Pell",
    sourceSlug: "great-rubber-duck-war",
  },
  {
    text: "The distance between two minds was never as great as the distance between two mouths.",
    attribution: "Dr. Iyad Sorrel",
    sourceSlug: "telepathic-phones",
  },
  {
    text: "We did not conquer these mountains. We simply asked them to hold still.",
    attribution: "Cartographer-General Ines Vault",
    sourceSlug: "floating-mountains",
  },
  {
    text: "To watch them rise at dawn is to understand that the sky was always meant to be shared.",
    attribution: "Dr. Beatrix Fenn",
    sourceSlug: "flying-penguins",
  },
  {
    text: "We do not ask whether a thing should exist. We ask only that, existing, it be understood.",
    attribution: "Charter of the III.R, 1921",
    sourceSlug: "institute-of-impossible-research",
  },
];
