function setupDemo() {
  const element = document.querySelector<HTMLElement>("[data-demo-window]");
  if (!element) return;
  const root = element;
  const dialog = root.closest("dialog");
  const launch = document.querySelector<HTMLAnchorElement>("[data-demo-launch]");
  const frame = root.querySelector("iframe")!;
  const surface = root.querySelector<HTMLElement>(".emulator")!;
  const screen = root.querySelector<HTMLElement>(".screen")!;
  const zoom = root.querySelector<HTMLButtonElement>("[data-demo-zoom]")!;
  const maximize = root.querySelector<HTMLButtonElement>("#demo-maximize");
  const close = root.querySelector<HTMLButtonElement>("#demo-close");
  const pan = root.querySelector<HTMLElement>(".pan")!;
  const panX = root.querySelector<HTMLInputElement>("[data-pan-x]")!;
  const panY = root.querySelector<HTMLInputElement>("[data-pan-y]")!;
  const loading = root.querySelector<HTMLElement>(".loading")!;
  const directives = root.querySelectorAll<HTMLButtonElement>("[data-directive]");
  const controller = new AbortController();
  const { signal } = controller;
  const keyboard = (navigator as Navigator & {
    keyboard?: { lock?: (keys: string[]) => Promise<void>; unlock?: () => void };
  }).keyboard;
  let ready = false;
  let zoomed = false;
  let ownsFullscreen = false;
  let frameObserver: MutationObserver | undefined;
  let failTimer = 0;

  // The renderer expects a desktop viewport. Fit the whole workspace first,
  // then let touch users pan at 1:1 even when the terminal consumes gestures.
  function sizeFrame(recenter = false) {
    const w = surface.clientWidth, h = surface.clientHeight;
    if (!w || !h) return;
    const canZoom = w < 1024 || h < 600;
    if (!canZoom) zoomed = false;
    zoom.hidden = !canZoom;
    zoom.setAttribute("aria-pressed", String(zoomed));
    zoom.querySelector("span")!.textContent = zoomed ? "Fit" : "Zoom";
    zoom.setAttribute("aria-label", zoomed ? "Fit the demo in the window" : "Zoom to actual size");
    root.classList.toggle("zoomed", zoomed);
    const scale = zoomed ? 1 : Math.min(1, w / 1024, h / 600);
    const width = Math.max(1024, Math.floor(w / scale));
    const height = Math.max(600, Math.floor(h / scale));
    screen.style.width = Math.round(width * scale) + "px";
    screen.style.height = Math.round(height * scale) + "px";
    frame.style.width = width + "px";
    frame.style.height = height + "px";
    frame.style.transform = `scale(${scale})`;
    pan.hidden = !zoomed;
    panX.parentElement!.hidden = w >= width;
    panY.parentElement!.hidden = h >= height;
    panX.max = String(width - w);
    panY.max = String(height - h);
    if (recenter || !zoomed) surface.scrollTo(zoomed ? (width - w) / 2 : 0, 0);
    syncPan();
  }
  function syncPan() {
    panX.value = String(surface.scrollLeft);
    panY.value = String(surface.scrollTop);
  }
  let resizeFrame = 0;
  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => sizeFrame());
  });
  resize.observe(surface);
  zoom.addEventListener("click", () => {
    zoomed = !zoomed;
    root.classList.toggle("zoomed", zoomed);
    sizeFrame(true);
  });
  surface.addEventListener("scroll", syncPan, { passive: true });
  panX.addEventListener("input", () => { surface.scrollLeft = panX.valueAsNumber; });
  panY.addEventListener("input", () => { surface.scrollTop = panY.valueAsNumber; });

  function sendDirective(action: string) {
    if (!ready) return;
    frame.contentWindow?.postMessage({ type: "tortie-demo-directive", action }, location.origin);
    frame.focus();
  }
  for (const button of directives) {
    button.addEventListener("click", () => sendDirective(button.dataset.directive!));
  }

  function handleKeys(e: KeyboardEvent) {
    if (dialog && !dialog.open) return;
    if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "t") {
      e.preventDefault();
      e.stopPropagation();
      sendDirective("new-session");
    } else if (e.key === "Escape" && dialog?.open && !e.defaultPrevented) {
      if (frame.contentDocument?.querySelector('[role="dialog"], .modal-backdrop')) return;
      e.preventDefault();
      dialog.close();
    }
  }
  function frameLoaded() {
    const doc = frame.contentDocument;
    const app = doc?.getElementById("root");
    if (!doc || !app || ready) return;
    function reveal() {
      if (!app!.firstElementChild) return;
      ready = true;
      clearTimeout(failTimer);
      frameObserver?.disconnect();
      loading.hidden = true;
      for (const button of directives) button.disabled = false;
    }
    doc.addEventListener("keydown", handleKeys, { capture: true, signal });
    frameObserver = new MutationObserver(reveal);
    frameObserver.observe(app, { childList: true });
    reveal();
  }
  function start() {
    if (!frame.hasAttribute("src")) frame.src = "/demos/app/index.html";
    sizeFrame();
    frameLoaded();
    if (ready) return;
    clearTimeout(failTimer);
    failTimer = window.setTimeout(() => {
      if (ready) return;
      const retry = document.createElement("button");
      retry.textContent = "Demo taking too long? Try again";
      retry.addEventListener("click", () => {
        loading.textContent = "Opening Tortie…";
        frame.src = "/demos/app/index.html";
        start();
      });
      loading.replaceChildren(retry);
    }, 12000);
  }
  frame.addEventListener("load", frameLoaded);
  window.addEventListener("keydown", handleKeys, { capture: true, signal });
  launch?.addEventListener("click", (event) => {
    if (!dialog?.showModal || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    dialog.showModal();
    start();
  });
  if (!dialog) start();
  close?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog?.addEventListener("close", () => {
    zoomed = false;
    root.classList.remove("zoomed");
    ownsFullscreen = false;
    if (document.fullscreenElement === root) void document.exitFullscreen().catch(() => {});
    keyboard?.unlock?.();
    launch?.focus({ preventScroll: true });
  });
  if (maximize) {
    maximize.hidden = !document.fullscreenEnabled;
    maximize.addEventListener("click", async () => {
      if (document.fullscreenElement === root) {
        ownsFullscreen = false;
        keyboard?.unlock?.();
        await document.exitFullscreen().catch(() => {});
        return;
      }
      try {
        await root.requestFullscreen();
        ownsFullscreen = true;
        await keyboard?.lock?.(["KeyT"]).catch(() => {});
      } catch {
        maximize.hidden = true;
      }
    });
    document.addEventListener("fullscreenchange", () => {
      const active = document.fullscreenElement === root;
      maximize.setAttribute("aria-pressed", String(active));
      maximize.title = active ? "Exit full screen" : "Enter full screen";
      maximize.setAttribute("aria-label", maximize.title);
      if (!active && ownsFullscreen) dialog?.close();
    }, { signal });
  }
  document.addEventListener("astro:before-swap", () => {
    controller.abort();
    clearTimeout(failTimer);
    frameObserver?.disconnect();
    resize.disconnect();
    cancelAnimationFrame(resizeFrame);
    if (ownsFullscreen) keyboard?.unlock?.();
  }, { once: true });
}
document.addEventListener("astro:page-load", setupDemo);
