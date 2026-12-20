// Каталог, карточка объекта и калькулятор. Строки — через window.T (i18n.js), перерисовка по событию i18n.
(function () {
  // Объекты условные: тексты (название, район, описание) лежат в texts.js под ключами p1_t, p1_a, p1_d…
  // cover — картинка карточки, flip — зеркалим, чтобы одинаковые иллюстрации не шли подряд.
  var ITEMS = [
    { id: 1, city: 'bar', type: 'flat', m2: 48, rooms: 2, sea: 300, price: 129000, cover: 'flat' },
    { id: 2, city: 'budva', type: 'flat', m2: 62, rooms: 3, sea: 450, price: 235000, cover: 'view' },
    { id: 3, city: 'tivat', type: 'flat', m2: 55, rooms: 2, sea: 200, price: 210000, cover: 'flat', flip: true },
    { id: 4, city: 'bar', type: 'house', m2: 140, rooms: 4, sea: 800, price: 320000, cover: 'house' },
    { id: 5, city: 'budva', type: 'flat', m2: 32, rooms: 1, sea: 250, price: 118000, cover: 'room' },
    { id: 6, city: 'tivat', type: 'house', m2: 165, rooms: 5, sea: 1200, price: 410000, cover: 'house', flip: true }
  ];
  // Ставки примерные, для демо — сверить с нотариусом и налоговой к дате сделки.
  // Налог на промет с 01.01.2024 прогрессивный: 3 % до 150 000 €, 5 % с части до 500 000 €, 6 % сверх.
  var RATES = { notary: 0.005, agency: 0.03 }, MAX_PRICE = 100000000;
  function transferTax(p) {
    return p <= 150000 ? p * 0.03 : p <= 500000 ? 4500 + (p - 150000) * 0.05 : 22000 + (p - 500000) * 0.06;
  }
  var WA = 'https://wa.me/38200000000';

  function costs(price, newBuild) {
    var tax = newBuild ? 0 : Math.round(transferTax(price));
    var notary = Math.round(price * RATES.notary);
    var agency = Math.round(price * RATES.agency);
    var extra = tax + notary + agency;
    return { tax: tax, notary: notary, agency: agency, extra: extra, total: price + extra };
  }
  console.assert(costs(100000).extra === 6500 && costs(100000, true).total === 103500 && costs(180000).tax === 6000 && costs(600000).tax === 28000, 'costs() self-check');

  var T = function (k) { return window.T(k); };
  function eur(n) {
    return new Intl.NumberFormat(T('_locale'), { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
  }
  function num(n) { return new Intl.NumberFormat(T('_locale')).format(n); }
  function sea(m) { return m < 1000 ? num(m) + ' ' + T('u_m') : num(m / 1000) + ' ' + T('u_km'); }
  function rooms(n) { return n + ' ' + (T('u_rooms_' + new Intl.PluralRules(T('_locale')).select(n)) || T('u_rooms')); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function views(it) {
    return [
      { src: 'img/' + it.type + '.svg', alt: T('alt_' + it.type), label: T('v_out') },
      { src: 'img/room.svg', alt: T('alt_room'), label: T('v_in') },
      { src: 'img/view.svg', alt: T('alt_view'), label: T('v_sea') }
    ];
  }

  // Каталог
  var form = document.getElementById('filters'), list = document.getElementById('cards'), count = document.getElementById('count');
  function renderCards() {
    var f = form.elements, max = +f.max.value || Infinity;
    var shown = ITEMS.filter(function (it) {
      return (!f.city.value || it.city === f.city.value) && (!f.type.value || it.type === f.type.value) && it.price <= max;
    });
    count.textContent = T('found') + ': ' + shown.length;
    document.getElementById('show-n').textContent = '(' + shown.length + ')';
    list.innerHTML = shown.length ? shown.map(function (it) {
      return '<li class="card"><img src="img/' + it.cover + '.svg"' + (it.flip ? ' class="flip"' : '') + ' width="600" height="400" alt="' + esc(T('alt_' + it.cover)) + '">' +
        '<div class="card-b"><p class="where">' + T('city_' + it.city) + ' · ' + T('p' + it.id + '_a') + '</p>' +
        '<h3>' + T('p' + it.id + '_t') + '</h3>' +
        '<ul class="facts"><li>' + it.m2 + ' m²</li><li>' + rooms(it.rooms) + '</li><li>' + T('l_sea') + ' ' + sea(it.sea) + '</li></ul>' +
        '<p class="price">' + eur(it.price) + '</p>' +
        '<button type="button" class="btn ghost" data-open="' + it.id + '">' + T('more') + '</button></div></li>';
    }).join('') : '<li class="empty">' + T('empty') + '</li>';
  }
  form.addEventListener('change', renderCards);

  // Модальное окно объекта
  var modal = document.getElementById('modal'), mImg = document.getElementById('m-img'), thumbs = document.getElementById('m-thumbs');
  var current = null, viewIdx = 0, opener = null;
  function show(i) {
    var v = views(current);
    viewIdx = i;
    mImg.src = v[i].src;
    mImg.alt = v[i].alt;
    thumbs.querySelectorAll('button').forEach(function (b, j) { b.setAttribute('aria-pressed', j === i); });
  }
  function renderModal() {
    var it = current, title = T('p' + it.id + '_t');
    document.getElementById('m-title').textContent = title;
    document.getElementById('m-desc').textContent = T('p' + it.id + '_d');
    document.getElementById('m-specs').innerHTML = [
      [T('l_city'), T('city_' + it.city) + ', ' + T('p' + it.id + '_a')],
      [T('l_type'), T('type_' + it.type)],
      [T('l_area'), it.m2 + ' m²'],
      [T('l_rooms'), it.rooms],
      [T('l_sea'), sea(it.sea)],
      [T('l_price'), eur(it.price)]
    ].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
    thumbs.innerHTML = views(it).map(function (v, j) {
      return '<button type="button" data-view="' + j + '"><img src="' + v.src + '" width="120" height="80" alt=""><span>' + v.label + '</span></button>';
    }).join('');
    var msg = T('_wa_view').replace('{t}', title).replace('{c}', T('city_' + it.city)).replace('{p}', eur(it.price));
    document.getElementById('m-wa').href = WA + '?text=' + encodeURIComponent(msg);
    show(viewIdx);
  }
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]');
    if (!b) return;
    opener = b;
    current = ITEMS.filter(function (it) { return it.id === +b.getAttribute('data-open'); })[0];
    viewIdx = 0;
    renderModal();
    modal.showModal();
  });
  thumbs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-view]');
    if (b) show(+b.getAttribute('data-view'));
  });
  document.getElementById('m-close').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); }); // клик по подложке
  modal.addEventListener('close', function () {
    // Кнопка-открывашка пересоздаётся при смене языка — тогда возвращаем фокус на новую.
    var b = opener && (opener.isConnected ? opener : list.querySelector('[data-open="' + current.id + '"]'));
    if (b) b.focus();
  });

  // Калькулятор
  var cf = document.getElementById('calcForm');
  function renderCalc() {
    var price = Math.min(MAX_PRICE, Math.max(0, +cf.elements.price.value || 0)), c = costs(price, cf.elements.newbuild.checked);
    ['tax', 'notary', 'agency', 'extra', 'total'].forEach(function (k) {
      document.getElementById('c-' + k).textContent = eur(c[k]);
    });
  }
  cf.addEventListener('input', renderCalc);

  function renderAll() {
    renderCards();
    renderCalc();
    if (current) renderModal();
  }
  document.addEventListener('i18n', renderAll);
  renderAll();
})();
