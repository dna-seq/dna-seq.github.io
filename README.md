# just-dna.life

The website of the Just-DNA ecosystem: [Just-DNA-Lite](https://github.com/dna-seq/just-dna-lite), the
[module catalog](https://module-registry.just-dna.life/ui/),
[just-module-creator](https://github.com/dna-seq/just-module-creator) and
[just-prs](https://github.com/dna-seq/just-prs). Live at <https://just-dna.life>.

A static site built with [Bun](https://bun.sh) and TypeScript. Pages are React components rendered to
plain HTML at build time; the browser gets that HTML, one stylesheet and a 1 KB script for the tabs
inside pages and the copy buttons. Fonts are self-hosted, so a visit makes no third-party requests.

## Structure

The Development tab groups Foundation models, Developers and Contribute. Each page keeps its own URL. The standalone example at `/cohort/` is a UTF-8 HTML export with a base64-encoded compressed payload.

| Tab | Path | For |
|---|---|---|
| Home | `/` | anyone curious about their genome |
| Your report | `/report/` | individual findings, cohort comparisons, polygenic scores and ancestry |
| Modules | `/modules/` | the catalog, grouped by topic |
| Foundation models | `/models/` | local KronGenome predictions, model cards and research limits |
| Get started | `/start/` | getting a genome file, installing, the demo |
| Contribute | `/contribute/` | writing and publishing modules with just-module-creator |
| Developers | `/developers/` | libraries, AI assistant plugins and MCP servers, repositories |
| Blog | `/blog/` | development milestones, screenshots and links to the code |
| FAQ | `/faq/` | searchable answers adapted from the app FAQ, with individual links |
| About | `/about/` | why the project exists, its people; `/history/` covers the first generation |

Longer pages split into tabs of their own; each has an address (`/report/#report-scores`).

## Develop

```bash
bun install
bun run dev        # http://localhost:4321, rebuilds on every change under src/ and public/
bun run check      # typecheck, build, and fail on broken internal links
```

## Layout

| Path | What |
|---|---|
| `src/pages/` | one file per tab, `history.tsx`, the 404 page, and `index.ts`, the list of pages and of old URLs that redirect |
| `src/components/` | `Chrome.tsx` (the masthead with the tab row, the footer, meta tags) and `bits.tsx` (icons, code blocks, switchers) |
| `src/site.ts` | every outbound link, in one place |
| `src/data/catalog.json` | snapshot of the module registry, rendered on the Modules tab |
| `src/styles/` | `tokens.css` (colours, type, spacing), `base.css`, and `site.css`, the components |
| `src/client/main.ts` | the only browser script; the site reads fine without it |
| `public/` | copied as is: images, `CNAME`, and the first-generation archive pages (`example/`, `dna-stories/`) |
| `scripts/` | `build.ts`, `dev.ts`, `check-links.ts`, `refresh-catalog.ts`, `social-card.ts` |

## Design

The design was made with the [Hallmark](https://github.com/Nutlope/hallmark) design skill, theme "Dose":
neutral paper, four logo colours, Schibsted Grotesk for headings, Instrument Sans for text and DM Mono for
genome data. The first lines of `src/styles/site.css` record the choices and the rules deliberately
waived; keep them when editing. Every colour and font goes through a token in `tokens.css`. The site is
light only. Actions use blue, selected tabs green, chart highlights gold and brand details red. The `--logo-*` tokens are the PyMOL rainbow of
the logo render, measured as the median lit colour of each hue band.

None of the three fonts has Greek letters, so the ε in a module title such as "APOE type (ε2, ε3, ε4)"
falls back to the system font. Topic grouping on the Modules tab uses a map from module name to topic in
`src/pages/modules.tsx`; a new catalog module lands under "More topics" until it is added there.

## The catalog snapshot

The registry API sends no CORS headers, so the page cannot read it from the browser. `bun run catalog`
writes `src/data/catalog.json`; the Pages workflow runs it before every build and once a day, so the live
site is at most a day behind the registry without a commit. If the registry is unreachable, the build
uses the committed snapshot.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/pages.yml` (the repository's Pages
source is "GitHub Actions"). The custom domain is `just-dna.life`; project sites of other `dna-seq`
repositories appear under it (for example `/just-dna-compiler/`), so do not add a top-level folder with
the same name as a repository that publishes Pages.

## Images

The homepage uses the [original graphical abstract](https://github.com/dna-seq/just-dna-lite/blob/8d05785c16f472065acef56846b802daf58174be/docs/manuscript/v0.9/figures/graphical-abstract.svg)
from 25 December 2026. Its catalog counts are historical. The caption reads the current count from the registry snapshot.

Report and catalog WebPs in `public/img/` use [manuscript v0.9 figures 1, 3, 4, 5, 6, S2 and S3](https://github.com/dna-seq/just-dna-lite/tree/8d05785c16f472065acef56846b802daf58174be/docs/manuscript/v0.9/figures)
at 2100 px wide. The cohort and sample editor use the same revision’s `images/` screenshots of the authors’
public genomes. `bun run build && bun scripts/social-card.ts` re-renders `public/img/social-card.png`
(the link preview) from the site's own stylesheet; it needs a local Chrome.

## Publishing development updates

Add a record to `src/data/posts.json` using an existing entry as a template. Choose a unique lowercase slug
and keep it stable once published. The build renders `/blog/<slug>/index.html`, the archive, the three latest
milestones on the homepage and `/blog/feed.xml`. Use the feature milestone for `date` and the real publication
day for `published`, both in YYYY-MM-DD format. Link to the supporting commit or registry entry.

Store screenshots in `public/img/blog/` as WebP or JPEG. Record their pixel dimensions, alt text and a caption
that identifies later screenshots or simulated examples. For large images, add a 680px-wide WebP at
`public/img/blog/thumbs/<slug>.webp`. Without it the archive uses the original. The examples of the Family
and score summary components use synthetic fixtures rendered with the Just-DNA-Lite UI at 8d05785c.
Run `bun run check` before pushing. No database or browser-side router is needed.
