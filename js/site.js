/*
 * Site bootstrap. Everything that used to live in inline <script> blocks or
 * onclick="" attributes is here, so the Content-Security-Policy can drop
 * 'unsafe-inline' from script-src.
 *
 * Loaded with `defer` after highlight.js, DarkReader and KaTeX, so those
 * globals already exist when this runs (deferred scripts keep their order).
 */
(function () {
  'use strict';

  // --- Syntax highlighting (highlight.js) -----------------------------------
  if (window.hljs) window.hljs.highlightAll();

  // --- Dark theme (DarkReader, production builds only) ----------------------
  if (window.DarkReader) {
    window.DarkReader.setFetchMethod(window.fetch); // avoids CORS errors in the console
    window.DarkReader.auto({ brightness: 100, contrast: 90, sepia: 10 });
  }

  // --- Math (KaTeX renders kramdown's <script type="math/tex"> blocks) ------
  if (window.katex) {
    document.querySelectorAll('script[type^="math/tex"]').forEach(function (el) {
      var display = el.type.indexOf('mode=display') !== -1;
      var node = document.createElement(display ? 'div' : 'span');
      try {
        window.katex.render(el.textContent, node, { displayMode: display, throwOnError: false });
      } catch (e) {
        node.textContent = el.textContent;
      }
      el.parentNode.replaceChild(node, el);
    });
  }

  // --- Diagrams (Mermaid, loaded only on pages that contain one) ------------
  if (document.querySelector('.mermaid')) {
    var s = document.createElement('script');
    s.src = '/js/mermaid/mermaid.min.js';
    s.onload = function () {
      window.mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });
      window.mermaid.run({ querySelector: '.mermaid' });
    };
    document.head.appendChild(s);
  }

  // --- Click-to-play GIFs (Gifffer, post pages only) ------------------------
  window.addEventListener('load', function () {
    if (window.Gifffer) window.Gifffer();
  });

  // --- Share buttons: <div data-share-url="..."> opens a popup --------------
  // The URLs come from _includes/sharelinks.html. They are still checked against an
  // allowlist, so a tampered attribute can never open javascript:, data: or other sites.
  var SHARE_HOSTS = ['www.facebook.com', 'twitter.com', 'x.com', 'www.linkedin.com'];
  function safeShareUrl(value) {
    if (!value) return null;
    try {
      var url = new URL(value);
      if (url.protocol === 'mailto:') return url;
      if (url.protocol === 'https:' && SHARE_HOSTS.indexOf(url.hostname) !== -1) return url;
    } catch (err) { /* invalid URL */ }
    return null;
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-share-url]');
    if (!btn) return;
    e.preventDefault();
    var url = safeShareUrl(btn.getAttribute('data-share-url'));
    if (!url) return;
    if (url.protocol === 'mailto:') { window.location.href = url.href; return; } // no empty popup for email
    window.open(url.href, 'popup', 'width=600,height=600,noopener,noreferrer');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var btn = e.target.closest && e.target.closest('[data-share-url]');
    if (btn) { e.preventDefault(); btn.click(); }
  });
})();
