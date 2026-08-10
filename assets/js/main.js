/* ============================================================
   Md. Arefin Hossain — portfolio behaviour
   No dependencies. Each concern is set up by its own function.
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'theme';
  var STUCK_AFTER = 20;   // px scrolled before the nav gets its solid background
  var TOP_AFTER   = 500;  // px scrolled before the back-to-top button appears

  /* ------------------------------ Theme ------------------------------ */
  function initTheme() {
    var toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    toggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* storage blocked */ }

      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next === 'dark' ? '#0a0f1c' : '#f8fafc');
    });
  }

  /* --------------------------- Mobile menu --------------------------- */
  function initMenu() {
    var burger = document.getElementById('navToggle');
    var links  = document.getElementById('navLinks');
    if (!burger || !links) return;

    function close() {
      links.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Open menu');
    }

    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) close();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') close();
    });
  }

  /* --------------------- Scroll-driven chrome ------------------------ */
  function initScrollChrome() {
    var nav   = document.getElementById('nav');
    var toTop = document.getElementById('toTop');
    var ticking = false;

    function update() {
      var y = window.scrollY;
      if (nav)   nav.classList.toggle('is-stuck', y > STUCK_AFTER);
      if (toTop) toTop.classList.toggle('is-visible', y > TOP_AFTER);
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    update();
  }

  /* ------------------------- Scroll reveal --------------------------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    // Siblings inside a group fade in one after another rather than all at once.
    var groups = new Map();
    items.forEach(function (el) {
      var parent = el.parentElement;
      var index = groups.get(parent) || 0;
      el.style.transitionDelay = Math.min(index, 5) * 70 + 'ms';
      groups.set(parent, index + 1);
      observer.observe(el);
    });
  }

  /* ------------------ Active section in the nav ---------------------- */
  function initActiveLink() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__links a'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    var byId = {};
    var sections = [];

    links.forEach(function (link) {
      var section = document.querySelector(link.getAttribute('href'));
      if (!section) return;
      byId[section.id] = link;
      sections.push(section);
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.classList.remove('is-active'); });
        var active = byId[entry.target.id];
        if (active) active.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------------------------- Footer year -------------------------- */
  function initYear() {
    var el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initMenu();
  initScrollChrome();
  initReveal();
  initActiveLink();
  initYear();
})();
