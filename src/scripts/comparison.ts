import { enableClaims } from "./comparison-claims";

const comparisonControllers = new WeakMap<HTMLElement, AbortController>();
let activeComparisonController: AbortController | undefined;

function initializeComparison(root: HTMLElement) {
  activeComparisonController?.abort();
  comparisonControllers.get(root)?.abort();
  const controller = new AbortController();
  activeComparisonController = controller;
  comparisonControllers.set(root, controller);
  root.dataset.enhanced = "";
  const table = root.querySelector<HTMLTableElement>("[data-comparison-table]");
  const matrixScroll = root.querySelector<HTMLElement>("[data-matrix-scroll]");
  const search = root.querySelector<HTMLInputElement>("[data-filter-search]");
  const show = root.querySelector<HTMLSelectElement>("[data-filter-show]");
  const os = root.querySelector<HTMLSelectElement>("[data-filter-os]");
  const sort = root.querySelector<HTMLSelectElement>("[data-sort-products]");
  const resetButtons = root.querySelectorAll<HTMLButtonElement>("[data-reset-view]");
  const empty = root.querySelector<HTMLElement>("[data-matrix-empty]");
  const picker = root.querySelector<HTMLDetailsElement>("[data-product-picker]");
  const pickerCopy = root.querySelector<HTMLElement>("[data-picker-copy]");
  const pickerApply = root.querySelector<HTMLButtonElement>("[data-picker-apply]");
  const pickerClear = root.querySelector<HTMLButtonElement>("[data-picker-clear]");
  const pickerSummary = root.querySelector<HTMLElement>("[data-picker-summary]");
  const rail = root.querySelector<HTMLElement>(".matrix-rail");
  const railToggle = root.querySelector<HTMLButtonElement>("[data-filter-toggle]");
  const workspace = root.querySelector<HTMLElement>("[data-matrix-workspace]");
  const fullscreenToggle = root.querySelector<HTMLButtonElement>("[data-fullscreen-toggle]");
  const productChecks = Array.from(
    root.querySelectorAll<HTMLInputElement>("[data-product-check]"),
  );

  const dialog = root.querySelector<HTMLDialogElement>("[data-claim]");
  const resetClaims = table && dialog ? enableClaims(table, dialog, controller.signal) : undefined;
  const categories = root.querySelector<HTMLElement>(".category-nav")!;
  const active = categories.querySelector<HTMLElement>("[aria-current]")!;
  const centerCategory = () => {
    const offset = active.getBoundingClientRect().left - categories.getBoundingClientRect().left;
    categories.scrollLeft += offset - (categories.clientWidth - active.clientWidth) / 2;
  };
  centerCategory();
  window.addEventListener("resize", centerCategory, { signal: controller.signal });

  let wheelAxis: "x" | "y" | null = null;
  let lastWheelAt = 0;
  const wheelGestureGap = 160;

  matrixScroll?.addEventListener("wheel", (event) => {
    if (event.ctrlKey) return;

    const lineHeight = 16;
    const pageSize = matrixScroll.clientHeight;
    const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? lineHeight
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? pageSize
        : 1;
    let deltaX = event.deltaX * scale;
    let deltaY = event.deltaY * scale;

    if (event.shiftKey && Math.abs(deltaX) < 0.5) {
      deltaX = deltaY;
      deltaY = 0;
    }

    const now = performance.now();
    if (now - lastWheelAt > wheelGestureGap) wheelAxis = null;

    const horizontal = Math.abs(deltaX);
    const vertical = Math.abs(deltaY);
    if (!wheelAxis) {
      if (horizontal > vertical * 1.2) wheelAxis = "x";
      else if (vertical > horizontal * 1.2) wheelAxis = "y";
      else return;
    }

    lastWheelAt = now;
    event.preventDefault();
    matrixScroll.scrollBy({
      left: wheelAxis === "x" ? deltaX : 0,
      top: wheelAxis === "y" ? deltaY : 0,
      behavior: "auto",
    });
  }, { passive: false, signal: controller.signal });

  let appliedProducts: string[] = [];
  let fallbackFullscreen = new URLSearchParams(window.location.search).get("fullscreen") === "1";
  const defaultOrder = Array.from(
    root.querySelectorAll<HTMLElement>("thead [data-product-id]"),
  ).map((element) => element.dataset.productId || "");

  function productHeaders() {
    return Array.from(
      root!.querySelectorAll<HTMLElement>("thead [data-product-id]"),
    );
  }

  function reorderProducts() {
    if (!table || !sort) return;
    const headers = productHeaders();
    const order = headers
      .slice()
      .sort((left, right) => {
        if (sort.value === "name") {
          return (left.dataset.productName || "").localeCompare(
            right.dataset.productName || "",
          );
        }
        if (sort.value === "stars") {
          const leftStars = Number(left.dataset.stars || -1);
          const rightStars = Number(right.dataset.stars || -1);
          if (leftStars !== rightStars) return rightStars - leftStars;
        }
        if (sort.value === "updated") {
          return (right.dataset.updated || "").localeCompare(
            left.dataset.updated || "",
          );
        }
        return (
          defaultOrder.indexOf(left.dataset.productId || "") -
          defaultOrder.indexOf(right.dataset.productId || "")
        );
      })
      .map((element) => element.dataset.productId || "");

    for (const row of Array.from(table.rows)) {
      const cells = new Map(
        Array.from(row.querySelectorAll<HTMLElement>("[data-product-id]")).map(
          (cell) => [cell.dataset.productId || "", cell],
        ),
      );
      for (const id of order) {
        const cell = cells.get(id);
        if (cell) row.append(cell);
      }
    }
  }

  function syncPickerState() {
    const checked = productChecks.filter((input) => input.checked);
    const count = checked.length;
    if (pickerApply) pickerApply.disabled = count === 1 || count > 4;
    if (pickerCopy) {
      pickerCopy.textContent =
        count === 0
          ? "All products are shown. Choose 2 to 4 for a focused comparison."
          : count === 1
            ? "Choose one more product to compare."
            : count > 4
              ? "Choose no more than 4 products."
              : `${count} products ready to compare.`;
    }
  }

  function selectedProductsFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const requested = (params.get("products") || "")
      .split(",")
      .filter(Boolean);
    const known = new Set(productChecks.map((input) => input.value));
    const valid = requested.filter((id) => known.has(id)).slice(0, 4);
    return valid.length >= 2 ? valid : [];
  }

  function updateQuery() {
    const params = new URLSearchParams();
    if (fallbackFullscreen) params.set("fullscreen", "1");
    if (search?.value.trim()) params.set("q", search.value.trim());
    if (show?.value && show.value !== "all") params.set("show", show.value);
    if (os?.value && os.value !== "all") params.set("os", os.value);
    if (sort?.value && sort.value !== "editorial") params.set("sort", sort.value);
    if (appliedProducts.length >= 2) {
      params.set("products", appliedProducts.join(","));
    }
    const query = params.toString();
    window.history.replaceState(history.state, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
  }

  function applyFilters() {
    if (!table) return;
    const query = search?.value.trim().toLowerCase() || "";
    const mode = show?.value || "all";
    const osValue = os?.value || "all";
    const headers = productHeaders();
    const productNameMatches = query
      ? headers.filter((header) =>
          (header.dataset.productSearch || header.dataset.productName || "").includes(query),
        )
      : [];
    const compareSet = new Set(appliedProducts);
    const visibleProducts = new Set<string>();

    for (const header of headers) {
      const id = header.dataset.productId || "";
      const matchesCompare = compareSet.size === 0 || compareSet.has(id);
      const matchesOs =
        osValue === "all" ||
        (header.dataset.platforms || "").split("|").includes(osValue);
      const matchesName = productNameMatches.length === 0 || productNameMatches.includes(header);
      if (matchesCompare && matchesOs && matchesName) visibleProducts.add(id);
    }

    for (const cell of Array.from(
      table.querySelectorAll<HTMLElement>("[data-product-id]"),
    )) {
      cell.classList.toggle(
        "is-filtered",
        !visibleProducts.has(cell.dataset.productId || ""),
      );
    }

    const dataRows = Array.from(
      table.querySelectorAll<HTMLTableRowElement>("tr[data-row-id]"),
    );
    let visibleRows = 0;
    for (const row of dataRows) {
      const labelMatches =
        !query ||
        productNameMatches.length > 0 ||
        (row.dataset.search || "").includes(query);
      const visibleCells = Array.from(
        row.querySelectorAll<HTMLElement>("[data-product-id]"),
      ).filter((cell) => visibleProducts.has(cell.dataset.productId || ""));
      const normalized = new Set(
        visibleCells.map((cell) => cell.dataset.normalized || "unknown"),
      );
      const differs = visibleCells.length > 1 && normalized.size > 1;
      const hasUnknown = visibleCells.some(
        (cell) => cell.dataset.state === "unknown",
      );
      const modeMatches =
        mode === "all" ||
        (mode === "differences" && differs) ||
        (mode === "unknowns" && hasUnknown);
      const visible = labelMatches && modeMatches && visibleCells.length > 0;
      row.classList.toggle("is-filtered", !visible);
      if (visible) visibleRows += 1;
    }

    for (const group of Array.from(
      table.querySelectorAll<HTMLTableRowElement>("tr[data-group-row]"),
    )) {
      const groupName = group.dataset.groupRow;
      const groupHasRows = dataRows.some(
        (row) =>
          row.dataset.group === groupName && !row.classList.contains("is-filtered"),
      );
      group.classList.toggle("is-filtered", !groupHasRows);
    }

    const productCount = visibleProducts.size;
    empty?.classList.toggle("is-visible", visibleRows === 0 || productCount === 0);
    table.classList.toggle("is-filtered", visibleRows === 0 || productCount === 0);
    if (pickerSummary) {
      pickerSummary.textContent =
        appliedProducts.length >= 2
          ? `${appliedProducts.length} products`
          : "Focus products";
    }
    resetClaims?.();
    updateQuery();
  }

  function resetView() {
    if (search) search.value = "";
    if (show) show.value = "all";
    if (os) os.value = "all";
    if (sort) sort.value = "editorial";
    appliedProducts = [];
    for (const input of productChecks) input.checked = false;
    syncPickerState();
    reorderProducts();
    applyFilters();
  }

  const params = new URLSearchParams(window.location.search);
  if (search) search.value = params.get("q") || "";
  if (show && ["all", "differences", "unknowns"].includes(params.get("show") || "")) {
    show.value = params.get("show") || "all";
  }
  if (os && ["all", "macos", "windows", "linux", "web"].includes(params.get("os") || "")) {
    os.value = params.get("os") || "all";
  }
  if (sort && ["editorial", "name", "stars", "updated"].includes(params.get("sort") || "")) {
    sort.value = params.get("sort") || "editorial";
  }
  appliedProducts = selectedProductsFromQuery();
  for (const input of productChecks) input.checked = appliedProducts.includes(input.value);

  search?.addEventListener("input", applyFilters);
  show?.addEventListener("change", applyFilters);
  os?.addEventListener("change", applyFilters);
  sort?.addEventListener("change", () => {
    reorderProducts();
    applyFilters();
  });
  for (const button of resetButtons) button.addEventListener("click", resetView);
  for (const input of productChecks) input.addEventListener("change", syncPickerState);
  pickerApply?.addEventListener("click", () => {
    const checked = productChecks.filter((input) => input.checked).map((input) => input.value);
    if (checked.length === 0 || (checked.length >= 2 && checked.length <= 4)) {
      appliedProducts = checked;
      if (picker) picker.open = false;
      applyFilters();
      setRailOpen(false, true);
      matrixScroll?.scrollTo(0, 0);
    }
  });
  pickerClear?.addEventListener("click", () => {
    for (const input of productChecks) input.checked = false;
    appliedProducts = [];
    syncPickerState();
    if (picker) picker.open = false;
    applyFilters();
    pickerSummary?.focus({ preventScroll: true });
  });

  const fitToolbar = () => {
    if (!rail || !railToggle || !rail.classList.contains("is-open")) return;
    const height = window.visualViewport?.height ?? innerHeight;
    const room = height - railToggle.getBoundingClientRect().bottom - 18;
    rail.style.setProperty("--room", Math.max(130, Math.floor(room)) + "px");
    rail.style.setProperty("--viewport", height + "px");
    rail.classList.toggle("compact", room < 290);
  };
  window.addEventListener("resize", fitToolbar, { signal: controller.signal });
  window.visualViewport?.addEventListener("resize", fitToolbar, { signal: controller.signal });
  picker?.addEventListener("toggle", () => {
    if (!picker.open) return;
    fitToolbar();
    rail?.querySelector(".matrix-toolbar")?.scrollTo(0, 0);
  });
  rail?.querySelector(".filter-dismiss")?.addEventListener("click", () => setRailOpen(false, true));

  function setRailOpen(isOpen: boolean, returnFocus = false) {
    rail?.classList.toggle("is-open", isOpen);
    railToggle?.setAttribute("aria-expanded", String(isOpen));
    railToggle?.setAttribute("aria-label", isOpen ? "Close filters" : "Open filters");
    if (isOpen) fitToolbar();
    else if (picker) picker.open = false;
    if (returnFocus) railToggle?.focus({ preventScroll: true });
  }

  railToggle?.addEventListener("click", () => {
    setRailOpen(!(rail?.classList.contains("is-open") ?? false));
  });

  document.addEventListener("pointerdown", (event) => {
    if (rail?.classList.contains("is-open") && !rail.contains(event.target as Node)) {
      setRailOpen(false);
    }
  }, { signal: controller.signal });

  document.addEventListener("focusin", event => {
    // A tap on a checkbox label can briefly focus main before the input.
    if (event.target === root) return;
    if (rail?.classList.contains("is-open") && !rail.contains(event.target as Node)) setRailOpen(false);
  }, { signal: controller.signal });

  rail?.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && rail.classList.contains("is-open")) {
      event.preventDefault();
      event.stopPropagation();
      if (picker?.open) {
        picker.open = false;
        pickerSummary?.focus();
      } else setRailOpen(false, true);
    }
  });

  table?.addEventListener("focusin", (event) => {
    const target = event.target as HTMLElement;
    const product = target.closest<HTMLElement>("[data-product-id]");
    const id = product?.dataset.productId;
    for (const cell of Array.from(
      table.querySelectorAll<HTMLElement>("[data-product-id]"),
    )) {
      cell.classList.toggle("is-column-focus", Boolean(id) && cell.dataset.productId === id);
    }
  });
  table?.addEventListener("focusout", () => {
    window.setTimeout(() => {
      if (!table.contains(document.activeElement)) {
        table.querySelectorAll(".is-column-focus").forEach((cell) =>
          cell.classList.remove("is-column-focus"),
        );
      }
    });
  });

  function syncFullscreenState() {
    const isFullscreen = document.fullscreenElement === workspace || fallbackFullscreen;
    workspace?.classList.toggle("is-maximized", fallbackFullscreen);
    fullscreenToggle?.setAttribute("aria-pressed", String(isFullscreen));
    fullscreenToggle?.setAttribute("aria-label", isFullscreen ? "Exit full screen" : "Enter full screen");
    document.body.classList.toggle("matrix-fullscreen-fallback", fallbackFullscreen);
    fitToolbar();
  }

  async function toggleFullscreen() {
    if (!workspace) return;
    if (document.fullscreenElement === workspace) {
      await document.exitFullscreen();
      return;
    }
    if (fallbackFullscreen) {
      fallbackFullscreen = false;
      syncFullscreenState();
      updateQuery();
      return;
    }
    try {
      await workspace.requestFullscreen();
    } catch {
      fallbackFullscreen = true;
      syncFullscreenState();
    }
  }

  fullscreenToggle?.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", syncFullscreenState, { signal: controller.signal });
  document.addEventListener("keydown", (event) => {
    if (dialog?.open) return;
    if (event.key === "Escape" && fallbackFullscreen) {
      fallbackFullscreen = false;
      syncFullscreenState();
      updateQuery();
      fullscreenToggle?.focus();
      return;
    }

    const isFullscreen = document.fullscreenElement === workspace || fallbackFullscreen;
    const target = event.target as HTMLElement | null;
    const isTextInput = Boolean(target?.closest("input, select, textarea, [contenteditable='true']"));
    if (isFullscreen && !isTextInput && matrixScroll && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      matrixScroll.scrollBy({
        left: direction * Math.max(180, matrixScroll.clientWidth * 0.55),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }, { signal: controller.signal });

  async function navigateFullscreenCategory(link: HTMLAnchorElement) {
    if (!workspace) return;
    const isNativeFullscreen = document.fullscreenElement === workspace;
    if (!isNativeFullscreen && !fallbackFullscreen) {
      window.location.assign(link.href);
      return;
    }

    const targetUrl = new URL(link.href, window.location.href);
    if (fallbackFullscreen) targetUrl.searchParams.set("fullscreen", "1");
    else targetUrl.searchParams.delete("fullscreen");
    workspace.setAttribute("aria-busy", "true");

    try {
      const response = await fetch(targetUrl);
      if (!response.ok) throw new Error(`Category request failed with ${response.status}`);
      const nextDocument = new DOMParser().parseFromString(await response.text(), "text/html");
      const nextWorkspace = nextDocument.querySelector<HTMLElement>("[data-matrix-workspace]");
      if (!nextWorkspace) throw new Error("Category response did not contain a matrix workspace");

      const currentCategoryShell = root.querySelector<HTMLElement>(".category-shell");
      const nextCategoryShell = nextDocument.querySelector<HTMLElement>(".category-shell");
      if (currentCategoryShell && nextCategoryShell) {
        currentCategoryShell.replaceWith(document.importNode(nextCategoryShell, true));
      }

      workspace.replaceChildren(
        ...Array.from(nextWorkspace.childNodes).map((node) => document.importNode(node, true)),
      );
      workspace.removeAttribute("aria-busy");
      document.title = nextDocument.title;
      window.history.replaceState(history.state, "", `${targetUrl.pathname}${targetUrl.search}`);
      initializeComparison(root);
    } catch (error) {
      workspace.removeAttribute("aria-busy");
      console.error("Unable to change comparison category", error);
    }
  }

  root.querySelectorAll<HTMLAnchorElement>("[data-fullscreen-category]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      void navigateFullscreenCategory(link);
    });
  });

  document.querySelectorAll<HTMLElement>(".category-nav a").forEach((link) => {
    link.addEventListener("focus", () =>
      link.scrollIntoView({ inline: "nearest", block: "nearest" }),
    );
  });

  syncPickerState();
  syncFullscreenState();
  reorderProducts();
  applyFilters();
}

function initializeCurrentComparison() {
  const root = document.querySelector<HTMLElement>("[data-comparison-root]");
  if (!root) activeComparisonController?.abort();
  else if (!comparisonControllers.has(root)) initializeComparison(root);
}

document.addEventListener("astro:page-load", initializeCurrentComparison);
initializeCurrentComparison();
