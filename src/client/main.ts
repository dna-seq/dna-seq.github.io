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

/** Preserve direct links into the homepage's collapsed guides. */
function initHomeDisclosures(): void {
  const reveal = () => {
    const target = document.getElementById(location.hash.slice(1));
    const disclosure = target?.closest<HTMLDetailsElement>("[data-home-disclosure]");
    if (!disclosure) return;
    disclosure.open = true;
    target?.scrollIntoView({ block: "start" });
  };
  window.addEventListener("hashchange", reveal);
  reveal();
}

/** Native dialogs provide Escape dismissal, focus trapping and return to the article. */
function initPostImages(): void {
  const viewer = document.querySelector<HTMLDialogElement>("[data-image-viewer]");
  const image = viewer?.querySelector<HTMLImageElement>("[data-image-preview]");
  const close = viewer?.querySelector<HTMLButtonElement>("[data-image-close]");
  const original = viewer?.querySelector<HTMLAnchorElement>("[data-image-original]");
  if (!viewer || !image || !close || !original || typeof viewer.showModal !== "function") return;
  let trigger: HTMLAnchorElement | null = null;
  for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-image-open]")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const source = link.closest("figure")?.querySelector("img");
      if (!source) return;
      event.preventDefault();
      trigger = link;
      image.src = link.href;
      image.alt = source.alt;
      image.width = source.naturalWidth || source.width;
      image.height = source.naturalHeight || source.height;
      original.href = link.href;
      viewer.showModal();
      document.documentElement.classList.add("image-viewer-open");
      close.focus();
    });
  }
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    if ((!event.shiftKey && document.activeElement === close) || (event.shiftKey && document.activeElement === original)) {
      event.preventDefault();
      (event.shiftKey ? close : original).focus();
    }
  });
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const box = viewer.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
  });
  viewer.addEventListener("close", () => {
    document.documentElement.classList.remove("image-viewer-open");
    image.removeAttribute("src");
    image.alt = "";
    trigger?.focus({ preventScroll: true });
  });
}

initPostImages();
initHomeDisclosures();
initWorkflowZoom();
initSwitches();
initCopy();
revealCurrentTab();
initAgesCharts();

export {};

function initAgesCharts(): void {
  for (const root of document.querySelectorAll<HTMLElement>("[data-ages-live]")) {
    const toolbar = root.querySelector<HTMLElement>("[data-ages-toolbar]");
    const tabs = [...root.querySelectorAll<HTMLButtonElement>("[data-ages-source]")];
    const filterInput = root.querySelector<HTMLInputElement>("[data-ages-filter]");
    const ageInput = root.querySelector<HTMLInputElement>("[data-ages-user-age]");
    const groups = [...root.querySelectorAll<HTMLElement>("[data-ages-group]")];
    const empty = root.querySelector<HTMLElement>("[data-ages-empty]");
    const youLabel = root.querySelector<HTMLElement>("[data-ages-you-label]");
    const youText = root.querySelector<HTMLElement>("[data-ages-you-text]");
    const youLines = [...root.querySelectorAll<HTMLElement>("[data-ages-you-line]")];
    const topBar = root.querySelector<HTMLElement>(".ages-top");
    const scroller = root.querySelector<HTMLElement>(".ages-scroll");

    if (toolbar) toolbar.hidden = false;
    let activeSource = "england";

    const applyFilter = () => {
      const term = (filterInput?.value ?? "").toLowerCase().trim();
      const effectiveSource = term ? "all" : activeSource;
      let totalVisible = 0;

      for (const group of groups) {
        const groupSource = group.dataset.agesGroup ?? "";
        const sourceAllowed = effectiveSource === "all" || groupSource === effectiveSource;
        const rows = [...group.querySelectorAll<HTMLElement>("[data-ages-row]")];
        let visibleInGroup = 0;
        for (const row of rows) {
          const match = sourceAllowed && (!term || (row.dataset.agesSearch ?? "").includes(term));
          row.hidden = !match;
          if (match) visibleInGroup++;
        }
        group.hidden = visibleInGroup === 0;
        totalVisible += visibleInGroup;
      }

      if (empty) empty.hidden = totalVisible > 0;
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeSource = tab.dataset.agesSource ?? "england";
        tabs.forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
        if (filterInput && filterInput.value) filterInput.value = "";
        applyFilter();
        if (scroller) scroller.scrollTop = 0;
      });
    });

    filterInput?.addEventListener("input", applyFilter);

    ageInput?.addEventListener("input", () => {
      const raw = ageInput.value.trim();
      const age = Number(raw);
      const valid = raw !== "" && Number.isFinite(age) && age >= 1 && age <= 90;
      const pct = valid ? `${Math.round((10000 * age) / 90) / 100}%` : "0%";
      if (youLabel && youText) {
        youLabel.hidden = !valid;
        if (valid) {
          youLabel.style.setProperty("--at", pct);
          youLabel.classList.toggle("before", age > 50);
          youText.textContent = `You, ${Math.round(age)}`;
        }
      }
      for (const line of youLines) {
        line.hidden = !valid;
        if (valid) line.style.left = pct;
      }
    });

    if (topBar && scroller) {
      scroller.addEventListener("scroll", () => {
        topBar.scrollLeft = scroller.scrollLeft;
      });
    }

    applyFilter();
  }
}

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
