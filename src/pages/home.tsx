import type { Assets } from "../page-types.ts";
import { catalog } from "../data/catalog.ts";
import { links, site } from "../site.ts";
import { AgesChart } from "../components/AgesChart.tsx";
import { Shot } from "../components/bits.tsx";
import { Chrome } from "../components/Chrome.tsx";

import { RecentPosts } from "./blog.tsx";

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container age-hero">
        <div className="split-copy">
          <h1 id="hero-title">Your genome, in context.</h1>
          <p className="lead">Explore your DNA and compare genomes on your own computer.</p>
          <details className="home-disclosure quick-access" id="quick-access" data-home-disclosure>
            <summary className="btn btn--small hero-control">
              <h2 className="disclosure-heading">
                <span>Quick access</span>
                <svg className="disclosure-chevron" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </h2>
            </summary>
            <div className="entry-links">
              <div>
                <h3><a href={links.releases}>Download the app</a></h3>
                <p>Windows and Mac · GitHub Releases. For Linux or the newest code, see the <a href="/start/#install-uv">source instructions</a>.</p>
              </div>
              <div>
                <h3><a href={links.demo} target="_blank" rel="noopener noreferrer">Try the public demo</a></h3>
                <p>Explore public genomes only. The demo is updated less often than GitHub.</p>
              </div>
              <div>
                <h3><a href="/cohort/" target="_blank" rel="noopener noreferrer">Open the cohort report</a></h3>
                <p>Seven people, one interactive HTML file (8.9 MB).</p>
              </div>
              <div>
                <h3>AI integrations</h3>
                <p><a href="/report/#report-findings">Explain a finding with ChatGPT, Claude, Perplexity or Grok</a> or <a href="/start/#interfaces">run analyses with an AI agent via MCP</a>.</p>
              </div>
            </div>
          </details>
          <RecentPosts />
        </div>
        <div className="age-example">
          <div className="age-example-head">
            <strong>Ages and risks</strong>
            <a href="/report/#report-ages">How to read this chart</a>
          </div>
          <AgesChart id="hero-ages" compact />
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section workflow" id="how-it-works" aria-labelledby="workflow-title">
      <div className="container">
        <div className="section-head">
          <h2 id="workflow-title">How Just-DNA-Lite works</h2>
          <p className="lead">If you have a VCF, start on the left. Run your analysis through the <a href="/start/#interfaces">browser interface, command line or an AI agent using MCP</a>.</p>
        </div>
        <figure>
          <figcaption className="workflow-caption">
            <span><strong>Graphical abstract · 25 December 2026</strong><br />
              Since this figure was drawn, the <a href="/modules/">catalog</a> has grown from 35 to {catalog.modules.length} modules, including <a href="/modules/#species">cat and dog traits</a>.
            </span>
            <div className="actions">
              <button type="button" className="btn btn--small" aria-controls="workflow-image" data-zoom hidden>Enlarge</button>
              <a className="btn btn--small" href="/img/graphical-abstract.svg">Open full size</a>
            </div>
          </figcaption>
          <div className="workflow-image" id="workflow-image">
            <img src="/img/graphical-abstract.svg" width={1400} height={850} loading="lazy"
              alt="Just-DNA-Seq workflow. Raw reads go through just-pipelines. A VCF goes directly into Just-DNA-Lite, where modules and published scores produce reports, cohort comparisons and annotated tables." />
          </div>
        </figure>
        <ol className="workflow-steps">
          <li>
            <h3>Start with a genome</h3>
            <p>Use a <a href="/start/">sequenced genome or a supported chip file</a>. If you have raw DNA reads, just-pipelines can produce a VCF first.</p>
          </li>
          <li>
            <h3>Choose what to analyse</h3>
            <p>Install <a href="/modules/">modules built from studies</a> and run them locally. Explore polygenic scores or run <a href="/models/">KronGenome</a> separately for experimental predictions.</p>
          </li>
          <li>
            <h3>Trace a result to its source</h3>
            <p>Open a <a href="/report/#report-variant">finding and its studies</a>, compare a cohort or <a href="/report/#report-findings">ask an AI assistant to explain a result</a>.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function WhatsNew() {
  return (
    <div className="home-panel rows-layout">
      <div className="split-copy">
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
          <dt><a href="/models/">KronGenome foundation models</a></dt>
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
    links: [["Open the cohort report", "/cohort/"], ["Browse traits", "/modules/#topic-body-and-traits"]],
  },
  {
    question: "What does age tell me?",
    example: "Compare ages at first record for different conditions, then explore variants studied in long-lived people.",
    links: [["Ages and risks", "/report/#report-ages"], ["Longevity modules", "/modules/#topic-long-life"]],
  },
  {
    question: "Do the scores agree?",
    example: "Compare 106 models for LDL cholesterol and see which reference populations the app uses for each genome.",
    links: [["Compare scores", "/report/#report-scores"], ["Check ancestry", "/report/#report-ancestry"]],
  },
  {
    question: "How strong is the evidence?",
    example: "Check how a genotype was obtained, what the study measured and which populations the researchers included.",
    links: [["Inspect a finding", "/report/#report-variant"], ["Interpret results", "/report/#report-reading"]],
  },
  {
    question: "Can I compare a family?",
    example: "Run the same modules across a cohort. Compare genotypes at one position and explore pairwise relatedness.",
    links: [["Compare people", "/report/#report-compare"], ["Set up locally", "/start/#install"]],
  },
  {
    question: "Can I test my own idea?",
    example: "Turn a paper into a reusable module or explore a DNA change with the experimental KronGenome model.",
    links: [["Build a module", "/contribute/#how-steps"], ["Try KronGenome", "/models/"]],
  },
] as const;

