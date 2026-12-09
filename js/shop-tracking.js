// Sends a GA4 "shop_click" event when a visitor clicks a link to one of the shops.
(function () {
  var shops = { 'tindie.com': 'Tindie', 'lectronz.com': 'Lectronz', 'elty.pl': 'Elty', 'kamami.pl': 'Kamami' };
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || typeof gtag !== 'function') return;
    var host = a.hostname.replace(/^www\./, '');
    for (var d in shops) {
      if (host === d || host.slice(-(d.length + 1)) === '.' + d) {
        gtag('event', 'shop_click', { shop: shops[d], link_url: a.href, page_path: location.pathname });
        return;
      }
    }
  }, true);
})();
