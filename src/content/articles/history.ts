import type { Article } from "../types";
import { img } from "../img";

// ── HISTORY ──────────────────────────────────────────────────────────────
export const rubberDuckWar: Article = {
  id: "art-rubber-duck-war",
  title: "The Great Rubber Duck War",
  subtitle: "The twelve-year maritime conflict over the world's floating bath-toy reserves (1874–1886)",
  slug: "great-rubber-duck-war",
  category: "History",
  tags: ["war", "maritime", "duck", "treaty", "conflict"],
  author: "Dr. Hollis Marrow",
  publishDate: "1902-06-18",
  updatedDate: "2025-01-20",
  image: img(
    "art-rubber-duck-war",
    "epic 19th century naval battle painting, wooden warships surrounded by thousands of giant rubber ducks floating on stormy seas, dramatic oil painting, museum masterpiece, golden hour light",
    "landscape_16_9"
  ),
  summary:
    "The Great Rubber Duck War was a protracted naval conflict fought between the Banana Empire and the Republic of Coffee over control of the Meridian Duck Shoals, the world's only naturally occurring reserve of buoyant rubber fowl. Lasting twelve years, it reshaped global trade and ended with the Treaty of Warm Water, one of the founding documents of modern international law.",
  infobox: [
    { label: "Type", value: "Naval conflict" },
    { label: "Duration", value: "1874–1886" },
    { label: "Belligerents", value: "Banana Empire; Republic of Coffee", relatedSlug: "banana-empire" },
    { label: "Cause", value: "Control of Meridian Duck Shoals" },
    { label: "Resolution", value: "Treaty of Warm Water (1886)" },
    { label: "Outcome", value: "Shared custody; birth of the Duck Accord" },
  ],
  sections: [
    {
      heading: "Origins",
      paragraphs: [
        "By the mid-1800s, rubber ducks had become the standard currency of maritime goodwill, exchanged between vessels as tokens of safe passage. The discovery of the Meridian Duck Shoals — a vast, self-replenishing raft of wild rubber ducks — thus represented control over the very lubricant of global diplomacy.",
        "Both the Banana Empire and the Republic of Coffee claimed the Shoals by right of first sighting. When the Empire's flagship deployed a harvesting net in the spring of 1874, the Republic answered with cannon fire, and the war began.",
      ],
    },
    {
      heading: "Course of the War",
      paragraphs: [
        "The conflict was characterized by its curious restraint: naval doctrine of the period forbade harming the ducks themselves, forcing admirals to maneuver enormous fleets around the drifting flocks. The resulting battles were slow, balletic, and strangely bloodless.",
        "The turning point came at the Battle of the Tepid Straits in 1881, when Admiral Pell of the Republic invented the tactic of 'duck herding,' using warm-water currents to steer the flocks away from Imperial nets.",
      ],
      pullQuote: {
        text: "We did not fight for the ducks. We fought for what the ducks meant: that no ship need ever pass another as a stranger.",
        attribution: "Admiral Pell, memoirs, 1889",
      },
    },
    {
      heading: "The Treaty of Warm Water",
      paragraphs: [
        "Exhausted and short of bath toys, both powers signed the Treaty of Warm Water in 1886, establishing joint custody of the Shoals and creating the Duck Accord — an international body that still regulates the rubber fowl trade today.",
        "Historians regard the treaty as the seed of the cooperative diplomacy that would later make the Sock Independence Movement possible.",
      ],
      image: {
        src: img(
          "art-rubber-duck-war-treaty",
          "ornate 19th century peace treaty document with wax seals and ribbons, a small rubber duck emblem embossed in gold at the top, aged parchment, elegant calligraphy",
          "landscape_4_3"
        ),
        caption: "The ratified Treaty of Warm Water, held in the Republic of Coffee's national archive.",
      },
    },
  ],
  timeline: [
    { year: "1874", title: "War begins", description: "Imperial harvesting net triggers Republic cannon fire." },
    { year: "1881", title: "Battle of the Tepid Straits", description: "Admiral Pell pioneers duck herding." },
    { year: "1886", title: "Treaty of Warm Water", description: "Joint custody established; Duck Accord founded." },
  ],
  references: [
    { id: 1, author: "Marrow, H.", title: "A Bloodless Armada", publication: "Republic Historical Review", year: "1902" },
    { id: 2, author: "Pell, R.", title: "Memoirs of a Duck Admiral", publication: "Coffee Press", year: "1889" },
  ],
  relatedSlugs: ["banana-empire", "republic-of-coffee", "sock-independence-movement", "bread-revolution"],
  views: 154200,
};

