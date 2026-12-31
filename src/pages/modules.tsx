import { readdirSync } from "node:fs";
import type { Assets } from "../page-types.ts";
import type { CatalogModule } from "../data/catalog-types.ts";
import { catalog, moduleUrl, namespaces, sizeLabels, snapshotDate } from "../data/catalog.ts";
import { links } from "../site.ts";
import { Banner, Shot, Switch } from "../components/bits.tsx";
import { Chrome } from "../components/Chrome.tsx";

// Keep the app's artwork local. New registry entries still show their names without a logo.
const icons = new Map(readdirSync(new URL("../../public/img/modules/", import.meta.url))
  .map(file => [file.replace(/\.(webp|svg)$/, ""), file]));

function ModuleIcon({ module }: { module: CatalogModule }) {
  const icon = icons.get(`${module.namespace}--${module.name}`);
  return icon ? <img src={`/img/modules/${icon}`} width={48} height={48} alt="" loading="lazy" /> : null;
}

/**
 * Topics a reader asks about, by module name. The catalog refreshes daily, so a module this map does
 * not know yet lands under "More topics" instead of disappearing.
 */
const topics: { title: string; names: string[] }[] = [
  { title: "Body and traits", names: ["blood_groups", "fut2_secretor", "apoe_epsilon", "hfe_compound_het", "lactose_tolerance", "smell", "skin_looks", "eyes_ears", "sleep_rhythm_quirks"] },
  { title: "Long life", names: ["longevitymap", "superhuman", "brain_ageing"] },
  { title: "Inherited disease risk", names: ["cancer", "cardio", "pathogenic", "cancer_risk"] },
  { title: "Heart and blood", names: ["coronary", "lipidmetabolism", "thrombophilia", "heart_vessels"] },
  { title: "Medicines", names: ["pharmgkb", "drug_response", "statin_response", "placebo_response_research", "placebo_response_claude"] },
  { title: "Organ health", names: ["bones_joints_pain", "gut_liver_teeth", "metabolism_kidneys"] },
  { title: "Cats and dogs", names: ["cat_traits", "dog_traits"] },
  { title: "Fitness", names: ["vo2max", "bodybuilding"] },
  { title: "Mind and behaviour", names: ["big_five_personality_snps", "cognitive_intelligence", "aggression_anger_snps", "risk_impulsivity_snps", "adhd_gwas_loci"] },
];

function grouped(): { title: string; modules: CatalogModule[] }[] {
  const placed = new Set<CatalogModule>();
  const groups = topics.map((t) => {
    const modules = catalog.modules.filter((m) => t.names.includes(m.name));
    for (const m of modules) placed.add(m);
    return { title: t.title, modules };
  });
  const rest = catalog.modules.filter((m) => !placed.has(m));
  return [...groups, { title: "More topics", modules: rest }].filter((g) => g.modules.length > 0);
}

/** Registry titles sometimes carry a subtitle after a dash; the list shows the short name. */
function shortTitle(title: string): string {
  return title.split(/\s[–—-]\s/)[0] ?? title;
}

export function ModulesPage({ assets }: { assets: Assets }) {
  const groups = [{ title: "All", modules: [...catalog.modules].sort((a, b) => a.title.localeCompare(b.title, "en")) }, ...grouped()];
  const authors = namespaces().length;
  return (
    <Chrome
      meta={{
        path: "/modules/",
        title: "Modules, Just-DNA",
        description: "The annotation modules in the Just-DNA catalog, by topic: long life, inherited disease risk, medicines, body and traits, fitness, and mind and behaviour.",
        tab: "modules",
      }}
      assets={assets}
    >
      <Banner title="Module catalog" lead={`${catalog.modules.length} modules from ${authors} authors, each one topic built from published studies.`} />

      <section className="section section--flush" aria-labelledby="topics-title">
        <div className="container">
          <h2 id="topics-title" className="visually-hidden">Pick by topic</h2>
          <Switch
            id="topic"
            label="Topics"
            panels={groups.map((g) => ({
              id: g.title.toLowerCase().replaceAll(" ", "-"),
              label: g.title === "All" ? `All (${g.modules.length})` : g.title,
              body: (
                <ul className="module-list" data-module-group>
                  {g.modules.map((m) => (
                    <li key={`${m.namespace}/${m.name}`} data-module={`${m.title} ${m.name} ${m.namespace} ${m.description}`.toLowerCase()}>
                      <a href={moduleUrl(m)} title={m.description}>
                        <ModuleIcon module={m} />
                        <span className="module-name">{shortTitle(m.title)}</span>
                        <span className="module-meta">
                          <span>{m.namespace}</span>
                          {m.genomeBuild && <span>{m.genomeBuild}</span>}
                          <span>{sizeLabels(m)[0] ?? `v${m.version}`}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
          <p className="caption module-foot">
            The catalog as of {snapshotDate()}. The <a href={links.catalog}>live catalog</a> may have newer modules.
          </p>
        </div>
      </section>

      <section className="section" id="species" aria-labelledby="species-title">
        <div className="container rows-layout species-layout">
          <div className="split-copy">
            <h2 id="species-title">Beyond human genomes</h2>
            <p>Choose the species and reference genome in Module Catalog. A variant’s position depends on the assembly, so check the build on your VCF before choosing a module.</p>
          </div>
          <dl className="rows">
            <div>
              <dt>
                <a href={`${catalog.registry}/ui/#/m/just-dna-seq/dog_traits`}>Dog traits</a>
              </dt>
              <dd>Explore coat colour, inherited conditions and sensitivity to some medicines on ROS_Cfam_1.0.</dd>
            </div>
            <div>
              <dt>
                <a href={`${catalog.registry}/ui/#/m/just-dna-seq/cat_traits`}>Cat traits</a>
              </dt>
              <dd>Explore coat, body shape and inherited conditions on F.catus_Fca126_mat1.0.</dd>
            </div>
            <div>
              <dt>Human analyses</dt>
              <dd>Polygenic scores, ancestry estimates and KronGenome predictions in the app currently use human genomes.</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="section section--well" aria-labelledby="install-title">
        <div className="container split split--wide-visual">
          <div className="split-copy">
            <h2 id="install-title">Install them inside the app</h2>
            <p>Open Module Catalog and filter by species, reference genome or publisher. Compare the installed version with the latest release, or choose a specific version to repeat an analysis.</p>
            <div className="actions">
              <a className="btn" href={links.catalog}>
                Browse the live catalog
              </a>
            </div>
            <p className="small">
              Missing a topic? <a href="/contribute/">Write the module yourself</a>.
            </p>
          </div>
          <Shot
            slot="catalog"
            src="/img/s-module-catalog.webp"
            alt="Module Catalog with filters and installed modules on the left and version details on each module card."
            width={2100}
            height={1350}
            caption="The catalog in December 2026. The live list changes as authors publish new versions."
          />
        </div>
      </section>
    </Chrome>
  );
}
