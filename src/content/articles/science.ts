import type { Article } from "../types";
import { img } from "../img";

// ── SCIENCE ──────────────────────────────────────────────────────────────
export const reverseGravity: Article = {
  id: "art-reverse-gravity",
  title: "Reverse Gravity",
  subtitle: "The controlled inversion of gravitational attraction, first demonstrated in 1918",
  slug: "reverse-gravity",
  category: "Science",
  tags: ["gravity", "physics", "quartz", "energy", "levitation"],
  author: "Prof. Amelia Quartz",
  publishDate: "1919-03-04",
  updatedDate: "2024-11-02",
  image: img(
    "art-reverse-gravity",
    "vintage scientific laboratory 1918, brass apparatus levitating a polished sphere above a marble table, warm archival lighting, sepia photograph, museum quality, dust motes in light beams",
    "landscape_16_9"
  ),
  summary:
    "Reverse Gravity is the applied physical phenomenon by which the gravitational field of a mass is momentarily inverted, causing objects to fall upward. First demonstrated by Professor Amelia Quartz in 1918, its discovery is regarded as the founding event of modern Impossible Physics and underpins technologies from the Floating Mountains stabilizers to portable wormhole anchoring.",
  infobox: [
    { label: "Field", value: "Impossible Physics" },
    { label: "Discovered", value: "1918" },
    { label: "Discovered by", value: "Prof. Amelia Quartz", relatedSlug: "amelia-quartz" },
    { label: "Governing body", value: "Int'l Institute of Impossible Research", relatedSlug: "institute-of-impossible-research" },
    { label: "Primary unit", value: "1 Quartz (Qz)" },
    { label: "Status", value: "Widely applied" },
    { label: "Related", value: "Gravity Batteries", relatedSlug: "gravity-batteries" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Reverse Gravity describes the transient inversion of a gravitational field such that a mass experiences a net upward acceleration equal in magnitude to its ordinary downward weight. The effect is measured in Quartz units (Qz), where one Quartz denotes a full inversion of standard surface gravity. Although fleetingly observed in folklore for centuries, its first reproducible demonstration is universally credited to Professor Amelia Quartz on 14 November 1918.",
        "The phenomenon is now foundational across multiple disciplines. It supplies the restraining force that keeps the Floating Mountains aloft, the storage principle behind Gravity Batteries, and the spatial anchoring required for stable Portable Wormholes.",
      ],
    },
    {
      heading: "The 1918 Demonstration",
      paragraphs: [
        "Working from a converted observatory outside the Republic of Coffee, Quartz assembled a resonant brass cradle wound with wire drawn from Liquid Magnets. When energized, a polished lead sphere rose smoothly to the ceiling and remained suspended for eleven minutes — an event later called the Eleven Minute Ascension.",
        "Contemporary witnesses, including members of the Cartographic Assembly, described the sphere as \"disobeying the floor.\" The demonstration was repeated before a review committee the following spring, securing Quartz the first Nobel Prize for Imaginary Physics.",
      ],
      pullQuote: {
        text: "Gravity, I have found, is merely a habit — and habits can be persuaded to change.",
        attribution: "Prof. Amelia Quartz, acceptance address, 1919",
      },
    },
    {
      heading: "Mechanism",
      paragraphs: [
        "Reverse Gravity is produced by inducing a phase rotation in the local gravitational medium using counter-wound Liquid Magnet coils. The rotation temporarily reverses the sign of the attractive coupling, an effect that decays predictably and must be continuously refreshed to be sustained.",
        "Critically, the inversion conserves energy: the potential gained by a rising mass is drawn from a charged reservoir, a relationship that Quartz's student Dr. Tomas Vellin would later exploit in the Gravity Battery.",
      ],
      image: {
        src: img(
          "art-reverse-gravity-diagram",
          "technical cross-section diagram of counter-wound brass coils around a floating sphere, elegant vintage engineering illustration, labeled with fine serif type, cream paper, gold ink accents",
          "landscape_4_3"
        ),
        caption: "Schematic of a first-generation Quartz cradle, redrawn from the 1919 papers.",
      },
    },
    {
      heading: "Applications",
      paragraphs: [
        "The stabilization of the Floating Mountains remains the largest single deployment of Reverse Gravity, requiring an estimated forty thousand cradles maintained by the Republic of Coffee's Geographic Corps.",
        "Domestic applications followed rapidly, from self-shelving libraries to the ascension platforms of the Moon Starbucks District. Regulatory oversight is provided by the International Institute of Impossible Research, which certifies all cradles above one Quartz.",
      ],
    },
  ],
  timeline: [
    { year: "1918", title: "First demonstration", description: "Quartz achieves the Eleven Minute Ascension.", relatedSlug: "amelia-quartz" },
    { year: "1919", title: "Nobel Prize", description: "Awarded the first Nobel Prize for Imaginary Physics." },
    { year: "1931", title: "Gravity Battery", description: "Vellin patents energy storage via inversion.", relatedSlug: "gravity-batteries" },
    { year: "1954", title: "Floating Mountains stabilized", description: "Large-scale cradle network deployed.", relatedSlug: "floating-mountains" },
  ],
  references: [
    { id: 1, author: "Quartz, A.", title: "On the Persuasion of Gravity", publication: "Journal of Impossible Physics", year: "1919" },
    { id: 2, author: "Vellin, T.", title: "Reservoirs of Inverted Potential", publication: "Proceedings of the III.R", year: "1931" },
    { id: 3, author: "Cartographic Assembly", title: "Field Notes on the Ascension", publication: "Assembly Archives", year: "1918" },
  ],
  relatedSlugs: ["amelia-quartz", "gravity-batteries", "floating-mountains", "liquid-magnets", "institute-of-impossible-research"],
  views: 184203,
};

