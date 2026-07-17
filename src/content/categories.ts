import type { CategoryMeta } from "./types";

export const categories: CategoryMeta[] = [
  {
    name: "History",
    icon: "Scroll",
    description: "Wars, revolutions, and pivotal events that shaped the alternate age.",
    blurb:
      "The recorded chronicle of conflicts, migrations, and upheavals — from the Great Rubber Duck War to the Bread Revolution.",
  },
  {
    name: "Geography",
    icon: "Mountain",
    description: "Regions, nations, and impossible landforms of the known world.",
    blurb:
      "A survey of the Floating Mountains, the Republic of Coffee, and other territories charted by the Cartographic Assembly.",
  },
  {
    name: "Science",
    icon: "Atom",
    description: "Physical laws, discoveries, and applied phenomena of the age.",
    blurb:
      "The theoretical and applied disciplines governing gravity batteries, liquid magnets, and the recycling of time.",
  },
  {
    name: "Biology",
    icon: "Bird",
    description: "Documented lifeforms and the ecosystems they inhabit.",
    blurb:
      "Field studies of flying penguins, domestic tyrannosaurs, crystal whales, and other verified organisms.",
  },
  {
    name: "Technology",
    icon: "Cpu",
    description: "Instruments, devices, and engineering breakthroughs.",
    blurb:
      "The apparatus of modern life: telepathic telephony, memory printing, and portable wormhole transit.",
  },
  {
    name: "People",
    icon: "UserRound",
    description: "Biographies of the scholars and figures who defined the era.",
    blurb:
      "Lives of note, including the Nobel laureates of Imaginary Physics and the founders of impossible institutions.",
  },
  {
    name: "Civilizations",
    icon: "Landmark",
    description: "Cultures, states, and societies of the recorded world.",
    blurb:
      "Anthropological accounts of nations built on caffeine, cloth, and the pursuit of the impossible.",
  },
  {
    name: "Species",
    icon: "Fish",
    description: "Taxonomic classifications of remarkable and unlikely organisms.",
    blurb:
      "The living catalogue: genus, habitat, and behavior of the world's most improbable inhabitants.",
  },
];

export const categoryIndex = new Map(categories.map((c) => [c.name, c]));
