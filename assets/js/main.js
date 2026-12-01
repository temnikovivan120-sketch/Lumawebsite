/* ==========================================================
   LUMA — interactions: i18n, catalog, filters, modal, fx
   ========================================================== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- data ---------------- */
  const GAMES = {
    cs2:      { short: 'CS2', name: 'Counter-Strike 2',   c1: '#F59E0B', c2: '#7B9AFF' },
    rust:     { short: 'RS',  name: 'Rust',               c1: '#E0552F', c2: '#8B5CF6' },
    valorant: { short: 'VAL', name: 'Valorant',           c1: '#FF4655', c2: '#7B9AFF' },
    eft:      { short: 'EFT', name: 'Escape from Tarkov', c1: '#CDB57E', c2: '#5B7CFF' },
    apex:     { short: 'APX', name: 'Apex Legends',       c1: '#E2393A', c2: '#A66BFF' },
    fortnite: { short: 'FN',  name: 'Fortnite',           c1: '#3BB4FF', c2: '#A66BFF' },
    robrun:   { short: 'RR',  name: 'Rob Run',            c1: '#3DDC97', c2: '#7B9AFF' },
    dayz:     { short: 'DZ',  name: 'DayZ',               c1: '#A3B86C', c2: '#6E56FF' },
    pubg:     { short: 'PB',  name: 'PUBG',               c1: '#F2A900', c2: '#8B5CF6' },
  };

  const PRODUCTS = [
    { id: 1,  game: 'cs2',      name: 'LUMA Vision',      status: 'safe',     rating: 4.9, reviews: 412, price: 149, tags: ['ESP', 'Aim Assist', 'Radar', 'Misc'], hot: 'HIT', ver: '2.4.1', upd: 3,
      desc: { ru: 'Флагманский продукт для CS2: чистый ESP, плавный aim assist и радар. Сбалансирован для соревновательной игры.', en: 'Flagship CS2 product: clean ESP, smooth aim assist and radar. Tuned for competitive play.' } },
    { id: 2,  game: 'cs2',      name: 'LUMA Legit',       status: 'safe',     rating: 4.8, reviews: 268, price: 199, tags: ['Legit Aim', 'Triggerbot', 'ESP'], ver: '2.4.1', upd: 3,
      desc: { ru: 'Максимально естественная игра: мягкие настройки и имитация человеческих движений.', en: 'The most natural feel: soft settings and human-like movement.' } },
    { id: 3,  game: 'rust',     name: 'LUMA Rust',        status: 'safe',     rating: 4.9, reviews: 301, price: 249, tags: ['ESP', 'Loot ESP', 'Aim', 'Radar'], hot: 'TOP', ver: '1.9.3', upd: 12,
      desc: { ru: 'Видишь игроков, ресурсы и лут на всей карте. Полный контроль над вайпом.', en: 'See players, resources and loot across the map. Full control of every wipe.' } },
    { id: 4,  game: 'valorant', name: 'LUMA Valorant',    status: 'updating', rating: 4.7, reviews: 189, price: 299, tags: ['ESP', 'Triggerbot', 'Radar'], ver: '1.2.0', upd: 47,
      desc: { ru: 'Точная информация о противниках и аккуратный триггербот. Сейчас адаптируем под свежий патч.', en: 'Precise enemy info and a careful triggerbot. Currently adapting to the latest patch.' } },
    { id: 5,  game: 'eft',      name: 'LUMA Tarkov',      status: 'safe',     rating: 4.9, reviews: 356, price: 349, tags: ['ESP', 'Loot', 'Quest Items', 'Radar'], hot: 'HIT', ver: '3.1.4', upd: 8,
      desc: { ru: 'Полная картина рейда: игроки, боты, лут и квестовые предметы. Выходи с рейда с полным рюкзаком.', en: 'The full raid picture: players, AI, loot and quest items. Extract with a full backpack.' } },
    { id: 6,  game: 'eft',      name: 'Tarkov ESP Lite',  status: 'safe',     rating: 4.8, reviews: 140, price: 189, tags: ['ESP', 'Loot'], ver: '3.1.4', upd: 8,
      desc: { ru: 'Только визуал — самый тихий вариант для Tarkov без вмешательства в стрельбу.', en: 'Visuals only — the quietest Tarkov option with zero input interference.' } },
    { id: 7,  game: 'apex',     name: 'LUMA Apex',        status: 'updating', rating: 4.7, reviews: 175, price: 199, tags: ['ESP', 'Aim', 'Item ESP'], ver: '2.0.7', upd: 64,
      desc: { ru: 'Подсветка врагов, лут и трекинг сквозь укрытия. Обновляем под новый сезон.', en: 'Enemy highlights, loot and tracking through cover. Updating for the new season.' } },
    { id: 8,  game: 'fortnite', name: 'LUMA Fortnite',    status: 'safe',     rating: 4.8, reviews: 233, price: 179, tags: ['ESP', 'Aim', 'Loot'], ver: '4.3.2', upd: 21,
      desc: { ru: 'Мгновенное обнаружение врагов и гибкий аим под любое оружие.', en: 'Instant enemy detection and flexible aim for any weapon.' } },
    { id: 9,  game: 'robrun',   name: 'LUMA Rob Run',     status: 'safe',     rating: 4.9, reviews: 98,  price: 149, tags: ['ESP', 'Speed', 'Misc'], hot: 'NEW', ver: '1.0.6', upd: 5,
      desc: { ru: 'Новинка каталога: ESP и полезные функции для Rob Run. Лицензия от 1 дня.', en: 'New in the catalog: ESP and handy features for Rob Run. Licenses from 1 day.' } },
    { id: 10, game: 'dayz',     name: 'LUMA DayZ',        status: 'safe',     rating: 4.8, reviews: 122, price: 199, tags: ['ESP', 'Loot', 'Radar'], ver: '2.2.0', upd: 33,
      desc: { ru: 'Игроки, зомби, машины и лут на радаре. Выживай с преимуществом.', en: 'Players, zombies, vehicles and loot on radar. Survive with an edge.' } },
    { id: 11, game: 'pubg',     name: 'LUMA PUBG',        status: 'safe',     rating: 4.7, reviews: 164, price: 229, tags: ['ESP', 'Aim', 'Vehicle ESP'], ver: '3.0.1', upd: 18,
      desc: { ru: 'Контроль всего круга: враги, транспорт и лут с дистанцией.', en: 'Control the whole circle: enemies, vehicles and loot with distance.' } },
    { id: 12, game: 'rust',     name: 'Rust Radar',       status: 'safe',     rating: 4.6, reviews: 77,  price: 159, tags: ['Radar', 'Loot ESP'], ver: '1.9.3', upd: 12,
      desc: { ru: 'Лёгкий радар для Rust — минимум нагрузки, максимум информации.', en: 'A lightweight Rust radar — minimal load, maximum information.' } },
  ];

  const REVIEWS = [
    { nick: 'kirill_fps', h: 210, date: '28.11.2026', pid: 1, ru: 'Беру уже третий месяц. После каждого апдейта игры обновление прилетает буквально за полчаса, а лаунчер — это просто кнопка «Запустить». Кайф.', en: 'Third month with LUMA. After every game update the fix lands within half an hour, and the launcher is literally one “Launch” button.' },
    { nick: 'nightowl', h: 260, date: '26.11.2026', pid: 5, ru: 'Лут-ESP очень аккуратный, ничего не лагает. Поддержка в Telegram ответила за пару минут и помогла с настройкой.', en: 'Loot ESP is super clean, zero lag. Telegram support replied in a couple of minutes and helped me set things up.' },
    { nick: 'Ar1ka', h: 300, date: '24.11.2026', pid: 3, ru: 'Перешла с другого провайдера — небо и земля. Чистый интерфейс, честный статус на сайте, ключ пришёл моментально.', en: 'Switched from another provider — night and day. Clean UI, honest status page, key arrived instantly.' },
    { nick: 'd3mon', h: 180, date: '21.11.2026', pid: 9, ru: 'Взял на день попробовать за 149 ₽, в итоге продлил на месяц. Всё работает стабильно, без вылетов.', en: 'Grabbed a 1-day key for 149 ₽ to try it, ended up extending for a month. Rock-solid, no crashes.' },
    { nick: 'maks.v', h: 230, date: '18.11.2026', pid: 8, ru: 'Красивый и понятный софт без перегруза. Оплатил через СБП — всё заняло меньше минуты.', en: 'Beautiful, clear software with no clutter. Paid via SBP — the whole thing took under a minute.' },
    { nick: 'Sora', h: 280, date: '15.11.2026', pid: 7, ru: 'Когда продукт ушёл на обновление, подписку заморозили автоматически. Приятно, что про клиентов реально думают.', en: 'When the product went into update, my subscription was frozen automatically. Nice to see they actually care.' },
  ];

  const FAQ = [
    { q: { ru: 'Как быстро я получу ключ?', en: 'How fast do I get my key?' }, a: { ru: 'Сразу после оплаты — ключ появится в личном кабинете и придёт на почту. Обычно это занимает меньше минуты.', en: 'Right after payment — the key appears in your dashboard and is sent by email. Usually under a minute.' } },
    { q: { ru: 'Какие способы оплаты доступны?', en: 'Which payment methods are available?' }, a: { ru: 'Карты РФ, СБП, а также криптовалюта — USDT (TRC-20) и другие монеты.', en: 'Russian bank cards, SBP and crypto — USDT (TRC-20) and other coins.' } },
    { q: { ru: 'Что значит статус «На обновлении»?', en: 'What does the “Updating” status mean?' }, a: { ru: 'После крупного патча игры мы проверяем и адаптируем продукт. На это время подписка замораживается — вы не теряете оплаченные дни.', en: 'After a major game patch we verify and adapt the product. Your subscription is frozen meanwhile — you never lose paid days.' } },
    { q: { ru: 'Нужна ли сложная настройка?', en: 'Is any complex setup required?' }, a: { ru: 'Нет. Скачайте лаунчер LUMA, активируйте ключ и нажмите «Запустить». Конфиги сохраняются в облаке.', en: 'No. Download the LUMA launcher, activate your key and press “Launch”. Configs are saved in the cloud.' } },
    { q: { ru: 'Можно ли попробовать перед покупкой?', en: 'Can I try before committing?' }, a: { ru: 'Да — для большинства игр доступна лицензия на 1 день от 149 ₽.', en: 'Yes — most games offer a 1-day license starting at 149 ₽.' } },
    { q: { ru: 'Как связаться с поддержкой?', en: 'How do I contact support?' }, a: { ru: 'Telegram и Discord 24/7. Среднее время ответа — около 3 минут.', en: 'Telegram and Discord 24/7. Average response time is about 3 minutes.' } },
  ];

  const PLANS = [
    { ru: '1 день', en: '1 day', m: 1 },
    { ru: '7 дней', en: '7 days', m: 4.2 },
    { ru: '30 дней', en: '30 days', m: 12 },
    { ru: '90 дней', en: '90 days', m: 30 },
  ];

  /* ---------------- i18n ---------------- */
  const EN = {
    'nav.home': 'Home', 'nav.catalog': 'Games', 'nav.status': 'Status', 'nav.faq': 'FAQ', 'nav.reviews': 'Reviews', 'nav.support': 'Support',
    'btn.login': 'Log in', 'btn.register': 'Sign up',
    'hero.badge': 'All products are running smoothly',
    'hero.title': 'LUMA — <span class="grad">a new level</span> of in-game control',
    'hero.sub': 'Private software with an in-house protection architecture, updates for every patch and one-click launch through the minimal LUMA launcher.',
    'hero.cta1': 'Browse catalog', 'hero.cta2': 'Product status', 'hero.trust': '15,000+ players already with LUMA',
    'chip.safe': 'Undetected', 'chip.updated': 'Updated 3 min ago',
    'launcher.ready': 'Ready to launch', 'launcher.launch': 'Launch', 'launcher.sub': 'Subscription: 29 days',
    'm1': '90-day uptime', 'm2': 'Updates for every patch', 'm3': 'Active users', 'm4v': '< 60 sec', 'm4': 'Instant key delivery',
    'cat.eyebrow': 'Catalog', 'cat.title': 'Popular games & <span class="grad">products</span>', 'cat.sub': 'Pick a game — every product status updates in real time.',
    'cat.search': 'Search products', 'cat.empty': 'Nothing found — try another query.',
    'feat.eyebrow': 'Why LUMA', 'feat.title': 'Five reasons <span class="grad">to stay</span>', 'feat.sub': 'What you feel from the very first launch — no empty promises.',
    'f1.t': 'Stealth & protection', 'f1.d': 'In-house architecture, obfuscation and a unique build for every user. Security comes first.',
    'f2.t': 'Instant updates', 'f2.d': 'Adapted to every patch — auto-updates with zero effort.', 'f2.v1': 'game patch · 3 min', 'f2.v2': 'optimization · 2 days', 'f2.v3': 'new features · 5 days',
    'f3.t': 'Minimal launcher', 'f3.d': 'One-click launch, no complicated setup.',
    'f4.t': '24/7 support', 'f4.d': 'Fast help in Telegram and Discord — real people, not bots.', 'f4.m1': 'Hi! It won’t start after the patch', 'f4.m2': 'Already updated — restart the launcher ✦',
    'f5.t': 'Transparent status', 'f5.d': 'Real-time health monitoring for every product.',
    'st.eyebrow': 'Monitoring', 'st.title': 'Product <span class="grad">status</span>', 'st.sub': 'Data refreshes automatically. While a product is updating, subscriptions are frozen.',
    'status.safe': 'Undetected', 'status.updating': 'Updating',
    'how.eyebrow': '3 simple steps', 'how.title': 'How it <span class="grad">works</span>',
    's1.t': 'Choose a product', 's1.d': 'Find your game in the catalog and pick a license — from 1 day.',
    's2.t': 'Pay & get your key', 's2.d': 'Cards, SBP or USDT. The key arrives instantly in your dashboard.',
    's3.t': 'Run the LUMA launcher', 's3.d': 'Activate the key and press “Launch” — LUMA handles the rest.',
    'rev.eyebrow': 'Reviews', 'rev.title': 'Trusted by <span class="grad">players</span>', 'rev.sub': 'Real reviews from verified buyers.', 'rev.count': '2,840 reviews',
    'faq.title': 'Frequently asked <span class="grad">questions</span>', 'faq.sub': 'Didn’t find an answer? Message us — we reply in about 3 minutes.',
    'sup.title': 'Need help? We’re here 24/7', 'sup.sub': 'Telegram and Discord — live support, answers and update news.',
    'foot.slogan': 'The light only you can see. Premium gaming software crafted with care for every detail.',
    'foot.catalog': 'Catalog', 'foot.info': 'Information', 'foot.offer': 'Terms of service', 'foot.privacy': 'Privacy policy', 'foot.guarantee': 'Guarantees', 'foot.social': 'Social',
    'foot.pay': 'Payment methods:', 'foot.cards': 'RU cards', 'foot.rights': 'All rights reserved.',
    'm.features': 'Features', 'm.plans': 'License term', 'm.total': 'Total', 'm.buy': 'Buy now',
  };
  const UI = {
    ru: { all: 'Все игры', from: 'от', more: 'Подробнее', safe: 'Безопасен', updating: 'На обновлении', reviews: 'отзывов', min: 'мин назад',
          th: ['Продукт', 'Статус', 'Версия', 'Обновлён', '30 дней'], extra: ['Stream-proof', 'Облачные конфиги'] },
    en: { all: 'All games', from: 'from', more: 'Details', safe: 'Undetected', updating: 'Updating', reviews: 'reviews', min: 'min ago',
          th: ['Product', 'Status', 'Version', 'Updated', '30 days'], extra: ['Stream-proof', 'Cloud configs'] },
  };

  let lang = localStorage.getItem('luma-lang') || 'ru';
  let activeGame = 'all';
  let query = '';

  const i18nEls = $$('[data-i18n]');
  const i18nHtml = $$('[data-i18n-html]');
  const i18nPh = $$('[data-i18n-ph]');
  i18nEls.forEach(el => (el.dataset.ru = el.textContent));
  i18nHtml.forEach(el => (el.dataset.ru = el.innerHTML));
  i18nPh.forEach(el => (el.dataset.ru = el.placeholder));

  function applyLang(l) {
    lang = l;
    localStorage.setItem('luma-lang', l);
    document.documentElement.lang = l;
    i18nEls.forEach(el => { const k = el.dataset.i18n; el.textContent = l === 'en' && EN[k] ? EN[k] : el.dataset.ru; });
    i18nHtml.forEach(el => { const k = el.dataset.i18nHtml; el.innerHTML = l === 'en' && EN[k] ? EN[k] : el.dataset.ru; });
    i18nPh.forEach(el => { const k = el.dataset.i18nPh; el.placeholder = l === 'en' && EN[k] ? EN[k] : el.dataset.ru; });
    $$('.lang__btn').forEach(b => b.classList.toggle('is-active', b.dataset.lang === l));
    $('.lang').dataset.active = l;
    renderFilters(); renderGrid(); renderStatus(); renderReviews(); renderFaq();
    if (current) openModal(current.id, true);
  }
  $$('.lang__btn').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------------- helpers ---------------- */
  const fmt = n => n.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US').replace(/,/g, lang === 'ru' ? ' ' : ',') + ' ₽';
  const planPrice = (p, m) => (m === 1 ? p : Math.ceil((p * m) / 10) * 10 - 1);
  const stars = n => `<span class="stars">${'<svg><use href="#i-star"/></svg>'.repeat(5)}</span>`;
  const gameVars = g => { const G = GAMES[g]; return `--c1:${G.c1}66;--c2:${G.c2}55;--c1s:${G.c1};--c2s:${G.c2}`; };
  const badge = s => `<span class="badge badge--${s}"><span class="dot dot--${s === 'safe' ? 'green' : 'yellow'}"></span>${UI[lang][s]}</span>`;
  const coverHTML = p => {
    const G = GAMES[p.game];
    return `<span class="cover__mark">${G.short}</span>
      <svg class="cover__bfly" viewBox="0 0 264 200"><use href="#bfly"/></svg>
      <span class="cover__game"><i>${G.short}</i>${G.name}</span>`;
  };

  /* ---------------- filters ---------------- */
  const filtersEl = $('#filters');
  function renderFilters() {
    const counts = PRODUCTS.reduce((a, p) => ((a[p.game] = (a[p.game] || 0) + 1), a), {});
    const items = [['all', { short: '✦', name: UI[lang].all, c1: '#FFFFFF', c2: '#8B5CF6' }], ...Object.entries(GAMES)];
    filtersEl.innerHTML = items.map(([k, G]) => `
      <button class="filter${k === activeGame ? ' is-active' : ''}" data-game="${k}" role="tab" style="--c1:${G.c1};--c2:${G.c2}">
        <span class="filter__ic"${k === 'all' ? ' style="color:#0A0B12;font-size:14px"' : ''}>${G.short}</span>${G.name}
        <span class="filter__count">${k === 'all' ? PRODUCTS.length : counts[k] || 0}</span>
      </button>`).join('');
  }
  filtersEl.addEventListener('click', e => {
    const b = e.target.closest('.filter'); if (!b) return;
    activeGame = b.dataset.game;
    $$('.filter', filtersEl).forEach(x => x.classList.toggle('is-active', x === b));
    b.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    renderGrid();
  });
  $('#search').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); renderGrid(); });

  /* ---------------- grid ---------------- */
  const gridEl = $('#grid');
  function renderGrid() {
    const list = PRODUCTS.filter(p =>
      (activeGame === 'all' || p.game === activeGame) &&
      (!query || (p.name + ' ' + GAMES[p.game].name + ' ' + p.tags.join(' ')).toLowerCase().includes(query)));
    $('#empty').hidden = list.length > 0;
    gridEl.innerHTML = list.map((p, i) => `
      <article class="card" data-id="${p.id}" style="${gameVars(p.game)};animation-delay:${i * 45}ms" tabindex="0">
        <div class="cover">${coverHTML(p)}</div>
        ${badge(p.status)}
        ${p.hot ? `<span class="card__hot">${p.hot}</span>` : ''}
        <div class="card__body">
          <h3 class="card__title">${p.name}</h3>
          <div class="card__rating">${stars(p.rating)}<b>${p.rating}</b>· ${p.reviews} ${UI[lang].reviews}</div>
          <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="card__foot">
            <div class="price"><small>${UI[lang].from}</small><b>${fmt(p.price)}</b></div>
            <button class="btn btn--primary">${UI[lang].more}</button>
          </div>
        </div>
      </article>`).join('');
  }
  gridEl.addEventListener('click', e => { const c = e.target.closest('.card'); if (c) openModal(+c.dataset.id); });
  gridEl.addEventListener('keydown', e => { if (e.key === 'Enter') { const c = e.target.closest('.card'); if (c) openModal(+c.dataset.id); } });
  gridEl.addEventListener('mousemove', e => {
    const c = e.target.closest('.card'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', `${e.clientX - r.left}px`);
    c.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  /* ---------------- modal ---------------- */
  const modal = $('#modal');
  let current = null, plan = 0;
  function openModal(id, keepPlan) {
    const p = PRODUCTS.find(x => x.id === id); if (!p) return;
    if (!keepPlan) plan = 0;
    current = p;
    const cover = $('#mCover');
    cover.setAttribute('style', gameVars(p.game));
    cover.innerHTML = coverHTML(p);
    $('#mStatus').outerHTML = `<span id="mStatus">${badge(p.status)}</span>`;
    $('#mGame').textContent = GAMES[p.game].name;
    $('#mTitle').textContent = p.name;
    $('#mRating').innerHTML = `${stars(p.rating)}<b style="color:var(--text)">${p.rating}</b>· ${p.reviews} ${UI[lang].reviews}`;
    $('#mDesc').textContent = p.desc[lang];
    $('#mFeatures').innerHTML = [...p.tags, ...UI[lang].extra].map(t => `<li><svg class="ic"><use href="#i-check"/></svg>${t}</li>`).join('');
    $('#mPlans').innerHTML = PLANS.map((pl, i) => `<button class="plan${i === plan ? ' is-active' : ''}" data-i="${i}"><b>${pl[lang]}</b><small>${fmt(planPrice(p.price, pl.m))}</small></button>`).join('');
    $('#mPrice').textContent = fmt(planPrice(p.price, PLANS[plan].m));
    if (!modal.classList.contains('is-open')) {
      modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      setTimeout(() => $('.modal__close').focus(), 50);
    }
  }
  function closeModal() {
    modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open'); current = null;
  }
  modal.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) return closeModal();
    const pl = e.target.closest('.plan');
    if (pl && current) {
      plan = +pl.dataset.i;
      $$('.plan', modal).forEach(x => x.classList.toggle('is-active', x === pl));
      $('#mPrice').textContent = fmt(planPrice(current.price, PLANS[plan].m));
    }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

  /* ---------------- status table ---------------- */
  function renderStatus() {
    const t = UI[lang];
    const head = `<div class="st-row st-head">${t.th.map(h => `<span>${h}</span>`).join('')}</div>`;
    const rows = PRODUCTS.map(p => {
      const G = GAMES[p.game];
      const bars = Array.from({ length: 30 }, (_, i) => `<i${(p.status === 'updating' && i > 27) || (i === (p.id * 7) % 30 && p.id % 3 === 0) ? ' class="w"' : ''}></i>`).join('');
      return `<div class="st-row" style="--c1s:${G.c1};--c2s:${G.c2}">
        <span class="st-name"><i>${G.short}</i><span>${p.name}<br><small class="muted">${G.name}</small></span></span>
        <span>${badge(p.status)}</span>
        <span class="st-ver">v${p.ver}</span>
        <span class="st-ver">${p.upd} ${t.min}</span>
        <span class="st-bar">${bars}</span>
      </div>`;
    }).join('');
    $('#statusTable').innerHTML = head + rows;
  }

  /* ---------------- reviews ---------------- */
  function renderReviews() {
    $('#reviewsList').innerHTML = REVIEWS.map(r => {
      const p = PRODUCTS.find(x => x.id === r.pid);
      return `<article class="review glass reveal is-in">
        <div class="review__head">
          <div class="review__ava" style="--h:${r.h}">${r.nick[0].toUpperCase()}</div>
          <div><b>${r.nick}</b><small>${r.date}</small></div>
          ${stars(5)}
        </div>
        <p>${r[lang]}</p>
        <span class="review__product"><svg class="ic"><use href="#i-check"/></svg>${p.name} · ${GAMES[p.game].short} · 5/5</span>
      </article>`;
    }).join('');
  }

  /* ---------------- faq ---------------- */
  let openFaq = 0;
  function renderFaq() {
    $('#faqList').innerHTML = FAQ.map((f, i) => `
      <div class="faq__item${i === openFaq ? ' is-open' : ''}">
        <button class="faq__q" data-i="${i}" aria-expanded="${i === openFaq}">${f.q[lang]}<i></i></button>
        <div class="faq__a"><div><p>${f.a[lang]}</p></div></div>
      </div>`).join('');
  }
  $('#faqList').addEventListener('click', e => {
    const q = e.target.closest('.faq__q'); if (!q) return;
    const i = +q.dataset.i;
    openFaq = openFaq === i ? -1 : i;
    $$('.faq__item').forEach((it, j) => { it.classList.toggle('is-open', j === openFaq); $('.faq__q', it).setAttribute('aria-expanded', j === openFaq); });
  });

  /* ---------------- uptime bars ---------------- */
  const ub = $('#uptimeBars');
  if (ub) ub.innerHTML = Array.from({ length: 40 }, (_, i) => {
    const h = 62 + Math.round(Math.abs(Math.sin(i * 1.7)) * 38);
    return `<i class="${i === 13 || i === 29 ? 'warn' : ''}" style="height:${h}%;animation-delay:${i * 18}ms"></i>`;
  }).join('');

  /* ---------------- header / nav ---------------- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => { burger.classList.toggle('is-open'); nav.classList.toggle('is-open'); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { burger.classList.remove('is-open'); nav.classList.remove('is-open'); } });

  const links = $$('.nav__link');
  const sections = ['catalog', 'status', 'reviews', 'faq', 'support'].map(id => document.getElementById(id));
  const spy = () => {
    let active = 'top';
    sections.forEach(s => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) active = s.id; });
    links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + active));
  };
  addEventListener('scroll', spy, { passive: true });

  /* ---------------- reveal + counters ---------------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    $$('[data-count]', en.target).forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));

  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const target = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', dec = String(el.dataset.count).includes('.') ? 1 : 0;
    const t0 = performance.now(), dur = 1600;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      const v = target * e;
      el.textContent = (dec ? v.toFixed(1) : Math.round(v).toLocaleString('ru-RU').replace(/\u00a0/g, ' ')) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------------- hero particles ---------------- */
  const cv = $('#particles');
  if (cv && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = cv.getContext('2d');
    let W, H, dpr, parts = [], visible = true;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = () => {
      const a = Math.random() * Math.PI * 2, r = (0.15 + Math.random() * 0.35) * Math.min(W, H);
      return { x: W / 2 + Math.cos(a) * r, y: H / 2 + Math.sin(a) * r, vx: (Math.random() - .5) * .15, vy: -(.12 + Math.random() * .35),
               s: Math.random() * 1.6 + .4, life: 0, max: 220 + Math.random() * 260, hue: Math.random() < .5 ? '200,225,255' : '190,160,255' };
    };
    resize(); addEventListener('resize', resize);
    parts = Array.from({ length: 70 }, () => { const p = spawn(); p.life = Math.random() * p.max; return p; });
    new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(cv);
    const tick = () => {
      if (visible) {
        ctx.clearRect(0, 0, W, H);
        parts.forEach((p, i) => {
          p.x += p.vx; p.y += p.vy; p.life++;
          const k = p.life / p.max, alpha = Math.sin(Math.PI * k) * .9;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue},${alpha})`; ctx.shadowColor = `rgba(${p.hue},1)`; ctx.shadowBlur = 8; ctx.fill();
          if (p.life >= p.max) parts[i] = spawn();
        });
      }
      requestAnimationFrame(tick);
    };
    tick();
  }

  /* subtle parallax on the stage */
  const stage = $('#stage');
  if (stage && matchMedia('(pointer:fine)').matches) {
    const bf = $('.butterfly', stage), lc = $('.launcher', stage);
    stage.addEventListener('mousemove', e => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      bf.style.transform = `translate(calc(-50% + ${x * 18}px), calc(-50% + ${y * 14}px))`;
      lc.style.translate = `${x * -14}px ${y * -10}px`;
    });
    stage.addEventListener('mouseleave', () => { bf.style.transform = ''; lc.style.translate = ''; });
  }

  $('#year').textContent = new Date().getFullYear();
  applyLang(lang);
})();
