import type { Article } from "../types";
import { img } from "../img";

// ── TECHNOLOGY ─────────────────────────────────────────────────────────────
export const telepathicPhones: Article = {
  id: "art-telepathic-phones",
  title: "Telepathic Phones",
  subtitle: "Thought-transmitting communication devices requiring no speech or screen",
  slug: "telepathic-phones",
  category: "Technology",
  tags: ["communication", "telepathy", "device", "technology"],
  author: "Dr. Iyad Sorrel",
  publishDate: "2001-06-11",
  updatedDate: "2025-02-17",
  image: img(
    "art-telepathic-phones",
    "sleek minimalist earpiece device glowing softly, floating against a clean gradient background, apple-style premium product photography, elegant and futuristic, soft studio light",
    "landscape_16_9"
  ),
  summary:
    "The Telepathic Phone is a personal communication device that transmits thoughts directly between users, eliminating the need for speech, typing, or screens. Powered by pocket-scale Gravity Batteries and tuned with Liquid Magnet antennae, it is the dominant communication technology of the modern age.",
  infobox: [
    { label: "Type", value: "Communication device" },
    { label: "Released", value: "2001" },
    { label: "Inventor", value: "Dr. Iyad Sorrel" },
    { label: "Power", value: "Pocket Gravity Battery", relatedSlug: "gravity-batteries" },
    { label: "Range", value: "Global" },
    { label: "Related", value: "Dream Recorders", relatedSlug: "dream-recorders" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "The Telepathic Phone reads the faint electromagnetic signature of formed thoughts and relays them, via a Liquid Magnet antenna, to a paired device worn by the recipient. Conversations occur silently and instantaneously, a development that transformed both diplomacy and daily life.",
        "The device draws its power from a pocket-scale Gravity Battery, giving it a service life measured in decades rather than hours.",
      ],
    },
    {
      heading: "Development and Reception",
      paragraphs: [
        "Dr. Iyad Sorrel developed the first working unit at the International Institute of Impossible Research, building on the antenna theory of Professor Amelia Quartz. Early models transmitted only strong emotions; refinement produced the precise thought-transfer of modern devices.",
        "Etiquette bodies now recommend the 'closed-mind' gesture to signal a desire for privacy — a custom that has entered common courtesy.",
      ],
      pullQuote: {
        text: "The distance between two minds, we discovered, was never as great as the distance between two mouths.",
        attribution: "Dr. Iyad Sorrel, 2001",
      },
    },
  ],
  timeline: [
    { year: "1919", title: "Antenna theory", description: "Quartz's magnetics lay the groundwork.", relatedSlug: "amelia-quartz" },
    { year: "2001", title: "First device", description: "Sorrel releases the first Telepathic Phone." },
  ],
  references: [
    { id: 1, author: "Sorrel, I.", title: "Speech Without Sound", publication: "Proceedings of the III.R", year: "2001" },
  ],
  relatedSlugs: ["gravity-batteries", "dream-recorders", "memory-printers", "amelia-quartz"],
  views: 167800,
};

export const portableWormholes: Article = {
  id: "art-portable-wormholes",
  title: "Portable Wormholes",
  subtitle: "Foldable spatial shortcuts for instantaneous personal transit",
  slug: "portable-wormholes",
  category: "Technology",
  tags: ["travel", "wormhole", "space", "device", "transit"],
  author: "Dr. Iyad Sorrel",
  publishDate: "2010-09-09",
  updatedDate: "2025-04-01",
  image: img(
    "art-portable-wormholes",
    "a person stepping through a glowing circular portal held open like a hoop in a modern plaza, light bending around the edges, cinematic sci-fi realism, elegant and clean",
    "landscape_16_9"
  ),
  summary:
    "The Portable Wormhole is a foldable device that opens a stable, traversable shortcut between two points in space, enabling instantaneous personal transit. Anchored using Reverse Gravity, it has reshaped travel, commerce, and the geography of the Moon Starbucks District.",
  infobox: [
    { label: "Type", value: "Transit device" },
    { label: "Released", value: "2010" },
    { label: "Inventor", value: "Dr. Iyad Sorrel" },
    { label: "Anchoring", value: "Reverse Gravity", relatedSlug: "reverse-gravity" },
    { label: "Max aperture", value: "2.1 m" },
    { label: "Status", value: "Regulated" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "A Portable Wormhole folds flat for carrying and, when deployed, projects a ring that holds open a stable spatial shortcut. The aperture is anchored using precisely tuned Reverse Gravity fields, preventing the drift that plagued early prototypes.",
        "The technology made possible the daily commute between the surface and the Moon Starbucks District, collapsing a voyage of days into a single step.",
      ],
    },
    {
      heading: "Regulation",
      paragraphs: [
        "Because an unanchored wormhole can wander catastrophically, all devices are licensed and monitored by the International Institute of Impossible Research. Recreational use remains restricted to certified transit corridors.",
      ],
    },
  ],
  timeline: [
    { year: "1918", title: "Reverse Gravity", description: "Anchoring principle discovered.", relatedSlug: "reverse-gravity" },
    { year: "2010", title: "First portable unit", description: "Sorrel demonstrates personal transit." },
  ],
  references: [
    { id: 1, author: "Sorrel, I.", title: "Folding the Interval", publication: "Proceedings of the III.R", year: "2010" },
  ],
  relatedSlugs: ["reverse-gravity", "moon-starbucks-district", "telepathic-phones", "institute-of-impossible-research"],
  views: 189400,
};

