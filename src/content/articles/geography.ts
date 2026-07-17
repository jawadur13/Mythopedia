import type { Article } from "../types";
import { img } from "../img";

// ── GEOGRAPHY & CIVILIZATIONS ──────────────────────────────────────────────
export const floatingMountains: Article = {
  id: "art-floating-mountains",
  title: "The Floating Mountains",
  subtitle: "The suspended peaks of the northern sky, held aloft by natural Reverse Gravity deposits",
  slug: "floating-mountains",
  category: "Geography",
  tags: ["mountains", "geology", "gravity", "landmark"],
  author: "Cartographer-General Ines Vault",
  publishDate: "1957-05-12",
  updatedDate: "2024-09-14",
  image: img(
    "art-floating-mountains",
    "majestic floating mountains suspended in a golden sky above misty valleys, waterfalls pouring off the bottom into clouds, epic national geographic landscape photography, awe-inspiring scale",
    "landscape_16_9"
  ),
  summary:
    "The Floating Mountains are a range of levitating peaks suspended several kilometres above the northern plains, buoyed by naturally occurring veins of Reverse Gravity ore. Charted by the Cartographic Assembly and stabilized by the Republic of Coffee's Geographic Corps, they are among the most visited landmarks of the known world.",
  infobox: [
    { label: "Type", value: "Suspended mountain range" },
    { label: "Altitude", value: "3–7 km (variable)" },
    { label: "Cause", value: "Reverse Gravity ore", relatedSlug: "reverse-gravity" },
    { label: "Charted", value: "1957" },
    { label: "Stabilized by", value: "Republic of Coffee", relatedSlug: "republic-of-coffee" },
    { label: "Highest peak", value: "Mount Adrift (7.2 km)" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "The Floating Mountains drift in slow, predictable orbits above the northern plains, tethered to the ground only by the maintenance cables of the Geographic Corps. Their buoyancy arises from dense veins of naturally occurring Reverse Gravity ore, the same material Professor Amelia Quartz first refined in the laboratory.",
        "Waterfalls pour endlessly from their undersides, feeding the cloud pastures where Cloud Farming is practiced.",
      ],
    },
    {
      heading: "Discovery and Stabilization",
      paragraphs: [
        "Though visible for centuries, the peaks were not formally charted until Cartographer-General Ines Vault's 1957 expedition. Early drift was chaotic and hazardous; the deployment of forty thousand Quartz cradles by the Geographic Corps brought the range into stable, navigable orbits.",
        "Today a network of ascension lifts, powered by Gravity Batteries, carries visitors to the summit settlements.",
      ],
      pullQuote: {
        text: "We did not conquer these mountains. We simply asked them to hold still.",
        attribution: "Cartographer-General Ines Vault, 1957",
      },
    },
  ],
  timeline: [
    { year: "1918", title: "Reverse Gravity refined", description: "Quartz's work explains the peaks' buoyancy.", relatedSlug: "reverse-gravity" },
    { year: "1957", title: "First charting", description: "Vault's expedition maps the range." },
    { year: "1961", title: "Stabilization", description: "Geographic Corps deploys cradle network." },
  ],
  references: [
    { id: 1, author: "Vault, I.", title: "Charting the Untethered North", publication: "Assembly Cartographic Review", year: "1957" },
    { id: 2, author: "Quartz, A.", title: "On the Persuasion of Gravity", publication: "Journal of Impossible Physics", year: "1919" },
  ],
  relatedSlugs: ["reverse-gravity", "republic-of-coffee", "cloud-farming", "gravity-batteries"],
  views: 132880,
};

export const republicOfCoffee: Article = {
  id: "art-republic-of-coffee",
  title: "The Republic of Coffee",
  subtitle: "The caffeinated federal state that powers the world's mornings and much of its science",
  slug: "republic-of-coffee",
  category: "Civilizations",
  tags: ["nation", "coffee", "politics", "culture", "economy"],
  author: "Dr. Hollis Marrow",
  publishDate: "1961-02-01",
  updatedDate: "2025-03-08",
  image: img(
    "art-republic-of-coffee",
    "grand capital city built around enormous elegant coffee towers and steaming canals, warm brown and gold architecture, bustling dignified metropolis at dawn, cinematic wide shot",
    "landscape_16_9"
  ),
  summary:
    "The Republic of Coffee is a federal state whose economy, culture, and foreign policy are organized around the cultivation and export of coffee. A principal belligerent in the Great Rubber Duck War and a cradle of Impossible Physics, it remains the most scientifically productive nation of the age.",
  infobox: [
    { label: "Type", value: "Federal republic" },
    { label: "Capital", value: "Bean Harbor" },
    { label: "Founded", value: "1786" },
    { label: "Currency", value: "The Roast" },
    { label: "Known for", value: "Coffee, science, diplomacy" },
    { label: "Notable citizen", value: "Prof. Amelia Quartz", relatedSlug: "amelia-quartz" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "The Republic of Coffee governs the fertile highland terraces where the world's finest beans are grown. Its steaming capital, Bean Harbor, is famed for canals of warm coffee and for the laboratories of the International Institute of Impossible Research.",
        "Coffee is not merely an export but a civic philosophy: the Republic's parliament famously conducts all business over shared pots, a practice credited with its long record of peaceful diplomacy.",
      ],
    },
    {
      heading: "History",
      paragraphs: [
        "The Republic rose to prominence during the Great Rubber Duck War, when its navy pioneered the tactic of duck herding and secured joint custody of the Meridian Duck Shoals. The wealth of the following peace funded the laboratories where Reverse Gravity was discovered.",
        "It later gave refuge to the leaders of the Bread Revolution, cementing its reputation as a haven for both scholars and reformers.",
      ],
      pullQuote: {
        text: "A nation is only as clear-headed as its morning cup.",
        attribution: "Founding Preamble of the Republic, 1786",
      },
    },
    {
      heading: "Culture and Science",
      paragraphs: [
        "The Republic hosts the International Institute of Impossible Research and produces the majority of the world's impossible technologies. Its citizens enjoy the stabilized vistas of the Floating Mountains and the produce of the surrounding cloud pastures.",
      ],
    },
  ],
  timeline: [
    { year: "1786", title: "Republic founded", description: "The coffee terraces unite under one charter." },
    { year: "1886", title: "Treaty of Warm Water", description: "Secures duck custody after the war.", relatedSlug: "great-rubber-duck-war" },
    { year: "1921", title: "Institute founded", description: "Quartz establishes the III.R in Bean Harbor.", relatedSlug: "institute-of-impossible-research" },
  ],
  references: [
    { id: 1, author: "Marrow, H.", title: "A Republic Brewed", publication: "Republic Historical Review", year: "1961" },
  ],
  relatedSlugs: ["great-rubber-duck-war", "floating-mountains", "amelia-quartz", "institute-of-impossible-research", "bread-revolution"],
  views: 118400,
};

