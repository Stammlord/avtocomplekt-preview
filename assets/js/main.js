/* Автокомплект — мобильное меню и активный пункт. Форм сбора данных на сайте нет. */
(function () {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('nav.main');
  if (burger && nav) {
    var raf = 0;
    var closeNav = function () {
      nav.classList.remove('open');
      nav.style.maxHeight = '';
      burger.setAttribute('aria-expanded', 'false');
    };
    var fitNav = function () {
      if (!nav.classList.contains('open')) return;
      var top = nav.getBoundingClientRect().top;
      nav.style.maxHeight = Math.max(120, window.innerHeight - top - 8) + 'px';
    };
    var queueFit = function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; fitNav(); });
    };
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) { fitNav(); } else { nav.style.maxHeight = ''; }
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        closeNav();
      });
    });
    document.addEventListener('pointerdown', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || burger.contains(e.target)) return;
      closeNav();
    });
    document.addEventListener('focusin', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || burger.contains(e.target)) return;
      closeNav();
    });
    var desktop = window.matchMedia('(min-width: 1280px)');
    var onDesktop = function () {
      if (desktop.matches) closeNav();
    };
    if (desktop.addEventListener) desktop.addEventListener('change', onDesktop);
    else if (desktop.addListener) desktop.addListener(onDesktop);
    window.addEventListener('resize', queueFit);
    window.addEventListener('scroll', queueFit, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        burger.focus();
      }
    });
  }

  var yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    } else {
      a.removeAttribute('aria-current');
    }
  });
})();
