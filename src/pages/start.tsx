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
      <Banner title="Install Just-DNA-Lite from GitHub" lead="Get the latest interface, modules and local prediction tools on Linux, macOS or Windows.">
        <a className="btn btn--primary" href={links.lite}>
          View the repository
        </a>
      </Banner>

      <section className="section section--flush" aria-label="Three steps">
        <ol className="container stages">
          <li className="stage" id="install">
            <div className="stage-copy">
              <h2>Run the app locally</h2>
              <p>
                Install <a href={links.git}>Git</a> and <a href={links.uv}>uv</a>, then run these four commands in a terminal. The first launch builds the interface. Open the address printed in the terminal, usually <code>http://localhost:3007</code>.
              </p>
              <p className="small">Prefer a quick look? The <a href={links.demo}>hosted demo</a> has two public genomes and may run an older version.</p>
            </div>
            <div className="stage-side">
              <Switch
                id="install"
                label="Ways to install"
                panels={[
                  {
                    id: "uv",
                    label: "GitHub + uv",
                    body: (
                      <Code caption="Terminal">{`git clone https://github.com/dna-seq/just-dna-lite.git
cd just-dna-lite
uv sync
uv run start`}</Code>
                    ),
                  },
                  {
                    id: "update",
                    label: "Update",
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
                <li>
                  More on <a href={links.openHumans}>Open Humans</a>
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
                Questions? The <a href={links.liteFaq}>FAQ</a> and <a href={links.liteScience}>Understanding your genome</a>.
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
    </Chrome>
  );
}
