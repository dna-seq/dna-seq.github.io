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
      <Banner title="Get Just-DNA-Lite" lead="On Windows and Mac, use the installer under Assets on the latest release page. The source code ZIP is for developers.">
        <a href={links.releases}>Download the latest release →</a>
      </Banner>

      <section className="section section--flush" aria-label="Three steps">
        <ol className="container stages">
          <li className="stage" id="install">
            <div className="stage-copy">
              <h2>Install on your computer</h2>
              <p>Choose the installer for your system. Allow 5–20 minutes with an internet connection the first time the app opens. It downloads the components and modules it needs.</p>
              <p>Already installed? Read <a href={links.releases}>Upgrading</a> before replacing an older version. On Windows, uninstalling first deletes your data. On Mac, back up data inside the app before replacing version 0.3.26 or earlier.</p>
              <p className="small"><a href={links.demo}>Try the public demo</a> with public genomes only. It’s updated less often than GitHub.</p>
              <p className="small"><a href="/cohort/">Open the cohort report</a> to compare seven people without running the app (8.9 MB).</p>
            </div>
            <div className="stage-side">
              <Switch
                id="install"
                label="Ways to install"
                panels={[
                  {
                    id: "desktop",
                    label: "Windows & Mac",
                    body: (
                      <dl className="rows">
                        <div>
                          <dt>Windows</dt>
                          <dd>Download the file ending in <code>Setup.exe</code>. Run it, then open Just DNA Lite from the Start menu.</dd>
                        </div>
                        <div>
                          <dt>Mac</dt>
                          <dd>Check About This Mac. For an Apple M-series chip, choose <code>arm64.dmg</code>. For an Intel processor, choose <code>x64.dmg</code>. Open the disk image and drag Just DNA Lite to Applications.</dd>
                        </div>
                        <div>
                          <dt>Linux or the latest development version</dt>
                          <dd>Follow the <a href="#install-uv">source instructions</a> for Linux, macOS or Windows.</dd>
                        </div>
                      </dl>
                    ),
                  },
                  {
                    id: "uv",
                    label: "Linux & source",
                    body: (
                      <div className="stack">
                        <p>Install <a href={links.git}>Git</a> and <a href={links.uv}>uv</a> first. Open the address the terminal prints, usually <code>http://localhost:3007</code>.</p>
                        <Code caption="Terminal">{`git clone https://github.com/dna-seq/just-dna-lite.git
cd just-dna-lite
uv sync
uv run start`}</Code>
                      </div>
                    ),
                  },
                  {
                    id: "update",
                    label: "Update source",
                    body: (
                      <Code caption="Stop the app, then run in your just-dna-lite folder">{`git pull --ff-only
uv sync
uv run start`}</Code>
                    ),
                  },
                  {
                    id: "container",
                    label: "Podman",
                    body: (
                      <Code caption="Terminal, then put your .vcf files in my_genomes">{`git clone https://github.com/dna-seq/just-dna-lite.git
cd just-dna-lite
mkdir -p my_genomes
podman-compose up --build`}</Code>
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
              <p>Pick a sample, select modules and open the results in Reports. Try the <a href="/cohort/">seven-person example</a> to see how comparisons work.</p>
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
