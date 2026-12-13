function mountFilmstrip() {
  const root = document.querySelector<HTMLElement>("[data-features]");
  if (!root) return;
  const reel = root.querySelector<HTMLElement>(".reel")!;
  const strip = root.querySelector<HTMLElement>(".filmstrip")!;
  const tabs = [...strip.querySelectorAll("button")];
  const chapters = [...reel.querySelectorAll("article")];
  const videos = chapters.map(chapter => chapter.querySelector("video")!);
  const current = reel.querySelector<HTMLElement>("[data-index]")!;
  const announcement = reel.querySelector<HTMLElement>("[data-announcement]")!;
  const modal = root.querySelector("dialog")!;
  const enlarged = modal.querySelector("video")!;
  const controller = new AbortController();
  const { signal } = controller;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let visible = false;
  let auto = !reduced.matches && !document.documentElement.classList.contains("still");
  let requested: boolean | undefined;
  let previousTime = 0;

  function playback() {
    const canPlay = visible && !document.hidden && !document.querySelector("dialog[open]");
    videos.forEach((video, i) => {
      // The thumbnail is enough until the selected recording is in view.
      if (i === index && visible && video.dataset.poster) {
        video.poster = video.dataset.poster;
        delete video.dataset.poster;
      }
      if (i === index && canPlay && (requested ?? auto)) {
        video.muted = true;
        if (video.paused) void video.play().catch(() => {});
      } else video.pause();
    });
  }

  function choose(next: number, updateHash = true) {
    index = (next + chapters.length) % chapters.length;
    chapters.forEach((chapter, i) => {
      chapter.toggleAttribute("data-active", i === index);
      tabs[i].setAttribute("aria-pressed", String(i === index));
    });
    current.textContent = String(index + 1).padStart(2, "0");
    const tab = tabs[index];
    const offset = tab.getBoundingClientRect().left - strip.getBoundingClientRect().left;
    strip.scrollBy({ left: offset + (tab.offsetWidth - strip.clientWidth) / 2, behavior: auto ? "smooth" : "instant" });
    if (updateHash) {
      announcement.textContent = `${index + 1} of ${chapters.length}. ${tab.textContent?.trim()}`;
      history.replaceState(history.state, "", "#" + chapters[index].id);
    }
    playback();
  }
  function readHash() {
    const next = chapters.findIndex(chapter => "#" + chapter.id === location.hash);
    if (next < 0) return;
    choose(next, false);
    reel.scrollIntoView({ block: "start", behavior: "instant" });
  }
  function enlarge() {
    const video = videos[index];
    modal.querySelector("#film-title")!.textContent = tabs[index].textContent;
    enlarged.setAttribute("aria-label", video.getAttribute("aria-label")!);
    enlarged.poster = video.poster;
    previousTime = video.currentTime;
    const fallback = [...video.querySelectorAll("source")].find(source => video.canPlayType(source.type));
    enlarged.src = video.currentSrc || fallback?.src || video.querySelector("source")!.src;
    modal.showModal();
    playback();
    enlarged.currentTime = previousTime;
    void enlarged.play().catch(() => {});
  }
  modal.querySelector("button")!.addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => {
    if (enlarged.readyState > 0 && enlarged.currentTime !== previousTime) {
      videos[index].currentTime = enlarged.currentTime;
    }
    enlarged.pause();
    enlarged.removeAttribute("src");
    enlarged.load();
    playback();
  });

  videos.forEach((video, i) => {
    const play = chapters[i].querySelector<HTMLButtonElement>("[data-play]")!;
    const label = () => {
      play.toggleAttribute("data-playing", !video.paused);
      play.title = video.paused ? "Play recording" : "Pause recording";
      play.setAttribute("aria-label", play.title);
    };
    video.controls = false;
    video.addEventListener("play", label);
    video.addEventListener("pause", label);
    play.addEventListener("click", () => {
      requested = video.paused;
      playback();
    });
    chapters[i].querySelector("[data-expand]")!.addEventListener("click", enlarge);
    tabs[i].addEventListener("click", () => choose(i));

    let start: Touch | undefined;
    let swiped = false;
    video.addEventListener("touchstart", e => {
      start = e.touches.length === 1 ? e.touches[0] : undefined;
      swiped = false;
    }, { passive: true });
    video.addEventListener("touchend", e => {
      if (!start || e.touches.length) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) {
        swiped = true;
        choose(i + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
    video.addEventListener("click", () => { if (!swiped) enlarge(); });
  });
  root.querySelector("[data-prev]")!.addEventListener("click", () => choose(index - 1));
  root.querySelector("[data-next]")!.addEventListener("click", () => choose(index + 1));
  root.addEventListener("keydown", e => {
    if (modal.open || e.altKey || e.ctrlKey || e.metaKey || !["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    e.preventDefault();
    choose(index + (e.key === "ArrowRight" ? 1 : -1));
    if (strip.contains(e.target as Node)) tabs[index].focus({ preventScroll: true });
    else if (e.target instanceof HTMLElement && e.target.closest("article")) {
      chapters[index].querySelector<HTMLButtonElement>("[data-play]")!.focus({ preventScroll: true });
    }
  });
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    playback();
  });
  observer.observe(reel);
  document.addEventListener("tortie:motion", () => {
    auto = !document.documentElement.classList.contains("still");
    requested = undefined;
    playback();
  }, { signal });
  document.addEventListener("visibilitychange", playback, { signal });
  document.addEventListener("close", playback, { signal, capture: true });
  window.addEventListener("hashchange", readHash, { signal });
  document.addEventListener("astro:before-swap", () => {
    controller.abort();
    observer.disconnect();
    videos.forEach(video => video.pause());
    enlarged.pause();
  }, { once: true });

  root.dataset.enhanced = "";
  choose(0, false);
  readHash();
}
document.addEventListener("astro:page-load", mountFilmstrip);
