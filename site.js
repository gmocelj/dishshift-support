/* No tracking or storage; explicit language links always win. */
(function () {
  var body = document.body;
  if (!body.hasAttribute('data-detect-language')) return;
  var available = (body.getAttribute('data-locales') || 'en').split(' ');
  var aliases = { sr: 'sr-Latn', sh: 'sr-Latn', hr: 'sr-Latn', bs: 'sr-Latn', cnr: 'sr-Latn' };
  var preferred = navigator.languages || [navigator.language || 'en'];
  for (var i = 0; i < preferred.length; i++) {
    var code = preferred[i].toLowerCase().split('-')[0];
    var locale = aliases[code] || code;
    if (locale === 'en') return;
    if (available.indexOf(locale) >= 0) {
      window.location.replace('./' + locale + '/' + window.location.hash);
      return;
    }
  }
})();
