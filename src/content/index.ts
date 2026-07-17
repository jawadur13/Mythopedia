import type { Article, CategoryGroup, TimelineEvent } from "./types";
import {
  reverseGravity,
  gravityBatteries,
  liquidMagnets,
  timeRecycling,
  wifiTrees,
  cloudFarming,
} from "./articles/science";
import {
  rubberDuckWar,
  breadRevolution,
  coffeeMigration,
  sockIndependence,
} from "./articles/history";
import {
  floatingMountains,
  republicOfCoffee,
  bananaEmpire,
  moonStarbucks,
} from "./articles/geography";
import {
  flyingPenguins,
  domesticTRex,
  crystalWhales,
  invisibleElephants,
  electricSheep,
} from "./articles/biology";
import {
  telepathicPhones,
  portableWormholes,
  memoryPrinters,
  dreamRecorders,
} from "./articles/technology";
import { ameliaQuartz, instituteOfImpossibleResearch } from "./articles/people";

// The master registry. Add new articles by importing and appending here.
export const articles: Article[] = [
  // Science
  reverseGravity,
  gravityBatteries,
  liquidMagnets,
  timeRecycling,
  wifiTrees,
  cloudFarming,
  // History
  rubberDuckWar,
  breadRevolution,
  coffeeMigration,
  sockIndependence,
  // Geography & Civilizations
  floatingMountains,
  republicOfCoffee,
  bananaEmpire,
  moonStarbucks,
  instituteOfImpossibleResearch,
  // Biology & Species
  flyingPenguins,
  domesticTRex,
  crystalWhales,
  invisibleElephants,
  electricSheep,
  // Technology
  telepathicPhones,
  portableWormholes,
  memoryPrinters,
  dreamRecorders,
  // People
  ameliaQuartz,
];

const bySlug = new Map(articles.map((a) => [a.slug, a]));

export function getAllArticles(): Article[] {
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return bySlug.get(slug);
}

export function getArticlesByCategory(category: CategoryGroup): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getCategoryCount(category: CategoryGroup): number {
  return articles.filter((a) => a.category === category).length;
}

export function getRelatedArticles(slug: string): Article[] {
  const article = bySlug.get(slug);
  if (!article) return [];
  return article.relatedSlugs
    .map((s) => bySlug.get(s))
    .filter((a): a is Article => Boolean(a));
}

export function getNewestArticles(limit = 6): Article[] {
  return [...articles]
    .sort(
      (a, b) =>
        new Date(b.updatedDate ?? b.publishDate).getTime() -
        new Date(a.updatedDate ?? a.publishDate).getTime()
    )
    .slice(0, limit);
}

export function getTrendingArticles(limit = 6): Article[] {
  return [...articles].sort((a, b) => b.views - a.views).slice(0, limit);
}

export function getMostViewed(limit = 8): Article[] {
  return getTrendingArticles(limit);
}

// Deterministic pseudo-random pick seeded by the calendar day.
function daySeed(offset = 0): number {
  const now = new Date();
  const seed =
    now.getFullYear() * 1000 + (now.getMonth() + 1) * 40 + now.getDate() + offset;
  // xorshift-ish scramble
  let x = seed;
  x ^= x << 13;
  x ^= x >> 17;
  x ^= x << 5;
  return Math.abs(x);
}

export function getDailyArticle(offset = 0): Article {
  return articles[daySeed(offset) % articles.length];
}

export function getRandomArticle(exceptSlug?: string): Article {
  const pool = exceptSlug ? articles.filter((a) => a.slug !== exceptSlug) : articles;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function pickDaily<T>(list: T[], offset = 0): T {
  return list[daySeed(offset) % list.length];
}

// Aggregate all article timelines into one global, de-duplicated chronology.
export function getGlobalTimeline(): (TimelineEvent & { source: string; sourceSlug: string })[] {
  const events: (TimelineEvent & { source: string; sourceSlug: string })[] = [];
  for (const a of articles) {
    for (const e of a.timeline ?? []) {
      events.push({ ...e, source: a.title, sourceSlug: a.slug });
    }
  }
  const seen = new Set<string>();
  const unique = events.filter((e) => {
    const key = `${e.year}::${e.title}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return unique.sort((a, b) => parseYear(a.year) - parseYear(b.year));
}

function parseYear(year: string): number {
  const match = year.match(/-?\d{1,4}/);
  return match ? parseInt(match[0], 10) : 0;
}

export function getTotalReferences(): number {
  return articles.reduce((sum, a) => sum + a.references.length, 0);
}

export * from "./types";
export { categories, categoryIndex } from "./categories";