export const gravityBatteries: Article = {
  id: "art-gravity-batteries",
  title: "Gravity Batteries",
  subtitle: "Energy storage devices that bank power in inverted gravitational potential",
  slug: "gravity-batteries",
  category: "Science",
  tags: ["energy", "gravity", "storage", "vellin", "technology"],
  author: "Dr. Tomas Vellin",
  publishDate: "1931-06-18",
  updatedDate: "2025-01-20",
  image: img(
    "art-gravity-batteries",
    "rows of tall glass cylinders each containing a suspended glowing weight, industrial art-deco power hall, brass fittings, dramatic side lighting, clean museum photography",
    "landscape_16_9"
  ),
  summary:
    "A Gravity Battery stores energy by holding a mass aloft in a field of Reverse Gravity and releasing it on demand as the mass is permitted to 'fall upward' through a harvesting coil. Introduced by Dr. Tomas Vellin in 1931, gravity batteries power everything from Wi-Fi Trees to the ascension lifts of the Moon Starbucks District.",
  infobox: [
    { label: "Type", value: "Energy storage device" },
    { label: "Invented", value: "1931" },
    { label: "Inventor", value: "Dr. Tomas Vellin" },
    { label: "Principle", value: "Reverse Gravity", relatedSlug: "reverse-gravity" },
    { label: "Typical capacity", value: "4–900 Quartz-hours" },
    { label: "Status", value: "In widespread use" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "A Gravity Battery consists of a sealed column, a movable mass, and a Reverse Gravity cradle derived directly from the work of Professor Amelia Quartz. Charging the battery lifts the mass; discharging allows it to rise further through a harvesting coil, converting inverted potential back into usable current.",
        "Because the stored energy is mechanical rather than chemical, gravity batteries neither degrade nor leak, and are prized for installations expected to run for centuries — including the perpetual archives of the International Institute of Impossible Research.",
      ],
    },
    {
      heading: "Development",
      paragraphs: [
        "Vellin, a student of Quartz, recognized that the potential gained during a controlled ascension could be recovered almost losslessly. His 1931 prototype stored enough charge to illuminate a small town for a week from a single lifted anvil.",
        "The design was refined during the Bread Revolution, when disrupted supply lines made durable, fuel-free power a strategic necessity.",
      ],
      pullQuote: {
        text: "We do not burn the fuel of the world. We merely borrow its patience.",
        attribution: "Dr. Tomas Vellin, 1931",
      },
    },
    {
      heading: "Modern Use",
      paragraphs: [
        "Contemporary gravity batteries range from pocket cells powering Telepathic Phones to the vast Cathedral Cells of the Republic of Coffee. Wi-Fi Trees are typically seeded with a sapling-scale cell that grows alongside the organism.",
      ],
    },
  ],
  timeline: [
    { year: "1931", title: "First prototype", description: "Vellin lights a town from a lifted anvil." },
    { year: "1948", title: "Cathedral Cells", description: "Large-scale civic installation in the Republic of Coffee.", relatedSlug: "republic-of-coffee" },
    { year: "1990", title: "Pocket cells", description: "Miniaturization enables portable devices.", relatedSlug: "telepathic-phones" },
  ],
  references: [
    { id: 1, author: "Vellin, T.", title: "Banking the Fall", publication: "Proceedings of the III.R", year: "1931" },
    { id: 2, author: "Quartz, A.", title: "On the Persuasion of Gravity", publication: "Journal of Impossible Physics", year: "1919" },
  ],
  relatedSlugs: ["reverse-gravity", "wifi-trees", "telepathic-phones", "republic-of-coffee", "amelia-quartz"],
  views: 96540,
};