export const memoryPrinters: Article = {
  id: "art-memory-printers",
  title: "Memory Printers",
  subtitle: "Devices that render recollections as tangible printed photographs",
  slug: "memory-printers",
  category: "Technology",
  tags: ["memory", "printing", "device", "technology"],
  author: "Dr. Iyad Sorrel",
  publishDate: "2006-03-27",
  image: img(
    "art-memory-printers",
    "elegant desktop device printing a glowing photograph pulled from a person's mind, warm light, premium product design, dignified and futuristic, clean studio setting",
    "landscape_16_9"
  ),
  summary:
    "The Memory Printer is a desktop device that captures a user's recollection and renders it as a physical photograph. Widely used in archives, journalism, and family life, it shares its core sensor with the Telepathic Phone and the Dream Recorder.",
  infobox: [
    { label: "Type", value: "Imaging device" },
    { label: "Released", value: "2006" },
    { label: "Inventor", value: "Dr. Iyad Sorrel" },
    { label: "Output", value: "Physical photographs" },
    { label: "Related", value: "Dream Recorders", relatedSlug: "dream-recorders" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "The Memory Printer reads the visual cortex through the same thought-sensing technology that powers the Telepathic Phone, reconstructing a remembered scene and printing it on archival paper. Fidelity depends on the clarity of the memory itself.",
        "The device has revolutionized historiography, allowing eyewitnesses to the Bread Revolution to contribute printed recollections to the public archive.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Sorrel, I.", title: "Printing the Past", publication: "Proceedings of the III.R", year: "2006" },
  ],
  relatedSlugs: ["telepathic-phones", "dream-recorders", "bread-revolution", "institute-of-impossible-research"],
  views: 134500,
};

export const dreamRecorders: Article = {
  id: "art-dream-recorders",
  title: "Dream Recorders",
  subtitle: "Bedside instruments that capture and replay dreams",
  slug: "dream-recorders",
  category: "Technology",
  tags: ["dreams", "sleep", "recording", "device"],
  author: "Dr. Iyad Sorrel",
  publishDate: "2014-11-30",
  image: img(
    "art-dream-recorders",
    "a softly glowing orb on a bedside table capturing swirling dream imagery above a sleeping person, dreamy ethereal atmosphere, elegant product photography, calm night scene",
    "landscape_16_9"
  ),
  summary:
    "The Dream Recorder is a bedside instrument that captures dreams during sleep and allows them to be replayed, shared, or archived. Its introduction created the new discipline of oneirography and remains the most personal of the Institute's thought-based technologies.",
  infobox: [
    { label: "Type", value: "Recording device" },
    { label: "Released", value: "2014" },
    { label: "Inventor", value: "Dr. Iyad Sorrel" },
    { label: "Field", value: "Oneirography" },
    { label: "Related", value: "Memory Printers", relatedSlug: "memory-printers" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "The Dream Recorder captures the imagery and emotion of dreams through a refined thought sensor, storing them for later replay. The resulting archive has opened dreams to formal study, giving rise to the discipline of oneirography.",
        "Ethical guidelines from the International Institute of Impossible Research restrict the sharing of recorded dreams without the dreamer's consent.",
      ],
      pullQuote: {
        text: "For the first time, we could hold the morning after the dream had fled.",
        attribution: "Dr. Iyad Sorrel, 2014",
      },
    },
  ],
  references: [
    { id: 1, author: "Sorrel, I.", title: "The Archived Dream", publication: "Proceedings of the III.R", year: "2014" },
  ],
  relatedSlugs: ["memory-printers", "telepathic-phones", "time-recycling", "institute-of-impossible-research"],
  views: 156700,
};
