// The two canvases are independent of the app screenshot. Keep reflections
// anchored to the water even when the skyline is cropped by object-fit.
const preference = matchMedia("(prefers-reduced-motion: reduce)");
let manualPause: boolean | undefined;

function mountScene() {
  const sky = document.querySelector<HTMLElement>("[data-sky]");
  const end = document.querySelector<HTMLElement>("[data-midnight]");
  const toggle = document.querySelector<HTMLButtonElement>("[data-motion-toggle]");
  const water = document.querySelector<HTMLCanvasElement>("[data-reflections]");
  const stars = document.querySelector<HTMLCanvasElement>("[data-stars]");
  if (!sky || !end || !toggle || !water || !stars) return;

  const controller = new AbortController();
  const { signal } = controller;
  const visible = new Set<Element>();
  const tide = water.getContext("2d");
  const night = stars.getContext("2d");
  let request = 0;
  let elapsed = 0;
  let last = 0;
  let lastPaint = -100;
  let mx = 0;
  let my = 0;
  let x = 0;
  let y = 0;
  let paused = false;

  // Repeatable positions keep the city still when animation is disabled.
  let seed = 908;
  const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  const lights = Array.from({ length: 72 }, () => ({
    x: random(), y: random(), phase: random() * 6.28, length: Math.round(1 + random() * 4),
  }));
  function paint(seconds: number) {
    if (!tide || !night) return;
    const w = tide.canvas.width, h = tide.canvas.height;
    const width = Math.max(w, h * 2), height = width / 2;
    const dx = (w - width) / 2, dy = (h - height) * .54;
    tide.clearRect(0, 0, w, h);
    tide.fillStyle = "#ffd6a5";
    for (const point of lights) {
      tide.globalAlpha = .16 + Math.sin(2 * seconds + point.phase) * .13;
      const wave = Math.sin(point.phase + seconds * .75) * 1.2;
      tide.fillRect(Math.round(dx + (.144 + .123 * point.x) * width + wave),
        Math.round(dy + (.678 + .18 * point.y) * height), point.length, 1);
    }
    const sw = night.canvas.width, sh = night.canvas.height;
    night.clearRect(0, 0, sw, sh);
    night.fillStyle = "#ffcfdd";
    for (const point of lights.slice(0, 32)) {
      const glint = Math.abs(Math.sin(point.phase + seconds * .7));
      tide.globalAlpha = glint * .75;
      tide.fillRect(Math.round(dx + (point.x * .68 + .09) * width), Math.round(dy + (.593 + point.y * .076) * height), 1, 1);
      if (point.x > .25 && point.x < .75) continue;
      const left = Math.round(point.x * sw), top = Math.round(point.y * .39 * sh);
      night.globalAlpha = glint * .9;
      night.fillRect(left, top, 1, 1);
      if (glint > .975) {
        night.fillRect(left - 1, top, 3, 1);
        night.fillRect(left, top - 1, 1, 3);
      }
    }
    const sx = Math.round(((seconds * .019 + .65) % 1) * sw);
    const sy = Math.round(sh * .31 - sx * .09);
    for (let i = 0; i < 12; i++) {
      night.globalAlpha = .68 - i * .055;
      night.fillRect(sx - i, sy + Math.round(i * .09), 1, 1);
    }
  }

  const tick = (now: number) => {
    request = 0;
    if (paused || document.hidden || !visible.size || document.querySelector("dialog[open]")) return;
    if (last) elapsed += Math.min(now - last, 64);
    last = now;
    x += (mx - x) * .075;
    y += (my - y) * .075;
    if (visible.has(sky)) {
      const depth = window.innerWidth <= 700 ? .052 : .13;
      const scroll = Math.max(0, Math.min(scrollY, 900));
      sky.style.translate = `${x * 4}px ${scroll * depth + y * 3}px`;
      if (now - lastPaint > 32) {
        paint(elapsed / 1000);
        lastPaint = now;
      }
    }
    if (visible.has(end)) {
      const offset = (innerHeight / 2 - end.parentElement!.getBoundingClientRect().top) * .085;
      end.style.translate = `${x * 2}px ${Math.max(-26, Math.min(offset, 26))}px`;
    }
    request = requestAnimationFrame(tick);
  };
  const resume = () => {
    if (!request && !paused) {
      last = 0;
      request = requestAnimationFrame(tick);
    }
  };
  const update = () => {
    paused = manualPause ?? preference.matches;
    document.documentElement.classList.toggle("still", paused);
    toggle.hidden = false;
    toggle.toggleAttribute("data-paused", paused);
    toggle.title = paused ? "Enable motion" : "Pause motion";
    toggle.setAttribute("aria-label", toggle.title);
    if (paused) {
      sky.style.translate = end.style.translate = "none";
      paint(0);
    } else resume();
    document.dispatchEvent(new Event("tortie:motion"));
  };
  const resize = new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      if (!(target instanceof HTMLCanvasElement)) continue;
      target.width = Math.max(1, Math.round(contentRect.width / 2.2));
      target.height = Math.max(1, Math.round(contentRect.height / 2.2));
    }
    paint(paused ? 0 : elapsed / 1000);
  });
  resize.observe(water);
  resize.observe(stars);
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    resume();
  }, { rootMargin: "60px" });
  observer.observe(sky);
  observer.observe(end);
  toggle.addEventListener("click", () => { manualPause = !paused; update(); }, { signal });
  preference.addEventListener("change", () => { manualPause = undefined; update(); }, { signal });
  window.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }
  }, { passive: true, signal });
  document.addEventListener("visibilitychange", resume, { signal });
  document.addEventListener("close", resume, { capture: true, signal });
  document.addEventListener("astro:before-swap", () => {
    controller.abort();
    observer.disconnect();
    resize.disconnect();
    cancelAnimationFrame(request);
  }, { once: true });
  update();
}
document.addEventListener("astro:page-load", mountScene);
