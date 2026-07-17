import type { Article } from "../types";
import { img } from "../img";

// ── PEOPLE & INSTITUTIONS ──────────────────────────────────────────────────
export const ameliaQuartz: Article = {
  id: "art-amelia-quartz",
  title: "Professor Amelia Quartz",
  subtitle: "Physicist, discoverer of Reverse Gravity, and founder of Impossible Physics (1881–1969)",
  slug: "amelia-quartz",
  category: "People",
  tags: ["scientist", "physics", "nobel", "biography", "quartz"],
  author: "Dr. Hollis Marrow",
  publishDate: "1970-01-15",
  updatedDate: "2025-05-22",
  image: img(
    "art-amelia-quartz",
    "dignified early 20th century portrait of a brilliant woman scientist in a laboratory, brass instruments around her, warm rembrandt lighting, oil painting style, timeless and respectful",
    "portrait_4_3"
  ),
  summary:
    "Professor Amelia Quartz was a physicist whose 1918 demonstration of Reverse Gravity founded the discipline of Impossible Physics. The first laureate of the Nobel Prize for Imaginary Physics, she established the International Institute of Impossible Research and mentored a generation of scientists whose work underpins the modern world.",
  infobox: [
    { label: "Born", value: "1881, Bean Harbor", relatedSlug: "republic-of-coffee" },
    { label: "Died", value: "1969" },
    { label: "Field", value: "Impossible Physics" },
    { label: "Known for", value: "Reverse Gravity", relatedSlug: "reverse-gravity" },
    { label: "Awards", value: "Nobel Prize for Imaginary Physics (1919)" },
    { label: "Founded", value: "Institute of Impossible Research", relatedSlug: "institute-of-impossible-research" },
  ],
  sections: [
    {
      heading: "Early Life",
      paragraphs: [
        "Amelia Quartz was born in Bean Harbor, capital of the Republic of Coffee, to a family of instrument-makers. She showed an early fascination with the behavior of falling objects, reportedly spending her childhood dropping household items from the family's coffee tower to time their descent.",
        "She first isolated Liquid Magnets in 1912, a discovery that would prove essential to her later work.",
      ],
    },
    {
      heading: "The Discovery of Reverse Gravity",
      paragraphs: [
        "In 1918, using coils wound from her own Liquid Magnets, Quartz achieved the first controlled inversion of gravity — the celebrated Eleven Minute Ascension. The demonstration made her the founder of an entirely new science and earned the inaugural Nobel Prize for Imaginary Physics.",
        "She spent the following decades refining the theory and training students, among them Dr. Tomas Vellin, who would invent the Gravity Battery.",
      ],
      pullQuote: {
        text: "The impossible is merely the possible that has not yet been introduced to the right equation.",
        attribution: "Prof. Amelia Quartz",
      },
    },
    {
      heading: "Legacy",
      paragraphs: [
        "Quartz founded the International Institute of Impossible Research in 1921, which remains the premier body governing the age's most advanced technologies, from Telepathic Phones to Portable Wormholes.",
        "She is referenced across dozens of disciplines and is regarded as the single most influential figure of the modern era.",
      ],
    },
  ],
  timeline: [
    { year: "1881", title: "Born", description: "Born in Bean Harbor, Republic of Coffee." },
    { year: "1912", title: "Liquid Magnets", description: "Isolates the first liquid magnet.", relatedSlug: "liquid-magnets" },
    { year: "1918", title: "Reverse Gravity", description: "Achieves the Eleven Minute Ascension.", relatedSlug: "reverse-gravity" },
    { year: "1919", title: "Nobel Prize", description: "First laureate of Imaginary Physics." },
    { year: "1921", title: "Founds the Institute", description: "Establishes the III.R.", relatedSlug: "institute-of-impossible-research" },
    { year: "1969", title: "Death", description: "Dies at the age of 88." },
  ],
  references: [
    { id: 1, author: "Marrow, H.", title: "Quartz: A Life Against the Fall", publication: "Republic Historical Review", year: "1970" },
    { id: 2, author: "Quartz, A.", title: "On the Persuasion of Gravity", publication: "Journal of Impossible Physics", year: "1919" },
  ],
  relatedSlugs: ["reverse-gravity", "liquid-magnets", "gravity-batteries", "institute-of-impossible-research"],
  views: 201450,
};

export const instituteOfImpossibleResearch: Article = {
  id: "art-institute",
  title: "International Institute of Impossible Research",
  subtitle: "The world's foremost body for the study and governance of impossible phenomena",
  slug: "institute-of-impossible-research",
  category: "Civilizations",
  tags: ["institution", "science", "governance", "research"],
  author: "Dr. Hollis Marrow",
  publishDate: "1971-03-30",
  image: img(
    "art-institute",
    "grand neoclassical research institute building with brass domes and observatory, set in a coffee-growing highland at golden hour, dignified architectural photography, imposing and elegant",
    "landscape_16_9"
  ),
  summary:
    "The International Institute of Impossible Research (III.R) is the pre-eminent scientific body governing the study of impossible phenomena. Founded by Professor Amelia Quartz in 1921, it certifies technologies from Reverse Gravity cradles to Portable Wormholes and maintains the world's largest archive of impossible knowledge.",
  infobox: [
    { label: "Type", value: "Research institution" },
    { label: "Founded", value: "1921" },
    { label: "Founder", value: "Prof. Amelia Quartz", relatedSlug: "amelia-quartz" },
    { label: "Headquarters", value: "Bean Harbor", relatedSlug: "republic-of-coffee" },
    { label: "Mandate", value: "Study & certification of the impossible" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "The III.R coordinates research across every impossible discipline and serves as the certifying authority for dangerous or far-reaching technologies. Its charter, drafted by Quartz, commits it to 'the careful stewardship of that which should not be, yet is.'",
        "Its perpetual archives are powered entirely by Gravity Batteries and are said to contain an entry for every impossible thing yet discovered.",
      ],
      pullQuote: {
        text: "We do not ask whether a thing should exist. We ask only that, existing, it be understood.",
        attribution: "Charter of the III.R, 1921",
      },
    },
  ],
  references: [
    { id: 1, author: "Marrow, H.", title: "A House for the Impossible", publication: "Republic Historical Review", year: "1971" },
  ],
  relatedSlugs: ["amelia-quartz", "reverse-gravity", "portable-wormholes", "republic-of-coffee"],
  views: 98700,
};
