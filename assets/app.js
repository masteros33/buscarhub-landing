/* Buscar ERP — page behaviour. No dependencies. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* hairline under the header once scrolled */
  var hdr = document.getElementById('hdr');
  function onScroll() { if (hdr) hdr.classList.toggle('stuck', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile menu */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  function close() {
    if (!burger || !nav) return;
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* scroll reveal */
  var items = document.querySelectorAll('.rv');
  if (reduced || !('IntersectionObserver' in window)) {
    for (var i = 0; i < items.length; i++) items[i].classList.add('in');
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* the home page till: Malt goes 1, 2, 3, then the offer takes 9.00 off.
     The markup holds the end state, so without script or with reduced motion
     the page shows the finished sale. The loop runs only while on screen. */
  var till = document.getElementById('till');
  if (till && !reduced && 'IntersectionObserver' in window) {
    var q = till.querySelector('[data-q]'), a = till.querySelector('[data-a]'), t = till.querySelector('[data-t]');
    var steps = [['1', '9.00', '140.00'], ['2', '18.00', '149.00'], ['3', '27.00', '158.00'], ['3', '27.00', '149.00']];
    var holds = [1400, 1400, 1600, 4200];
    var at = 3, timer = null;
    function set(el, v) {
      if (el.textContent === v) return;
      el.textContent = v;
      el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    }
    function show(i) {
      at = i;
      till.setAttribute('data-step', String(i));
      set(q, steps[i][0]); set(a, steps[i][1]); set(t, steps[i][2]);
    }
    function tick() { show((at + 1) % steps.length); timer = setTimeout(tick, holds[at]); }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !timer) { show(0); timer = setTimeout(tick, holds[0]); }
        else if (!en.isIntersecting && timer) { clearTimeout(timer); timer = null; show(3); }
      });
    }, { threshold: 0.3 }).observe(till);
  }

  /* pause the looping widgets while off screen */
  if (!reduced && 'IntersectionObserver' in window) {
    var loops = document.querySelectorAll('.till, .stockcard, .off, .pscr, .flow__svg');
    var po = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var state = en.isIntersecting ? 'running' : 'paused';
        en.target.style.animationPlayState = state;
        var kids = en.target.querySelectorAll('*');
        for (var k = 0; k < kids.length; k++) kids[k].style.animationPlayState = state;
      });
    }, { threshold: 0 });
    loops.forEach(function (el) { po.observe(el); });
  }
})();
