/* ============================================================
   KEMBALI PULIH — interactions
   ============================================================ */
(function () {
  "use strict";

  var doc = document;
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = "#" + entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = Array.prototype.slice.call(doc.querySelectorAll(".faq-item"));
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var isOpen = item.getAttribute("aria-expanded") === "true";
      // close others
      faqItems.forEach(function (other) {
        if (other !== item) {
          other.setAttribute("aria-expanded", "false");
          var ob = other.querySelector(".faq-q");
          var op = other.querySelector(".faq-a");
          if (ob) ob.setAttribute("aria-expanded", "false");
          if (op) op.style.height = "0px";
        }
      });
      if (isOpen) {
        item.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-expanded", "false");
        panel.style.height = "0px";
      } else {
        item.setAttribute("aria-expanded", "true");
        btn.setAttribute("aria-expanded", "true");
        panel.style.height = panel.firstElementChild.offsetHeight + "px";
      }
    });
  });
  // recompute open panel height on resize
  window.addEventListener("resize", function () {
    faqItems.forEach(function (item) {
      if (item.getAttribute("aria-expanded") === "true") {
        var panel = item.querySelector(".faq-a");
        if (panel) panel.style.height = panel.firstElementChild.offsetHeight + "px";
      }
    });
  });

  /* ---------- Lead form (front-end demo) ---------- */
  var form = doc.getElementById("leadForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#lf-name");
      var email = form.querySelector("#lf-email");
      var valid = true;
      [name, email].forEach(function (input) {
        if (!input.value.trim() || (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))) {
          input.style.borderColor = "var(--amber-light)";
          valid = false;
        } else {
          input.style.borderColor = "";
        }
      });
      if (!valid) return;
      form.classList.add("is-success");
    });
  }

  /* ---------- Placeholder links: gentle notice ---------- */
  var placeholders = Array.prototype.slice.call(doc.querySelectorAll("[data-placeholder]"));
  placeholders.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = link.getAttribute("href");
      if (!href || href === "#" || href.charAt(0) === "#") {
        e.preventDefault();
        flashToast("Tautan ini masih placeholder — siap dihubungkan ke channel aslimu.");
      }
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
