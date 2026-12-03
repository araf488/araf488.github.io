/* ============================================================
   Md. Arefin Hossain, portfolio behaviour
   No dependencies. Each concern is set up by its own function.
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY      = 'theme';
  var THEME_COLOR      = { light: '#f6f4ef', dark: '#111312' };
  var STUCK_AFTER      = 16;      // px scrolled before the nav gets its solid background
  var TOP_AFTER        = 600;     // px scrolled before the back-to-top button appears
  var HOME_TIME_ZONE   = 'Asia/Dhaka';
  var HOME_CITY        = 'Dhaka';
  var HOME_UTC_OFFSET  = 360;     // minutes; Bangladesh has no daylight saving
  var CLOCK_TICK_MS    = 30000;
  var COPY_RESET_MS    = 2500;
  var COPY_OK_TEXT     = 'Copied. Paste it into your mail client.';
  var COPY_FAIL_TEXT   = 'Your browser blocked copying. Select the address above and copy it by hand.';

  /* ------------------------------ Theme ------------------------------ */
  function applyThemeChrome(theme, toggle) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLOR[theme]);
    if (toggle) toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function initTheme() {
    var toggle = document.getElementById('themeToggle');
    if (!toggle) return;
    applyThemeChrome(document.documentElement.getAttribute('data-theme'), toggle);

    toggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* storage blocked */ }
      applyThemeChrome(next, toggle);
    });
  }

  /* --------------------------- Mobile menu --------------------------- */
  function initMenu() {
    var burger = document.getElementById('navToggle');
    var links  = document.getElementById('navLinks');
    if (!burger || !links) return;

    function setOpen(open) {
      links.classList.toggle('is-open', open);
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    burger.addEventListener('click', function () {
      setOpen(!links.classList.contains('is-open'));
    });

    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !links.classList.contains('is-open')) return;
      setOpen(false);
      burger.focus();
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
        // Keyboard users land back at the start of the page, not on the hidden skip link.
        var brand = document.querySelector('.brand');
        if (brand) brand.focus({ preventScroll: true });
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
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    items.forEach(function (el) { observer.observe(el); });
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
        links.forEach(function (link) {
          link.classList.remove('is-active');
          link.removeAttribute('aria-current');
        });
        var active = byId[entry.target.id];
        if (!active) return;
        active.classList.add('is-active');
        active.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------------- Local time, for scheduling a call ----------------
     Shows the time in Dhaka and how far that is from the visitor's own
     clock, which is the first thing a recruiter in Europe or the US
     needs before proposing a slot.                                      */
  function describeOffset(minutes) {
    var abs = Math.abs(minutes);
    var hours = Math.floor(abs / 60);
    var rest = abs % 60;
    var amount = (hours ? hours + ' h' : '') + (hours && rest ? ' ' : '') + (rest ? rest + ' min' : '');
    return amount + (minutes > 0 ? ' ahead of you' : ' behind you');
  }

  function initClock() {
    var el = document.getElementById('clock');
    if (!el || typeof Intl === 'undefined' || !Intl.DateTimeFormat) return;

    var format;
    try {
      format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: HOME_TIME_ZONE });
    } catch (e) {
      return; // time zone data unavailable: keep the static "UTC+6" caption
    }

    function render() {
      var now = new Date();
      var diff = HOME_UTC_OFFSET + now.getTimezoneOffset();
      var relation = diff === 0 ? 'same time as you' : describeOffset(diff);
      el.textContent = 'Now ' + format.format(now) + ' in ' + HOME_CITY + ', ' + relation;
    }

    render();
    el.hidden = false;
    window.setInterval(render, CLOCK_TICK_MS);
  }

  /* --------------------------- Copy email ---------------------------- */
  function initCopyEmail() {
    var button = document.getElementById('copyEmail');
    var status = document.getElementById('copyStatus');
    var label  = button && button.querySelector('.copy__label');
    if (!button || !status || !label) return;

    var defaultLabel = label.textContent;
    var resetTimer = null;

    function show(ok) {
      window.clearTimeout(resetTimer);
      status.textContent = ok ? COPY_OK_TEXT : COPY_FAIL_TEXT;
      status.setAttribute('data-tone', ok ? 'ok' : 'error');
      if (!ok) return;
      button.setAttribute('data-state', 'copied');
      label.textContent = 'Copied';
      resetTimer = window.setTimeout(function () {
        button.removeAttribute('data-state');
        label.textContent = defaultLabel;
        status.textContent = '';
      }, COPY_RESET_MS);
    }

    button.addEventListener('click', function () {
      var email = button.getAttribute('data-email');
      if (!navigator.clipboard || !window.isSecureContext) { show(false); return; }
      navigator.clipboard.writeText(email).then(function () { show(true); }, function () { show(false); });
    });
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
  initClock();
  initCopyEmail();
  initYear();
})();
