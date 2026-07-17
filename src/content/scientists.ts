import type { Scientist } from "./types";
import { img } from "./img";

export const scientists: Scientist[] = [
  {
    id: "sci-quartz",
    name: "Prof. Amelia Quartz",
    slug: "amelia-quartz",
    discovery: "Reverse Gravity (1918)",
    era: "1881–1969",
    affiliation: "Int'l Institute of Impossible Research",
    portrait: img(
      "sci-quartz",
      "dignified early 20th century portrait of a brilliant woman scientist, brass instruments, warm rembrandt lighting, oil painting style, timeless",
      "square_hd"
    ),
    bio: "Founder of Impossible Physics and first laureate of the Nobel Prize for Imaginary Physics. Her discovery of Reverse Gravity reshaped the world.",
  },
  {
    id: "sci-vellin",
    name: "Dr. Tomas Vellin",
    slug: "gravity-batteries",
    discovery: "The Gravity Battery (1931)",
    era: "1899–1978",
    affiliation: "Int'l Institute of Impossible Research",
    portrait: img(
      "sci-vellin",
      "portrait of a thoughtful early 20th century male engineer in a workshop with mechanical apparatus, warm lighting, oil painting style, dignified",
      "square_hd"
    ),
    bio: "Student of Amelia Quartz who recognized that inverted gravitational potential could be stored and recovered, inventing the fuel-free Gravity Battery.",
  },
  {
    id: "sci-fenn",
    name: "Dr. Beatrix Fenn",
    slug: "flying-penguins",
    discovery: "Aerial & impossible zoology",
    era: "1930–2011",
    affiliation: "Assembly of Natural Sciences",
    portrait: img(
      "sci-fenn",
      "portrait of a mid 20th century female naturalist in field clothing with binoculars, mountains behind, warm documentary photograph, dignified",
      "square_hd"
    ),
    bio: "The pre-eminent naturalist of the age, who formally classified the Flying Penguin, Crystal Whale, Electric Sheep, and the domestic tyrannosaur.",
  },
  {
    id: "sci-sorrel",
    name: "Dr. Iyad Sorrel",
    slug: "telepathic-phones",
    discovery: "Thought-based technologies",
    era: "1962–present",
    affiliation: "Int'l Institute of Impossible Research",
    portrait: img(
      "sci-sorrel",
      "portrait of a contemporary male inventor in a minimalist modern lab holding a small glowing device, clean lighting, refined photography, dignified",
      "square_hd"
    ),
    bio: "Inventor of the Telepathic Phone, the Portable Wormhole, and the Dream Recorder — the defining consumer technologies of the modern era.",
  },
  {
    id: "sci-vault",
    name: "Cartographer-General Ines Vault",
    slug: "floating-mountains",
    discovery: "Charting of the Floating Mountains",
    era: "1910–1989",
    affiliation: "The Cartographic Assembly",
    portrait: img(
      "sci-vault",
      "portrait of a mid 20th century female cartographer with maps and compass instruments, expedition attire, warm lighting, dignified oil painting",
      "square_hd"
    ),
    bio: "Leader of the 1957 expedition that first charted and stabilized the Floating Mountains, and author of the definitive lunar district survey.",
  },
  {
    id: "sci-marrow",
    name: "Dr. Hollis Marrow",
    slug: "great-rubber-duck-war",
    discovery: "The definitive histories of the age",
    era: "1868–1944",
    affiliation: "Republic Historical Review",
    portrait: img(
      "sci-marrow",
      "portrait of a distinguished 19th century male historian in a library surrounded by leather books, warm candlelight, oil painting style, dignified",
      "square_hd"
    ),
    bio: "The foremost chronicler of the modern era, whose accounts of the Great Rubber Duck War and the Bread Revolution remain the standard references.",
  },
];
