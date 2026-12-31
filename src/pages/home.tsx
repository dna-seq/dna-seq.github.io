import type { Assets } from "../page-types.ts";
import { catalog } from "../data/catalog.ts";
import { links, site } from "../site.ts";
import { Play, Shot, Switch } from "../components/bits.tsx";
import { Chrome } from "../components/Chrome.tsx";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container age-hero">
        <div className="split-copy">
          <h1 id="hero-title">Your genome, in context.</h1>
          <p className="lead">Compare DNA variants across people and see when conditions first appear in population health records.</p>
          <p>Keep your DNA file on your computer with Just-DNA-Lite. Try the demo with two public genomes.</p>
          <div className="actions">
            <a className="btn btn--primary" href={links.demo}>Try the demo</a>
            <a className="btn" href="/start/">Install locally</a>
          </div>
          <div className="hero-links">
            <a href="#explore">Explore by question</a>
            <a href="#new">What’s new since June</a>
          </div>
        </div>
        <figure className="age-example">
          <figcaption>
            <strong>Ages and risks</strong>
            <a href="/report/#report-ages">Read the full chart</a>
          </figcaption>
          <div className="age-scroll" role="region" aria-label="Scroll across the report to compare both genomes" tabIndex={0}>
            <a className="age-preview" href="/img/6-ages-and-risks.webp">
              <img src="/img/6-ages-and-risks.webp" width={2100} height={2149} fetchPriority="high"
                alt="Open the full chart. Ages at first record in England alongside Anton’s and Livia’s variants for acne, eczema, wrist fracture and migraine." />
            </a>
          </div>
          <p className="small">Each dot marks the median age at first record in <a href={links.ageStudy}>England</a>. The bar spans the middle 50%. Neither predicts an individual’s age of onset.</p>
          <Switch id="example" label="Explore a row" panels={[
            { id: "migraine", label: "Migraine", body: <p>The app inferred T/T in <b>TRPM8</b> for both people from nearby DNA. The study compares the odds for two copies with zero copies. The 1.22× figure is not a probability.</p> },
            { id: "eczema", label: "Eczema", body: <p>The report highlights <b>RTEL1</b> for Anton and <b>TRAF3</b> for Livia. Each column shows the variant with the largest reported increase in odds for that person.</p> },
            { id: "acne", label: "Acne", body: <p>There’s an age range but no odds estimate. The studies do not say how the odds change with each extra copy, so the report leaves that question open.</p> },
          ]} />
        </figure>
      </div>
    </section>
  );
}

/**
 * Where data moves: studies and modules travel in, the genome file never leaves the dashed line.
 * The ordered list under it carries every fact and replaces the drawing on narrow screens.
 */
