(function () {
  'use strict';

  /* ---------- year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- image fallbacks (hide <img> so CSS monogram shows) ---------- */
  function withFallback(img) {
    if (!img) return;
    var fail = function () { img.classList.add('is-missing'); };
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0) fail();
  }

  ['avatarImg', 'heroImg'].forEach(function (id) {
    withFallback(document.getElementById(id));
  });

  Array.prototype.forEach.call(
    document.querySelectorAll('.project__thumb img'),
    withFallback
  );

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById('themeToggle');
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }

  var initial = stored ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
    });
  }

  /* ---------- mobile sidebar ---------- */
  var navToggle = document.getElementById('navToggle');
  var sidebar = document.getElementById('sidebar');
  var backdrop = document.getElementById('backdrop');

  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    if (navToggle) navToggle.setAttribute('aria-expanded', String(open));
    if (backdrop) backdrop.hidden = !open;
  }

  if (navToggle) navToggle.addEventListener('click', function () {
    setNav(!document.body.classList.contains('nav-open'));
  });
  if (backdrop) backdrop.addEventListener('click', function () { setNav(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setNav(false);
  });

  /* ---------- nav links: close drawer on click ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 1024) setNav(false);
    });
  });

  /* ---------- scroll spy ---------- */
  var sections = links
    .map(function (l) { return document.querySelector(l.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        links.forEach(function (l) {
          l.classList.toggle('is-active', l.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- reveal on scroll + skill bars ---------- */
  var revealTargets = document.querySelectorAll(
    '.section__head, .about > *, .card, .timeline__item, .project, .contact > *, .hero__text, .hero__photo'
  );

  if ('IntersectionObserver' in window) {
    var reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    Array.prototype.forEach.call(revealTargets, function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 6) * 60 + 'ms';
      reveal.observe(el);
    });

    var barObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var bar = entry.target;
        var level = parseInt(bar.getAttribute('data-level'), 10) || 0;
        var fill = bar.querySelector('.bar__fill');
        if (fill) fill.style.width = Math.min(Math.max(level, 0), 100) + '%';
        obs.unobserve(bar);
      });
    }, { threshold: 0.4 });

    Array.prototype.forEach.call(document.querySelectorAll('.bar'), function (bar) {
      barObserver.observe(bar);
    });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.bar'), function (bar) {
      var fill = bar.querySelector('.bar__fill');
      if (fill) fill.style.width = bar.getAttribute('data-level') + '%';
    });
  }

  /* ---------- contact form -> mailto (no backend needed on GitHub Pages) ---------- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        if (note) {
          note.textContent = 'Please complete all fields with a valid email address.';
          note.className = 'form-note is-error';
        }
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var name = String(data.get('name') || '').trim();
      var email = String(data.get('email') || '').trim();
      var subject = String(data.get('subject') || '').trim();
      var message = String(data.get('message') || '').trim();

      var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
      var href = 'mailto:cahyaramdansyah@gmail.com' +
        '?subject=' + encodeURIComponent('[Portfolio] ' + subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = href;

      if (note) {
        note.textContent = 'Your email client is opening — send the message to finish.';
        note.className = 'form-note is-ok';
      }
      form.reset();
    });
  }
})();
