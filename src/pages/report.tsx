import type { Assets } from "../page-types.ts";
import { links } from "../site.ts";
import { AgesChart } from "../components/AgesChart.tsx";
import { Banner, Shot, Switch } from "../components/bits.tsx";
import { Chrome } from "../components/Chrome.tsx";

const views = [
  {
    id: "findings", label: "Overview", title: "Start with one person",
    text: "Open Reports and choose a person’s report. The Overview brings together findings from the modules you ran. Start with “Worth confirming with a doctor” or jump to a topic such as drug response or longevity.",
    note: "Check who the result applies to and whether the app read the genotype directly or inferred it. Confirm any finding with a clinician before changing treatment.",
    image: "3-report-opening", height: 2344,
    alt: "Anton Kulaga’s report with topic tabs and an example of a partly inferred drug response in the Overview.",
    caption: "The Overview of Anton Kulaga’s public genome.",
  },
  {
    id: "variant", label: "One finding", title: "What does G/T mean here?",
    text: "In Longevity genetics, open rs2802292 in the FOXO3 region. The file shows one G and one T. The module uses this combination as the comparison group and labels its direction neutral.",
    note: "Tier B describes the evidence. To see what the researchers measured, expand the row and follow the PubMed links to the studies and populations behind it.",
    image: "4-report-row", height: 2265,
    alt: "Expanded rs2802292 row with a directly read G/T genotype, evidence tier B, study estimate and supporting papers.",
    caption: "A single finding expanded in Longevity genetics 3.1.0.",
  },
  {
    id: "compare", label: "Compare people", title: "One position, two people",
    text: "Open the Anton & Livia cohort and choose New analysis. Run the same modules for both people, then open the comparison in Reports. Each person has a column, so you can read across a row to compare their genotypes.",
    note: "In the first LPA row, one genotype was inferred and the other was read directly. The Family tab answers a separate question, showing estimated relatedness for each pair in a cohort.",
    image: "1-cohort-interface", height: 2573,
    alt: "The cohort workspace above a coronary artery disease comparison with two LPA rows and separate results for Anton and Livia.",
    caption: "The cohort and its comparison report. Each row links to the studies behind it.",
  },
  {
    id: "ages", label: "Ages and risks", title: "Age at first record",
    text: "The dot marks the median age in England. The bar spans the middle 50%. Dotted lines mark Livia’s and Anton’s ages.",
    note: "Each column shows the variant with the largest reported increase in odds, where available. The chart cannot predict an individual’s age of onset.",
    image: "6-ages-and-risks", height: 2149,
    alt: "Age ranges at first record for 13 conditions in England, alongside Anton’s and Livia’s variants and reported odds.",
    caption: "The first 13 conditions in the England section. The report lists Finnish hospital records separately and flags missing ages.",
  },
  {
    id: "scores", label: "Polygenic scores", title: "How much do the models agree?",
    text: "Search by trait or PGS Catalog ID and score everyone in a cohort. Here, 106 models for LDL cholesterol put the same two genomes at different points on the chart.",
    note: "Each dashed line represents one model. The solid line marks each person’s median. A percentile describes a position in a reference group. It cannot tell you a blood cholesterol level.",
    image: "5-ldl-scores", height: 2113,
    alt: "LDL cholesterol score distributions for two genomes, with median percentiles of 1 and 47 in the selected reference group.",
    caption: "The same 106 LDL cholesterol models applied to both public genomes.",
  },
  {
    id: "ancestry", label: "Ancestry", title: "Which reference group fits?",
    text: "The Ancestry tab compares each genome with reference samples. The broad group helps the app choose a comparison population for polygenic scores.",
    note: "Look for a weak match or a warning that no group fits closely. The panel covers only some populations. A close match cannot establish where someone’s ancestors lived.",
    image: "s-ancestry", height: 3144,
    alt: "Ancestry results for two genomes showing broad groups, nearest European reference groups and a weak placement warning.",
    caption: "The same broad group can include people with different matches in a smaller panel.",
  },
];

