/* ==========================================================================
   مازن أحمد — portfolio script
   - renders project cards from data/projects.js
   - Arabic / English switch (Arabic is the default)
   - gentle reveal on scroll, off when the device asks for reduced motion
   ========================================================================== */

(function () {
  'use strict';

  var META = {
    ar: {
      title: 'مازن أحمد — مصمم ومطوّر',
      desc: 'مصمم ومطوّر من البلينا، سوهاج. صمّمت وبَنيت متجر بوكس ستور، ومنصة السامي في الفيزياء، ومجموعة تطبيقات أندرويد.'
    },
    en: {
      title: 'Mazen Ahmed — designer & builder',
      desc: 'Designer and builder from El Balyana, Sohag. I designed and built Box Stor, the Al-Sami physics platform, and a set of Android apps.'
    }
  };

  var PLATFORM = {
    web: { ar: 'ويب', en: 'Web' },
    android: { ar: 'أندرويد', en: 'Android' },
    ios: { ar: 'آيفون', en: 'iOS' }
  };

  var TEXT = {
    todo: { ar: 'أيقونة مؤقتة', en: 'placeholder icon' },
    open: { ar: 'زيارة', en: 'Open' },
    none: { ar: 'لسه مش منشور', en: 'Not published yet' },
    switchTo: { ar: 'Switch to English', en: 'التبديل إلى العربية' }
  };

  var root = document.documentElement;
  var grids = {
    work: document.getElementById('work-grid'),
    apps: document.getElementById('apps-grid')
  };
  var toggle = document.getElementById('lang-toggle');
  var current = 'ar';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function field(item, key, lang) {
    return item[key + '_' + lang] || item[key + '_ar'] || '';
  }

  function card(item, lang) {
    var el = document.createElement('article');
    el.className = 'card reveal';

    var icon = item.icon
      ? '<img src="' + esc(item.icon) + '" alt="" loading="lazy" decoding="async">'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="4.5" width="15" height="15" rx="4.5"></rect><path d="M12 9.5v5M9.5 12h5"></path></svg>';

    var badges = (item.platforms || []).map(function (key) {
      var label = PLATFORM[key] ? PLATFORM[key][lang] : key;
      return '<span class="badge">' + esc(label) + '</span>';
    }).join('');
    if (!item.icon) {
      badges += '<span class="badge badge--todo">' + esc(TEXT.todo[lang]) + '</span>';
    }

    var foot = item.link
      ? '<a class="card__link" href="' + esc(item.link) + '" target="_blank" rel="noopener">' +
          '<span>' + esc(field(item, 'link', lang) || TEXT.open[lang]) + '</span>' +
          '<span class="arrow" aria-hidden="true">&#8599;</span>' +
        '</a>'
      : '<span class="card__none">' + esc(TEXT.none[lang]) + '</span>';

    el.innerHTML =
      '<div class="tile' + (item.icon ? '' : ' tile--ph') + '">' + icon + '</div>' +
      '<h3>' + esc(field(item, 'name', lang)) + '</h3>' +
      '<p>' + esc(field(item, 'line', lang)) + '</p>' +
      '<div class="badges">' + badges + '</div>' +
      '<div class="card__foot">' + foot + '</div>';

    return el;
  }

  var observer = null;

  function revealAll() {
    var nodes = document.querySelectorAll('.reveal');
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.add('is-in');
  }

  function watchReveals() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { revealAll(); return; }

    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    }

    var nodes = document.querySelectorAll('.reveal:not(.is-in)');
    for (var i = 0; i < nodes.length; i++) observer.observe(nodes[i]);
  }

  function renderGrids(lang) {
    var items = window.PROJECTS || [];
    Object.keys(grids).forEach(function (group) {
      var grid = grids[group];
      if (!grid) return;
      grid.innerHTML = '';
      items.forEach(function (item) {
        if ((item.group || 'work') === group) grid.appendChild(card(item, lang));
      });
    });
  }

  function applyLang(lang) {
    current = lang === 'en' ? 'en' : 'ar';
    root.lang = current;
    root.dir = current === 'ar' ? 'rtl' : 'ltr';
    root.setAttribute('data-lang', current);

    var nodes = document.querySelectorAll('[data-ar]');
    for (var i = 0; i < nodes.length; i++) {
      var value = nodes[i].getAttribute('data-' + current);
      if (value !== null) nodes[i].textContent = value;
    }

    if (toggle) {
      toggle.textContent = current === 'ar' ? 'EN' : 'عربي';
      toggle.setAttribute('aria-label', TEXT.switchTo[current]);
    }

    document.title = META[current].title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', META[current].desc);

    renderGrids(current);
    watchReveals();

    try { localStorage.setItem('portfolio-lang', current); } catch (err) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('portfolio-lang'); } catch (err) {}
  applyLang(saved === 'en' ? 'en' : 'ar');

  if (toggle) {
    toggle.addEventListener('click', function () {
      applyLang(current === 'ar' ? 'en' : 'ar');
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
