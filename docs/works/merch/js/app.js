(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const pricing = window.PRICING;
  const money = amount => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 }).format(amount) + ' ₽';

  // Точка подключения вебхука amoCRM/Битрикс24; сейчас лид никуда не отправляется и не журналируется.
  function sendLead(data) { /* Подключить webhook клиента и передать data только после согласования. */ }
  // При переносе заменить XXXX на ID счётчика: ym(XXXX,'reachGoal','quiz_submit').
  function reachGoal(goal) { if (typeof ym === 'function') ym('XXXX', 'reachGoal', goal); }

  const toast = (message) => {
    const node = $('.toast'); if (!node) return;
    node.textContent = message; node.hidden = false;
    window.clearTimeout(toast.timer); toast.timer = window.setTimeout(() => { node.hidden = true; }, 5000);
  };

  // Responsive menu.
  const menuButton = $('.menu-toggle'), menu = $('.nav-links');
  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open)); menu.classList.toggle('open', open);
  });

  // Sample request modal.
  const modal = $('#sample-modal'); let modalTrigger = null;
  $$('[data-open-modal]').forEach(button => button.addEventListener('click', () => {
    modalTrigger = button; modal.hidden = false; document.body.style.overflow = 'hidden';
    $('[name="name"]', modal)?.focus();
  }));
  const closeModal = () => { if (!modal) return; modal.hidden = true; document.body.style.overflow = ''; modalTrigger?.focus(); };
  $('[data-close-modal]')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => {
    if (!modal || modal.hidden) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'Tab') { // keep keyboard focus inside the open dialog
      const items = $$('button, input', modal), first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  // Local-only forms with user-visible validation.
  $$('[data-lead-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault(); let valid = true;
    $$('input[required]', form).forEach(input => {
      const error = input.closest('.field')?.querySelector('.field-error');
      let message = '';
      if (input.type === 'checkbox' && !input.checked) message = 'Подтвердите согласие.';
      else if (!input.checkValidity()) message = input.validity.valueMissing ? 'Заполните это поле.' : `Укажите не менее ${input.minLength} символов.`;
      if (error) error.textContent = message;
      if (input.type === 'checkbox') { const consentError = $('[data-form-consent-error]', form); if (consentError) consentError.textContent = message; }
      if (message) valid = false;
    });
    if (!valid) { form.querySelector(':invalid')?.focus(); return; }
    const data = Object.fromEntries(new FormData(form).entries()); data.kind = form.dataset.kind;
    sendLead(data); reachGoal('sample_request'); closeModal(); form.reset(); toast('Спасибо! Заявка принята. В демо-версии данные никуда не отправляются.');
  }));

  // Home gallery: clearly marked styling examples, never represented as client work.
  const gallery = $('#work-gallery');
  if (gallery) {
    const examples = [
      ['hoodie', 'none', 'Худи · терракота', 'Вышивка на груди'],
      ['sweatshirt', 'grayscale(1) brightness(.42)', 'Свитшот · графит', 'Шелкография в один цвет'],
      ['zip-hoodie', 'hue-rotate(55deg) saturate(.4) brightness(.75)', 'Зип-худи · олива', 'Жаккардовая бирка'],
      ['joggers', 'grayscale(1) brightness(.42)', 'Джоггеры · графит', 'Комплект к свитшоту'],
      ['hoodie', 'grayscale(1) brightness(1.45)', 'Худи · светло-серый', 'Вышивка тон-в-тон'],
      ['sweatshirt', 'hue-rotate(190deg) saturate(.45) brightness(.6)', 'Свитшот · тёмно-синий', 'DTF-принт на спине']
    ];
    gallery.innerHTML = examples.map(([file, filter, title, note]) => `<article class="gallery-card"><div class="gallery-photo"><img src="assets/${file}.svg" alt="${title}, иллюстрация" style="filter:${filter}"></div><div class="photo-label">Пример · не реальный заказ</div><h3>${title}</h3><p>${note}</p></article>`).join('');
  }

  const catalog = $('#catalog-list');
  if (catalog && pricing) {
    catalog.innerHTML = Object.entries(pricing.models).map(([id, model], index) => `
      <article class="product" id="${id}">
        <div class="product-visual" data-angle="front"><img src="${model.image}" alt="${model.name} — нейтральная SVG-иллюстрация, вид спереди"><span class="angle-label">Вид: спереди · иллюстрация</span><div class="angle-switch" role="group" aria-label="Ракурс изделия"><button type="button" data-angle="front" aria-pressed="true">Спереди</button><button type="button" data-angle="side" aria-pressed="false">Сбоку</button><button type="button" data-angle="back" aria-pressed="false">Сзади</button></div></div>
        <div class="product-info"><div class="product-title"><h2>${model.name}</h2><span class="product-id">Модель ${String(index + 1).padStart(2, '0')}</span></div><div class="product-specs"><div class="spec"><b>Состав</b><span>${model.composition}</span></div><div class="spec"><b>Плотность</b><span>${model.density}</span></div></div><details class="size-details"><summary>Размерная сетка XS–XXL</summary><div style="overflow-x:auto"><table class="size-table"><thead><tr><th>Размер</th><th>XS</th><th>S</th><th>M</th><th>L</th><th>XL</th><th>XXL</th></tr></thead><tbody><tr><th>Российский</th><td>42–44</td><td>46</td><td>48</td><td>50</td><td>52</td><td>54</td></tr><tr><th>Обхват груди, см</th><td>84–88</td><td>92</td><td>96</td><td>100</td><td>104</td><td>108</td></tr><tr><th>Мерки изделия</th><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr></tbody></table></div><span class="smallprint">Мерки изделия по лекалу пришлём вместе с расчётом.</span></details><div class="product-bottom"><!-- цена-заглушка, уточнить у клиента --><div class="price">от ${money(model.base)}<small>при тираже 150 шт. · цена-заглушка</small></div><a class="button" href="calculator.html?model=${encodeURIComponent(id)}">Запросить расчёт <span aria-hidden="true">↗</span></a></div></div>
      </article>`).join('');
    $$('.product-visual', catalog).forEach(visual => $$('.angle-switch button', visual).forEach(button => button.addEventListener('click', () => {
      const angle = button.dataset.angle; visual.dataset.angle = angle;
      $$('.angle-switch button', visual).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      $('.angle-label', visual).textContent = `Вид: ${{ front: 'спереди', side: 'сбоку', back: 'сзади' }[angle]} · иллюстрация`;
    })));
  }

  // Multi-step calculator.
  const quiz = $('#quote-quiz');
  if (quiz && pricing) {
    const steps = $$('.quiz-step', quiz), progress = $('#progress-fill'), track = $('.progress-track');
    const modelOptions = $('#model-options'); let current = 1, finished = false;
    modelOptions.innerHTML = Object.entries(pricing.models).map(([id, model]) => `<label class="option-card"><input type="radio" name="model" value="${id}" required><span><strong>${model.name}</strong><small>от ${money(model.base)} за изделие</small></span></label>`).join('');
    const queryModel = new URLSearchParams(location.search).get('model');
    if (queryModel && pricing.models[queryModel]) { $(`[name="model"][value="${queryModel}"]`, quiz).checked = true; current = 2; }
    $$('[name="print"]', quiz).forEach(input => { input.nextElementSibling.querySelector('small').textContent = `+${money(pricing.printingPerPiece[input.value])} за изделие`; });
    $('[name="deadline"][value="rush"]', quiz).nextElementSibling.querySelector('small').textContent = `+${money(pricing.rushSurchargePerPiece)} за изделие, срок подтвердим`;
    const chosenModel = () => $(`[name="model"]:checked`, quiz)?.value || '';
    const chosenQuantity = () => Number($(`[name="quantity"]:checked`, quiz)?.value || 0);
    const selectedPrints = () => $$('[name="print"]:checked', quiz).map(el => el.value);
    const unitPrice = () => {
      const model = pricing.models[chosenModel()], quantity = chosenQuantity(); if (!model || !quantity) return 0;
      const coefficient = pricing.quantityCoefficients[quantity] || pricing.quantityCoefficients[300];
      const printCost = selectedPrints().reduce((sum, key) => sum + (pricing.printingPerPiece[key] || 0), 0);
      const rush = $('[name="deadline"]:checked', quiz)?.value === 'rush' ? pricing.rushSurchargePerPiece : 0;
      return Math.round(model.base * coefficient + printCost + rush);
    };
    const updateSummary = () => {
      const modelId = chosenModel(), qty = chosenQuantity(), prints = selectedPrints(), deadline = $('[name="deadline"]:checked', quiz)?.value || 'standard';
      $('#summary-model').textContent = modelId ? pricing.models[modelId].name : '—';
      $('#summary-quantity').textContent = qty ? (qty === 300 ? '300+ шт.' : `${qty} шт.`) : '—';
      $('#summary-print').textContent = prints.length ? prints.map(key => pricing.prints[key]).join(', ') : 'Без нанесения';
      $('#summary-deadline').textContent = pricing.deadlines[deadline].split(' · ')[0];
      $('#summary-unit').textContent = unitPrice() ? `${money(unitPrice())}*` : '—';
    };
    const validCurrent = () => {
      const section = steps[current - 1]; let valid = true;
      if (current === 1 && !chosenModel()) valid = false;
      if (current === 2 && !chosenQuantity()) valid = false;
      if (current === 5) {
        $$('input[required]', section).forEach(input => {
          const error = input.closest('.field')?.querySelector('.field-error');
          if (input.type === 'checkbox') {
            const consentError = $('[data-consent-error]', section); const message = input.checked ? '' : 'Для продолжения подтвердите согласие.';
            consentError.textContent = message; if (message) valid = false;
          } else {
            const message = input.checkValidity() ? '' : (input.validity.valueMissing ? 'Заполните поле.' : input.validity.patternMismatch ? 'Укажите номер телефона, например +7 900 000-00-00.' : `Укажите не менее ${input.minLength} символов.`);
            if (error) error.textContent = message; if (message) valid = false;
          }
        });
        if (!valid) section.querySelector(':invalid')?.focus();
      }
      if (!valid && current < 5) toast(current === 1 ? 'Выберите модель, чтобы продолжить.' : 'Выберите тираж, чтобы продолжить.');
      return valid;
    };
    const showStep = () => {
      steps.forEach((step, index) => { step.hidden = index + 1 !== current; });
      const percent = Math.round(current / steps.length * 100);
      $('#step-caption').textContent = `Шаг ${current} из ${steps.length}`; $('#step-percent').textContent = `${percent}%`;
      progress.style.width = `${percent}%`; track.setAttribute('aria-valuenow', String(percent));
      $('#quiz-back').disabled = current === 1; $('#quiz-next').textContent = current === 5 ? (finished ? 'Расчёт готов' : 'Получить расчёт') : 'Продолжить →';
      $('#quiz-next').disabled = finished; updateSummary();
    };
    const goTo = step => { current = step; showStep(); const heading = $('h2', steps[current - 1]); heading.tabIndex = -1; heading.focus({ preventScroll: true }); };
    // Any edit after the result invalidates it, so the user can recalculate.
    quiz.addEventListener('change', () => { if (finished) { finished = false; $('#quiz-result').hidden = true; showStep(); } updateSummary(); });
    $('#quiz-back').addEventListener('click', () => { if (current > 1) goTo(current - 1); });
    $('#quiz-next').addEventListener('click', () => {
      if (finished || !validCurrent()) return;
      if (current < 5) { goTo(current + 1); return; }
      const unit = unitPrice(), qty = chosenQuantity(), subtotal = unit * qty;
      const deadlineKey = $('[name="deadline"]:checked', quiz)?.value || 'standard';
      const data = Object.fromEntries(new FormData(quiz).entries()); data.print = selectedPrints(); data.modelName = pricing.models[chosenModel()].name;
      sendLead({ ...data, estimatedUnit: unit, estimatedTotal: subtotal }); reachGoal('quiz_submit'); finished = true;
      const result = $('#quiz-result'); result.hidden = false;
      result.innerHTML = `<div class="result-thanks">Спасибо! Менеджер пришлёт PDF-прайс</div><p>Ориентировочная цена по вашим параметрам:</p><div class="result-price">${money(unit)} <span style="font-size:.9rem;font-weight:500">/ шт.</span></div><div class="result-row"><span>Сумма тиража (${qty === 300 ? '300+' : qty} шт.)</span><b>${money(subtotal)}*</b></div><div class="result-row"><span>Срок</span><b>${pricing.deadlines[deadlineKey]}</b></div><p class="smallprint">* ${qty === 300 ? 'Сумма посчитана для 300 изделий, для большего тиража цена за штуку сохранится или снизится.' : `Сумма посчитана для ${qty} изделий.`} Итоговую стоимость и срок подтвердим после проверки макета.</p>`;
      result.scrollIntoView({ block: 'nearest' });
      showStep();
    });
    showStep();
  }
})();
