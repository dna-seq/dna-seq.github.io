import type { Assets } from "../page-types.ts";
import { links } from "../site.ts";
import { Banner, Code, Shot, Switch } from "../components/bits.tsx";
import { Chrome } from "../components/Chrome.tsx";

export function StartPage({ assets }: { assets: Assets }) {
  return (
    <Chrome
      meta={{
        path: "/start/",
        title: "Get started, Just-DNA",
        description: "Get a genome file, install Just-DNA-Lite on Linux, macOS or Windows, and read your first report. The demo includes public genomes.",
        tab: "start",
      }}
      assets={assets}
    >
      <Banner title="Get Just-DNA-Lite" lead="Download the app from GitHub Releases or run it from source." />

      <section className="section section--flush" aria-label="Three steps">
        <ol className="container stages">
          <li className="stage" id="install">
            <div className="stage-copy">
              <h2>Install on your computer</h2>
              <p>Allow 5–20 minutes with an internet connection the first time the app opens. It downloads the components and modules it needs.</p>
              <p className="small"><a href={links.demo} target="_blank" rel="noopener noreferrer">Try the public demo</a> with public genomes only. It’s updated less often than GitHub.</p>
              <p className="small"><a href="/cohort/" target="_blank" rel="noopener noreferrer">Open the cohort report</a> to compare seven people without running the app (8.9 MB).</p>
            </div>
            <div className="stage-side">
              <Switch
                id="install"
                label="Ways to install"
                panels={[
                  {
                    id: "desktop",
                    label: "From GitHub Releases",
                    body: (
                      <div className="stack">
                        <a href={links.releases}><strong>Download from GitHub Releases →</strong></a>
                        <p>For Windows and Mac, follow the instructions on the release page. If you’re updating, read the upgrade notes before replacing the app.</p>
                      </div>
                    ),
                  },
                  {
                    id: "uv",
                    label: "With Git",
                    body: (
                      <div className="stack">
                        <p>On Linux, macOS or Windows, install <a href={links.git}>Git</a> and <a href={links.uv}>uv</a> first. Open the address the terminal prints, usually <code>http://localhost:3007</code>.</p>
                        <Code caption="Terminal">{`git clone https://github.com/dna-seq/just-dna-lite.git
cd just-dna-lite
uv sync
uv run start`}</Code>
                        <div id="install-update">
                          <Code caption="To update, stop the app and run these commands in the just-dna-lite folder">{`git pull --ff-only
uv sync
uv run start`}</Code>
                        </div>
                      </div>
                    ),
                  },
                  {
                    id: "container",
                    label: "Docker / Podman",
                    body: (
                      <div className="stack">
                        <Code caption="Get the code and create a folder for your VCF files">{`git clone https://github.com/dna-seq/just-dna-lite.git
cd just-dna-lite
mkdir -p my_genomes`}</Code>
                        <p>Put your VCF files in <code>my_genomes</code>, then run one of these commands.</p>
                        <Code caption="Docker Compose">{"docker compose up --build"}</Code>
                        <Code caption="Podman Compose">{"podman-compose up --build"}</Code>
                        <p>Open <code>http://localhost:3007</code>. Reports appear in <code>my_results</code>.</p>
                      </div>
                    ),
                  },
                ]}
              />
            </div>
          </li>
          <li className="stage">
            <div className="stage-copy">
              <h2>Choose a sample</h2>
              <p>
                Use a whole-genome or exome file (.vcf or .vcf.gz) on GRCh38, or try the built-in Anton &amp; Livia example cohort.
              </p>
              <p>
                For GRCh37 or raw 23andMe and AncestryDNA files (.txt or .zip), run <code>uv run pipelines prepare-liftover</code> after installation. <a href={links.chips}>Chip files</a> cover fewer positions, so most scores lack percentiles.
              </p>
            </div>
            <div className="stage-side">
              <h3>No genome yet?</h3>
              <ul className="link-list">
                <li>
                  <a href={links.zenodoAnton}>Anton Kulaga’s genome</a>, CC0
                </li>
                <li>
                  <a href={links.zenodoLivia}>Livia Zaharia’s genome</a>, CC-BY-4.0
                </li>
              </ul>
            </div>
          </li>
          <li className="stage">
            <div className="stage-copy">
              <h2>Choose topics and read</h2>
              <p>
                Open Sample editor to upload a VCF or import a public genome from Zenodo. Select a sample or cohort, choose New analysis, then pick modules. Follow progress in Analysis runs and open the results in Reports.
              </p>
              <p className="small">
                Questions? The <a href="/faq/">FAQ</a> and <a href={links.liteScience}>Understanding your genome</a>.
              </p>
            </div>
            <div className="stage-side">
              <Shot slot="sample-editor" src="/img/sample_editor.webp" width={1500} height={515}
                alt="Sample editor showing Import from Zenodo, a VCF upload button and two public samples."
                caption="Paste a Zenodo link, DOI or record number into Import from Zenodo." />
            </div>
          </li>
        </ol>
      </section>
      <section id="interfaces" className="section" aria-labelledby="interface-title">
        <div className="container">
          <h2 id="interface-title">Three ways to run Just-DNA-Lite</h2>
          <ul className="questions">
            <li>
              <h3>Browser interface (UI)</h3>
              <p>Pick a sample, select modules and open the results in Reports. Try the <a href="/cohort/" target="_blank" rel="noopener noreferrer">seven-person example</a> to see how comparisons work.</p>
            </li>
            <li>
              <h3>Command line (CLI)</h3>
              <p>Run the same analysis from a script. After <a href="#install-uv">installing from source</a>, try the longevity module on a public genome.</p>
              <Code caption="From the repository folder">{"uv run annotate anton -m longevitymap"}</Code>
            </li>
            <li>
              <h3>AI agents (MCP)</h3>
              <p>Connect Codex, Claude Code or Cursor to the <a href={links.liteMcp}>Model Context Protocol server</a>. Ask your agent to list installed modules, run one on a public sample and summarize the matches.</p>
              <p className="small">Analysis runs locally. Results your agent reads can include genotypes and go to its model provider.</p>
            </li>
          </ul>
        </div>
      </section>
    </Chrome>
  );
}
