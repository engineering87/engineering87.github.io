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

  // --- Share buttons: <div data-share="linkedin"> opens a popup -------------
  // The page only says WHICH network; every URL is built here from a fixed prefix, and the
  // page address and title are always percent-encoded. Nothing in the DOM can change the
  // destination, so no javascript:, data: or third-party link can ever be opened.
  function shareUrl(network) {
    var page = encodeURIComponent(window.location.origin + window.location.pathname);
    var heading = document.querySelector('.post-title');
    var title = encodeURIComponent((heading ? heading.textContent : document.title).trim());
    switch (network) {
      case 'facebook': return 'https://www.facebook.com/share.php?u=' + page;
      case 'twitter':  return 'https://twitter.com/intent/tweet?url=' + page + '&text=' + title;
      case 'linkedin': return 'https://www.linkedin.com/sharing/share-offsite/?url=' + page;
      case 'mail':     return 'mailto:?subject=' + encodeURIComponent('[Blog] Francesco Del Re - ') + title + '&body=' + page;
      default:         return null;
    }
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('[data-share]');
    if (!btn) return;
    e.preventDefault();
    var network = btn.getAttribute('data-share');
    var url = shareUrl(network);
    if (!url) return;
    if (network === 'mail') { window.location.href = url; return; } // no empty popup for email
    window.open(url, 'popup', 'width=600,height=600,noopener,noreferrer');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var btn = e.target.closest && e.target.closest('[data-share]');
    if (btn) { e.preventDefault(); btn.click(); }
  });
})();
