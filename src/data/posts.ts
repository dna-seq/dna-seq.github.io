import entries from "./posts.json" with { type: "json" };
import { links } from "../site.ts";

export interface PostFigure {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface PostCode {
  caption: string;
  content: string;
}

export interface PostTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface PostSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  figure?: PostFigure;
  code?: PostCode;
  table?: PostTable;
  note?: string;
}

export interface PostRepo {
  label: string;
  href: string;
}

export interface Post {
  slug: string;
  date: string;
  published: string;
  topic: string;
  title: string;
  lead: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  sections: PostSection[];
  showResources?: boolean;
  repos: PostRepo[];
  action: string;
  href: string;
  sourceLabel: string;
  source: string;
}

export const posts: Post[] = [...(entries as Post[])].sort((a, b) => b.date.localeCompare(a.date));
export const postPath = (post: Post) => `/blog/${post.slug}/`;
const dates = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const displayDate = (date: string) => dates.format(new Date(date));

export function readingMinutes(post: Post): number {
  const parts: string[] = [post.title, post.lead];
  for (const section of post.sections) {
    parts.push(section.heading, ...section.paragraphs);
    if (section.bullets) parts.push(...section.bullets);
    if (section.note) parts.push(section.note);
  }
  const words = parts.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 210));
}

const seen = new Set<string>();
for (const post of posts) {
  if (seen.has(post.slug) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)) {
    throw new Error(`Invalid or repeated post slug: ${post.slug}`);
  }
  seen.add(post.slug);
  for (const date of [post.date, post.published]) {
    if (new Date(date).toISOString().slice(0, 10) !== date) {
      throw new Error(`Invalid blog date: ${date}`);
    }
  }
  if (post.sections.length === 0) {
    throw new Error(`Blog post "${post.slug}" must have at least one section`);
  }
}

// Feed readers use publication dates. The archive uses the date of each feature.
export function blogFeed(): string {
  const xml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const items = [...posts]
    .sort((a, b) => b.published.localeCompare(a.published) || b.date.localeCompare(a.date))
    .map((post) => {
      const url = links.site + postPath(post);
      return `<item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <category>${xml(post.topic)}</category>
      <pubDate>${new Date(post.published).toUTCString()}</pubDate>
      <description>${xml(post.lead)}</description>
    </item>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Just-DNA-Lite development blog</title>
  <link>${links.site}/blog/</link>
  <description>Deep dives into new features, architecture, benchmarks and ecosystem updates from Just-DNA-Seq.</description>
  ${items.join("\n")}
</channel></rss>`;
}
