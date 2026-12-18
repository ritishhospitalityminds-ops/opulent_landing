/* ==========================================================================
   Opulent by Peninsula Redpine: interactions
   Vanilla JavaScript, no dependencies.
   ========================================================================== */

/* --------------------------------------------------------------------------
   EDIT: enquiry form delivery
   --------------------------------------------------------------------------
   Leave `endpoint` empty and, after validation, guests are offered
   "Send on WhatsApp" and "Send by email" with their details filled in.

   To post straight to a backend or form service, set `endpoint`.
   Google Forms: set endpoint to
     https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
   and map each field name to its "entry.<id>" in `googleFormEntries`.
   ------------------------------------------------------------------------ */
const FORM_CONFIG = {
  endpoint: "",
  googleFormEntries: null,
  /* example:
  googleFormEntries: {
    name: "entry.1111111111",
    location: "entry.2222222222",
    email: "entry.3333333333",
    event_type: "entry.4444444444",
    event_date: "entry.5555555555",
    guest_count: "entry.6666666666",
    budget: "entry.7777777777",
    message: "entry.8888888888",
  },
  */
  whatsappNumber: "917400253581",            // EDIT: digits only, with country code
  email: "banquet@peninsularedpine.in",      // EDIT
};

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const pad = (n) => String(n).padStart(2, "0");

  document.documentElement.classList.add("js");

  /* ---------------- One rAF-throttled scroll loop ---------------- */
  const scrollTasks = [];
  let ticking = false;
  const runScrollTasks = () => {
    ticking = false;
    const y = window.scrollY;
    scrollTasks.forEach((fn) => fn(y));
  };
  const requestTick = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(runScrollTasks); }
  };
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", requestTick, { passive: true });

  /* ---------------- Header ---------------- */
  const header = $("[data-header]");
  const burger = $("[data-burger]");
  const navList = $("#nav-list");
  let lastY = window.scrollY;

  scrollTasks.push((y) => {
    header.classList.toggle("is-scrolled", y > 20);
    const menuOpen = navList.classList.contains("is-open");
    if (!menuOpen && y > lastY + 4 && y > 600) header.classList.add("is-hidden");
    if (y < lastY - 4 || y < 600) header.classList.remove("is-hidden");
    lastY = y;
  });

  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navList.classList.toggle("is-open", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  navList.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => {
    if (navList.classList.contains("is-open") && !e.target.closest(".header")) setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navList.classList.contains("is-open")) { setMenu(false); burger.focus(); }
  });

  /* ---------------- Current section in nav ---------------- */
  const navLinks = $$('.nav__list a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const map = new Map();
    navLinks.forEach((a) => {
      const s = document.getElementById(a.getAttribute("href").slice(1));
      if (s) map.set(s, a);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((l) => l.classList.remove("is-current"));
        map.get(en.target).classList.add("is-current");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, s) => io.observe(s));
  }

  /* ---------------- Reveal ---------------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.filter((en) => en.isIntersecting).forEach((en, i) => {
        en.target.style.setProperty("--d", `${Math.min(i, 5) * 0.07}s`);
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------------- Stat counters (only when a number is filled in) ---------------- */
  const counters = $$("[data-count]").filter((el) => el.dataset.count.trim() !== "" && !isNaN(parseFloat(el.dataset.count)));
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split(".")[1] || "").length;
    const suffix = el.dataset.suffix || "";
    const fmt = (n) => (decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString("en-IN")) + suffix;
    if (reduceMotion) { el.textContent = fmt(target); return; }
    const start = performance.now();
    const tick = (now) => {
      const t = clamp((now - start) / 1400, 0, 1);
      el.textContent = fmt(target * (1 - Math.pow(1 - t, 4)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (counters.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { runCounter(en.target); io.unobserve(en.target); }
    }), { threshold: 0.6 });
    counters.forEach((c) => io.observe(c));
  } else counters.forEach(runCounter);

  /* ---------------- Services: tabs ---------------- */
  const tablist = $("[data-tabs]");
  const tabs = tablist ? $$('[role="tab"]', tablist) : [];
  const glider = tablist ? $(".segmented__glider", tablist) : null;

  const moveGlider = () => {
    const active = tabs.find((t) => t.getAttribute("aria-selected") === "true");
    if (!active || !glider) return;
    tablist.style.setProperty("--gx", `${active.offsetLeft}px`);
    tablist.style.setProperty("--gw", `${active.offsetWidth}px`);
  };

  const selectTab = (tab, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls"));
      if (!panel) return;
      panel.hidden = !on;
      if (on && !reduceMotion) {
        panel.classList.remove("is-entering");
        void panel.offsetWidth;
        panel.classList.add("is-entering");
      }
    });
    moveGlider();
    if (focus) tab.focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      let next = null;
      if (step) next = tabs[(i + step + tabs.length) % tabs.length];
      if (e.key === "Home") next = tabs[0];
      if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });
  moveGlider();
  window.addEventListener("resize", moveGlider);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveGlider);

  // Links to #catering / #entertainment / #banquets open the right tab
  const openTabFromHash = (id, smooth = true) => {
    const tab = tabs.find((t) => t.getAttribute("aria-controls") === id);
    if (!tab) return false;
    selectTab(tab);
    $("#services").scrollIntoView({ behavior: smooth && !reduceMotion ? "smooth" : "auto" });
    return true;
  };
  $$('a[href="#catering"], a[href="#entertainment"], a[href="#banquets"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      if (openTabFromHash(a.getAttribute("href").slice(1))) {
        e.preventDefault();
        history.replaceState(null, "", a.getAttribute("href"));
      }
    });
  });
  if (location.hash) openTabFromHash(location.hash.slice(1), false);

  /* ---------------- Services: hover a service to preview it ---------------- */
  $$("[data-panel]").forEach((panel) => {
    const stageImg = $("[data-stage-img]", panel);
    const stageTitle = $("[data-stage-title]", panel);
    const items = $$(".svc-item", panel);
    let token = 0;
    if (items[0]) items[0].classList.add("is-active");

    const preview = (item) => {
      if (item.classList.contains("is-active")) return;
      items.forEach((it) => it.classList.toggle("is-active", it === item));
      stageTitle.textContent = $("strong", item).textContent;
      const src = item.dataset.img;
      const mine = ++token;
      stageImg.classList.add("is-swapping");
      const loader = new Image();
      loader.onload = loader.onerror = () => {
        if (mine !== token) return;
        stageImg.src = src;
        stageImg.alt = item.dataset.alt || "";
        requestAnimationFrame(() => stageImg.classList.remove("is-swapping"));
      };
      loader.src = src;
    };
    items.forEach((item) => {
      item.addEventListener("mouseenter", () => finePointer.matches && preview(item));
      item.addEventListener("focus", () => preview(item));
    });
  });

  /* ---------------- Prefill enquiry from any CTA ---------------- */
  const form = $("[data-form]");
  $$("[data-prefill]").forEach((link) => {
    link.addEventListener("click", () => {
      if (!form) return;
      const value = link.dataset.prefill;
      const select = form.elements.event_type;
      const match = Array.from(select.options).find((o) => o.text === value || o.value === value);
      if (match) {
        select.value = match.value;
        select.dispatchEvent(new Event("change"));
      } else {
        const msg = form.elements.message;
        if (!msg.value.trim()) msg.value = `I'm interested in ${value.toLowerCase()} for my event.`;
      }
      setTimeout(() => form.elements.name.focus({ preventScroll: true }), reduceMotion ? 0 : 700);
    });
  });

  /* ---------------- Gallery: filter, arrows, drag, lightbox ---------------- */
  const strip = $("[data-strip]");
  if (strip) {
    const shots = $$(".shot", strip);
    const arrows = $$("[data-scroll]");

    const updateArrows = () => {
      const max = strip.scrollWidth - strip.clientWidth - 2;
      arrows.forEach((b) => {
        b.disabled = b.dataset.scroll === "-1" ? strip.scrollLeft <= 2 : strip.scrollLeft >= max;
      });
    };
    arrows.forEach((b) => b.addEventListener("click", () => {
      strip.scrollBy({ left: Number(b.dataset.scroll) * strip.clientWidth * 0.75, behavior: reduceMotion ? "auto" : "smooth" });
    }));
    strip.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();

    $$("[data-filter]").forEach((btn, _, all) => {
      btn.addEventListener("click", () => {
        all.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        const f = btn.dataset.filter;
        shots.forEach((s) => s.classList.toggle("is-hidden", f !== "all" && s.dataset.cat !== f));
        strip.scrollTo({ left: 0, behavior: "auto" });
        updateArrows();
      });
    });

    // Drag to scroll with a mouse (touch scrolls natively)
    let down = false, startX = 0, startLeft = 0, moved = false;
    strip.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false;
      startX = e.clientX; startLeft = strip.scrollLeft;
    });
    window.addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; strip.classList.add("is-dragging"); }
      if (moved) strip.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (moved) setTimeout(() => strip.classList.remove("is-dragging"), 0);
    });

    // Lightbox
    const lb = $("[data-lightbox]");
    if (lb && typeof lb.showModal === "function") {
      const img = $("[data-lightbox-img]", lb);
      const cap = $("[data-lightbox-caption]", lb);
      let list = [], current = 0, opener = null;
      const show = (i) => {
        current = (i + list.length) % list.length;
        const btn = $("button", list[current]);
        const thumb = $("img", btn);
        img.src = btn.dataset.full || thumb.src;
        img.alt = thumb.alt;
        cap.textContent = `${pad(current + 1)} / ${pad(list.length)}  ·  ${thumb.alt}`;
      };
      shots.forEach((s) => $("button", s).addEventListener("click", () => {
        list = shots.filter((x) => !x.classList.contains("is-hidden"));
        opener = $("button", s);
        show(list.indexOf(s));
        lb.showModal();
        document.body.style.overflow = "hidden";
      }));
      $("[data-lightbox-close]", lb).addEventListener("click", () => lb.close());
      $("[data-lightbox-prev]", lb).addEventListener("click", () => show(current - 1));
      $("[data-lightbox-next]", lb).addEventListener("click", () => show(current + 1));
      lb.addEventListener("close", () => { document.body.style.overflow = ""; opener && opener.focus({ preventScroll: true }); });
      lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") lb.close(); });
      lb.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") show(current + 1);
        if (e.key === "ArrowLeft") show(current - 1);
      });
      let sx = null;
      lb.addEventListener("pointerdown", (e) => { sx = e.clientX; });
      lb.addEventListener("pointerup", (e) => {
        if (sx !== null && Math.abs(e.clientX - sx) > 50) show(current + (e.clientX < sx ? 1 : -1));
        sx = null;
      });
    }
  }

  /* ---------------- Testimonials ---------------- */
  const quotesRoot = $("[data-quotes]");
  if (quotesRoot) {
    const quotes = $$(".quote", quotesRoot);
    const dotsWrap = $("[data-dots]", quotesRoot);
    let qi = 0;
    const dots = quotes.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Show testimonial ${i + 1}`);
      b.addEventListener("click", () => go(i));
      dotsWrap.appendChild(b);
      return b;
    });
    const go = (n) => {
      qi = (n + quotes.length) % quotes.length;
      quotes.forEach((q, i) => { q.hidden = i !== qi; q.classList.toggle("is-active", i === qi); });
      dots.forEach((d, i) => d.setAttribute("aria-current", String(i === qi)));
    };
    $("[data-quote-prev]", quotesRoot).addEventListener("click", () => go(qi - 1));
    $("[data-quote-next]", quotesRoot).addEventListener("click", () => go(qi + 1));
    if (quotes.length < 2) $(".quotes__nav", quotesRoot).hidden = true;
    go(0);
  }

  /* ---------------- Enquiry form ---------------- */
  if (form) {
    const status = $("[data-form-status]", form);
    const submitBtn = $("[data-submit]", form);
    const todayISO = () => {
      const d = new Date();
      d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      return d.toISOString().slice(0, 10);
    };
    form.elements.event_date.min = todayISO();

    const rules = {
      name: (v) => !v ? "Please tell us your name." : v.length < 2 ? "That name looks a little short." : !/^[\p{L}\p{M} .'-]+$/u.test(v) ? "Please use letters only." : "",
      location: (v) => !v ? "Where will the event be held?" : v.length < 2 ? "Please add a little more detail." : "",
      email: (v) => !v ? "We need an email to reply to you." : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Please enter a valid email address." : "",
      event_type: (v) => (!v ? "Please choose an event type." : ""),
      event_date: (v) => !v ? "Please pick a date." : v < todayISO() ? "The date can't be in the past." : "",
      guest_count: (v) => {
        if (!v) return "Roughly how many guests?";
        const n = Number(v);
        if (!Number.isInteger(n) || n < 1) return "Please enter a whole number.";
        return n > 5000 ? "For more than 5,000 guests, please call us." : "";
      },
      budget: (v) => (!v ? "Please choose a budget range." : ""),
    };

    const validateField = (name) => {
      const el = form.elements[name];
      const msg = rules[name](el.value.trim());
      const field = el.closest(".field");
      field.classList.toggle("is-invalid", !!msg);
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      $(".field__error", field).textContent = msg;
      return !msg;
    };
    Object.keys(rules).forEach((name) => {
      const el = form.elements[name];
      const field = el.closest(".field");
      el.addEventListener("blur", () => { if (el.value.trim() || field.classList.contains("is-invalid")) validateField(name); });
      el.addEventListener("input", () => { if (field.classList.contains("is-invalid")) validateField(name); });
      el.addEventListener("change", () => validateField(name));
    });

    const collect = () => {
      const d = {};
      ["name", "location", "email", "event_type", "event_date", "guest_count", "budget", "message"]
        .forEach((k) => { d[k] = (form.elements[k].value || "").trim(); });
      return d;
    };
    const summary = (d) => [
      "New event enquiry (Opulent)",
      `Name: ${d.name}`,
      `Location: ${d.location}`,
      `Email: ${d.email}`,
      `Event type: ${d.event_type}`,
      `Event date: ${d.event_date}`,
      `Guests: ${d.guest_count}`,
      `Budget: ${d.budget}`,
      d.message ? `Message: ${d.message}` : "",
    ].filter(Boolean).join("\n");
    const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    const showSuccess = (d, delivered) => {
      const first = esc(d.name.split(" ")[0] || "");
      const text = summary(d);
      const wa = `https://wa.me/${FORM_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
      const mail = `mailto:${FORM_CONFIG.email}?subject=${encodeURIComponent("Event enquiry: " + d.event_type)}&body=${encodeURIComponent(text)}`;
      status.className = "form__status is-success";
      status.innerHTML = delivered
        ? `<span class="success__mark" aria-hidden="true">✓</span>
           <h3>Thank you, ${first}.</h3>
           <p>Your enquiry has reached our events team. We'll be in touch shortly to begin the menu consultation.</p>
           <div class="success__actions"><button type="button" class="link" data-reset>Send another enquiry</button></div>`
        : `<span class="success__mark" aria-hidden="true">✓</span>
           <h3>Thank you, ${first}.</h3>
           <p>Your details are ready. Send them to our events team in one tap and we'll be in touch shortly.</p>
           <div class="success__actions">
             <a class="btn btn--dark btn--sm" href="${wa}" target="_blank" rel="noopener">Send on WhatsApp <span class="btn__icon" aria-hidden="true">→</span></a>
             <a class="btn btn--ghost btn--sm" href="${mail}">Send by email</a>
           </div>
           <button type="button" class="link" data-reset>Edit my details</button>`;
      $("[data-reset]", status).addEventListener("click", () => {
        if (delivered) {
          form.reset();
          $$(".field", form).forEach((f) => f.classList.remove("is-invalid"));
        }
        status.className = "form__status";
        status.innerHTML = "";
        form.elements.name.focus();
      });
      const h = $("h3", status);
      h.setAttribute("tabindex", "-1");
      h.focus({ preventScroll: true });
    };

    const send = async (d) => {
      if (!FORM_CONFIG.endpoint) return false;
      const body = new FormData();
      const map = FORM_CONFIG.googleFormEntries;
      Object.entries(d).forEach(([k, v]) => body.append(map && map[k] ? map[k] : k, v));
      const isGoogle = /docs\.google\.com\/forms/.test(FORM_CONFIG.endpoint);
      const res = await fetch(FORM_CONFIG.endpoint, {
        method: "POST",
        body,
        mode: isGoogle ? "no-cors" : "cors",
        headers: isGoogle ? undefined : { Accept: "application/json" },
      });
      if (!isGoogle && !res.ok) throw new Error(`HTTP ${res.status}`);
      return true;
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form__status";
      status.textContent = "";
      if (form.elements.company.value) { showSuccess(collect(), true); return; } // spam trap

      const invalid = Object.keys(rules).filter((n) => !validateField(n));
      if (invalid.length) {
        status.className = "form__status is-error";
        status.textContent = invalid.length === 1 ? "One field needs your attention." : `${invalid.length} fields need your attention.`;
        form.elements[invalid[0]].focus();
        return;
      }
      const data = collect();
      const label = $(".btn__label", submitBtn);
      submitBtn.setAttribute("aria-busy", "true");
      label.textContent = "Sending…";
      try {
        showSuccess(data, await send(data));
      } catch (err) {
        status.className = "form__status is-error";
        status.textContent = "Sorry, something went wrong sending your enquiry. Please try again, or call or WhatsApp us.";
      } finally {
        submitBtn.removeAttribute("aria-busy");
        label.textContent = "Send enquiry";
      }
    });
  }

  /* ---------------- Mobile action bar ---------------- */
  const bar = $(".action-bar");
  const hero = $(".hero");
  const enquire = $("#enquire");
  if (bar && hero) {
    scrollTasks.push(() => {
      const vh = window.innerHeight;
      const pastHero = hero.getBoundingClientRect().bottom < vh * 0.5;
      const er = enquire.getBoundingClientRect();
      bar.classList.toggle("is-visible", pastHero && !(er.top < vh && er.bottom > 0));
    });
  }

  /* ---------------- Misc ---------------- */
  const year = $("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
  $$("[data-placeholder-link]").forEach((a) => a.addEventListener("click", (e) => {
    if (a.getAttribute("href") === "#") e.preventDefault();
  }));

  runScrollTasks();
})();
