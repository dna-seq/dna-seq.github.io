/**
 * The site's only script. Each part is an enhancement: without it every switcher panel
 * shows in order and code blocks are selected by hand.
 */

function initSwitches(): void {
  for (const root of document.querySelectorAll<HTMLElement>("[data-switch]")) {
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const select = (index: number, focus: boolean, updateHash = true): void => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute("aria-controls") ?? "");
        if (panel) panel.hidden = !on;
      });
      if (focus) tabs[index]?.focus();
      const panelId = tabs[index]?.getAttribute("aria-controls");
      if (panelId && updateHash && /^(report|topic|how|install)-/.test(panelId)) {
        history.replaceState(null, "", "#" + panelId);
      }
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i, false));
      tab.addEventListener("keydown", (event) => {
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (step === 0) return;
        event.preventDefault();
        select((i + step + tabs.length) % tabs.length, true);
      });
    });
    const selectFromHash = () => {
      // Older links to the update tab now point inside the Git panel.
      const target = location.hash === "#install-update" ? "install-uv" : location.hash.slice(1);
      const index = tabs.findIndex(tab => tab.getAttribute("aria-controls") === target);
      if (index >= 0) select(index, false, false);
    };
    select(0, false, false);
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
  }
}

function initCopy(): void {
  const share = document.querySelector<HTMLButtonElement>("[data-copy-link]");
  if (share && navigator.clipboard) {
    share.hidden = false;
    share.addEventListener("click", async () => {
      const url = location.origin + location.pathname;
      try {
        await navigator.clipboard.writeText(url);
        share.textContent = "Copied";
      } catch {
        window.prompt("Copy the post link", url);
      }
      setTimeout(() => { share.textContent = "Copy link"; }, 1600);
    });
  }
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
    button.hidden = false;
    button.addEventListener("click", async () => {
      const text = button.parentElement?.querySelector("code")?.textContent ?? "";
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Select and copy";
      }
      setTimeout(() => {
        button.textContent = "Copy";
      }, 1600);
    });
  }
}

/** Keeps the current tab in view on a phone, where the tab row scrolls sideways. */
function revealCurrentTab(): void {
  const row = document.querySelector<HTMLElement>("[data-tabs]");
  const current = row?.querySelector<HTMLElement>('[aria-current="page"]');
  if (!row || !current || row.scrollWidth <= row.clientWidth) return;
  row.scrollLeft = current.offsetLeft - (row.clientWidth - current.offsetWidth) / 2;
}

function initWorkflowZoom(): void {
  const button = document.querySelector<HTMLButtonElement>("[data-zoom]");
  const panel = document.getElementById("workflow-image");
  if (!button || !panel) return;
  button.hidden = false;
  button.addEventListener("click", () => {
    const enlarged = panel.classList.toggle("enlarged");
    button.textContent = enlarged ? "Fit to page" : "Enlarge";
    if (enlarged) {
      panel.tabIndex = 0;
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-label", "Enlarged graphical abstract. Scroll to explore.");
      panel.focus({ preventScroll: true });
    } else {
      panel.removeAttribute("tabindex");
      panel.removeAttribute("role");
      panel.removeAttribute("aria-label");
    }
    panel.scrollTo(0, 0);
  });
}

initWorkflowZoom();
initSwitches();
initCopy();
revealCurrentTab();

export {};

function initFaq(): void {
  const label = document.querySelector<HTMLElement>("[data-faq-search]");
  const input = label?.querySelector("input");
  const empty = document.querySelector<HTMLElement>("[data-faq-empty]");
  if (!label || !input || !empty) return;
  label.hidden = false;
  const filter = () => {
    const term = input.value.toLowerCase().trim();
    let matches = 0;
    for (const section of document.querySelectorAll<HTMLElement>(".faq section")) {
      for (const item of section.querySelectorAll("details")) {
        item.hidden = !item.textContent?.toLowerCase().includes(term);
        if (!item.hidden) matches++;
      }
      section.hidden = !section.querySelector("details:not([hidden])");
    }
    empty.hidden = matches > 0;
  };
  const reveal = () => {
    const answer = document.getElementById(location.hash.slice(1));
    if (!(answer instanceof HTMLDetailsElement)) return;
    input.value = "";
    filter();
    answer.open = true;
    answer.scrollIntoView();
  };
  input.addEventListener("input", filter);
  window.addEventListener("hashchange", reveal);
  reveal();
}
initFaq();
