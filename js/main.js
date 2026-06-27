/* ============================================================
   KEMBALI PULIH — interactions
   ============================================================ */
(function () {
  "use strict";

  var doc = document;
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Progressive enhancement flag: CSS collapses FAQ panels only when .js is present,
     so answers stay readable if JavaScript is disabled. */
  doc.documentElement.classList.add("js");

  /* ---------- Current year ---------- */
  var yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header ---------- */
  var header = doc.getElementById("header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  var nav = doc.getElementById("nav");
  var toggle = doc.getElementById("navToggle");
  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Buka menu");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    // close on outside click
    doc.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
    });
    // close on escape
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Active nav link on scroll ---------- */
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".nav-links a"));
  var sections = navLinks
    .map(function (a) {
      var id = a.getAttribute("href");
      return id && id.charAt(0) === "#" && id.length > 1 ? doc.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      // Pick the topmost visible observed section; clear all when none (hero / footer / CTA).
      var activeId = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { activeId = "#" + sections[i].id; break; }
      }
      navLinks.forEach(function (a) {
        a.classList.toggle("active", activeId !== null && a.getAttribute("href") === activeId);
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = Array.prototype.slice.call(doc.querySelectorAll(".faq-item"));
  // aria-expanded lives on the BUTTON (valid target); CSS drives icon + panel visibility from it.
  function setFaq(btn, panel, open) {
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    panel.style.height = open ? panel.firstElementChild.offsetHeight + "px" : "0px";
  }
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      // close others
      faqItems.forEach(function (other) {
        if (other !== item) {
          var ob = other.querySelector(".faq-q");
          var op = other.querySelector(".faq-a");
          if (ob && op) setFaq(ob, op, false);
        }
      });
      setFaq(btn, panel, !isOpen);
    });
  });
  // recompute open panel height on resize (rAF-throttled to avoid layout thrash)
  var faqResizeScheduled = false;
  window.addEventListener("resize", function () {
    if (faqResizeScheduled) return;
    faqResizeScheduled = true;
    requestAnimationFrame(function () {
      faqResizeScheduled = false;
      faqItems.forEach(function (item) {
        var btn = item.querySelector(".faq-q");
        var panel = item.querySelector(".faq-a");
        if (btn && panel && btn.getAttribute("aria-expanded") === "true") {
          panel.style.height = panel.firstElementChild.offsetHeight + "px";
        }
      });
    });
  });

  /* ---------- Lead form (front-end demo) ---------- */
  var form = doc.getElementById("leadForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#lf-name");
      var email = form.querySelector("#lf-email");
      var firstInvalid = null;
      [name, email].forEach(function (input) {
        var bad = !input.value.trim() || (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value));
        var err = doc.getElementById(input.id + "-err");
        if (bad) {
          input.setAttribute("aria-invalid", "true");
          if (err) err.classList.add("show");
          if (!firstInvalid) firstInvalid = input;
        } else {
          input.removeAttribute("aria-invalid");
          if (err) err.classList.remove("show");
        }
      });
      if (firstInvalid) { firstInvalid.focus(); return; } // move focus + announce via aria-describedby
      form.classList.add("is-success");
    });
  }

  /* ---------- Placeholder links: gentle notice ---------- */
  var placeholders = Array.prototype.slice.call(doc.querySelectorAll("[data-placeholder]"));
  placeholders.forEach(function (link) {
    // Honor the attribute, not the href: any [data-placeholder] is intercepted,
    // including ones with invented absolute URLs (Instagram/TikTok handles).
    link.addEventListener("click", function (e) {
      e.preventDefault();
      flashToast("Tautan ini masih placeholder — siap dihubungkan ke channel aslimu.");
    });
  });

  /* ---------- tiny toast ---------- */
  var toastEl;
  var toastTimer;
  function flashToast(msg) {
    if (!toastEl) {
      toastEl = doc.createElement("div");
      toastEl.setAttribute("role", "status");
      toastEl.style.cssText =
        "position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(20px);" +
        "background:#272724;color:#f1f0e8;padding:12px 20px;border-radius:100px;" +
        "font:500 .85rem/1.4 'Manrope',sans-serif;box-shadow:0 18px 48px -20px rgba(39,39,36,.5);" +
        "z-index:300;opacity:0;transition:opacity .35s ease,transform .35s ease;max-width:90vw;text-align:center;";
      doc.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(function () {
      toastEl.style.opacity = "1";
      toastEl.style.transform = "translateX(-50%) translateY(0)";
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.style.opacity = "0";
      toastEl.style.transform = "translateX(-50%) translateY(20px)";
    }, 2600);
  }
})();
