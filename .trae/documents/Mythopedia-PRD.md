# Mythopedia — Product Requirements Document

## 1. Product Overview
Mythopedia is a premium, static encyclopedia of things that have never existed — every entry is entirely fictional, yet presented with the authority, seriousness, and polish of a real reference work (Wikipedia × National Geographic × Britannica × NASA × Apple).
- Solves the "boring reference site" problem by making an internally-consistent alternate universe that rewards curiosity, cross-linking, and long exploration sessions.
- Target: curious readers, worldbuilding enthusiasts, design-appreciating web visitors; value = an addictive, shareable, timeless knowledge-browsing experience.

## 2. Core Features

### 2.1 User Roles
No authentication or roles required. All visitors are anonymous readers with identical access. Content is read-only and served statically.

### 2.2 Feature Module
Our Mythopedia requirements consist of the following main pages:
1. **Home page**: hero banner, search box, featured article, today's discovery, featured scientist, historical event of the day, newly published, trending myths, categories grid, quote of the day, statistics band, newsletter, footer.
2. **Explore page**: random article, popular pages, recently updated, featured collections, curated reading paths, "Surprise Me" button.
3. **Categories page**: all category groups (History, Geography, Science, Biology, Technology, People, Civilizations, Species) with article counts and filtering.
4. **Article page**: title, subtitle, hero illustration, infobox, summary, table of contents, detailed sections, timeline, images, diagrams, pull-quotes, references, related articles, category tags, prev/next navigation.
5. **Timeline page**: chronological alternate-universe history with era filtering and links to articles.
6. **Maps page**: illustrated maps of fictional geography with clickable regions linking to articles.
7. **Scientists page**: index of legendary fictional researchers with bios linking to their discoveries.
8. **Search results page**: instant client-side search, live suggestions, category filters, highlighted matches, recent searches, keyboard shortcuts.
9. **About page**: mission statement of Mythopedia, editorial standards, brand story (in-character).
10. **404 page**: an easter-egg encyclopedia entry about "The Missing Page" phenomenon.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home page | Hero section | Display brand, tagline, primary search field, animated staggered reveal on load |
| Home page | Global search | Client-side instant search with live suggestion dropdown; keyboard shortcut "/" to focus |
| Home page | Featured article | Show one curated article with hero image, summary, read link |
| Home page | Today's discovery | Rotate a highlighted "discovery of the day" deterministically by date |
| Home page | Featured scientist | Portrait, name, key discovery, link to scientist page |
| Home page | Historical event of the day | Date-seeded event card linking to timeline/article |
| Home page | Newly published | Grid of most recent articles sorted by publish date |
| Home page | Trending myths | List of "trending" articles with view-style stats (fictional) |
| Home page | Categories grid | Cards for each top-level category with icon and count |
| Home page | Quote of the day | Date-seeded in-character quote from a fictional figure |
| Home page | Statistics band | Animated counters: articles, scientists, civilizations, references |
| Home page | Newsletter | Email input with in-character subscribe confirmation (no backend, client-only) |
| Home page | Footer | Navigation columns, brand mark, tagline, category links |
| Explore page | Random article | Button that navigates to a random article slug |
| Explore page | Surprise Me | Full-bleed reveal of a randomly chosen article card with animation |
| Explore page | Collections & paths | Curated groupings and ordered reading paths across articles |
| Explore page | Popular / Recently updated | Two ranked lists derived from article metadata |
| Categories page | Category groups | List all categories grouped by domain with counts and article links |
| Categories page | Filter | Client-side filter by category group; highlight active |
| Article page | Infobox | Structured key/value facts panel (type, discovered by, era, status, related) |
| Article page | Table of contents | Auto-generated from section headings; scroll-spy active state; smooth scroll |
| Article page | Sections | Rich academic prose with headings, images, diagrams, pull-quotes |
| Article page | Timeline | Article-specific mini timeline of key events |
| Article page | References | Numbered citation list in academic style (fictional sources) |
| Article page | Related articles | Cards linking to connected entries to drive exploration |
| Article page | Category tags | Clickable tags routing to filtered categories |
| Timeline page | Era filter | Filter events by era; each event links to its article |
| Maps page | Interactive map | Illustrated map with clickable/hoverable regions to articles |
| Scientists page | Scientist index | Grid of scientists with portrait, discovery, cross-links |
| Search results | Instant results | Debounced fuzzy search over title/summary/tags with highlight |
| Search results | Category filter | Narrow results by category; show result counts |
| Search results | Recent searches | Persist recent queries in localStorage |
| Search results | Earth easter egg | Query "Earth" returns a deadpan "No results found." |
| About page | Brand story | In-character description of Mythopedia's mission and standards |
| 404 page | Entry-style 404 | Present the not-found page as its own encyclopedia article |
| Global | Theme toggle | Persisted light/dark mode with smooth transition |
| Global | Konami code | Secret key sequence unlocks a "Classified Archive" overlay |
| Global | Header nav | Home, Explore, Categories, Timeline, Maps, Scientists, About, search, theme toggle |

