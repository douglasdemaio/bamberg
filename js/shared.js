(function () {
  var btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('bq-theme', next); } catch (e) {}
    });
  }

  var sel = document.getElementById('lang-select');
  if (sel) {
    var saved = 'de';
    try { saved = localStorage.getItem('bq-lang') || 'de'; } catch (e) {}
    sel.value = saved;
    sel.addEventListener('change', function () {
      var lang = sel.value;
      document.documentElement.lang = lang;
      try { localStorage.setItem('bq-lang', lang); } catch (e) {}
      window.location.reload();
    });
  }

  // --- Legal / about links, appended to whatever footer the page has ---
  // Kept in one place so every page carries the same Impressum, privacy and
  // about links (required for a site that sells merchandise in Germany).
  function injectFooterLinks() {
    if (document.querySelector('.legal-links')) return; // already done

    var footer = document.querySelector('.page-footer, .site-footer, footer');
    if (!footer) {
      footer = document.createElement('footer');
      footer.className = 'page-footer';
      var host = document.getElementById('content') || document.body;
      host.appendChild(footer);
    }

    var path = window.location.pathname;
    var links = [
      { href: '/about.html', key: 'footer.about', fallback: 'Über diese Seite' },
      { href: '/impressum.html', key: 'footer.impressum', fallback: 'Impressum' },
      { href: '/datenschutz.html', key: 'footer.privacy', fallback: 'Datenschutz' }
    ];

    var p = document.createElement('p');
    p.className = 'legal-links';
    links.forEach(function (l, i) {
      if (i > 0) {
        var sep = document.createElement('span');
        sep.setAttribute('aria-hidden', 'true');
        sep.textContent = '·';
        p.appendChild(sep);
      }
      var a = document.createElement('a');
      a.href = l.href;
      a.setAttribute('data-i18n', l.key);
      a.textContent = l.fallback;
      if (path === l.href) a.setAttribute('aria-current', 'page');
      p.appendChild(a);
    });
    footer.appendChild(p);

    if (typeof window.__applyBqTranslations === 'function') {
      window.__applyBqTranslations(document.documentElement.lang || 'de');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectFooterLinks);
  } else {
    injectFooterLinks();
  }

  // Rendered pages (site.html, trail.html) rebuild their footer after the data
  // arrives, so make sure the links come back if they were wiped.
  document.addEventListener('bq:translations-loaded', function () {
    injectFooterLinks();
    if (typeof window.__applyBqTranslations === 'function') {
      window.__applyBqTranslations(document.documentElement.lang || 'de');
    }
  });

  // --- Offline support ("add to home screen") ---
  if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }

  // --- Small helpers for the JS-rendered detail pages ---
  window.__bqSetMeta = function (key, content, attr) {
    if (!key || content == null) return;
    attr = attr || 'name';
    var sel = 'meta[' + attr + '="' + key + '"]';
    var el = document.head.querySelector(sel);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  window.__bqSetJsonLd = function (id, data) {
    if (!id || !data) return;
    var el = document.getElementById(id);
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
  };

  window.__bqAbsolute = function (p) {
    try { return new URL(p, window.location.origin).href; } catch (e) { return p; }
  };
})();
