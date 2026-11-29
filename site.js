/* No tracking or storage; explicit language links always win. */
(function () {
  var body = document.body;
  if (!body.hasAttribute('data-detect-language')) return;
  var available = (body.getAttribute('data-locales') || 'en').split(' ');
  var preferred = navigator.languages || [navigator.language || 'en'];
  for (var i = 0; i < preferred.length; i++) {
    var code = preferred[i].toLowerCase().split('-')[0];
    if (code === 'en') return;
    if (['sr', 'sh', 'hr', 'bs', 'cnr'].indexOf(code) >= 0 && available.indexOf('sr-Latn') >= 0) {
      window.location.replace('./sr-Latn/' + window.location.hash);
      return;
    }
  }
})();