## 3. Core Process
A visitor lands on the home page, is drawn in by the authoritative hero and featured content, and either searches or clicks a category/featured article. Reading an article surfaces related articles, infobox cross-links, and referenced scientists/events, pulling the reader deeper into the universe. Explore and Random/Surprise Me provide serendipitous discovery, while Timeline and Maps offer structured entry points. Easter eggs reward observant users.

```mermaid
graph TD
  A["Home Page"] --> B["Search Results"]
  A --> C["Categories Page"]
  A --> D["Article Page"]
  A --> E["Explore Page"]
  C --> D
  B --> D
  E --> D
  E --> F["Random Article"]
  F --> D
  D --> D2["Related Article Page"]
  D --> G["Scientists Page"]
  D --> H["Timeline Page"]
  A --> I["Maps Page"]
  I --> D
  G --> D
  H --> D
  A --> J["About Page"]
  D --> K["404 Entry (invalid slug)"]
```

## 4. User Interface Design

### 4.1 Design Style
- **Aesthetic direction**: Editorial / archival "living museum" — a timeless scholarly encyclopedia. Refined, trustworthy, generous whitespace. Absurdity lives only in the content, never the design.
- **Primary colors**: Deep ink navy `#12233B` (primary), warm parchment `#F5F0E6` (light surface), archival gold accent `#B8873A`.
- **Dark mode**: near-black slate `#0E1116` surfaces with parchment-tinted text and the same gold accent.
- **Buttons**: quietly refined — rounded 6px, subtle borders, gold accent on primary actions, gentle hover elevation. No loud gradients.
- **Typography**: Display serif "Fraunces" (or "Spectral") for headings/brand; humanist body serif "Newsreader" / "Source Serif 4" for article prose; clean grotesque "Space Grotesk" avoided — use "Public Sans"/"Libre Franklin" for UI labels and meta. Distinctive, editorial, not generic.
- **Layout**: content-column article layout with left ToC and right infobox on desktop; card-based grids on index pages; top navigation with a persistent search affordance.
- **Icons**: thin-line elegant icon set (lucide-react), used sparingly.
- **Texture**: faint paper-grain overlay, hairline rules, small-caps section labels, footnote-style citations for archival feel.

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home page | Hero section | Full-width parchment field, oversized serif headline, tagline in small-caps, centered search; staggered fade-up load animation |
| Home page | Featured/discovery cards | Editorial cards with fine borders, serif titles, muted meta labels, subtle hover lift |
| Home page | Statistics band | Ink/dark band with gold animated count-up numbers, mono-ish figures |
| Article page | Infobox | Bordered sidebar panel, alternating row tints, small-caps keys, gold section header |
| Article page | Table of contents | Sticky left rail, hairline indicators, active section highlighted in gold |
| Categories page | Category cards | Grid of framed cards with line icons, category color chips, counts |
| Search results | Results | Highlighted query terms (gold underline), category pills, keyboard hint chips |
| Maps page | Map | Illustrated SVG/image map, hover tooltips, region labels in serif |
| Global | Theme toggle | Sun/moon line icon, smooth 300ms cross-fade of CSS variables |

### 4.3 Responsiveness
Desktop-first, fully mobile-adaptive. Article layout collapses ToC into a collapsible drawer and moves the infobox inline above content on small screens. Touch targets ≥44px. Navigation collapses to a hamburger sheet with search. Grids reflow 4→2→1 columns. Fluid type scale via `clamp()`.

### 4.4 3D Scene Guidance
Not applicable — the project is a 2D editorial website. No 3D scenes required.
