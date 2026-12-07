/* Adama Njie — portfolio behaviour. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- theme ---------- */
  var KEY = 'an-theme';
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  var initial = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  var toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(initial === 'dark'));
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      toggle.setAttribute('aria-pressed', String(next === 'dark'));
      try { localStorage.setItem(KEY, next); } catch (e) {}
    });
  }

  /* ---------- sticky top bar ---------- */
  var bar = document.getElementById('topbar');
  function onScroll() {
    if (bar) bar.classList.toggle('is-stuck', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- reveal on scroll ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || reduced) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.slice.call(
          el.parentElement ? el.parentElement.children : []
        ).filter(function (n) { return n.classList && n.classList.contains('reveal'); });
        var i = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(i * 70, 350) + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* safety net: if anything above fails, never leave content invisible */
  window.setTimeout(function () {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }, 4000);

  /* ---------- count-up figures ---------- */
  var figs = Array.prototype.slice.call(document.querySelectorAll('.fig-n[data-count]'));
  function fmt(n) { return n.toLocaleString('en-US'); }
  if (figs.length && 'IntersectionObserver' in window && !reduced) {
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        fo.unobserve(el);
        var target = parseInt(el.getAttribute('data-count'), 10);
        if (isNaN(target)) return;
        var dur = 900, t0 = null;
        function step(ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min(1, (ts - t0) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = fmt(target);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    figs.forEach(function (el) { fo.observe(el); });
  }

  /* ---------- in-page scrolling ----------
     Done in JS rather than CSS `scroll-behavior`, which some embedded
     browser views silently ignore, leaving anchor links dead. */

  function headerOffset() {
    return (bar ? bar.offsetHeight : 0) + 14;
  }

  function scrollToEl(el, instant) {
    var y = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - headerOffset());
    var max = document.documentElement.scrollHeight - window.innerHeight;
    y = Math.min(y, Math.max(0, max));

    if (instant || reduced) { window.scrollTo(0, y); return; }

    var start = window.pageYOffset;
    var dist = y - start;
    if (Math.abs(dist) < 2) return;
    var dur = Math.min(900, Math.max(320, Math.abs(dist) * 0.38));
    var t0 = null;
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur);
      var eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, start + dist * eased);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest ? ev.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) return;
    ev.preventDefault();
    scrollToEl(el, false);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
    else location.hash = id;
  });

  /* honour a #fragment present when the page loads */
  if (location.hash.length > 1) {
    var landing = document.getElementById(location.hash.slice(1));
    if (landing) {
      window.setTimeout(function () { scrollToEl(landing, true); }, 60);
    }
  }

  /* ---------- active nav link ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var targets = links
    .map(function (a) {
      var el = document.getElementById(a.getAttribute('href').slice(1));
      return el ? { link: a, el: el } : null;
    })
    .filter(Boolean);

  if (targets.length && 'IntersectionObserver' in window) {
    var no = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var found = targets.filter(function (t) { return t.el === entry.target; })[0];
        if (!found) return;
        if (entry.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('is-active'); });
          found.link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (t) { no.observe(t.el); });
  }

  /* ---------- footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();
