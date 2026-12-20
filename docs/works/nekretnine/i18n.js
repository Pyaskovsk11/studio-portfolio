// Переключатель языка. Русский текст живёт в HTML, остальные языки — в window.I18N (texts.js).
// Динамические блоки (каталог, калькулятор) берут строки через window.T и перерисовываются по событию i18n.
(function () {
  var D = window.I18N, CODES = { ru: 'ru', en: 'en', me: 'sr-Latn-ME' };
  var nodes = document.querySelectorAll('[data-i18n]');
  var attrNodes = document.querySelectorAll('[data-i18n-attr]'); // "alt:key;aria-label:key2"
  var ru = D.ru = D.ru || {};

  function pairs(n) {
    return n.getAttribute('data-i18n-attr').split(';').map(function (p) { return p.split(':'); });
  }
  ru._title = document.title;
  nodes.forEach(function (n) { ru[n.getAttribute('data-i18n')] = n.innerHTML; });
  attrNodes.forEach(function (n) { pairs(n).forEach(function (p) { ru[p[1]] = n.getAttribute(p[0]); }); });

  function apply(lang) {
    if (!CODES[lang]) lang = 'ru';
    var t = D[lang] || ru;
    function get(k) { return k in t ? t[k] : ru[k]; }
    document.documentElement.lang = CODES[lang];
    document.title = get('_title');
    nodes.forEach(function (n) { n.innerHTML = get(n.getAttribute('data-i18n')); });
    attrNodes.forEach(function (n) { pairs(n).forEach(function (p) { n.setAttribute(p[0], get(p[1])); }); });
    document.querySelectorAll('a[data-wa]').forEach(function (a) {
      a.href = a.href.split('?')[0] + '?text=' + encodeURIComponent(get('_wa'));
    });
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang);
    });
    try { localStorage.setItem(D._store, lang); } catch (e) {}
    window.LANG = lang; window.T = get;
    document.dispatchEvent(new Event('i18n'));
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang]');
    if (b) apply(b.getAttribute('data-lang'));
  });
  var saved = null;
  try { saved = localStorage.getItem(D._store); } catch (e) {}
  apply(saved || 'ru');
})();
