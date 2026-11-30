/*
 * Cookie consent for Google Analytics (opt-in).
 *
 * - Google Analytics is NOT loaded until the visitor clicks "Accept".
 * - "Reject" is as easy as "Accept"; no choice means no analytics.
 * - The "X" closes the banner without consenting (treated as "Reject").
 * - The choice is stored in localStorage (a technical, strictly necessary item)
 *   and can be changed at any time via any element with [data-cookie-settings].
 *
 * Usage: <script src="/js/consent.js" data-ga-id="G-XXXX" data-privacy-url="/privacy.html" defer></script>
 */
(function () {
  'use strict';

  var script = document.currentScript;
  // Both values come from data-* attributes rendered by Jekyll. They are still
  // validated, so a tampered attribute can never inject a script or a javascript: link.
  var GA_ID = validGaId(script && script.getAttribute('data-ga-id'));
  var PRIVACY_URL = sameOriginPath(script && script.getAttribute('data-privacy-url'), '/privacy.html');

  function validGaId(id) {
    return /^G-[A-Z0-9]{4,20}$/.test(id || '') ? id : null;
  }

  // Accept only a path on this same site (e.g. "/privacy.html"); anything else falls back.
  function sameOriginPath(value, fallback) {
    if (!value) return fallback;
    try {
      var url = new URL(value, window.location.origin);
      if (url.origin !== window.location.origin) return fallback;
      return url.pathname + url.search + url.hash;
    } catch (e) {
      return fallback;
    }
  }
  var KEY = 'cookie-consent'; // values: "granted" | "denied"
  var VERSION = '1';          // bump to ask everyone again after a policy change

  function readChoice() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      return raw && raw.v === VERSION ? raw.choice : null;
    } catch (e) { return null; }
  }

  function saveChoice(choice) {
    try { localStorage.setItem(KEY, JSON.stringify({ choice: choice, v: VERSION, at: new Date().toISOString() })); }
    catch (e) { /* storage blocked: the banner will simply show again next time */ }
  }

  var gaLoaded = false;
  function loadAnalytics() {
    if (gaLoaded || !GA_ID) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function deleteAnalyticsCookies() {
    var host = location.hostname;
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0 || name === '_gid' || name === '_gat') {
        [host, '.' + host, ''].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  var banner = null;
  function hideBanner() {
    if (banner) { banner.remove(); banner = null; }
  }

  function showBanner() {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', 'Cookie preferences');

    var text = document.createElement('p');
    text.className = 'cookie-banner__text';
    text.appendChild(document.createTextNode(
      'This blog uses Google Analytics cookies to understand which articles are read. ' +
      'They are set only if you accept. You can change your mind at any time. '));
    var link = document.createElement('a');
    link.href = PRIVACY_URL;
    link.textContent = 'Privacy & cookie policy';
    text.appendChild(link);

    var actions = document.createElement('div');
    actions.className = 'cookie-banner__actions';
    actions.appendChild(makeButton('Reject', 'denied'));
    actions.appendChild(makeButton('Accept', 'granted'));

    // "X" closes the banner keeping the default (no analytics), as required by the
    // Italian DPA cookie guidelines of 10 June 2021; it counts as a refusal.
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'cookie-banner__close';
    close.setAttribute('aria-label', 'Close and continue without accepting cookies');
    close.title = 'Close and continue without accepting cookies';
    close.textContent = '×';
    close.addEventListener('click', function () { decide('denied'); });

    banner.appendChild(close);
    banner.appendChild(text);
    banner.appendChild(actions);
    document.body.appendChild(banner);
  }

  function makeButton(label, choice) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'cookie-banner__btn';
    b.textContent = label;
    b.addEventListener('click', function () { decide(choice); });
    return b;
  }

  function decide(choice) {
    var previous = readChoice();
    saveChoice(choice);
    hideBanner();
    if (choice === 'granted') {
      loadAnalytics();
    } else {
      deleteAnalyticsCookies();
      // gtag cannot be unloaded from a running page: reload so it is gone for good.
      if (previous === 'granted' || gaLoaded) location.reload();
    }
    updateStatus();
  }

  function updateStatus() {
    var c = readChoice();
    var label = c === 'granted' ? 'accepted' : c === 'denied' ? 'rejected' : 'not chosen yet';
    document.querySelectorAll('[data-cookie-status]').forEach(function (el) { el.textContent = label; });
  }

  function init() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-cookie-settings]');
      if (t) { e.preventDefault(); showBanner(); }
    });
    updateStatus();
    var choice = readChoice();
    if (choice === 'granted') loadAnalytics();
    else if (choice === null) showBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
