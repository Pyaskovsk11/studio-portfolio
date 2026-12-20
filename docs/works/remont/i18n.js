(() => {
  // Примерные цены для концепта, не оферта: € за м² по типу ремонта и надбавки.
  const PRICES = {
    perM2: [220, 520, 390, 300], // косметический, капитальный, ванная и кухня, под аренду
    cityExtra: [0, 0.08, 0.12],  // Бар, Будва, Херцег-Нови
    rushFactor: [1, 1.2],        // обычный график, к сезону
    area: { min: 15, max: 500 }
  };
  const PHONE = '38200000000'; // номер-заглушка +382 00 000 000

  const $ = (s) => document.querySelector(s);
  let lang = 'ru';

  // Четыре сцены «до/после»: гостиная, кухня, спальня, балкон.
  const scenes = [
    (a) => `
      <rect x="0" y="0" width="240" height="160" fill="${a ? '#f1ece2' : '#c9c1b4'}"/>
      <rect x="0" y="124" width="240" height="36" fill="${a ? '#b88d69' : '#8f7c69'}"/>
      <rect x="28" y="30" width="64" height="56" fill="${a ? '#b9d3d6' : '#8d9895'}"/>
      <path d="M60 30v56M28 58h64" stroke="#f4f3ec" stroke-width="3"/>
      ${a ? `
        <rect x="112" y="92" width="96" height="32" rx="4" fill="#557b6d"/>
        <rect x="112" y="80" width="96" height="16" rx="4" fill="#6a8f80"/>
        <rect x="70" y="130" width="120" height="10" rx="2" fill="#e5b98d"/>
        <path d="M216 124V64" stroke="#3c4a44" stroke-width="2"/><path d="M206 64h20l-4-14h-12z" fill="#e8af72"/>
        <circle cx="40" cy="110" r="12" fill="#6f9a6b"/><rect x="34" y="112" width="12" height="12" fill="#a8663f"/>`
      : `<rect x="140" y="104" width="30" height="20" fill="#76685e"/>
         <path d="M150 30v20" stroke="#5c5650" stroke-width="2"/><circle cx="150" cy="54" r="4" fill="#efe9d6"/>`}`,
    (a) => `
      <rect x="0" y="0" width="240" height="160" fill="${a ? '#f3efe6' : '#c2b9a8'}"/>
      <rect x="0" y="134" width="240" height="26" fill="${a ? '#cfc6b6' : '#8a7f70'}"/>
      <rect x="24" y="24" width="192" height="36" fill="${a ? '#e9e4d8' : '#7a5c43'}"/>
      <path d="M88 24v36M152 24v36" stroke="${a ? '#cfc8b8' : '#5d4533'}" stroke-width="2"/>
      <rect x="24" y="68" width="192" height="30" fill="${a ? '#f7f5ef' : '#a89f8e'}"/>
      ${a ? '' : '<path d="M60 74l8 8M140 80l10-6" stroke="#6b645a" stroke-width="2"/>'}
      <rect x="20" y="98" width="200" height="6" fill="${a ? '#b88d69' : '#6e5a48'}"/>
      <rect x="24" y="104" width="192" height="30" fill="${a ? '#557b6d' : '#7a5c43'}"/>
      <path d="M88 104v30M152 104v30" stroke="${a ? '#46685b' : '#5d4533'}" stroke-width="2"/>
      ${a ? `
        <path d="M80 0v14M160 0v14" stroke="#3c4a44" stroke-width="2"/>
        <path d="M72 14h16l-3 8h-10zM152 14h16l-3 8h-10z" fill="#e8af72"/>
        <circle cx="190" cy="92" r="6" fill="#6f9a6b"/>`
      : '<rect x="112" y="2" width="16" height="6" fill="#efe9d6"/>'}`,
    (a) => `
      <rect x="0" y="0" width="240" height="160" fill="${a ? '#e9eee6' : '#c8bfb2'}"/>
      <rect x="0" y="128" width="240" height="32" fill="${a ? '#b88d69' : '#8f7c69'}"/>
      <rect x="56" y="${a ? 62 : 80}" width="128" height="${a ? 30 : 14}" rx="${a ? 4 : 0}" fill="${a ? '#557b6d' : '#7e7468'}"/>
      <rect x="48" y="92" width="144" height="26" rx="3" fill="${a ? '#f7f5ef' : '#b4aca0'}"/>
      ${a ? '<rect x="48" y="104" width="144" height="14" fill="#e5b98d"/>' : ''}
      <path d="M52 118v10M188 118v10" stroke="#403f38" stroke-width="4"/>
      ${a ? `
        <rect x="200" y="98" width="24" height="30" fill="#d9cfbf"/>
        <path d="M212 98v-18" stroke="#3c4a44" stroke-width="2"/><path d="M204 80h16l-3-10h-10z" fill="#e8af72"/>
        <rect x="84" y="22" width="30" height="24" fill="#b9d3d6"/><rect x="126" y="22" width="30" height="24" fill="#e8af72"/>`
      : '<rect x="16" y="96" width="22" height="32" fill="#76685e"/>'}`,
    (a) => `
      <rect x="0" y="0" width="240" height="160" fill="${a ? '#cfe3ea' : '#b9c3c4'}"/>
      <rect x="0" y="70" width="240" height="40" fill="${a ? '#7fb0bf' : '#8a9ea3'}"/>
      <path d="M150 70l20-22 24 22z" fill="${a ? '#8aa58c' : '#8b958d'}"/>
      ${a ? '<circle cx="54" cy="36" r="12" fill="#f2c27b"/>' : ''}
      <rect x="0" y="130" width="240" height="30" fill="${a ? '#c98f68' : '#9b9488'}"/>
      <path d="M0 96h240M0 130h240" stroke="${a ? '#3c4a44' : '#5c5650'}" stroke-width="3"/>
      <path d="M20 96v34M50 96v34M80 96v34M110 96v34M140 96v34M170 96v34M200 96v34M230 96v34" stroke="${a ? '#3c4a44' : '#5c5650'}" stroke-width="2"/>
      ${a ? `
        <path d="M0 0h240v14H0z" fill="#ee7449"/><path d="M0 14h240" stroke="#c95c36" stroke-width="2" stroke-dasharray="10 10"/>
        <rect x="96" y="112" width="44" height="6" fill="#f7f5ef"/><path d="M100 118v24M136 118v24" stroke="#3c4a44" stroke-width="3"/>
        <rect x="58" y="114" width="26" height="28" rx="3" fill="#557b6d"/><rect x="152" y="114" width="26" height="28" rx="3" fill="#557b6d"/>
        <circle cx="212" cy="116" r="12" fill="#6f9a6b"/><rect x="204" y="122" width="16" height="16" fill="#a8663f"/>`
      : '<rect x="180" y="118" width="20" height="24" fill="#7e7468"/>'}`
  ];

  function shot(i, after) {
    const t = copy[lang];
    const label = after ? t.after : t.before;
    return `<figure class="shot">
      <svg viewBox="0 0 240 160" role="img" aria-label="${label}: ${t.items[i][after ? 1 : 0]}">${scenes[i](after)}</svg>
      <span aria-hidden="true">${label}</span>
    </figure>`;
  }

  function pair(i) {
    const t = copy[lang];
    return `<figure class="pair">
      <div class="shots">${shot(i, false)}${shot(i, true)}</div>
      <figcaption><b>${t.items[i][0]} → ${t.items[i][1]}</b><span class="note">${t.concept}</span></figcaption>
    </figure>`;
  }

  function wa(msg) {
    return `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
  }

  function readArea() {
    const v = parseFloat($('#area').value);
    if (Number.isNaN(v)) return PRICES.area.min;
    return Math.round(Math.max(PRICES.area.min, Math.min(PRICES.area.max, v)));
  }

  function calc() {
    const t = copy[lang];
    const area = readArea();
    const type = +$('#type').value || 0;
    const city = +$('#city').value || 0;
    const rush = +$('#rush').value || 0;
    const raw = area * PRICES.perM2[type] * (1 + PRICES.cityExtra[city]) * PRICES.rushFactor[rush];
    const price = (Math.ceil(raw / 10) * 10).toLocaleString(t.locale) + ' €';
    $('#price').textContent = price;
    $('#sendCalc').href = wa([
      t.waCalc,
      `${t.area}: ${area}`,
      `${t.type}: ${t.types[type]}`,
      `${t.city}: ${t.citiesList[city]}`,
      `${t.rush}: ${t.rushList[rush]}`,
      `${t.estimate} ${price}`
    ].join('\n'));
  }

  function render() {
    const t = copy[lang];
    document.documentElement.lang = lang === 'me' ? 'sr-Latn-ME' : lang;
    document.title = t.title;
    document.querySelectorAll('[data-i]').forEach((el) => { el.textContent = t[el.dataset.i]; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    document.querySelectorAll('[data-wa]').forEach((a) => { a.href = wa(t.waHello); });

    $('#heroPair').innerHTML = pair(0);
    $('#examples').innerHTML = [1, 2, 3].map(pair).join('');
    $('#services').innerHTML = t.servicesList
      .map((s, i) => `<li><span class="n">0${i + 1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></li>`).join('');
    $('#steps').innerHTML = t.steps.map((s) => `<li><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
    $('#faq').innerHTML = t.faq.map((q) => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');

    // Пересобираем списки, сохраняя выбор пользователя.
    [['type', t.types], ['city', t.citiesList], ['rush', t.rushList]].forEach(([id, list]) => {
      const sel = $('#' + id);
      const keep = sel.value || '0';
      sel.innerHTML = list.map((v, i) => `<option value="${i}">${v}</option>`).join('');
      sel.value = keep;
    });
    calc();
  }

  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => { lang = b.dataset.lang; render(); });
  });
  ['area', 'type', 'city', 'rush'].forEach((id) => $('#' + id).addEventListener('input', calc));
  // После ввода показываем в поле то значение, по которому считали.
  $('#area').addEventListener('change', () => { $('#area').value = readArea(); calc(); });

  render();
})();
