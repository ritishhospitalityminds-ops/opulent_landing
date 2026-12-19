/* ==========================================================================
   Opulent banquet page – premium motion + auto-playing slideshows
   Used ONLY by banquet-halls-in-andheri-east.html (after opulent-banquets.js).
   Vanilla JavaScript, no dependencies.
   ========================================================================== */
(() => {
  "use strict";

  /* EDIT: timings (milliseconds) and the photos in the hero slideshow */
  const HERO_INTERVAL = 3500;
  const SERVICE_INTERVAL = 3800;
  const GALLERY_INTERVAL = 3000;
  const QUOTE_INTERVAL = 6500;
  const STEP_INTERVAL = 3200; // process: time each step stays highlighted
  const RESUME_AFTER = 8000; // after someone clicks or swipes, wait this long before auto-play resumes
  const HERO_SLIDES = [
    ["images/events-banquet-banner2.jpg", "The Opulent banquet hall at Peninsula Redpine, set for a celebration"],
    ["images/events-banquet-banner1.jpg", "Round tables with floral centrepieces in the Opulent banquet hall"],
    ["images/events/Banquet-Venue-Opulent.jpg", "The Opulent banquet venue"],
    ["images/events/Round-seating1.jpg", "Round-table seating in the banquet hall"],
    ["images/portfolio/Banquet-8.jpg", "The backlit bar wall at the Opulent banquet"],
    ["images/events/Theatre-seating.jpg", "Theatre-style seating for a conference"],
  ];

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasIO = "IntersectionObserver" in window;

  document.documentElement.classList.add("om");

  /* ---------- helpers ---------- */
  // A timer that keeps a slideshow moving whenever it is on screen and the tab is visible.
  // It pauses only briefly after someone deliberately clicks/drags it (not while they
  // scroll the page past it or rest the mouse on it).
  function autoPlayer(root, interval, step, opts = {}) {
    let timer = null, visible = !hasIO, holdUntil = 0, running = false;
    const can = () => visible && !document.hidden && Date.now() >= holdUntil;
    const tick = () => {
      clearTimeout(timer);
      if (!can()) {
        if (running) { running = false; opts.onPause && opts.onPause(); }
        timer = setTimeout(tick, 400);
        return;
      }
      if (!running) { running = true; opts.onRun && opts.onRun(); timer = setTimeout(advance, interval); }
      else timer = setTimeout(advance, interval);
    };
    const advance = () => {
      if (!can()) { tick(); return; }
      step();
      opts.onRun && opts.onRun();
      timer = setTimeout(advance, interval);
    };
    if (hasIO) {
      new IntersectionObserver((en) => {
        const was = visible;
        visible = en[0].isIntersecting;
        if (visible !== was) { running = false; tick(); }
      }, { threshold: 0, rootMargin: "-12% 0px -12% 0px" }).observe(root);
    }
    const hold = () => { holdUntil = Date.now() + RESUME_AFTER; running = false; tick(); };
    root.addEventListener("click", (e) => { if (e.isTrusted) hold(); }); // ignore the slideshow's own clicks
    root.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") hold(); });
    document.addEventListener("visibilitychange", () => { running = false; tick(); });
    tick();
    return { hold };
  }

  // Auto-advance a horizontally scrolling row one card at a time, looping at the end.
  function stripStep(strip, items) {
    const list = items().filter((s) => s.offsetParent !== null);
    if (list.length < 2 || strip.scrollWidth <= strip.clientWidth + 4) return;
    const behavior = reduceMotion ? "auto" : "smooth";
    const max = strip.scrollWidth - strip.clientWidth - 2;
    if (strip.scrollLeft >= max) { strip.scrollTo({ left: 0, behavior }); return; }
    const lefts = list.map((s) => s.getBoundingClientRect().left);
    const cs = getComputedStyle(strip);
    const snapX = strip.getBoundingClientRect().left + (parseFloat(cs.scrollPaddingLeft) || parseFloat(cs.paddingLeft) || 0);
    let cur = 0;
    lefts.forEach((l, i) => { if (Math.abs(l - snapX) < Math.abs(lefts[cur] - snapX)) cur = i; });
    if (!list[cur + 1]) { strip.scrollTo({ left: 0, behavior }); return; }
    strip.scrollBy({ left: lefts[cur + 1] - lefts[cur], behavior });
  }

  function splitWords(el, inner) {
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement("span");
            w.className = "om-word";
            w.style.setProperty("--om-d", (i++ * 0.06).toFixed(2) + "s");
            if (inner) { const s = document.createElement("span"); s.textContent = part; w.appendChild(s); }
            else w.textContent = part;
            frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  }

  /* ---------- 1. Scroll progress + header glass ---------- */
  const bar = document.createElement("div");
  bar.className = "om-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  const siteHdr = $(".site-hdr");
  const parallax = [];
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? Math.min(y / h, 1) : 0})`;
    if (siteHdr) siteHdr.classList.toggle("om-scrolled", y > 10);
    parallax.forEach(({ el, speed }) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const off = (r.top + r.height / 2 - window.innerHeight / 2) * speed;
      el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0) scale(1.12)`;
    });
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- 2. Hero entrance ---------- */
  const heroTitle = $(".hero__title");
  if (heroTitle && !reduceMotion) {
    splitWords(heroTitle, true);
    $$(".om-word", heroTitle).forEach((w, i) => w.firstChild.style.setProperty("--om-d", (0.15 + i * 0.07).toFixed(2) + "s"));
  }

  /* ---------- 3. Hero hall slideshow ---------- */
  const hall = $(".tile--hall");
  if (hall) {
    const first = $("img", hall);
    first.classList.add("om-slide", "is-on");
    const slides = [first];
    HERO_SLIDES.slice(1).forEach(([src, alt]) => {
      const img = new Image();
      img.className = "om-slide";
      img.alt = alt; img.decoding = "async"; img.loading = "lazy";
      img.dataset.src = src;
      hall.insertBefore(img, $(".tile__label", hall));
      slides.push(img);
    });
    const dots = document.createElement("span");
    dots.className = "om-dots";
    dots.setAttribute("aria-hidden", "true");
    dots.style.setProperty("--om-interval", HERO_INTERVAL + "ms");
    slides.forEach(() => dots.appendChild(document.createElement("i")));
    hall.appendChild(dots);
    const dotEls = $$("i", dots);
    let cur = 0;
    const paint = () => dotEls.forEach((d, i) => {
      d.classList.toggle("is-done", i < cur);
      d.classList.remove("is-on");
      if (i === cur) { void d.offsetWidth; d.classList.add("is-on"); }
    });
    const load = (img) => { if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } };
    load(slides[1]);
    const go = (n) => {
      slides[cur].classList.remove("is-on");
      cur = (n + slides.length) % slides.length;
      load(slides[cur]); load(slides[(cur + 1) % slides.length]);
      slides[cur].classList.add("is-on");
      paint();
    };
    paint();
    autoPlayer(hall, HERO_INTERVAL, () => go(cur + 1), {
      onPause: () => hall.classList.add("om-paused"),
      onRun: () => hall.classList.remove("om-paused"),
    });
  }

  /* ---------- 4. Services: auto-cycle each service, then the next tab ---------- */
  const services = $("#services");
  const tabs = $$('[data-tabs] [role="tab"]');
  if (services && tabs.length) {
    const timer = document.createElement("span");
    timer.className = "om-timer";
    timer.style.setProperty("--om-interval", SERVICE_INTERVAL + "ms");
    timer.setAttribute("aria-hidden", "true");
    const head = $(".section-head", services);
    if (head) head.after(timer);

    const activePanel = () => $$("[data-panel]", services).find((p) => !p.hidden);
    const preview = (panel, item) => {
      const items = $$(".svc-item", panel);
      items.forEach((it) => it.classList.toggle("is-active", it === item));
      const img = $("[data-stage-img]", panel), title = $("[data-stage-title]", panel);
      if (title) title.textContent = $("strong", item).textContent;
      if (!img || !item.dataset.img) return;
      img.classList.add("is-swapping");
      const pre = new Image();
      pre.onload = pre.onerror = () => {
        img.src = item.dataset.img;
        img.alt = item.dataset.alt || "";
        requestAnimationFrame(() => img.classList.remove("is-swapping"));
      };
      pre.src = item.dataset.img;
    };
    const step = () => {
      const panel = activePanel();
      if (!panel) return;
      const items = $$(".svc-item", panel);
      const i = items.findIndex((it) => it.classList.contains("is-active"));
      if (i < items.length - 1) { preview(panel, items[i + 1]); return; }
      // last service in this tab → move to the next tab and start from its first service
      const t = tabs.findIndex((tb) => tb.getAttribute("aria-selected") === "true");
      const next = tabs[(t + 1) % tabs.length];
      next.click();
      const np = activePanel();
      if (np) { const f = $(".svc-item", np); if (f) preview(np, f); }
    };
    autoPlayer(services, SERVICE_INTERVAL, step, {
      onRun: () => { timer.classList.remove("is-paused", "is-run"); void timer.offsetWidth; timer.classList.add("is-run"); },
      onPause: () => timer.classList.add("is-paused"),
    });
  }

  /* ---------- 5. Gallery: auto-scroll the strip ---------- */
  const strip = $("[data-strip]");
  if (strip) {
    autoPlayer(strip, GALLERY_INTERVAL, () => stripStep(strip, () => $$(".shot", strip).filter((s) => !s.classList.contains("is-hidden"))));
    // stagger shots in when the gallery first appears
    $$(".shot", strip).forEach((s, i) => s.style.setProperty("--om-d", Math.min(i * 0.07, 0.5) + "s"));
    if (hasIO && !reduceMotion) {
      const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { strip.classList.add("om-in"); io.disconnect(); } }, { threshold: 0.15 });
      io.observe(strip);
    } else strip.classList.add("om-in");
  }

  /* ---------- 5b. Process: highlight each step in turn (and slide the row on tablets/phones) ---------- */
  const stepsRow = $("[data-steps]") || $(".steps");
  if (stepsRow) {
    const stepItems = $$("li", stepsRow);
    let active = -1;
    const setActive = (n, scroll) => {
      active = (n + stepItems.length) % stepItems.length;
      stepItems.forEach((li, i) => li.classList.toggle("is-active", i === active));
      stepsRow.style.setProperty("--p", ((active + 1) / stepItems.length) * 100 + "%");
      // when the row scrolls sideways, bring the highlighted step into view
      if (scroll && stepsRow.scrollWidth > stepsRow.clientWidth + 4) {
        const li = stepItems[active];
        const pad = parseFloat(getComputedStyle(stepsRow).scrollPaddingLeft) || 0;
        stepsRow.scrollTo({ left: active === 0 ? 0 : li.offsetLeft - pad, behavior: reduceMotion ? "auto" : "smooth" });
      }
    };
    setActive(0, false);
    const player = autoPlayer(stepsRow, STEP_INTERVAL, () => setActive(active + 1, true));
    if (finePointer) {
      stepItems.forEach((li, i) => li.addEventListener("mouseenter", () => { setActive(i, false); player.hold(); }));
    }
  }

  /* ---------- 6. Testimonials: auto-advance ---------- */
  const quotes = $("[data-quotes]");
  const nextQuote = quotes && $("[data-quote-next]", quotes);
  if (quotes && nextQuote && $$(".quote", quotes).length > 1) {
    const timer = document.createElement("span");
    timer.className = "om-timer";
    timer.style.setProperty("--om-interval", QUOTE_INTERVAL + "ms");
    timer.setAttribute("aria-hidden", "true");
    $(".quotes__nav", quotes).after(timer);
    autoPlayer(quotes, QUOTE_INTERVAL, () => nextQuote.click(), {
      onRun: () => { timer.classList.remove("is-paused", "is-run"); void timer.offsetWidth; timer.classList.add("is-run"); },
      onPause: () => timer.classList.add("is-paused"),
    });
  }

  /* ---------- 7. Headings & kickers cascade in ---------- */
  if (!reduceMotion && hasIO) {
    const heads = $$("main .h2, main .kicker");
    $$("main .h2").forEach((h) => splitWords(h, false));
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("om-in"); io.unobserve(en.target); }
    }), { threshold: 0.3 });
    heads.forEach((h) => io.observe(h));
  } else $$("main .h2, main .kicker").forEach((h) => h.classList.add("om-in"));

  /* ---------- 8. Parallax on large photos ---------- */
  if (!reduceMotion) {
    [[".bento__venue img", 0.08]].forEach(([sel, speed]) => {
      const el = $(sel);
      if (el) { el.setAttribute("data-om-parallax", ""); parallax.push({ el, speed }); }
    });
  }

  /* ---------- 9. Tilt cards + magnetic buttons (mouse only) ---------- */
  if (finePointer && !reduceMotion) {
    $$(".hero__bento .tile--food, .hero__bento .tile--stage").forEach((card) => {
      card.setAttribute("data-om-tilt", "");
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
    $$(".btn").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.15).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1)}px)`;
      });
      b.addEventListener("mouseleave", () => { b.style.transform = ""; });
    });
  }

  onScroll();
})();
