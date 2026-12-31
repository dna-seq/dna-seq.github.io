import { links } from "../site.ts";
import { AGE_GROUPS, AGE_TICKS, EXAMPLE_AGES, agePercent, ageRows, type AgeCell, type AgeRow } from "../data/ages.ts";

function formatCount(n?: number): string {
  return typeof n === "number" ? n.toLocaleString("en-US") : "–";
}

function axisLabel(row: AgeRow): string {
  if (row.source === "england" && row.median !== undefined && row.q1 !== undefined && row.q3 !== undefined) {
    return `Middle age ${Math.round(row.median)}; half of people between ${Math.round(row.q1)} and ${Math.round(row.q3)}`;
  }
  if (row.source === "finland") {
    const parts: string[] = [];
    if (row.finlandWomen !== undefined) parts.push(`women ${Math.round(row.finlandWomen)}`);
    if (row.finlandMen !== undefined) parts.push(`men ${Math.round(row.finlandMen)}`);
    return `Middle age in Finland: ${parts.join(", ")}`;
  }
  return "No age found";
}

function Cell({ cell, person, condition }: { cell: AgeCell; person: string; condition: string }) {
  if (cell.status === "shown") {
    return (
      <span className="ages-cell shown" data-label={person}>
        <span>
          <a href="/cohort/" title={`Open the interactive cohort report (${condition}, ${cell.gene})`}>
            {cell.gene}
          </a>{" "}
          <strong>{cell.genotype}</strong>
          {cell.inferred ? (
            <>
              {" "}
              <span className="ages-inferred" title="Inferred from the absence of a variant call at this position, not directly observed.">
                inferred
              </span>
            </>
          ) : null}
        </span>
        <small>{cell.text}</small>
      </span>
    );
  }
  if (cell.status === "none") {
    return (
      <span className="ages-cell none" data-label={person}>
        <small>none that raises the odds</small>
      </span>
    );
  }
  if (cell.status === "other_sex") {
    return (
      <span className="ages-cell other_sex" data-label={person}>
        <small>does not apply: {cell.text ?? "other sex"}</small>
      </span>
    );
  }
  return (
    <span className="ages-cell not_stated" data-label={person}>
      <small>the studies do not say how the odds change with each copy</small>
    </span>
  );
}

/**
 * Live HTML/CSS rendering of the report's "Ages and risks" tab (faithful to ages_section.html.j2),
 * enhanced with source tabs, live condition/gene filtering, and an optional "Your age" marker.
 */