function GenomeMap() {
  return (
    <section className="section map" aria-labelledby="map-title">
      <div className="container">
        <h2 id="map-title">Studies come in. Your file stays.</h2>
        <svg className="map-drawing" viewBox="0 0 1200 470" role="img" aria-label="Diagram of how Just-DNA works: published studies become modules in the catalog; you install the modules you choose; a sequencing service gives you your genome file; Just-DNA-Lite reads the file with the modules on your computer and writes your report. Nothing inside your computer is uploaded.">
          <defs>
            <marker id="map-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path className="map-head" d="M0 0 10 5 0 10z" />
            </marker>
          </defs>

          <rect className="map-home" x="610" y="12" width="578" height="446" rx="22" />
          <text className="map-home-label" x="638" y="50">Your computer</text>
          <text className="map-home-note" x="638" y="438">Nothing inside this line is uploaded</text>

          <rect className="map-node map-node--studies" x="12" y="40" width="250" height="168" rx="14" />
          <text className="map-title" x="36" y="80">Published studies</text>
          <text className="map-text" x="36" y="112">Papers and ClinVar</text>
          <text className="map-text" x="36" y="140">ClinPGx and CPIC</text>
          <text className="map-text" x="36" y="168">The PGS Catalog</text>

          <rect className="map-node map-node--catalog" x="330" y="64" width="220" height="120" rx="14" />
          <text className="map-title" x="354" y="104">Module catalog</text>
          <text className="map-text" x="354" y="136">{catalog.modules.length} modules, one</text>
          <text className="map-text" x="354" y="162">topic each</text>

          <rect className="map-node map-node--service" x="12" y="300" width="250" height="110" rx="14" />
          <text className="map-title" x="36" y="340">A sequencing service</text>

          <rect className="map-node map-node--lite" x="650" y="74" width="250" height="120" rx="14" />
          <text className="map-step" x="674" y="112">2</text>
          <text className="map-title" x="704" y="112">Just-DNA-Lite</text>
          <text className="map-text" x="674" y="144">reads it with the</text>
          <text className="map-text" x="674" y="170">modules you chose</text>

          <rect className="map-node map-node--file" x="650" y="290" width="250" height="110" rx="14" />
          <text className="map-step" x="674" y="330">1</text>
          <text className="map-title" x="704" y="330">Your genome file</text>
          <text className="map-text" x="674" y="362">a VCF file</text>

          <rect className="map-node map-node--report" x="950" y="74" width="214" height="120" rx="14" />
          <text className="map-step" x="974" y="112">3</text>
          <text className="map-title" x="1004" y="112">Your report</text>
          <text className="map-text" x="974" y="144">with the studies</text>
          <text className="map-text" x="974" y="170">behind each finding</text>

          <path className="map-edge" d="M262 124H322" markerEnd="url(#map-head)" />
          <path className="map-edge" d="M550 124H642" markerEnd="url(#map-head)" />
          <text className="map-edge-label" x="560" y="110">install</text>
          <path className="map-edge" d="M262 355H642" markerEnd="url(#map-head)" />
          <text className="map-edge-label" x="300" y="341">you download it</text>
          <path className="map-edge" d="M775 290V202" markerEnd="url(#map-head)" />
          <text className="map-edge-label" x="788" y="252">read here</text>
          <path className="map-edge" d="M900 134H942" markerEnd="url(#map-head)" />
        </svg>
        <ol className="map-steps">
          <li>
            <h3>Get your genome file</h3>
            <p>From a sequencing service, as a VCF.</p>
          </li>
          <li>
            <h3>Open it in Just-DNA-Lite</h3>
            <p>Free, on Linux, macOS or Windows.</p>
          </li>
          <li>
            <h3>Read your report</h3>
            <p>Each finding names its studies.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function WhatsNew() {
  return (
    <section className="section" id="new" aria-labelledby="new-title">
      <div className="container rows-layout">
        <div className="split-copy">
          <h2 id="new-title">What’s new since June 2026</h2>
          <p className="lead">
            In June, we highlighted five built-in topics. The <a href="/modules/">public catalog</a> now
            lists {catalog.modules.length} modules, from sleep and drug response to traits in cats and dogs.
          </p>
          <ul className="link-list">
            <li><a href="/modules/#topic-inherited-disease-risk">Inherited disease risk</a></li>
            <li><a href="/modules/#topic-medicines">Medicines and drug response</a></li>
            <li><a href="/modules/">All {catalog.modules.length} modules</a></li>
          </ul>
        </div>
        <dl className="rows">
          <div>
            <dt><a href="/report/#report-variant">Evidence behind each finding</a></dt>
            <dd>Check whether a genotype was read directly or inferred, inspect the evidence tier and follow the links to the original studies.</dd>
          </div>
          <div>
            <dt><a href="/developers/#krongenome">KronGenome</a></dt>
            <dd>Our genomic foundation model is still in development. You can already run it locally to explore how a single DNA change might affect RNA splicing or DNA accessibility.</dd>
          </div>
          <div>
            <dt><a href="/modules/#species">Multiple species</a></dt>
            <dd>Just-DNA-Lite matches samples to modules for their species and reference genome. Cat and dog modules cover coat traits and inherited conditions.</dd>
          </div>
          <div>
            <dt><a href="/report/#report-compare">Cohorts and family comparisons</a></dt>
            <dd>Run one analysis for a group, compare findings side by side and see how closely each pair is related.</dd>
          </div>
          <div>
            <dt><a href="/report/#report-scores">Scores and ancestry</a></dt>
            <dd>Compare models for the same trait and check how closely each genome matches the reference group.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}


function TheApp() {
  return (
    <section className="section section--well" aria-labelledby="app-title">
      <div className="container split split--wide-visual">
        <div className="split-copy">
          <h2 id="app-title">Compare two genomes.</h2>
          <p className="lead">Open the Anton &amp; Livia example to try a cohort, a group of samples you can analyse together.</p>
          <p>Choose the same modules for everyone. Open a comparison to see where genotypes differ, then follow a finding back to the study.</p>
          <a className="btn" href="/report/#report-compare">
            See the comparison
          </a>
        </div>
        <Shot
          slot="app"
          src="/img/cohort_about.webp"
          alt="About cohort lists two public genomes, the modules run on each and sequencing quality."
          width={1500}
          height={950}
          caption="Public genomes of Anton Kulaga (CC0) and Livia Zaharia (CC BY 4.0)."
        />
      </div>
    </section>
  );
}

const questions = [
  {
    question: "What can I learn from my DNA?",
    example: "Try a public genome first. Explore traits such as lactose tolerance and see which findings need confirmation.",
    links: [["Open a sample report", "/report/#report-findings"], ["Browse traits", "/modules/#topic-body-and-traits"]],
    tint: "wed",
  },
  {
    question: "What does age tell me?",
    example: "Compare ages at first record for different conditions, then explore variants studied in long-lived people.",
    links: [["Ages and risks", "/report/#report-ages"], ["Longevity modules", "/modules/#topic-long-life"]],
    tint: "mon",
  },
  {
    question: "Do the scores agree?",
    example: "Compare 106 models for LDL cholesterol and see which reference populations the app uses for each genome.",
    links: [["Compare scores", "/report/#report-scores"], ["Check ancestry", "/report/#report-ancestry"]],
    tint: "thu",
  },
  {
    question: "How strong is the evidence?",
    example: "Check how a genotype was obtained, what the study measured and which populations the researchers included.",
    links: [["Inspect a finding", "/report/#report-variant"], ["Interpret results", "/report/#report-reading"]],
    tint: "fri",
  },
  {
    question: "Can I compare a family?",
    example: "Run the same modules across a cohort. Compare genotypes at one position and explore pairwise relatedness.",
    links: [["Compare people", "/report/#report-compare"], ["Set up locally", "/start/#install"]],
    tint: "tue",
  },
  {
    question: "Can I test my own idea?",
    example: "Turn a paper into a reusable module or explore a DNA change with the experimental KronGenome model.",
    links: [["Build a module", "/contribute/#how-steps"], ["Try KronGenome", "/developers/#krongenome"]],
    tint: "wed",
  },
] as const;

function Questions() {
  return (
    <section className="section section--tight" id="explore" aria-labelledby="questions-title">
      <div className="container">
        <h2 id="questions-title">What would you like to explore?</h2>
        <ul className="questions">
          {questions.map(({ question, example, links, tint }) => (
            <li key={question} className="plastic" style={{ ["--t" as string]: `var(--p-${tint})` }}>
              <h3>{question}</h3>
              <p>{example}</p>
              <div>
                {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Close() {
  return (
    <section className="band band--ink" aria-labelledby="close-title">
      <div className="container band-split">
        <div className="band-copy">
          <h2 id="close-title">See a full report before sequencing.</h2>
          <p className="lead">The demo holds two public genomes, so every module runs on real data.</p>
          <div className="actions">
            <a className="btn btn--primary" href={links.demo}>
              Open the demo
            </a>
            <a className="btn btn--on-ink" href="/start/">
              Install it
            </a>
          </div>
          <p className="band-small">
            Writing a module? Start at <a href="/contribute/">Contribute</a>. Building software? See{" "}
            <a href="/developers/">Developers</a>.
          </p>
        </div>
        <a className="video" href={links.tutorial}>
          <span className="video-frame" data-slot="tutorial" data-kind="product" data-alt="The video tutorial's opening frame">
            <img src="/img/tutorial.webp" alt="" width={1280} height={720} loading="lazy" />
          </span>
          <span className="video-caption">
            <Play size={20} /> Watch the tutorial for the previous interface
          </span>
        </a>
      </div>
    </section>
  );
}

export function HomePage({ assets }: { assets: Assets }) {
  return (
    <Chrome meta={{ path: "/", title: site.title, description: site.description, tab: "home" }} assets={assets}>
      <Hero />
      <Questions />
      <WhatsNew />
      <TheApp />
      <GenomeMap />
      <Close />
    </Chrome>
  );
}
