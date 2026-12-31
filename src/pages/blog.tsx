import type { ReactNode } from "react";
import { links } from "../site.ts";
import type { Assets } from "../page-types.ts";
import { Code } from "../components/bits.tsx";
import { Chrome } from "../components/Chrome.tsx";
import { posts, postPath, displayDate, readingMinutes, type Post, type PostSection } from "../data/posts.ts";

/**
 * Render lightweight inline markup (`code`, **bold**, *italic*, [text](url)) as React nodes
 * without dangerouslySetInnerHTML, keeping every internal link checkable by check-links.ts.
 */
function RichText({ text }: { text: string }) {
  const tokenPattern = /(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenPattern);
  const nodes: ReactNode[] = parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={idx}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx}>
          <RichText text={part.slice(2, -2)} />
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx}>
          <RichText text={part.slice(1, -1)} />
        </em>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const external = /^https?:\/\//.test(href ?? "");
      return external ? (
        <a key={idx} href={href} target="_blank" rel="noopener noreferrer">
          <RichText text={label ?? ""} />
        </a>
      ) : (
        <a key={idx} href={href}>
          <RichText text={label ?? ""} />
        </a>
      );
    }
    return part;
  });
  return <>{nodes}</>;
}

function SectionBlock({ section }: { section: PostSection }) {
  return (
    <section className="post-section" aria-labelledby={section.id}>
      <h2 id={section.id}>{section.heading}</h2>
      {section.paragraphs.map((p, idx) => (
        <p key={idx}>
          <RichText text={p} />
        </p>
      ))}
      {section.bullets && section.bullets.length > 0 && (
        <ul className="post-bullets">
          {section.bullets.map((item, idx) => (
            <li key={idx}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      )}
      {section.table && (
        <div className="post-table-wrap">
          <table className="index post-table">
            <caption>{section.table.caption}</caption>
            <thead>
              <tr>
                {section.table.headers.map((header, idx) => (
                  <th key={idx} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) =>
                    cIdx === 0 ? (
                      <th key={cIdx} scope="row">
                        <RichText text={cell} />
                      </th>
                    ) : (
                      <td key={cIdx} data-label={section.table?.headers[cIdx]}>
                        <RichText text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.code && <Code caption={section.code.caption}>{section.code.content}</Code>}
      {section.figure && (
        <figure className="post-figure">
          <a href={section.figure.src} data-image-open target="_blank" rel="noopener noreferrer">
            <img
              src={section.figure.src}
              alt={section.figure.alt}
              width={section.figure.width}
              height={section.figure.height}
              loading="lazy"
            />
          </a>
          <figcaption className="small">
            {section.figure.caption} <a href={section.figure.src} data-image-open target="_blank" rel="noopener noreferrer">Full size</a>
          </figcaption>
        </figure>
      )}
      {section.note && (
        <p className="note">
          <RichText text={section.note} />
        </p>
      )}
    </section>
  );
}

function PostList({ entries }: { entries: Post[] }) {
  return (
    <ul className="post-list">
      {entries.map((post, index) => (
        <li key={post.slug}>
          <a href={postPath(post)}>
            <div className="post-thumb">
              <img
                src={post.image}
                className={post.height > post.width && post.width > 600 ? "portrait" : undefined}
                alt=""
                width={post.width}
                height={post.height}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
            <span className="post-date">
              <time dateTime={post.date}>{displayDate(post.date)}</time> · {post.topic} · {readingMinutes(post)} min read
            </span>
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
      <h2 id="latest-title">
        <a className="btn btn--small hero-control" href="/blog/">Latest from the blog</a>
      </h2>
      <ul>
        {posts.slice(0, 3).map((post) => (
          <li key={post.slug}>
            <a href={postPath(post)}>{post.title}</a>
          </li>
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
        <p>Copy this feed address:</p>
        <div className="feed-copy-box">
          <code>{feed}</code>
          <button type="button" hidden data-copy aria-live="polite">
            Copy
          </button>
        </div>
        <p>
          Paste it into{" "}
          <a href={links.blogtrottr} target="_blank" rel="noopener noreferrer">
            Blogtrottr
          </a>
          , enter your email and choose a delivery schedule.
        </p>
        <p className="small">Blogtrottr manages your subscription. Its free plan includes ads.</p>
      </details>
      <a href={links.feedly + encodeURIComponent(feed)} target="_blank" rel="noopener noreferrer">
        Follow on Feedly ↗
      </a>
      <div className="feed-address">
        <a href="/blog/feed.xml">RSS feed</a>
        <div className="feed-copy-box">
          <code>{feed}</code>
          <button type="button" hidden data-copy aria-live="polite">
            Copy
          </button>
        </div>
      </div>
    </aside>
  );
}

function shortDate(iso: string): string {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

function BlogToc({ entries }: { entries: Post[] }) {
  return (
    <nav className="blog-index-toc" aria-labelledby="blog-toc-title">
      <h2 id="blog-toc-title">Latest posts ({entries.length})</h2>
      <ol>
        {entries.map((post) => (
          <li key={post.slug}>
            <a href={postPath(post)}>
              <time dateTime={post.date}>{shortDate(post.date)}</time>
              <span>{post.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function BlogPage({ assets }: { assets: Assets }) {
  return (
    <Chrome
      assets={assets}
      meta={{
        tab: "blog",
        path: "/blog/",
        title: "Development blog · Just-DNA-Lite",
        description:
          "Feature deep dives, screenshots, architectural notes and validation results across Just-DNA-Lite and the dna-seq ecosystem.",
      }}
    >
      <section className="section">
        <div className="container journal">
          <div className="post-heading">
            <h1>Development blog</h1>
            <span>Just-DNA-Seq team · July – December 2026</span>
          </div>
          <div className="feed-layout">
            <div className="feed-sidebar">
              <Subscribe />
              <BlogToc entries={posts} />
            </div>
            <div>
              <p className="small post-note">
                Core features across Just-DNA-Lite and its companion libraries · {posts.length} illustrated technical posts
              </p>
              <PostList entries={posts} />
              <p className="small">
                Posts are dated along the second half of 2026 to trace the arc of major platform milestones. Screenshots show the current
                Astro + SolidJS interface and v0.9 manuscript figures.
              </p>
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
  const mins = readingMinutes(post);
  return (
    <Chrome
      assets={assets}
      meta={{
        tab: "blog",
        path: postPath(post),
        title: post.title + " · Just-DNA-Lite",
        description: post.lead,
        image: post.image,
        published: post.published,
      }}
    >
      <article className="container section post">
        <header>
          <div className="post-share">
            <a href="/blog/">← Development blog</a>
            <a href="#subscribe">Subscribe</a>
            <button type="button" className="btn btn--small" data-copy-link hidden aria-live="polite">
              Copy link
            </button>
          </div>
          <p className="post-date">
            {post.topic} · <time dateTime={post.date}>{displayDate(post.date)}</time> · {mins} min read
          </p>
          <h1>{post.title}</h1>
          <p className="lead">{post.lead}</p>
          {post.sections.length > 1 && (
            <nav className="post-toc" aria-label="In this post">
              <span>In this post:</span>
              {post.sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.heading}
                </a>
              ))}
            </nav>
          )}
        </header>
        <figure className="post-hero-figure">
          <a href={post.image} data-image-open target="_blank" rel="noopener noreferrer">
            <img src={post.image} alt={post.alt} width={post.width} height={post.height} fetchPriority="high" />
          </a>
          <figcaption className="small">
            {post.caption} <a href={post.image} data-image-open target="_blank" rel="noopener noreferrer">Full size</a>
          </figcaption>
        </figure>
        <div className="post-body">
          {post.sections.map((section) => (
            <SectionBlock key={section.id} section={section} />
          ))}
          {post.showResources !== false && post.repos.length > 0 && (
            <div className="post-repos">
              <h3>Repositories &amp; documentation</h3>
              <ul>
                {post.repos.map((repo) => (
                  <li key={repo.href}>
                    <a href={repo.href} target="_blank" rel="noopener noreferrer">
                      {repo.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {post.showResources !== false && (
            <div className="actions post-actions">
              <a
                className="btn btn--small btn--primary"
                href={post.href}
                {...(/^https?:\/\//.test(post.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {post.action}
              </a>
              <a className="btn btn--small" href={post.source} target="_blank" rel="noopener noreferrer">
                {post.sourceLabel} ↗
              </a>
            </div>
          )}
          <p className="small">
            Milestone dated <time dateTime={post.date}>{displayDate(post.date)}</time> · Published{" "}
            <time dateTime={post.published}>{displayDate(post.published)}</time> by the Just-DNA-Seq team.
          </p>
        </div>
        <Subscribe />
        <nav className="post-nav" aria-label="More posts">
          {older ? <a href={postPath(older)}>← {older.title}</a> : <span />}
          {newer ? <a href={postPath(newer)}>{newer.title} →</a> : <span />}
        </nav>
        <dialog className="image-viewer" data-image-viewer aria-label="Image preview">
          <div className="image-viewer-toolbar">
            <a className="btn btn--small" href={post.image} target="_blank" rel="noopener noreferrer" data-image-original>Open original ↗</a>
            <button type="button" className="btn btn--small" data-image-close>Close <span aria-hidden="true">×</span></button>
          </div>
          <img alt="" data-image-preview />
        </dialog>
      </article>
    </Chrome>
  );
}