export function AgesChart({ id = "ages-live", compact = false }: { id?: string; compact?: boolean }) {
  const counts = {
    all: ageRows.length,
    england: ageRows.filter((r) => r.source === "england").length,
    finland: ageRows.filter((r) => r.source === "finland").length,
    none: ageRows.filter((r) => r.source === "none").length,
  };

  return (
    <div className={`ages-live${compact ? " ages-live--compact" : ""}`} data-ages-live id={id}>
      <div className="ages-toolbar" hidden data-ages-toolbar>
        <div className="ages-tabs" role="tablist" aria-label="Condition age sources">
          <button type="button" role="tab" aria-selected="true" data-ages-source="england">
            England ({counts.england})
          </button>
          <button type="button" role="tab" aria-selected="false" data-ages-source="finland">
            Finland ({counts.finland})
          </button>
          <button type="button" role="tab" aria-selected="false" data-ages-source="none">
            No age ({counts.none})
          </button>
          <button type="button" role="tab" aria-selected="false" data-ages-source="all">
            All ({counts.all})
          </button>
        </div>
        <div className="ages-controls">
          <label className="ages-search">
            <span className="visually-hidden">Filter conditions or genes</span>
            <input type="search" placeholder="Filter condition or gene…" data-ages-filter autoComplete="off" />
          </label>
          <label className="ages-you">
            <span>Your age</span>
            <input type="number" min={1} max={90} inputMode="numeric" placeholder="e.g. 38" data-ages-user-age aria-label="Mark your age on the chart (1 to 90)" />
          </label>
        </div>
      </div>

      <div className="ages-chart several" style={{ "--people": 2 } as React.CSSProperties}>
        <div className="ages-top">
          <div className="ages-rows">
            <div className="ages-row ages-head">
              <span className="ages-name">Condition</span>
              <span className="ages-count">People per 100,000</span>
              <span className="ages-axis">
                <span className="ages-plot">
                  <b>Age at first record, years</b>
                  {AGE_TICKS.map((tick) => (
                    <i key={tick} style={{ left: `${agePercent(tick)}%` }}>
                      {tick}
                    </i>
                  ))}
                  {EXAMPLE_AGES.map((person, idx) => (
                    <em
                      key={person.label}
                      className={`ages-now${person.age <= 36 ? " before" : ""}`}
                      style={{ "--at": `${agePercent(person.age)}%`, "--row": idx } as React.CSSProperties}
                    >
                      <span>{person.label}</span>,&nbsp;{person.age}
                    </em>
                  ))}
                  {EXAMPLE_AGES.map((person) => (
                    <s key={`head-${person.label}`} className="ages-head-line" style={{ left: `${agePercent(person.age)}%` }} />
                  ))}
                  <em className="ages-now ages-now--you" hidden data-ages-you-label style={{ "--at": "0%", "--row": 0 } as React.CSSProperties}>
                    <span data-ages-you-text>You</span>
                  </em>
                  <s className="ages-head-line ages-you-line" hidden data-ages-you-line style={{ left: "0%" }} />
                </span>
              </span>
              <span className="ages-person">Anton</span>
              <span className="ages-person">Livia</span>
            </div>
          </div>
        </div>

        <div className="ages-scroll" tabIndex={0} role="region" aria-label="Ages and risks for Anton and Livia">
          <div className="ages-rows">
            {AGE_GROUPS.map((group) => {
              const rows = ageRows.filter((r) => r.source === group.source);
              return (
                <div key={group.source} className="ages-group-block" data-ages-group={group.source}>
                  <h3 className="ages-group">
                    <span className="ages-group-title">
                      {group.label}
                      <small>{group.description}</small>
                    </span>
                    <span className="ages-group-lines" aria-hidden="true">
                      <span className="ages-plot">
                        {EXAMPLE_AGES.map((person) => (
                          <s key={`grp-${group.source}-${person.label}`} style={{ left: `${agePercent(person.age)}%` }} />
                        ))}
                        <s className="ages-you-line" hidden data-ages-you-line style={{ left: "0%" }} />
                      </span>
                    </span>
                  </h3>
                  {rows.map((row) => {
                    const searchHaystack = [
                      row.condition,
                      row.note ?? "",
                      row.anton.gene ?? "",
                      row.livia.gene ?? "",
                    ]
                      .join(" ")
                      .toLowerCase();
                    const said = axisLabel(row);
                    return (
                      <div
                        key={row.condition}
                        className="ages-row"
                        data-ages-row={row.source}
                        data-ages-search={searchHaystack}
                      >
                        <span className="ages-name">
                          {row.condition}
                          {row.note ? <small>{row.note}</small> : null}
                        </span>
                        <span className="ages-count" data-label="People per 100,000">
                          {row.per100k ? formatCount(row.per100k) : <span title="Not given by the source">–</span>}
                        </span>
                        <span className="ages-axis" role="img" aria-label={said} title={said}>
                          <span className="ages-plot">
                            {AGE_TICKS.map((tick) => (
                              <u key={tick} style={{ left: `${agePercent(tick)}%` }} />
                            ))}
                            {EXAMPLE_AGES.map((person) => (
                              <s key={person.label} style={{ left: `${agePercent(person.age)}%` }} />
                            ))}
                            <s className="ages-you-line" hidden data-ages-you-line style={{ left: "0%" }} />
                            {row.source === "england" && row.median !== undefined && row.q1 !== undefined && row.q3 !== undefined ? (
                              <>
                                <span
                                  className="ages-half"
                                  style={{
                                    left: `${agePercent(row.q1)}%`,
                                    width: `${Math.round((agePercent(row.q3) - agePercent(row.q1)) * 100) / 100}%`,
                                  }}
                                />
                                <span className="ages-middle" style={{ left: `${agePercent(row.median)}%` }} />
                              </>
                            ) : row.source === "finland" ? (
                              <>
                                {row.finlandWomen !== undefined ? (
                                  <span className="ages-sex women" style={{ left: `${agePercent(row.finlandWomen)}%` }}>
                                    W
                                  </span>
                                ) : null}
                                {row.finlandMen !== undefined ? (
                                  <span className="ages-sex men" style={{ left: `${agePercent(row.finlandMen)}%` }}>
                                    M
                                  </span>
                                ) : null}
                              </>
                            ) : (
                              <span className="ages-unknown">no age found</span>
                            )}
                          </span>
                        </span>
                        <Cell cell={row.anton} person="Anton" condition={row.condition} />
                        <Cell cell={row.livia} person="Livia" condition={row.condition} />
                      </div>
                    );
                  })}
                </div>
              );
            })}
            <p className="ages-empty" hidden data-ages-empty>
              No condition or gene matched that filter.
            </p>
          </div>
        </div>
      </div>

      <div className="ages-foot small">
        <span>
          Live tab from the comparison report of{" "}
          <a href={links.zenodoAnton} target="_blank" rel="noopener noreferrer">
            Anton Kulaga (CC0)
          </a>{" "}
          and{" "}
          <a href={links.zenodoLivia} target="_blank" rel="noopener noreferrer">
            Livia Zaharia (CC BY 4.0)
          </a>
          . England:{" "}
          <a href={links.ageStudy} target="_blank" rel="noopener noreferrer">
            Kuan et al. (2019)
          </a>
          ; Finland:{" "}
          <a href="https://risteys.finngen.fi/" target="_blank" rel="noopener noreferrer">
            Risteys / FinRegistry
          </a>
          .
        </span>
        <span className="ages-foot-links">
          <a href="/cohort/">Full 7-person report</a>
          <a href="/blog/ages/">How this works</a>
        </span>
      </div>
    </div>
  );
}
