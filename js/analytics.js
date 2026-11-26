// Plausible analytics. Paste the site's script ID from Plausible
// (Site settings > Site installation, the "pa-XXXX" part) into SCRIPT_ID.
// Left empty, nothing loads and every event below is a no-op.
(function () {
  var SCRIPT_ID = '';

  window.plausible = window.plausible || function () { (plausible.q = plausible.q || []).push(arguments); };
  plausible.init = plausible.init || function (o) { plausible.o = o || {}; };

  var host = location.hostname;
  if (!SCRIPT_ID || host === 'localhost' || host === '127.0.0.1') return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://plausible.io/js/' + SCRIPT_ID + '.js';
  document.head.appendChild(s);
  plausible.init();

  function track(name, props) { plausible(name, props ? { props: props } : undefined); }

  // Opening a project or lab item pushes #slug onto the URL.
  var push = history.pushState;
  history.pushState = function (state, title, url) {
    var r = push.apply(this, arguments);
    var hash = url && String(url).split('#')[1];
    if (hash) track(document.body.classList.contains('page-lab') ? 'Lab item opened' : 'Project opened', { item: hash });
    return r;
  };
  addEventListener('DOMContentLoaded', function () {
    if (location.hash.length > 1) {
      track(document.body.classList.contains('page-lab') ? 'Lab item opened' : 'Project opened', { item: location.hash.slice(1) });
    }
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (/^mailto:/.test(href)) track('Email clicked');
    else if (/resume/i.test(href)) track('Resume opened');
    else if (/linkedin\.com/.test(href)) track('Social clicked', { site: 'LinkedIn' });
    else if (/instagram\.com/.test(href)) track('Social clicked', { site: 'Instagram' });
  }, true);
})();
