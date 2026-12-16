/* Jerarquía Basketball Club — interacciones */
(function () {
  'use strict';

  var root = document.documentElement;
  var header = document.getElementById('header');

  /* ---------- Tema claro / oscuro ---------- */
  var themeBtn = document.getElementById('themeToggle');
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('jerarquia-theme', theme); } catch (e) {}
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a1120' : '#14213d');
  }
  setTheme(root.getAttribute('data-theme') || 'light');
  themeBtn.addEventListener('click', function () {
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  /* ---------- Header al hacer scroll ---------- */
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menú móvil ---------- */
  var menuBtn = document.getElementById('menuToggle');
  var nav = document.getElementById('nav');
  function closeMenu() {
    header.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menú');
    menuBtn.querySelector('use').setAttribute('href', '#i-menu');
  }
  menuBtn.addEventListener('click', function () {
    var open = !header.classList.contains('menu-open');
    header.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    menuBtn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });

  /* ---------- Enlace activo según la sección visible ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var map = {};
  links.forEach(function (l) { map[l.getAttribute('href').slice(1)] = l; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
          map[en.target.id].classList.add('is-active');
          map[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });

    /* ---------- Animación de aparición ---------- */
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); reveal.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { reveal.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Galería: filtros ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery__item'));
  var filters = document.querySelectorAll('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      items.forEach(function (it) { it.hidden = !(f === 'all' || it.getAttribute('data-cat') === f); });
    });
  });

  /* ---------- Galería: visor ---------- */
  var box = document.getElementById('lightbox');
  var boxImg = document.getElementById('lightboxImg');
  var boxCap = document.getElementById('lightboxCaption');
  var current = 0, lastFocus = null, boxVid = null, group = null;
  function stopVideo() {
    if (boxVid) { boxVid.pause(); boxVid.removeAttribute('src'); boxVid.load(); boxVid.remove(); boxVid = null; }
  }
  /* Lista navegable: la galería filtrada o, para certificados y uniformes, su grupo (data-group) */
  function visible() {
    if (group) return Array.prototype.slice.call(document.querySelectorAll('[data-group="' + group + '"]'));
    return items.filter(function (it) { return !it.hidden; });
  }
  function show(i) {
    var list = visible();
    if (!list.length) return;
    current = (i + list.length) % list.length;
    var it = list[current];
    stopVideo();
    if (it.getAttribute('data-type') === 'video') {
      boxImg.hidden = true;
      boxVid = document.createElement('video');
      boxVid.src = it.getAttribute('data-src');
      boxVid.poster = it.querySelector('img').src;
      boxVid.controls = true;
      boxVid.autoplay = true;
      boxVid.playsInline = true;
      boxVid.setAttribute('aria-label', it.querySelector('img').alt);
      boxImg.parentNode.insertBefore(boxVid, boxImg);
    } else {
      boxImg.hidden = false;
      boxImg.src = it.getAttribute('data-src');
      var thumb = it.querySelector('img');
      boxImg.alt = thumb ? thumb.alt : (it.getAttribute('data-caption') || '');
    }
    boxCap.textContent = it.getAttribute('data-caption') || '';
  }
  function open(it) {
    lastFocus = it;
    group = it.getAttribute('data-group');
    show(visible().indexOf(it));
    box.hidden = false;
    box.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    box.querySelector('.lightbox__close').focus();
  }
  function close() {
    stopVideo();
    box.classList.remove('is-open');
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  items.forEach(function (it) { it.addEventListener('click', function () { open(it); }); });
  document.querySelectorAll('[data-group]').forEach(function (it) { it.addEventListener('click', function () { open(it); }); });
  box.querySelector('.lightbox__close').addEventListener('click', close);
  box.querySelector('.lightbox__prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lightbox__next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  /* ---------- Mascota: inclinación 3D con el puntero ---------- */
  var mascot = document.getElementById('mascot');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (mascot && !reduce) {
    var stage = mascot.querySelector('.mascot__stage');
    var raf = null;
    mascot.addEventListener('pointermove', function (e) {
      var r = mascot.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        stage.style.setProperty('--ry', (x * 22).toFixed(2) + 'deg');
        stage.style.setProperty('--rx', (-y * 14).toFixed(2) + 'deg');
      });
    });
    mascot.addEventListener('pointerleave', function () {
      stage.style.setProperty('--ry', '0deg');
      stage.style.setProperty('--rx', '0deg');
    });
  }

  /* ---------- Año actual ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
