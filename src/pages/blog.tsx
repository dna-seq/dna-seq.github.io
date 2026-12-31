import { existsSync } from "node:fs";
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
      {entries.map(post => (
        <li key={post.slug}>
          <a href={postPath(post)}>
            <div className="post-thumb">
              <img src={thumbnail(post)} className={post.height > post.width && post.width > 600 ? "portrait" : undefined} alt="" width={post.width} height={post.height} loading="lazy" />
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
    <section className="section" id="updates" aria-labelledby="latest-title">
      <div className="container">
        <div className="post-heading">
          <h2 id="latest-title">From the development blog</h2>
          <a href="/blog/">All updates →</a>
        </div>
        <PostList entries={posts.slice(0, 3)} />
      </div>
    </section>
  );
}

export function BlogPage({ assets }: { assets: Assets }) {
  return (
    <Chrome assets={assets} meta={{ tab: "blog", path: "/blog/", title: "Development blog · Just-DNA-Lite",
      description: "See what changed in Just-DNA-Lite, with screenshots, examples and links to the code." }}>
      <section className="section">
        <div className="container">
          <div className="post-heading">
            <h1>Development blog</h1>
            <a className="btn btn--small" href="/blog/feed.xml">RSS feed</a>
          </div>
          <p className="lead">What changed in Just-DNA-Lite, one screenshot at a time.</p>
          <p className="small post-note">Dates mark development milestones. We published the first collection on 31 December 2026. Some screenshots show a later interface.</p>
          <PostList entries={posts} />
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
        <nav className="post-nav" aria-label="More posts">
          {older && <a href={postPath(older)}>← {older.title}</a>}
          {newer && <a href={postPath(newer)}>{newer.title} →</a>}
        </nav>
      </article>
    </Chrome>
  );
}
