/* 우아한청년들 채용시스템 구축 — stage scaling + scroll reveal */
(function () {
  'use strict';

  var root = document.documentElement;
  var BASE_W = 1920;

  root.classList.add('js');

  /* keep the 1920 composition: 1:1 at 1920, centred on wide monitors (never enlarged), scaled down below 1920 */
  function fit() {
    // window width (incl. scrollbar) so a 1920 monitor renders 1:1, crisp — same as the Lotte page
    var s = Math.min(1, window.innerWidth / BASE_W);
    root.style.setProperty('--s', s.toFixed(5));
  }
  fit();
  window.addEventListener('resize', fit, { passive: true });

  /* number the lines of each blur block for the stagger (Lotte-style line split) */
  document.querySelectorAll('.blur').forEach(function (el) {
    el.querySelectorAll('.tb-title, .ln').forEach(function (l, i) { l.style.setProperty('--i', i); });
  });

  /* reveal elements as they enter the viewport */
  var items = document.querySelectorAll('.reveal, .blur');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0 });
  items.forEach(function (el) { io.observe(el); });
})();