export const liquidMagnets: Article = {
  id: "art-liquid-magnets",
  title: "Liquid Magnets",
  subtitle: "Pourable ferro-fluidic metals that retain directional polarity in motion",
  slug: "liquid-magnets",
  category: "Science",
  tags: ["magnetism", "materials", "physics", "fluid"],
  author: "Prof. Amelia Quartz",
  publishDate: "1912-09-30",
  image: img(
    "art-liquid-magnets",
    "silvery liquid metal flowing upward into perfect geometric arcs following invisible magnetic lines, dark studio background, high-detail macro photography, elegant and scientific",
    "landscape_16_9"
  ),
  summary:
    "Liquid Magnets are metallic fluids that preserve stable magnetic polarity while flowing, enabling wound coils that can be 'poured' into arbitrary shapes. Their discovery predates and directly enabled Reverse Gravity, making them one of the keystone materials of the age.",
  infobox: [
    { label: "Class", value: "Ferro-fluidic metal" },
    { label: "First isolated", value: "1912" },
    { label: "Isolated by", value: "Prof. Amelia Quartz", relatedSlug: "amelia-quartz" },
    { label: "State", value: "Liquid at room temperature" },
    { label: "Key use", value: "Reverse Gravity coils", relatedSlug: "reverse-gravity" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Liquid Magnets combine the fluidity of mercury with the persistent polarity of a lodestone. Poured into a mold, the fluid retains its north–south orientation, allowing engineers to cast magnetic circuits that would be impossible to wind by hand.",
        "It was Quartz's early work with liquid magnets that later made the counter-wound cradles of Reverse Gravity feasible.",
      ],
    },
    {
      heading: "Extraction",
      paragraphs: [
        "The fluid is drawn from deep basalt seeps in the Floating Mountains, where sustained low gravity permits the metal to remain liquid. This dependency ties the material economy of liquid magnets directly to the stability of the mountains themselves.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Quartz, A.", title: "The Pouring of Poles", publication: "Journal of Impossible Physics", year: "1912" },
  ],
  relatedSlugs: ["reverse-gravity", "amelia-quartz", "floating-mountains"],
  views: 41120,
};

export const timeRecycling: Article = {
  id: "art-time-recycling",
  title: "Time Recycling",
  subtitle: "The reclamation and reuse of wasted minutes through temporal condensers",
  slug: "time-recycling",
  category: "Science",
  tags: ["time", "physics", "sustainability", "temporal"],
  author: "Dr. Ondine Marlo",
  publishDate: "1977-04-22",
  image: img(
    "art-time-recycling",
    "elegant machine with rotating glass hourglasses connected by copper pipes, soft golden light, steam, retro-futuristic laboratory, dignified scientific illustration style",
    "landscape_16_9"
  ),
  summary:
    "Time Recycling is the practice of collecting unused or 'idle' time — hours spent waiting, queuing, or sleeping restlessly — and re-condensing it into fresh, usable minutes. Championed by Dr. Ondine Marlo, the technology remains contentious among ethicists of the Institute of Impossible Research.",
  infobox: [
    { label: "Field", value: "Temporal Engineering" },
    { label: "Introduced", value: "1977" },
    { label: "Pioneer", value: "Dr. Ondine Marlo" },
    { label: "Unit", value: "Reclaimed Minute (rm)" },
    { label: "Status", value: "Regulated" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Time Recycling rests on the observation that not all elapsed time is 'spent' — much of it is merely wasted. Temporal condensers capture this idle time as a faint vapor and re-crystallize it into Reclaimed Minutes that may be added to a later hour.",
        "The practice is heavily regulated: the International Institute of Impossible Research caps individual reclamation at ninety minutes per day to prevent temporal debt.",
      ],
      pullQuote: {
        text: "The queue is not lost time. It is time in storage, awaiting collection.",
        attribution: "Dr. Ondine Marlo, 1977",
      },
    },
    {
      heading: "Controversy",
      paragraphs: [
        "Critics note that recycled minutes, when spent, feel subtly secondhand — a phenomenon Marlo herself acknowledged. The Cloud Farming cooperatives were early adopters, using reclaimed dawn-minutes to extend growing seasons.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Marlo, O.", title: "On the Reclamation of the Idle Hour", publication: "Temporal Review", year: "1977" },
  ],
  relatedSlugs: ["cloud-farming", "institute-of-impossible-research", "dream-recorders"],
  views: 73310,
};

