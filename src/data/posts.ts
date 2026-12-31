import entries from "./posts.json" with { type: "json" };
import { links } from "../site.ts";

export type Post = (typeof entries)[number];
export const posts = [...entries].sort((a, b) => b.date.localeCompare(a.date));
export const postPath = (post: Post) => `/blog/${post.slug}/`;
const dates = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const displayDate = (date: string) => dates.format(new Date(date));

const seen = new Set<string>();
for (const post of posts) {
  if (seen.has(post.slug) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)) throw new Error(`Invalid or repeated post slug: ${post.slug}`);
  seen.add(post.slug);
  for (const date of [post.date, post.published]) {
    if (new Date(date).toISOString().slice(0, 10) !== date) throw new Error(`Invalid blog date: ${date}`);
  }
}

// Feed readers use publication dates. The archive uses the date of each feature.
export function blogFeed(): string {
  const xml = (s: string) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  const items = [...posts].sort((a,b) => b.published.localeCompare(a.published)).map(post => {
    const url = links.site + postPath(post);
    return `<item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(post.published).toUTCString()}</pubDate>
      <description>${xml(post.lead)}</description>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>Just-DNA-Lite development blog</title>
  <link>${links.site}/blog/</link>
  <description>New features and examples from Just-DNA-Lite.</description>
  ${items.join("\n")}
</channel></rss>`;
}
