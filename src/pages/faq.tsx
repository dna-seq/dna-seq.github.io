import type { ReactNode } from "react";
import type { Assets } from "../page-types.ts";
import { Chrome } from "../components/Chrome.tsx";
import { links } from "../site.ts";

type Group = { title: string; questions: [string, string, ReactNode][] };

// Short website answers adapted from just-dna-lite/docs/FAQ.md, the source of the app's FAQ.
const groups: Group[] = [
  { title: "Getting started", questions: [
    ["install", "Which file should I download?", <>Open the <a href={links.releases}>latest release</a> and expand Assets. On Windows, run the file ending in Setup.exe. On Mac, use arm64.dmg for Apple silicon or x64.dmg for Intel. The ZIP contains source code. For Linux, follow the <a href="/start/#install-uv">terminal instructions</a>.</>],
    ["upgrade", "How do I update without losing my data?", <>Back up your genomes, reports and settings first. On Windows, run the installer over the existing installation. Uninstalling first deletes the data. On Macs running Just DNA Lite 0.3.26 or earlier, replacing the app can delete the data inside it. Read the <a href={links.releases}>Upgrading instructions</a> before you replace anything.</>],
    ["first-launch", "Why does the first launch take so long?", <>The desktop installer downloads Python, app components and modules on first launch. Allow 5–20 minutes with an internet connection. Once ready, the app opens in your browser at <code>localhost:3007</code>. Older bookmarks may point to port 3000.</>],
    ["example", "Can I try it without a genome file?", <>Yes. Use the <a href={links.demo}>public demo</a> or open the Anton &amp; Livia example cohort locally. If prompted, download the public samples. You can also import the <a href="/start/">individual Zenodo records</a>. The demo is updated less often than GitHub.</>],
    ["memory", "How much memory will I need?", <>Start with 8 GB of RAM for a single genome. The team tested the app with ten modules on one public genome. Larger cohorts, extra databases and model predictions can require more resources.</>],
  ] },
  { title: "Files and privacy", questions: [
    ["vcf", "Which genome files work?", <>Use a whole-genome or exome VCF ending in <code>.vcf</code> or <code>.vcf.gz</code>. The app reads human GRCh38 files directly. GRCh37 conversion needs reference data. See <a href="/start/">file preparation</a> and <a href="/modules/#species">supported animal assemblies</a>.</>],
    ["chips", "Can I use a 23andMe, AncestryDNA or MyHeritage download?", <>The app accepts raw 23andMe and AncestryDNA downloads as TXT or ZIP. MyHeritage, FamilyTreeDNA and Living DNA formats are currently unsupported. Chip files cover fewer positions, so many results and score percentiles will be missing. See the <a href={links.chips}>chip file guide</a>.</>],
    ["privacy", "Does my genome leave my computer?", <>Local annotation reads your file and writes reports on your computer. The app downloads modules and reference data. If you choose a cloud AI assistant, information you give it can go to its provider. Review what you share before granting access.</>],
    ["demo", "Why can’t I upload my genome to the public demo?", <>The shared demo is for public genomes only. <a href="/start/">Install the app locally</a> to use your own DNA file. You do not need to publish your genome to use Just-DNA-Lite.</>],
    ["family", "What if the Family tab disagrees with my labels?", <>Check the sample names and the files you selected. A mismatch can indicate a duplicate, a swapped file or an incorrect label. Relatedness is an estimate, and limited coverage can make a pair hard to classify. See the <a href="/blog/family/">illustrated family example</a>.</>],
  ] },
  { title: "Reading a report", questions: [
    ["evidence", "Does a match mean a variant caused a condition?", <>A match means the module found an entry for your DNA. A study may report an association without establishing cause. Open the <a href="/report/#report-variant">evidence row</a> to see what the researchers measured and who took part.</>],
    ["inferred", "What does “inferred” mean?", <>The app estimated the genotype from other information instead of reading it directly from the file. Check the label for each person in a <a href="/report/#report-compare">comparison report</a>. An untested position on a chip stays unknown.</>],
    ["percentile", "Does the 90th percentile mean a 90% chance of disease?", <>No. A polygenic score combines the contributions of many variants. At the 90th percentile, your score is higher than roughly 90% of scores in the selected reference group. The percentile alone cannot tell you the probability of a condition.</>],
    ["models", "Why do scores for the same trait disagree?", <>Researchers can use different populations, variants and definitions of the trait. Check the direction of each score, coverage and how far apart the models fall. The <a href="/report/#report-scores">LDL example</a> compares 106 models.</>],
    ["ancestry", "Why does the reference population matter?", <>Changing the comparison group can change your percentile. A model may also perform differently in people whose ancestry differs from the original study population. Look for weak matches in the <a href="/report/#report-ancestry">Ancestry tab</a>.</>],
    ["heritability", "Does heritability tell me how much of my trait is genetic?", <>Heritability describes variation among people in a studied population. It cannot divide one person’s trait into genetic and environmental percentages. See <a href="/blog/heritability/">how the app shows estimates</a>.</>],
    ["age", "Can the age chart predict when I’ll develop a condition?", <>No. It shows when a condition first appeared in population records. That can be later than the first symptoms. The <a href="/report/#report-ages">chart guide</a> explains the age ranges and the individual findings alongside them.</>],
    ["confirmation", "My report says “pathogenic” or shows a high score. What should I do?", <>A research report cannot diagnose you. Save the finding and its source, then discuss it with a healthcare professional or genetic counsellor. Ask whether a clinical test should confirm it before making health decisions. Do not change medication based on the report. <a href={links.testGuidance}>MedlinePlus explains confirmation</a>.</>],
  ] },
  { title: "Tools and support", questions: [
    ["kron", "How are KronGenome predictions different from study findings?", <>KronGenome estimates possible effects on RNA splicing and DNA accessibility from the sequence. These experimental results have their own <a href="/models/">prediction report</a>, separate from associations published in studies.</>],
    ["modules", "Can I add a topic or use AI to write a module?", <>Yes. The <a href="/contribute/">module creator</a> can help draft tables from papers. Check the cited study, effect allele and direction for each entry before sharing it. A format check alone cannot establish scientific accuracy.</>],
    ["export", "Can I use the results in other software?", <>Use the annotated Parquet tables with tools such as Python, R or DuckDB, or export an annotated VCF. See <a href="/developers/">the developer tools</a> for working with the libraries directly.</>],
    ["support", "Where can I report a bug or suggest a feature?", <>Open a <a href={links.issues}>GitHub issue</a> with the app version, operating system and steps to reproduce it. Use a public example for screenshots and remove personal information from logs.</>],
  ] },
];

export function FaqPage({ assets }: { assets: Assets }) {
  return (
    <Chrome assets={assets} meta={{ tab: "faq", path: "/faq/", title: "Frequently asked questions · Just-DNA-Lite",
      description: "Help with downloads, sample files, privacy, polygenic scores, evidence and interpreting Just-DNA-Lite reports." }}>
      <div className="container section faq">
        <h1>Frequently asked questions</h1>
        <p>Adapted from the <a href={links.liteFaq}>full FAQ in Just-DNA-Lite</a>.</p>
        <label hidden data-faq-search>Search questions and answers
          <input type="search" placeholder="Try 23andMe, privacy or percentile" />
        </label>
        <p role="status" hidden data-faq-empty>No matching questions. Try a shorter search.</p>
        {groups.map(group => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            {group.questions.map(([id, title, answer]) => (
              <details key={id} id={id}>
                <summary>{title}</summary>
                <p>{answer}</p>
                <a className="small" href={`#${id}`}>Link to this answer</a>
              </details>
            ))}
          </section>
        ))}
      </div>
    </Chrome>
  );
}