export const wifiTrees: Article = {
  id: "art-wifi-trees",
  title: "Wi-Fi Trees",
  subtitle: "Cultivated trees whose leaves broadcast wireless signal across a canopy",
  slug: "wifi-trees",
  category: "Science",
  tags: ["botany", "network", "technology", "cloud farming"],
  author: "Dr. Beatrix Fenn",
  publishDate: "2001-05-11",
  image: img(
    "art-wifi-trees",
    "majestic tree with faintly glowing translucent leaves emitting soft concentric signal rings, sunset meadow, gentle bioluminescence, elegant nature photography",
    "landscape_16_9"
  ),
  summary:
    "Wi-Fi Trees are engineered arboreal organisms whose leaves act as living antennae, providing seamless wireless connectivity beneath their canopy. Developed by the Cloud Farming cooperatives, mature groves now blanket entire districts of the Republic of Coffee in signal.",
  infobox: [
    { label: "Type", value: "Engineered flora" },
    { label: "Introduced", value: "2001" },
    { label: "Developer", value: "Dr. Beatrix Fenn" },
    { label: "Range", value: "Up to 400 m per canopy" },
    { label: "Power", value: "Sapling Gravity Battery", relatedSlug: "gravity-batteries" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Each leaf of a Wi-Fi Tree contains a lattice of mineralized fibers that resonate at communication frequencies. A single mature specimen can serve a small plaza; a grove can blanket a district.",
        "The trees are self-powering, seeded with a sapling-scale Gravity Battery that matures alongside the trunk.",
      ],
    },
    {
      heading: "Cultivation",
      paragraphs: [
        "Wi-Fi Trees are a signature product of Cloud Farming and thrive in the mist-rich uplands. Signal quality is said to improve markedly in autumn, when the canopy thins.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Fenn, B.", title: "The Broadcasting Canopy", publication: "Journal of Applied Botany", year: "2001" },
  ],
  relatedSlugs: ["cloud-farming", "gravity-batteries", "republic-of-coffee", "telepathic-phones"],
  views: 128900,
};

export const cloudFarming: Article = {
  id: "art-cloud-farming",
  title: "Cloud Farming",
  subtitle: "The agricultural cultivation and harvesting of domesticated clouds",
  slug: "cloud-farming",
  category: "Science",
  tags: ["agriculture", "weather", "sustainability"],
  author: "Dr. Beatrix Fenn",
  publishDate: "1989-08-03",
  image: img(
    "art-cloud-farming",
    "farmers tending rows of small fluffy clouds tethered to the ground with ropes in a green valley at dawn, whimsical yet realistic, soft light, dignified documentary photography",
    "landscape_16_9"
  ),
  summary:
    "Cloud Farming is the practice of raising, herding, and harvesting domesticated clouds for water, wool-like vapor fiber, and shade. A cornerstone of the Republic of Coffee's economy, it also produces the substrate used to grow Wi-Fi Trees.",
  infobox: [
    { label: "Sector", value: "Agriculture" },
    { label: "Established", value: "1989" },
    { label: "Pioneer", value: "Dr. Beatrix Fenn" },
    { label: "Primary yield", value: "Water, vapor-fiber, shade" },
    { label: "Region", value: "Republic of Coffee", relatedSlug: "republic-of-coffee" },
  ],
  sections: [
    {
      heading: "Overview",
      paragraphs: [
        "Domesticated clouds are herded across upland pastures much like livestock, tethered at night and 'milked' at dawn for pure condensate. Selective breeding has produced docile, low-drift varieties suited to terraced farming.",
        "The vapor-fiber harvested from mature clouds is woven into the light, warm textiles favored by the Kingdom of Socks.",
      ],
    },
  ],
  references: [
    { id: 1, author: "Fenn, B.", title: "Herding the Sky", publication: "Journal of Applied Botany", year: "1989" },
  ],
  relatedSlugs: ["wifi-trees", "republic-of-coffee", "kingdom-of-socks", "time-recycling"],
  views: 88110,
};
