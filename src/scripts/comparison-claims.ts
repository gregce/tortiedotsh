// Expose the same evidence on touch and keyboard as the table's hover titles.
export function enableClaims(table: HTMLTableElement, dialog: HTMLDialogElement, signal: AbortSignal) {
  const products = new Map([...table.querySelectorAll<HTMLElement>("thead [data-product-id]")]
    .map(element => [element.dataset.productId, element.dataset.productName]));
  const title = dialog.querySelector<HTMLElement>("#claim-title")!;
  const note = dialog.querySelector<HTMLElement>("[data-note]")!;
  const citation = dialog.querySelector<HTMLElement>(".citation")!;
  const link = citation.querySelector("a")!;
  const values = new Set<HTMLElement>();
  const label = (cell: HTMLElement) => {
    const criterion = cell.parentElement!.querySelector("th")!.firstChild!.textContent!.trim();
    return `${products.get(cell.dataset.productId)} · ${criterion}`;
  };
  for (const cell of table.querySelectorAll<HTMLElement>("td[data-state]")) {
    const source = cell.querySelector("a");
    if (!cell.title && !source) continue;
    const value = cell.querySelector<HTMLElement>(".cell-value")!;
    value.setAttribute("role", "button");
    value.tabIndex = -1;
    value.setAttribute("aria-haspopup", "dialog");
    value.setAttribute("aria-label", `${label(cell)}, ${value.textContent?.trim()}. View details`);
    // The same source can be reached via the dialog without hundreds of tab stops.
    if (source) source.tabIndex = -1;
    values.add(value);
  }

  let current: HTMLElement | undefined;
  const select = (value: HTMLElement | undefined) => {
    if (current) current.tabIndex = -1;
    current = value;
    if (current) current.tabIndex = 0;
  };
  const reset = () => select([...table.querySelectorAll<HTMLElement>(".cell-value[role=button]")]
    .find(value => !value.closest(".is-filtered")));
  const inspect = (value: HTMLElement) => {
    const cell = value.parentElement!;
    const source = cell.querySelector("a");
    select(value);
    value.focus({ preventScroll: true });
    title.textContent = label(cell);
    dialog.querySelector("h2")!.textContent = value.textContent;
    note.textContent = cell.title;
    note.hidden = !cell.title;
    citation.hidden = !source;
    if (source) {
      citation.querySelector("p")!.textContent = source.title;
      link.href = source.href;
      link.querySelector("span")!.textContent = source.hostname.replace(/^www\./, "");
    }
    dialog.showModal();
  };

  dialog.querySelector("button")!.addEventListener("click", () => dialog.close(), { signal });
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); }, { signal });
  table.addEventListener("click", event => {
    if (!(event.target instanceof Element) || event.target.closest("a, button") || !getSelection()?.isCollapsed) return;
    const value = event.target.closest("td")?.querySelector<HTMLElement>(".cell-value");
    if (value && values.has(value)) inspect(value);
  }, { signal });
  table.addEventListener("keydown", event => {
    const target = event.target;
    if (!(target instanceof HTMLElement) || !values.has(target)) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      inspect(target);
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    const direction = ["ArrowLeft", "ArrowUp"].includes(event.key) ? -1 : 1;
    const vertical = ["ArrowUp", "ArrowDown"].includes(event.key);
    const cell = target.parentElement!;
    const options = vertical
      ? [...values].filter(el => el.parentElement!.dataset.productId === cell.dataset.productId)
      : [...cell.parentElement!.querySelectorAll<HTMLElement>(".cell-value[role=button]")];
    const visible = options.filter(el => !el.closest(".is-filtered"));
    const next = visible[visible.indexOf(target) + direction];
    if (!next) return;
    select(next);
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  }, { signal });
  return reset;
}