function Questions() {
  return (
    <div className="home-panel">
      <p className="lead">What would you like to explore?</p>
      <ul className="questions">
        {questions.map(({ question, example, links }) => (
          <li key={question}>
            <h3>{question}</h3>
            <p>{example}</p>
            <div>
              {links.map(([label, href]) => <a key={href} href={href} {...(href === "/cohort/" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}</a>)}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function HomeGuide() {
  return (
    <section className="home-guide" aria-label="Learn about Just-DNA-Lite">
      <div className="container">
        {[
          { id: "explore", title: "Explore by question", hint: "Find the right place to start", body: <Questions /> },
          { id: "new", title: "What’s new since June", hint: "New analyses, modules and species", body: <WhatsNew /> },
        ].map(({ id, title, hint, body }) => (
          <details className="home-disclosure" id={id} key={id} data-home-disclosure>
            <summary>
              <h2 className="disclosure-heading">
                <span className="disclosure-label"><span>{title}</span><small>{hint}</small></span>
                <svg className="disclosure-chevron" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </h2>
            </summary>
            {body}
          </details>
        ))}
      </div>
    </section>
  );
}

function Close() {
  return (
    <section className="band band--performance" aria-labelledby="close-title">
      <div className="container band-split">
        <div className="band-copy">
          <h2 id="close-title">19 modules on a whole genome in under four minutes.</h2>
          <p className="lead">Just-DNA-Lite 0.3.26 ran 19 annotation modules on Anton Kulaga’s public genome in a median of 216.4 seconds. We used eight Xeon cores with Ensembl annotation off.</p>
          <p className="band-small">This measures annotation through report generation. Model predictions run separately.</p>
          <div className="actions">
            <a href={links.platformPaper}>Read the draft · §4.1</a>
          </div>
          <p className="band-small">
            Writing a module? Start at <a href="/contribute/">Contribute</a>. Building software? See{" "}
            <a href="/developers/">Developers</a>.
          </p>
        </div>
        <div className="band-copy">
          <h3>Inside the report</h3>
          <a href="/report/#report-variant">Inspect a variant and its supporting studies</a>
          <a href="/report/#report-scores">Compare LDL cholesterol scores</a>
          <a href={links.tutorial}>Video tutorial for the previous interface</a>
        </div>
      </div>
    </section>
  );
}

export function HomePage({ assets }: { assets: Assets }) {
  return (
    <Chrome meta={{ path: "/", title: site.title, description: site.description, tab: "home" }} assets={assets}>
      <Hero />
      <HowItWorks />
      <TheApp />
      <HomeGuide />
      <Close />
    </Chrome>
  );
}
