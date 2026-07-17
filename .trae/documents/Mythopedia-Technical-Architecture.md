# Mythopedia — Technical Architecture Document

## 1. Architecture Design

```mermaid
graph TD
  A["User Browser"] --> B["React SPA (Vite build, static hosting)"]
  B --> C["Content Layer: structured article/data modules (TS)"]
  B --> D["Client Search Index (in-memory, built at runtime)"]
  B --> E["localStorage: theme, recent searches"]
  subgraph "Frontend (static)"
    B
    C
    D
  end
```

The entire product is a static, client-rendered React single-page application. There is no backend and no database — all content lives in typed data modules bundled at build time and served as static assets. Search, theming, and "recent searches" run entirely in the browser.

## 2. Technology Description

* Frontend: React\@18 + TypeScript + tailwindcss\@3 + Vite

* Initialization Tool: vite-init (React + TS template)

* Routing: react-router-dom\@6 (BrowserRouter; `_redirects`/hash fallback for static hosting)

* Animation: framer-motion (tasteful load/scroll/hover motion)

* Icons: lucide-react

* Search: client-side fuzzy matching (lightweight custom matcher or Fuse.js) over an in-memory index built from content modules

* Fonts: Fraunces + Newsreader + Libre Franklin (self-hosted via @fontsource or Google Fonts)

* Backend: None

* Database: None (content stored as structured TypeScript data; designed so hundreds/thousands of articles can be added later by dropping in data files)

## 3. Route Definitions

| Route          | Purpose                                                                                         |
| -------------- | ----------------------------------------------------------------------------------------------- |
| /home (`/`)    | Home page: hero, featured, discovery, scientist, event, trending, categories, stats, newsletter |
| /explore       | Discovery hub: random, popular, recently updated, collections, reading paths, Surprise Me       |
| /categories    | All category groups with counts and filtering                                                   |
| /article/:slug | Full article view; invalid slug renders the 404 encyclopedia entry                              |
| /timeline      | Chronological alternate-universe history with era filtering                                     |
| /maps          | Interactive illustrated maps linking to articles                                                |
| /scientists    | Index of fictional scientists linking to their discoveries                                      |
| /search        | Search results page with live query, filters, recent searches                                   |
| /about         | In-character About Mythopedia page                                                              |
| \* (catch-all) | 404 page presented as its own encyclopedia entry                                                |

## 4. API Definitions

No backend APIs. Content is consumed through internal typed accessors instead of network calls. Core content contract (TypeScript):

```typescript
type CategoryGroup =
  | "History" | "Geography" | "Science" | "Biology"
  | "Technology" | "People" | "Civilizations" | "Species";

interface TimelineEvent {
  year: string;        // e.g. "1918", "3rd Era", "c. 1204"
  title: string;
  description: string;
  relatedSlug?: string;
}

interface Reference {
  id: number;
  author: string;
  title: string;
  publication: string;
  year: string;
}

interface ArticleSection {
  heading: string;     // used to build the ToC + anchors
  paragraphs: string[];
  image?: { src: string; caption: string };
  pullQuote?: { text: string; attribution: string };
}

interface Article {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: CategoryGroup;
  tags: string[];
  author: string;      // fictional contributor / scientist name
  publishDate: string; // ISO date
  updatedDate?: string;
  image: string;       // hero illustration URL
  summary: string;
  infobox: { label: string; value: string; relatedSlug?: string }[];
  sections: ArticleSection[];
  timeline?: TimelineEvent[];
  references: Reference[];
  relatedSlugs: string[]; // cross-links to other articles
  views?: number;         // fictional stat for "trending"
}

interface Scientist {
  id: string;
  name: string;
  slug: string;          // routes to their article
  discovery: string;
  era: string;
  portrait: string;
  bio: string;
}
```

Accessor functions (pure, synchronous) used across the app:
`getAllArticles()`, `getArticleBySlug(slug)`, `getArticlesByCategory(cat)`, `getRandomArticle()`, `getRelatedArticles(slug)`, `searchArticles(query, categoryFilter?)`, `getScientists()`, `getTimelineEvents()`, `dailySeeded(list, dateSeed)`.

## 5. Server Architecture Diagram

Not applicable — there is no server. The app is deployed as static files (HTML/JS/CSS + assets) to any static host/CDN.

## 6. Data Model

### 6.1 Data Model Definition

Data is in-memory TypeScript, not a relational database. The logical relationships between content entities:

```mermaid
erDiagram
  ARTICLE ||--o{ TIMELINE_EVENT : contains
  ARTICLE ||--o{ REFERENCE : cites
  ARTICLE ||--o{ INFOBOX_ROW : has
  ARTICLE }o--o{ ARTICLE : relatedTo
  CATEGORY ||--o{ ARTICLE : groups
  SCIENTIST ||--o{ ARTICLE : authors
  ARTICLE {
    string id
    string title
    string slug
    string category
    string author
    string publishDate
    string image
    string summary
  }
  TIMELINE_EVENT {
    string year
    string title
    string description
    string relatedSlug
  }
  REFERENCE {
    int id
    string author
    string title
    string publication
    string year
  }
  INFOBOX_ROW {
    string label
    string value
    string relatedSlug
  }
  CATEGORY {
    string name
    string icon
    string description
  }
  SCIENTIST {
    string id
    string name
    string slug
    string discovery
    string era
  }
```

### 6.2 Data Definition Language

No SQL/DDL — persistence is limited to browser `localStorage`. Content is authored as typed data files under `src/content/`:

* `src/content/articles/*.ts` — one file per article (or grouped), each exporting an `Article` object; a central `src/content/index.ts` aggregates them into `getAllArticles()`.

* `src/content/scientists.ts` — array of `Scientist`.

* `src/content/categories.ts` — category metadata (name, icon, description, color chip).

* `src/content/timeline.ts` — global timeline events (may be composed from per-article timelines).

Client-side persisted keys:

```typescript
// localStorage schema
"myth.theme"           => "light" | "dark"
"myth.recentSearches"  => string[]   // most recent first, capped at 8
```

This modular content architecture lets hundreds or thousands of articles be added later by dropping new typed files into `src/content/articles/` with zero changes to rendering, routing, or search logic.