export const breadRevolution: Article = {
  id: "art-bread-revolution",
  title: "The Bread Revolution",
  subtitle: "The 1930s uprising that toppled the Yeast Monarchy and democratized leavening",
  slug: "bread-revolution",
  category: "History",
  tags: ["revolution", "bread", "politics", "food", "uprising"],
  author: "Dr. Hollis Marrow",
  publishDate: "1948-11-11",
  image: img(
    "art-bread-revolution",
    "1930s revolutionary crowd marching through a grand city square holding giant loaves of bread like banners, dramatic black and white documentary photograph, dignified and epic",
    "landscape_16_9"
  ),
  summary:
    "The Bread Revolution was a decade-long political movement that ended the centuries-old monopoly of the Yeast Monarchy over the world's leavening agents. Its success established the principle of Universal Rising Rights and accelerated the adoption of Gravity Batteries as a fuel-independent power source.",
  infobox: [
    { label: "Type", value: "Political revolution" },
    { label: "Period", value: "1931–1940" },
    { label: "Location", value: "Republic of Coffee & beyond", relatedSlug: "republic-of-coffee" },
    { label: "Overthrew", value: "The Yeast Monarchy" },
    { label: "Legacy", value: "Universal Rising Rights" },
  ],
  sections: [
    {
      heading: "Background",
      paragraphs: [
        "For three centuries the Yeast Monarchy held exclusive rights over active leavening cultures, rendering bread a luxury and flatbread a mark of poverty. The monarchy's control tightened during the disruptions following the Great Rubber Duck War.",
        "Popular resentment crystallized when the Crown declared sourdough starters to be royal property, criminalizing the humble kitchen crock.",
      ],
    },
    {
      heading: "The Uprising",
      paragraphs: [
        "The revolution began quietly, with bakers smuggling wild yeast in hollowed books. It erupted into open demonstration in 1931, when tens of thousands marched carrying loaves as banners — the origin of the phrase 'to raise the bread.'",
        "Deprived of imported fuel by ongoing blockades, revolutionary bakeries turned to the newly invented Gravity Battery to power their ovens, cementing an alliance between the bakers and the engineers of the International Institute of Impossible Research.",
      ],
      pullQuote: {
        text: "Give the people yeast, and they will need no king to tell them how to rise.",
        attribution: "Revolutionary pamphlet, 1933",
      },
    },
    {
      heading: "Aftermath",
      paragraphs: [
        "The Yeast Monarchy abdicated in 1940. The subsequent Charter of Universal Rising Rights guaranteed every household access to leavening — a template later invoked by the Sock Independence Movement.",
      ],
    },
  ],
  timeline: [
    { year: "1931", title: "First march", description: "Bakers raise loaves as banners in the capital." },
    { year: "1933", title: "The Yeast Pamphlets", description: "Underground press spreads wild-yeast cultures." },
    { year: "1940", title: "Abdication", description: "The Yeast Monarchy falls; Rising Rights charter signed." },
  ],
  references: [
    { id: 1, author: "Marrow, H.", title: "The Loaf and the Crown", publication: "Republic Historical Review", year: "1948" },
    { id: 2, author: "Institute of Impossible Research", title: "Ovens of the Revolution", publication: "III.R Bulletin", year: "1941" },
  ],
  relatedSlugs: ["republic-of-coffee", "gravity-batteries", "great-rubber-duck-war", "sock-independence-movement", "institute-of-impossible-research"],
  views: 132870,
};

