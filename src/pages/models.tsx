import type { Assets } from "../page-types.ts";
import { links } from "../site.ts";
import { Banner } from "../components/bits.tsx";
import { Chrome } from "../components/Chrome.tsx";

export function ModelsPage({ assets }: { assets: Assets }) {
  return (
    <Chrome
      meta={{
        path: "/models/",
        tab: "models",
        title: "Genomic foundation models · KronGenome in Just-DNA-Lite",
        description: "Run KronGenome locally on human DNA to explore predicted changes in RNA splicing and DNA accessibility. See the model cards and research limits.",
      }}
      assets={assets}
    >
      <Banner title="Genomic foundation models" lead="What might a DNA change do if nobody has published a study about it? Our KronGenome model can explore that question directly from the sequence, on your computer.">
        <a className="btn btn--primary" href="/start/#install">Install from GitHub</a>
      </Banner>

      <section className="section section--well" aria-labelledby="model-title">
        <div className="container">
          <div className="split split--top">
            <div className="split-copy">
              <h2 id="model-title">KronGenome 64bp 10x6h</h2>
              <p>Just-DNA-Lite runs our default research model twice on the same stretch of human DNA. One pass uses the reference sequence. The other changes a single base to the one in your file.</p>
              <a className="btn" href={links.kron}>Hugging Face model card</a>
            </div>
            <dl className="rows">
              <div>
                <dt>RNA splicing</dt>
                <dd>Does the change affect where a cell might cut and join RNA? The report shows the largest change in predicted splice-site probability within 50 bases of the variant.</dd>
              </div>
              <div>
                <dt>DNA accessibility</dt>
                <dd>Does the model expect the surrounding DNA to be more or less accessible? The report compares predicted DNase signals for the two sequences.</dd>
              </div>
            </dl>
          </div>
          <dl className="model-specs">
            <div><dt>59.4 million</dt><dd>model parameters</dd></div>
            <div><dt>131,072</dt><dd>bases per sequence in the app</dd></div>
            <div><dt>10 layers</dt><dd>of bidirectional KronLSTM</dd></div>
            <div><dt>6 memory heads</dt><dd>per layer</dd></div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="predict-title">
        <div className="container">
          <h2 id="predict-title">Try a prediction locally</h2>
          <ol className="workflow-steps">
            <li>
              <h3>Open a human sample</h3>
              <p>In your <a href="/start/#install">local installation</a>, open a sample and choose <strong>New analysis → Run a prediction</strong>. You can use a public genome to try it.</p>
            </li>
            <li>
              <h3>Choose variants</h3>
              <p>Use matches from your latest analysis or select a region. The default limit is five variants, so you can start on a CPU. The model uses directly observed single-base changes in human nuclear DNA.</p>
            </li>
            <li>
              <h3>Read the prediction report</h3>
              <p>Open <strong>Prediction reports</strong>. The app explains why it skipped any variants and keeps the model’s estimates separate from <a href="/report/#report-variant">published associations</a>.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section section--well" aria-labelledby="versions-title">
        <div className="container rows-layout">
          <div className="split-copy">
            <h2 id="versions-title">Which model ran?</h2>
            <p>Each model in the <a href={links.modelRegistry}>app’s registry</a> points to a specific revision on Hugging Face. Both checkpoints are available under CC BY-NC 4.0 for noncommercial use with attribution.</p>
          </div>
          <dl className="rows">
            <div>
              <dt><a href={links.kron}>KronGenome 64bp 10x6h</a> · Default</dt>
              <dd>The model processes DNA in 64-base groups. Training used windows of 1,048,576 bases. The local ONNX model uses shorter windows and reports two outputs. This is an intermediate checkpoint at training step 320,000.</dd>
            </div>
            <div>
              <dt><a href={links.kronF}>KronGenome F</a> · Earlier model</dt>
              <dd>The previous model processes DNA in 128-base groups. It remains available for revisiting earlier analyses.</dd>
            </div>
            <div>
              <dt>Research use</dt>
              <dd>These predictions cannot establish whether a variant causes disease. Our <a href={links.platformPaper}>platform manuscript, section 3.5</a>, describes the integration. It did not evaluate prediction accuracy.</dd>
            </div>
          </dl>
        </div>
      </section>
    </Chrome>
  );
}
