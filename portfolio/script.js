/* =========================================================
   Portfolio — interactions
   ========================================================= */
(function () {
  "use strict";

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------------------------------------------------
     theme
     --------------------------------------------------- */
  var root = document.documentElement;
  var themeBtn = $("#themeBtn");
  var stored = null;

  try { stored = localStorage.getItem("theme"); } catch (e) {}
  if (stored) root.setAttribute("data-theme", stored);

  function syncThemeLabel() {
    var light = root.getAttribute("data-theme") === "light";
    themeBtn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  }
  syncThemeLabel();

  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    syncThemeLabel();
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------------------------------------------------
     year
     --------------------------------------------------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------------------------------------------------
     cursor: glow + dot + magnetic buttons
     --------------------------------------------------- */
  if (finePointer && !reduced) {
    var glow = $("#cursorGlow");
    var dot = $("#cursorDot");
    var tx = 0, ty = 0, gx = 0, gy = 0;

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = "translate3d(" + tx + "px," + ty + "px,0)";
      glow.style.opacity = "1";
      dot.style.opacity = "1";
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      glow.style.opacity = "0";
      dot.style.opacity = "0";
    });

    (function trail() {
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      glow.style.transform = "translate3d(" + gx + "px," + gy + "px,0)";
      requestAnimationFrame(trail);
    })();

    // widen the ring over anything clickable
    var hoverables = "a, button, .card, .tool, .fact, .chip, input, select, textarea";
    document.addEventListener("mouseover", function (e) {
      if (e.target.closest(hoverables)) dot.classList.add("is-wide");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest(hoverables)) dot.classList.remove("is-wide");
    });

    // magnetic pull
    $$("[data-magnetic]").forEach(function (el) {
      var strength = 0.28;
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        el.style.transform = "translate(" + mx * strength + "px," + my * strength + "px)";
      });
      el.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------------------------------------------------
     card halo follows the pointer
     --------------------------------------------------- */
  if (finePointer) {
    $$(".card--halo").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });
  }

  /* ---------------------------------------------------
     navbar: glass on scroll + progress + mobile drawer
     --------------------------------------------------- */
  var nav = $("#nav");
  var progress = $("#navProgress");
  var burger = $("#burger");
  var drawer = $("#drawer");

  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("is-stuck", y > 24);

    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty("--p", max > 0 ? y / max : 0);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function closeDrawer() {
    drawer.classList.remove("is-open");
    burger.classList.remove("is-x");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("is-locked");
  }

  burger.addEventListener("click", function () {
    var open = drawer.classList.toggle("is-open");
    burger.classList.toggle("is-x", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("is-locked", open);
  });

  $$("#drawer a").forEach(function (a) { a.addEventListener("click", closeDrawer); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
      burger.focus();
    }
  });

  /* ---------------------------------------------------
     reveal on scroll (+ stagger inside grids)
     --------------------------------------------------- */
  $$("[data-stagger]").forEach(function (group) {
    $$("[data-reveal]", group).forEach(function (el, i) {
      el.style.setProperty("--d", Math.min(i, 8) * 55 + "ms");
    });
  });

  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      revealIO.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  $$("[data-reveal]").forEach(function (el) { revealIO.observe(el); });

  /* ---------------------------------------------------
     counters
     --------------------------------------------------- */
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      countIO.unobserve(el);

      var target = parseFloat(el.dataset.count);
      var suffix = el.dataset.suffix || "";
      if (reduced) { el.textContent = target.toLocaleString() + suffix; return; }

      var start = performance.now();
      var dur = 1600;

      (function tick(now) {
        var p = Math.min((now - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(start);
    });
  }, { threshold: 0.5 });

  $$("[data-count]").forEach(function (el) { countIO.observe(el); });

  /* ---------------------------------------------------
     skill bars
     --------------------------------------------------- */
  var skillIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      skillIO.unobserve(el);
      setTimeout(function () { el.style.width = el.dataset.skill + "%"; }, 120);
    });
  }, { threshold: 0.6 });

  $$("[data-skill]").forEach(function (el) { skillIO.observe(el); });

  /* ---------------------------------------------------
     active section — nav links + signature rail
     --------------------------------------------------- */
  var rail = $("#rail");
  var railItems = $$(".rail__item");
  var navLinks = $$("#navLinks a");
  var tabItems = $$(".tabbar__item");
  var sections = railItems
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function markActive() {
    rail.classList.toggle("is-on", window.scrollY > window.innerHeight * 0.6);

    var line = window.scrollY + window.innerHeight * 0.35;
    var current = null;

    sections.forEach(function (sec) {
      if (sec.offsetTop <= line) current = sec.id;
    });

    railItems.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + current);
    });
    navLinks.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === "#" + current);
    });

    // the tab bar has four entries covering many sections, so each one
    // stays lit for the whole range it represents
    var zone = { about: "#about", services: "#about", projects: "#projects",
                 process: "#projects", tools: "#projects", skills: "#projects",
                 experience: "#projects", certificates: "#projects",
                 testimonials: "#pricing", pricing: "#pricing", faq: "#pricing",
                 writing: "#contact", contact: "#contact" }[current];

    tabItems.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("href") === zone);
    });
  }

  markActive();
  window.addEventListener("scroll", markActive, { passive: true });
  window.addEventListener("resize", markActive);

  /* ---------------------------------------------------
     hero orbit — place chips on a circle, drift with the mouse
     --------------------------------------------------- */
  var stage = $("#stage");
  var chips = $$(".chip");

  function layoutOrbit(ox, oy) {
    var size = stage.offsetWidth;
    var radius = size * 0.462;
    chips.forEach(function (chip) {
      var deg = parseFloat(chip.dataset.orbit);
      var rad = (deg - 90) * Math.PI / 180;
      var x = Math.cos(rad) * radius + (ox || 0);
      var y = Math.sin(rad) * radius + (oy || 0);
      chip.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    });
  }

  layoutOrbit(0, 0);
  window.addEventListener("resize", function () { layoutOrbit(0, 0); });

  if (finePointer && !reduced) {
    var ox = 0, oy = 0, oxT = 0, oyT = 0;

    window.addEventListener("mousemove", function (e) {
      var r = stage.getBoundingClientRect();
      oxT = ((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 44;
      oyT = ((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 44;
    }, { passive: true });

    (function orbitLoop() {
      ox += (oxT - ox) * 0.06;
      oy += (oyT - oy) * 0.06;
      layoutOrbit(ox, oy);
      requestAnimationFrame(orbitLoop);
    })();
  }

  /* ---------------------------------------------------
     project mockups — tilt + parallax
     --------------------------------------------------- */
  if (finePointer && !reduced) {
    $$("[data-tilt]").forEach(function (el) {
      var parent = el.closest(".case__visual");
      parent.addEventListener("mousemove", function (e) {
        var r = parent.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform =
          "perspective(900px) rotateY(" + px * 9 + "deg) rotateX(" + -py * 7 + "deg) translateZ(18px)";
      });
      parent.addEventListener("mouseleave", function () { el.style.transform = ""; });
    });
  }

  if (!reduced) {
    var parallaxEls = $$("[data-parallax]");
    var ticking = false;

    // the glow behind each mockup drifts against the scroll — the mockup
    // itself is left alone so the hover tilt stays in charge of it
    function parallax() {
      var vh = window.innerHeight;
      parallaxEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        var mid = r.top + r.height / 2;
        var shift = ((mid - vh / 2) / vh) * -34;
        var wash = el.querySelector(".case__wash");
        if (wash) wash.style.transform = "translate3d(0," + shift + "px,0) scale(1.15)";
      });
      ticking = false;
    }
    parallax();

    window.addEventListener("scroll", function () {
      if (!ticking) { requestAnimationFrame(parallax); ticking = true; }
    }, { passive: true });
  }

  /* ---------------------------------------------------
     testimonials slider
     --------------------------------------------------- */
  var qTrack = $("#quotesTrack");
  var quotes = $$(".quote", qTrack);
  var dotsWrap = $("#quotesDots");
  var index = 0;
  var timer = null;

  quotes.forEach(function (_, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Testimonial " + (i + 1));
    b.addEventListener("click", function () { go(i); restart(); });
    dotsWrap.appendChild(b);
  });

  var dots = $$("button", dotsWrap);

  function go(i) {
    index = (i + quotes.length) % quotes.length;
    qTrack.style.transform = "translateX(" + -index * 100 + "%)";
    dots.forEach(function (d, n) { d.classList.toggle("is-active", n === index); });
  }

  function restart() {
    if (reduced) return;
    clearInterval(timer);
    timer = setInterval(function () { go(index + 1); }, 6500);
  }

  $("#quoteNext").addEventListener("click", function () { go(index + 1); restart(); });
  $("#quotePrev").addEventListener("click", function () { go(index - 1); restart(); });

  go(0);
  restart();

  // swipe
  var sx = null;
  qTrack.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  qTrack.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 45) { go(index + (dx < 0 ? 1 : -1)); restart(); }
    sx = null;
  }, { passive: true });

  // pause while hovered
  var quotesBox = $(".quotes");
  quotesBox.addEventListener("mouseenter", function () { clearInterval(timer); });
  quotesBox.addEventListener("mouseleave", restart);

  /* ---------------------------------------------------
     FAQ accordion — one open at a time
     --------------------------------------------------- */
  $$(".qa").forEach(function (qa) {
    var btn = $(".qa__btn", qa);
    btn.addEventListener("click", function () {
      var isOpen = qa.classList.contains("is-open");
      $$(".qa").forEach(function (other) {
        other.classList.remove("is-open");
        $(".qa__btn", other).setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        qa.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------------------------------------------------
     contact form
     --------------------------------------------------- */
  var form = $("#contactForm");
  var done = $("#formDone");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    done.classList.add("is-on");
    done.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  });

  /* ---------------------------------------------------
     smooth anchor scrolling that respects the sticky nav
     --------------------------------------------------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      // clear whatever the navbar currently measures, not a guessed constant
      var offset = nav.getBoundingClientRect().height + 16;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduced ? "auto" : "smooth" });
    });
  });
})();