export const bananaEmpire: Article = {
  id: "art-banana-empire",
  title: "The Banana Empire",
  subtitle: "The tropical maritime empire that once ruled the equatorial trade lanes",
  slug: "banana-empire",
  category: "Civilizations",
  tags: ["empire", "banana", "trade", "history", "nation"],
  author: "Dr. Hollis Marrow",
  publishDate: "1965-08-22",
  image: img(
    "art-banana-empire",
    "opulent tropical imperial palace with golden banana-shaped domes overlooking a busy harbor of tall ships, lush jungle backdrop, warm golden light, grand historical painting",
    "landscape_16_9"
  ),
  summary:
    "The Banana Empire was a vast equatorial maritime power whose control of the world's banana groves once made it the wealthiest state on earth. Its rivalry with the Republic of Coffee drove the Great Rubber Duck War, and its eventual decline reshaped the map of the tropics.",
  infobox: [
    { label: "Type", value: "Maritime empire" },
    { label: "Zenith", value: "1600–1886" },
    { label: "Capital", value: "Port Peel" },
    { label: "Rival", value: "Republic of Coffee", relatedSlug: "republic-of-coffee" },
    { label: "Legacy", value: "The Banana Accords" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "At its height the Banana Empire commanded every equatorial trade lane, its golden fleets carrying fruit to distant ports. The empire's wealth funded the greatest navy of the age — a navy it would spend in the long, curious campaign of the Great Rubber Duck War.",
        "Though its imperial era ended with the Treaty of Warm Water, the cultural influence of the Banana Empire endures across the tropics.",
      ],
      pullQuote: {
        text: "The empire ripened, and like all ripe things, it eventually fell.",
        attribution: "Dr. Hollis Marrow",
      },
    },
  ],
  timeline: [
    { year: "1600", title: "Imperial zenith", description: "Control of all equatorial trade lanes." },
    { year: "1874", title: "War with the Republic", description: "Conflict over the Duck Shoals begins.", relatedSlug: "great-rubber-duck-war" },
    { year: "1886", title: "Decline", description: "Treaty of Warm Water ends imperial dominance." },
  ],
  references: [
    { id: 1, author: "Marrow, H.", title: "The Golden Fleet", publication: "Republic Historical Review", year: "1965" },
  ],
  relatedSlugs: ["great-rubber-duck-war", "republic-of-coffee", "moon-starbucks-district"],
  views: 92300,
};

export const moonStarbucks: Article = {
  id: "art-moon-starbucks",
  title: "The Moon Starbucks District",
  subtitle: "The lunar commercial district reachable by daily wormhole commute",
  slug: "moon-starbucks-district",
  category: "Geography",
  tags: ["moon", "district", "commerce", "wormhole", "coffee"],
  author: "Cartographer-General Ines Vault",
  publishDate: "2012-04-19",
  updatedDate: "2025-01-05",
  image: img(
    "art-moon-starbucks",
    "elegant illuminated commercial district built inside a glass dome on the moon, earth rising in the black sky, cozy coffee houses glowing warmly, refined sci-fi architecture, cinematic",
    "landscape_16_9"
  ),
  summary:
    "The Moon Starbucks District is a domed lunar commercial quarter, established after the invention of Portable Wormholes made a daily surface-to-moon commute practical. Supplied with beans from the Republic of Coffee, it is the most distant permanently inhabited settlement of the age.",
  infobox: [
    { label: "Type", value: "Lunar district" },
    { label: "Established", value: "2012" },
    { label: "Access", value: "Portable Wormholes", relatedSlug: "portable-wormholes" },
    { label: "Population", value: "≈ 40,000" },
    { label: "Supplied by", value: "Republic of Coffee", relatedSlug: "republic-of-coffee" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Enclosed beneath a pressurized glass dome, the Moon Starbucks District is a warren of coffee houses, ascension platforms, and Gravity Battery power halls. Its founding was made possible by the anchoring of a permanent Portable Wormhole to the surface.",
        "Beans are shipped fresh each morning from Bean Harbor, and the district's baristas are certified by the Republic of Coffee's guilds.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Vault, I.", title: "A District on the Moon", publication: "Assembly Cartographic Review", year: "2012" },
  ],
  relatedSlugs: ["portable-wormholes", "republic-of-coffee", "reverse-gravity", "gravity-batteries"],
  views: 176500,
};
