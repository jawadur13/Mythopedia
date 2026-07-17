import type { Article, CategoryGroup } from "../content/types";
import { getAllArticles } from "../content";

export interface SearchResult {
  article: Article;
  score: number;
}

// Terms that deadpan-return "no results" as an easter egg.
const FORBIDDEN = new Set([
  "earth",
  "reality",
  "real life",
  "the real world",
  "actual",
]);

export function isForbiddenQuery(query: string): boolean {
  return FORBIDDEN.has(query.trim().toLowerCase());
}

export function searchArticles(
  query: string,
  categoryFilter?: CategoryGroup | "All"
): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  if (isForbiddenQuery(q)) return [];

  const terms = q.split(/\s+/).filter(Boolean);
  const pool = getAllArticles().filter(
    (a) => !categoryFilter || categoryFilter === "All" || a.category === categoryFilter
  );

  const results: SearchResult[] = [];
  for (const article of pool) {
    const title = article.title.toLowerCase();
    const subtitle = article.subtitle.toLowerCase();
    const summary = article.summary.toLowerCase();
    const tags = article.tags.join(" ").toLowerCase();
    const category = article.category.toLowerCase();

    let score = 0;
    for (const term of terms) {
      if (title === term) score += 60;
      if (title.startsWith(term)) score += 30;
      if (title.includes(term)) score += 20;
      if (subtitle.includes(term)) score += 8;
      if (tags.includes(term)) score += 10;
      if (category.includes(term)) score += 6;
      if (summary.includes(term)) score += 4;
    }
    if (score > 0) results.push({ article, score });
  }

  return results.sort(
    (a, b) => b.score - a.score || b.article.views - a.article.views
  );
}

export function getSuggestions(query: string, limit = 6): Article[] {
  return searchArticles(query).slice(0, limit).map((r) => r.article);
}

// Splits text into segments, marking which ones match the query terms.
export function highlightSegments(
  text: string,
  query: string
): { text: string; match: boolean }[] {
  const q = query.trim();
  if (!q) return [{ text, match: false }];
  const terms = q
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (terms.length === 0) return [{ text, match: false }];

  const re = new RegExp(`(${terms.join("|")})`, "gi");
  const parts = text.split(re);
  return parts
    .filter((p) => p !== "")
    .map((part) => ({ text: part, match: re.test(part) && terms.some((t) => new RegExp(t, "i").test(part)) }));
}
