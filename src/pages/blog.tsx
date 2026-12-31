import { existsSync } from "node:fs";
import { links } from "../site.ts";
import type { Assets } from "../page-types.ts";
import { Chrome } from "../components/Chrome.tsx";
import { posts, postPath, displayDate, type Post } from "../data/posts.ts";

function thumbnail(post: Post) {
  const path = `/img/blog/thumbs/${post.slug}.webp`;
  return existsSync(new URL("../../public" + path, import.meta.url)) ? path : post.image;
}

function PostList({ entries }: { entries: Post[] }) {
  return (
    <ul className="post-list">
      {entries.map((post, index) => (
        <li key={post.slug}>
          <a href={postPath(post)}>
            <div className="post-thumb">
              <img src={index === 0 ? post.image : thumbnail(post)} className={post.height > post.width && post.width > 600 ? "portrait" : undefined} alt="" width={post.width} height={post.height} loading={index === 0 ? "eager" : "lazy"} />
            </div>
            <span className="post-date"><time dateTime={post.date}>{displayDate(post.date)}</time> · {post.topic}</span>
            <h2>{post.title}</h2>
            <p>{post.lead}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function RecentPosts() {
  return (
    <section id="updates" aria-labelledby="latest-title">
      <h2 id="latest-title"><a href="/blog/">Latest from the blog →</a></h2>
      <ul>
        {posts.slice(0, 3).map(post => (
          <li key={post.slug}><a href={postPath(post)}>{post.title}</a></li>
        ))}
      </ul>
    </section>
  );
}

function Subscribe() {
  const feed = links.site + "/blog/feed.xml";
  return (
    <aside className="subscribe" id="subscribe" aria-labelledby="subscribe-title">
      <h2 id="subscribe-title">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="5" cy="19" r="2.6" fill="currentColor" />
          <path d="M3 11a10 10 0 0 1 10 10M3 4a17 17 0 0 1 17 17" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
        Subscribe
      </h2>
      <p>Get new Just-DNA-Lite posts in your inbox or feed reader.</p>
      <details>
        <summary>Subscribe by email</summary>
        <p>Copy the feed address below. Paste it into <a href={links.blogtrottr} target="_blank" rel="noopener noreferrer">Blogtrottr</a>, enter your email and choose a delivery schedule.</p>
        <p>Blogtrottr manages your subscription. Its free plan includes ads.</p>
      </details>
      <a href={links.feedly + encodeURIComponent(feed)}>Follow on Feedly ↗</a>
      <div className="feed-address">
        <a href="/blog/feed.xml">RSS feed</a>
        <button type="button" hidden data-copy aria-live="polite">Copy</button>
        <code>{feed}</code>
      </div>
    </aside>
  );
}

export function BlogPage({ assets }: { assets: Assets }) {
  return (
    <Chrome assets={assets} meta={{ tab: "blog", path: "/blog/", title: "Development blog · Just-DNA-Lite",
      description: "See what changed in Just-DNA-Lite, with screenshots, examples and links to the code." }}>
      <section className="section">
        <div className="container journal">
          <div className="post-heading">
            <h1>Development blog</h1>
            <span>Just-DNA-Lite team</span>
          </div>
          <div className="feed-layout">
            <Subscribe />
            <div>
              <p className="small post-note">Latest features first · {posts.length} posts</p>
              <PostList entries={posts} />
              <p className="small">Dates mark development milestones. Some screenshots show a later version.</p>
            </div>
          </div>
        </div>
      </section>
    </Chrome>
  );
}

export function PostPage({ assets, post }: { assets: Assets; post: Post }) {
  const index = posts.indexOf(post);
  const older = posts[index + 1];
  const newer = posts[index - 1];
  return (
    <Chrome assets={assets} meta={{ tab: "blog", path: postPath(post), title: post.title + " · Just-DNA-Lite",
      description: post.lead, image: post.image, published: post.published }}>
      <article className="container section post">
        <header>
          <div className="post-share">
            <a href="/blog/">← Development blog</a>
            <a href="#subscribe">Subscribe</a>
            <button type="button" className="btn btn--small" data-copy-link hidden aria-live="polite">Copy link</button>
          </div>
          <p className="post-date">{post.topic} · <time dateTime={post.date}>{displayDate(post.date)}</time></p>
          <h1>{post.title}</h1>
          <p className="lead">{post.lead}</p>
        </header>
        <figure>
          <a href={post.image}><img src={post.image} alt={post.alt} width={post.width} height={post.height} /></a>
          <figcaption className="small">{post.caption} <a href={post.image}>Full size</a></figcaption>
        </figure>
        <div className="post-body">
          <p>{post.detail}</p>
          <div className="actions">
            <a className="btn btn--small" href={post.href}>{post.action}</a>
            <a href={post.source}>{post.sourceLabel}</a>
          </div>
          <p className="small">Published <time dateTime={post.published}>{displayDate(post.published)}</time> by the Just-DNA-Lite team.</p>
        </div>
        <Subscribe />
        <nav className="post-nav" aria-label="More posts">
          {older && <a href={postPath(older)}>← {older.title}</a>}
          {newer && <a href={postPath(newer)}>{newer.title} →</a>}
        </nav>
      </article>
    </Chrome>
  );
}
