export type CategoryGroup =
  | "History"
  | "Geography"
  | "Science"
  | "Biology"
  | "Technology"
  | "People"
  | "Civilizations"
  | "Species";

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  relatedSlug?: string;
}

export interface Reference {
  id: number;
  author: string;
  title: string;
  publication: string;
  year: string;
}

export interface InfoboxRow {
  label: string;
  value: string;
  relatedSlug?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  image?: { src: string; caption: string };
  pullQuote?: { text: string; attribution: string };
}

export interface Article {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  category: CategoryGroup;
  tags: string[];
  author: string;
  publishDate: string;
  updatedDate?: string;
  image: string;
  summary: string;
  infobox: InfoboxRow[];
  sections: ArticleSection[];
  timeline?: TimelineEvent[];
  references: Reference[];
  relatedSlugs: string[];
  views: number;
}

export interface Scientist {
  id: string;
  name: string;
  slug: string;
  discovery: string;
  era: string;
  portrait: string;
  bio: string;
  affiliation: string;
}

export interface CategoryMeta {
  name: CategoryGroup;
  icon: string;
  description: string;
  blurb: string;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  slugs: string[];
}

export interface ReadingPath {
  id: string;
  title: string;
  description: string;
  steps: { slug: string; note: string }[];
}