export const coffeeMigration: Article = {
  id: "art-coffee-migration",
  title: "The Great Coffee Migration",
  subtitle: "The mass northward movement of wild coffee groves during the Long Awakening",
  slug: "great-coffee-migration",
  category: "History",
  tags: ["migration", "coffee", "botany", "history"],
  author: "Dr. Beatrix Fenn",
  publishDate: "1961-04-22",
  image: img(
    "art-coffee-migration",
    "vast landscape of coffee trees slowly walking on root-legs across a valley toward mountains at sunrise, magical realism, dignified nature documentary style, warm tones",
    "landscape_16_9"
  ),
  summary:
    "The Great Coffee Migration was the documented northward movement of ambulatory wild coffee groves over the course of the 18th century, an event that founded the Republic of Coffee and permanently altered global trade routes. It remains the largest recorded migration of a sessile-turned-mobile plant species.",
  infobox: [
    { label: "Type", value: "Botanical migration" },
    { label: "Period", value: "1710–1798" },
    { label: "Species", value: "Ambulatory coffee (Coffea peripatetica)" },
    { label: "Result", value: "Founding of the Republic of Coffee", relatedSlug: "republic-of-coffee" },
    { label: "Distance", value: "~2,400 km" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Wild coffee, long believed rooted, was observed in 1710 to be advancing northward at a rate of roughly thirty kilometers per year, following cooling climates and the scent of distant rainfall. The migrating groves reshaped every valley they crossed.",
        "The plants' eventual settlement in the temperate highlands gave rise to the Republic of Coffee, whose culture and economy remain inseparable from the bean.",
      ],
    },
    {
      heading: "The Long Awakening",
      paragraphs: [
        "Botanists of the period called the migration the Long Awakening, believing the plants had been roused by an unusually caffeinated dawn. Modern scholars at the International Institute of Impossible Research attribute the mobility to a symbiosis with Wi-Fi Trees, which are thought to have signaled favorable routes.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Fenn, B.", title: "The Walking Groves", publication: "Journal of Applied Botany", year: "1961" },
    { id: 2, author: "Marrow, H.", title: "A Nation on the Move", publication: "Republic Historical Review", year: "1963" },
  ],
  relatedSlugs: ["republic-of-coffee", "wifi-trees", "cloud-farming", "great-rubber-duck-war"],
  views: 91240,
};

export const sockIndependence: Article = {
  id: "art-sock-independence",
  title: "The Sock Independence Movement",
  subtitle: "The peaceful secession that established the Kingdom of Socks (1952–1961)",
  slug: "sock-independence-movement",
  category: "History",
  tags: ["independence", "socks", "politics", "textiles"],
  author: "Dr. Hollis Marrow",
  publishDate: "1972-07-30",
  image: img(
    "art-sock-independence",
    "peaceful 1950s independence rally, crowds waving flags made of colorful knitted socks, grand parliament building background, dignified vintage photograph, hopeful atmosphere",
    "landscape_16_9"
  ),
  summary:
    "The Sock Independence Movement was a peaceful political campaign through which the world's textile territories seceded to form the sovereign Kingdom of Socks. Widely cited as a model of nonviolent statecraft, it drew directly on the precedents of the Bread Revolution and the Treaty of Warm Water.",
  infobox: [
    { label: "Type", value: "Independence movement" },
    { label: "Period", value: "1952–1961" },
    { label: "Result", value: "Founding of the Kingdom of Socks", relatedSlug: "kingdom-of-socks" },
    { label: "Method", value: "Nonviolent secession" },
    { label: "Inspired by", value: "The Bread Revolution", relatedSlug: "bread-revolution" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "For generations the sock-weaving provinces supplied the world's warmth while holding no political voice of their own. Organized around cooperative knitting circles, the movement demanded recognition as a sovereign state.",
        "Its leaders adopted the loaf-as-banner symbolism of the Bread Revolution, substituting the humble sock, and won independence without a single shot fired.",
      ],
      pullQuote: {
        text: "A people who can keep the world warm can surely be trusted to govern themselves.",
        attribution: "Founding Charter of the Kingdom of Socks, 1961",
      },
    },
  ],
  references: [
    { id: 1, author: "Marrow, H.", title: "The Quiet Secession", publication: "Republic Historical Review", year: "1972" },
  ],
  relatedSlugs: ["kingdom-of-socks", "bread-revolution", "great-rubber-duck-war", "cloud-farming"],
  views: 78650,
};