export function ReportPage({ assets }: { assets: Assets }) {
  return (
    <Chrome
      meta={{
        path: "/report/",
        title: "Your report, Just-DNA",
        description: "Explore a personal report, trace a finding to its studies and compare two public genomes, ages at first record, polygenic scores and ancestry estimates.",
        tab: "report",
      }}
      assets={assets}
    >
      <Banner className="banner--report" title="Explore a report" lead="Follow two public genomes from a finding to the studies behind it.">
        <section className="report-features" aria-labelledby="report-features-title">
          <h2 id="report-features-title">Features</h2>
          <div className="feature-grid">
            <div className="feature-item">
              <h3><a href="/cohort/" target="_blank" rel="noopener noreferrer">Open the cohort report</a></h3>
              <p className="small">All seven participants agreed to share this report publicly. It opens without the app (8.9 MB).</p>
            </div>
            <div className="feature-item">
              <h3><a href={links.demo} target="_blank" rel="noopener noreferrer">Try the public demo</a></h3>
              <p className="small">Public genomes only. Updated less often than GitHub.</p>
            </div>
          </div>
        </section>
      </Banner>
      <section className="section section--flush" aria-label="Report examples">
        <div className="container report-tour">
          <Switch
            id="report"
            label="Report examples"
            panels={[...views.map((view, index) => ({
              id: view.id,
              label: view.label,
              body: (
                <div className="split split--top">
                  <div className="split-copy">
                    <h2 className="panel-head">{view.title}</h2>
                    <p className="lead">{view.text}</p>
                    <p>{view.note}</p>
                    {(view.id === "findings" || view.id === "variant") && (
                      <div>
                        <h3>Ask about one finding</h3>
                        <p>The buttons beside a result open ChatGPT, Claude, Perplexity or Grok with a question already written. For example, what does the evidence say about this genotype?</p>
                        <p className="small"><strong>Before you click</strong> — the link sends the question and the DNA letters at those positions to the selected service. If you configure a local model in the app, the purple button sends the question there instead.</p>
                      </div>
                    )}
                    {view.id === "ages" && <a href={links.ageStudy}>Source for ages in England · Kuan et al. (2019)</a>}
                    <a href={links.liteScience}>Understanding your genome</a>
                  </div>
                  {view.id === "ages" ? (
                    <AgesChart id="report-ages-live" />
                  ) : (
                    <Shot slot={view.id} src={`/img/${view.image}.webp`} alt={view.alt}
                      width={2100} height={view.height} priority={index === 0} caption={view.caption} />
                  )}
                </div>
              ),
            })), {
              id: "reading", label: "How to read it",
              body: (
                <div className="rows-layout">
                  <div className="split-copy">
                    <h2 className="panel-head">Before acting on a result</h2>
                    <a href={links.liteScience}>Understanding your genome</a>
                  </div>
                  <dl className="rows">
                    <div><dt>Check the genotype</dt><dd>Look for a direct reading, an inference or a gap in the file. Missing data can leave several possible answers.</dd></div>
                    <div><dt>Follow the evidence</dt><dd>Check which population the study included, how it measured the trait and whether other papers agree.</dd></div>
                    <div><dt>Read the scale</dt><dd>A percentile ranks a score within a group. It does not give the probability that you will develop a condition.</dd></div>
                    <div><dt>Confirm important findings</dt><dd>Discuss health concerns with a clinician or genetic counsellor before making decisions based on a report.</dd></div>
                  </dl>
                </div>
              ),
            }]}
          />
          <p className="caption">
            Examples from <a href={links.zenodoAnton}>Anton Kulaga (CC0)</a> and{" "}
            <a href={links.zenodoLivia}>Livia Zaharia (CC BY 4.0)</a>. For research and education only.
          </p>
        </div>
      </section>
    </Chrome>
  );
}
