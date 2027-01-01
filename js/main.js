'use strict';

/* ── JS loaded: remove no-js fallback class ── */
document.documentElement.classList.remove('no-js');

/* ════════════════════════════════════════════
   TRANSLATIONS
   English lives in index.html (so crawlers and no-JS visitors get it);
   it is captured from the DOM on load. Only Ukrainian is kept here.
════════════════════════════════════════════ */
const META = {
  en: {
    title: 'Anastasia Lisovyk — Product Engineer, AI & Automation (Ukraine · Remote)',
    desc: 'Anastasia Lisovyk is a product engineer based in Ukraine, working remotely. She takes products from idea to release and builds AI agents and automation with Claude API, OpenAI API, LangChain and n8n. 40+ projects, open to remote EU/US roles.',
  },
  uk: {
    title: 'Анастасія Лісовик — Product Engineer, AI & Automation (Україна · Remote)',
    desc: 'Анастасія Лісовик — product engineer з України, працює віддалено. Веде продукти від ідеї до релізу, будує AI-агентів і автоматизацію на Claude API, OpenAI API, LangChain та n8n. 40+ проєктів, відкрита до remote EU/US.',
  },
};

const uk = {
  nav_port: 'Проєкти', nav_edge: 'Підхід', nav_exp: 'Досвід',
  nav_stack: 'Стек', nav_bio: 'Про мене', nav_contact: 'Контакт',

  hero_title: 'Product Engineer · AI &amp; Automation',
  hero_desc: 'Веду продукт від першої розмови до релізу, яким користуються: ресерч, продуктові рішення, розробка і запуск. AI-агенти й автоматизація — інструменти, до яких звертаюсь найчастіше.',
  hero_cv: 'Завантажити CV', hero_call: 'Поговоримо',


  stat1: 'Реалізованих проєктів', stat2: 'Років у сфері',
  stat3: 'Власні застосунки, випущені соло',
  stat3_hint: 'Ресерч, дизайн, розробка, ASO і реліз — без команди',
  stat4: 'Країн клієнтів', globe_hint_s: 'Натисніть на країну, щоб побачити проєкти',

  port_label: 'Проєкти',
  port_title: 'Продукти, <span class="accent">які я випустила</span>',

  c1_kicker: 'AI-агент · n8n + Claude API',
  c1_title: 'Генератор cover letter з підбором кейсів за NDA-логікою',
  lbl_problem: 'Проблема', lbl_solution: 'Рішення', lbl_result: 'Результат',
  c1_prob: 'Підбір релевантних кейсів і персональний cover letter забирали 15–20 хвилин на кожну вакансію.',
  c1_sol: 'Генератор читає опис вакансії, обирає 2–3 найрелевантніші кейси з Notion-портфоліо на 28 проєктів — з урахуванням NDA-правил кожного — і пише короткий лист, що звучить по-людськи.',
  c1_from: '15–20 хв', c1_to: '10–15 с',
  c1_metric: 'підготовка однієї заявки',
  d1_n1: 'Вакансія', d1_n1s: 'вставлений текст', d1_n2s: 'оцінка й підбір',
  d1_n3s: 'пише лист', d1_n4: 'Лист', d1_n4s: 'веб · Telegram',
  d1_side: 'Notion-портфоліо', d1_sides: '28+ кейсів · NDA-правила',

  c2_kicker: 'Голосовий агент · n8n + Whisper + Claude',
  c2_title: 'PM-асистент: сказала в Telegram — знайшла в Jira',
  c2_prob: 'PM-и вручну переносять інформацію із зустрічей і чатів у таск-трекер — повільно і з помилками.',
  c2_sol: 'Telegram-бот: Groq/Whisper транскрибує, Claude визначає намір — задача, зустріч, нагадування, зміна статусу — і маршрутизує в Jira, Notion або Google Calendar. Щоранку приходить дайджест.',
  c2_metric_num: 'Нуль передруку',
  c2_metric: 'між зустріччю і таск-трекером',
  chat_tag: 'ілюстрація',
  chat_i1: 'намір · нова задача', chat_t1: 'Оновити онбординг-флоу', chat_m1: 'Jira · дедлайн у п\'ятницю',
  chat_q2: 'Синк із дизайном завтра о 10',
  chat_i2: 'намір · зустріч', chat_t2: 'Синк із дизайном', chat_m2: 'Google Calendar · 10:00',

  c3_kicker: 'Повна перебудова · Vanilla JS + Supabase',
  c3_title: 'Zbs.lviv.ua — B2B-каталог для дистриб\'ютора трубопровідної продукції',
  c3_prob: 'Магазин на OpenCart 2018 року з кошиком і акаунтами — для бізнесу, який продає оптом через менеджерів.',
  c3_sol: 'Перебудова з нуля: навігація з чотирьох розділів, каталог із фільтрами, форма заявки замість кошика й адмін-панель, яку клієнт веде сам.',
  c3_metric: 'вага сторінки · оновлення без розробника',

  plat_title: 'Платформи та маркетплейси',
  pl1_desc: 'Uber-подібний маркетплейс сантехнічних послуг. Допоміг клієнту вийти на наступний раунд інвестицій.',
  pl1_f: 'Команда 7 · 3 місяці',
  pl2_desc: 'Фінтех-маркетплейс, що веде цінові переговори за софт і керує поновленнями для клієнтів.',
  pl2_f: 'Команда 5 · 8 тижнів',
  pl3_desc: 'Корпоративний сайт трейдингової компанії (digital assets і FX).',
  pl4_desc: 'Платформа для вчителів від освітньої некомерційної організації.',
  pl5_desc: 'Сайт креативної агенції з портфоліо на CMS.',
  more_sum: 'Ще 20 проєктів',

  edge_label: 'Підхід',
  edge_title: 'Як я будую <span class="accent">продукти</span>',
  edge1_h: 'Спершу продуктове мислення',
  edge1_p: 'Фінансова освіта і B2B pre-sales: читаю бриф як користувачів, виручку, витрати й ризик — і лише потім обираю інструмент.',
  edge2_h: 'Повний цикл під моєю відповідальністю',
  edge2_p: '18 застосунків від аналізу ринку до App Store і Google Play соло: позиціонування, UX, розробка, монетизація, реліз.',
  edge3_h: 'AI там, де він окупається',
  edge3_p: 'Агенти з класифікацією наміру, роутингом інструментів, ретраями й циклами оцінки — щоб витримали реальний ввід, а не демо.',
  proc1_h: 'Discovery', proc1_p: 'Проблема, користувачі, гроші, відкриті припущення.',
  proc2_h: 'Research', proc2_p: 'Конкуренти, реалізовність, можливості AI.',
  proc3_h: 'Пріоритизація', proc3_p: 'MVP = базовий флоу, монетизація, валідація.',
  proc4_h: 'Build', proc4_p: 'Короткі ітерації, постійний контакт.',
  proc5_h: 'Вимірювання', proc5_p: 'Тест до релізу, ітерації після.',

  exp_label: 'Кар\'єра', exp_title: 'Досвід', xp_now: 'зараз',
  tlai_role: 'Independent Product Engineer · AI &amp; Automation',
  tlai_desc: 'Продуктова розробка для бізнес-клієнтів — AI-агенти, пайплайни автоматизації, перебудова продуктів — плюс 18 мобільних застосунків, які дослідила, зібрала й випустила сама.',
  x1_c1: '15–20 хв → 10–15 с на заявку', x1_c2: 'Voice-to-task агент для PM', x1_c3: 'Перші платні користувачі за тижні', x1_c4: '18 застосунків соло',
  tl0_role: 'R&amp;D / Product Engineer',
  tl0_desc: 'Оцінювала early-stage стартап-ідеї у venture studio ще до витрачання бюджету — ресерч, реалізовність, вартість — і будувала прототипи, які їх підтверджували або закривали.',
  x2_c1: 'Технічна валідація', x2_c2: 'PoC і швидкі прототипи', x2_c3: 'Внутрішня автоматизація на OpenAI',
  tl1_role: 'Software Developer',
  tl1_desc: 'Основна платформа для фінського забудовника екологічних будинків: адміністратори, постачальники й клієнти в одному процесі, з тендерною системою, де постачальники подають пропозиції на матеріали та роботи.',
  x3_c1: 'Тендерна система', x3_c2: '3 ролі користувачів', x3_c3: 'Проєктування БД', x3_c4: 'API та платежі',
  tl3_role: 'Senior No-Code Developer',
  tl3_desc: 'MVP для міжнародних стартапів: фінтех-маркетплейс за 8 тижнів, маркетплейс послуг, що допоміг фаундеру вийти на наступний раунд, і волонтерська платформа для України за 3 дні.',
  x4_c1: 'NXGN · 8 тижнів', x4_c2: 'GCPlus · наступний раунд', x4_c3: 'Збірка за 3 дні',
  tl2_role: 'Freelance Product Developer',
  tl2_desc: 'No-code продукти під ключ для міжнародних клієнтів — платформа оформлення віз для ринку DACH, P2P-маркетплейс оренди транспорту — від вимог до підтримки після запуску.',
  x5_c2: 'WeWeb · сертифікація 2022',
  tl4_role: 'Lead Generator', tl4_role2: 'регіональна представниця, Польща',
  tl4_desc: 'Вела повну B2B-воронку на польському ринку і перетворювала потреби клієнтів на документацію для бізнес-аналітиків.',

  stack_label: 'Інструменти', stack_title: 'Стек',

  bio_label: 'Про мене',
  bio_title: 'Продукти з<br><span class="accent">бізнес-мисленням.</span>',
  bio_p1: 'Я починала з фінансів і B2B-продажів, тому спершу думаю про те, з чого бізнес заробляє, а вже потім про інструменти. У 2021-му прийшов no-code, далі — R&amp;D у venture studio: вирішувати, чи ідея реалізовна, ще до того, як за неї хтось заплатить.',
  bio_p2: 'Сьогодні я працюю як product engineer — discovery, розробка, реліз — з AI-агентами й автоматизацією в основі, а навколо них JavaScript/TypeScript, SQL і DevOps.',
  fact1_l: 'Локація', fact1_v: 'Україна',
  fact2_l: 'Формат', fact2_v: 'Remote EU / US · відкрита до релокації',
  fact3_l: 'Мови', fact3_v: 'Українська · польська · англійська',
  certs_label: 'Сертифікації',

  test_label: 'Рекомендації',
  test_title: 'Як це —<br><span class="accent">працювати зі мною.</span>',
  rev_stat3: 'іменних рекомендацій у LinkedIn',
  rev_stat2: 'Job Success Score на Upwork',
  rev_stat1: 'середня оцінка клієнтів на Upwork',
  rel_senior: 'Старша позиція, без прямого керівництва',
  rel_managed: 'Анастасія була в прямому підпорядкуванні',
  rel_team: 'Працювали в одній команді',
  q_full: 'Повна рекомендація',
  q_note: 'Цитати в оригіналі, англійською.',
  rev_cta: 'Читати в LinkedIn',

  contact_label: 'Зв\'яжіться',
  contact_title: 'Потрібен product engineer,<br><span class="accent">який доводить до релізу?</span>',
  contact_desc: 'Шукаєте людину на роль product engineer, AI agent або automation engineer? Я в Україні, працюю remote по ЄС і США, відкрита до релокації.',
  footer_line: '&copy; 2026 Anastasia Lisovyk — Product Engineer, AI &amp; Automation',

  hero_note: 'Живу в Україні. Відкрита до продуктових ролей, remote по ЄС і США.',
  tr1: 'Ідея', tr2: 'Валідація', tr3: 'Розробка', tr4: 'Запуск',
  ship_title: 'Випущено',
  sh1_t: '18 мобільних застосунків', sh1_k: 'Соло, від ідеї до релізу', sh1_r: 'App Store · Google Play',
  sh2_t: 'B2B eCommerce', sh2_k: 'Заміна ERP', sh2_r: 'зібрано за 8 тижнів',
  sh3_t: 'Тендерна платформа', sh3_k: 'Житлове будівництво', sh3_r: '3 ролі, один процес',
  sh4_t: 'Волонтерська платформа', sh4_k: 'Для України, 2022', sh4_r: 'запущено за 3 дні',
  sh5_t: 'AI-агенти', sh5_k: 'Claude API · n8n', sh5_r: '15–20 хв → 10–15 с',
  cases_title: 'Три кейси детально',

  ba_before: 'Було', ba_after: 'Стало',
  ba_b1: 'Кошик і акаунти, якими ніхто не користувався',
  ba_b2: 'Перевантажена навігація',
  ba_b3: 'Жодних фільтрів товарів',
  ba_b4: 'Кожне оновлення — через розробника',
  ba_a1: 'Форма заявки, що йде менеджеру',
  ba_a2: 'Чотири розділи',
  ba_a3: 'Фільтри за DN і типом з\'єднання',
  ba_a4: 'Адмін-панель, яку клієнт веде сам',

  faq_label: 'Коротко', faq_title: 'Швидкі відповіді',
  faq1_q: 'Хто така Анастасія Лісовик?',
  faq1_a: 'Анастасія Лісовик — product engineer з України, працює віддалено. Веде цифрові продукти від discovery до релізу та будує AI-агентів і workflow-автоматизацію на Claude API, OpenAI API, LangChain, n8n і Make.',
  faq2_q: 'На які ролі вона підходить?',
  faq2_a: 'Product Engineer, AI Product Engineer, AI Automation Engineer та AI Agent Developer, зокрема founding або early-engineer у продуктових стартапах. Працює віддалено, відкрита до релокації.',
  faq3_q: 'Що вона випустила?',
  faq3_a: '40+ клієнтських проєктів для команд із 10+ країн у фінтеху, edtech, HR tech, health і маркетплейсах; 18 мобільних застосунків, які дослідила, зібрала й випустила сама в App Store і Google Play; AI-агентів, один з яких скоротив 15–20-хвилинну задачу до 10–15 секунд.',
  faq4_q: 'Який у неї стек?',
  faq4_a: 'AI: Claude API, OpenAI API, LangChain. Автоматизація: n8n, Make. Код: JavaScript/TypeScript, React Native, SQL, Supabase, Docker. No-code: Bubble, WeWeb, Webflow, Xano.',
  faq7_q: 'Якими AI-інструментами вона користується?',
  faq7_a: 'Claude Code, Cursor, Codex і Gemini — у розробці; Claude API та OpenAI API — всередині самих продуктів. Нещодавній лендинг для польського підрядника частково зібрано з Claude Code.',
  faq5_q: 'Де вона живе і як працює?',
  faq5_a: 'Україна. Працює remote з командами в ЄС і США, за B2B-контрактом або у штаті; говорить українською, польською та англійською.',
  faq6_q: 'Як зв\'язатися?',
  faq6_a: 'Напишіть на a.lisovyk.v@gmail.com або в LinkedIn: linkedin.com/in/anastasia-lisovyk.',
};

/* ════════════════════════════════════════════
   LANGUAGE SWITCHER
════════════════════════════════════════════ */
const i18nEls = [...document.querySelectorAll('[data-i18n]')];
const en = {};
i18nEls.forEach(el => { if (!(el.dataset.i18n in en)) en[el.dataset.i18n] = el.innerHTML; });
const DICT = { en, uk };

function readLang() {
  try { return localStorage.getItem('lang') || 'en'; } catch (e) { return 'en'; }
}
let currentLang = readLang();

function setMeta(selector, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute('content', value);
}

function applyLang(lang) {
  if (!DICT[lang]) lang = 'en';
  currentLang = lang;
  try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
  document.documentElement.lang = lang;

  const d = DICT[lang];
  i18nEls.forEach(el => {
    const v = d[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });

  const m = META[lang];
  document.title = m.title;
  setMeta('meta[name="description"]', m.desc);
  setMeta('meta[property="og:title"]', m.title);
  setMeta('meta[property="og:description"]', m.desc);
  setMeta('meta[name="twitter:title"]', m.title);
  setMeta('meta[name="twitter:description"]', m.desc);
  setMeta('meta[property="og:locale"]', lang === 'uk' ? 'uk_UA' : 'en_US');
  setMeta('meta[property="og:locale:alternate"]', lang === 'uk' ? 'en_US' : 'uk_UA');

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});
applyLang(currentLang);

/* ════════════════════════════════════════════
   NAV — mobile menu, scrolled state, active link
════════════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
const navbar    = document.getElementById('navbar');

function closeMenu() {
  navLinks.classList.remove('mobile-open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('mobile-open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('click', e => {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

function onScroll() { navbar.classList.toggle('scrolled', window.scrollY > 24); }
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

(function initActiveNav() {
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.classList.remove('nav-active'));
      const a = byId.get(entry.target.id);
      if (a) a.classList.add('nav-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  document.querySelectorAll('section[id]').forEach(s => obs.observe(s));
})();

/* ════════════════════════════════════════════
   REVEAL — one quiet fade, once
════════════════════════════════════════════ */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('visible')); return; }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => obs.observe(el));
})();

/* ════════════════════════════════════════════
   GLOBE — interactive 3D globe with project markers
════════════════════════════════════════════ */
(function initGlobe() {
  const canvas = document.getElementById('globe-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  /* ── HOME BASE (arcs origin) ──────────────────── */
  const HOME = { lat: 49, lng: 31 };   // Ukraine
  const isHome = pt => +pt.lat === HOME.lat && +pt.lng === HOME.lng;   // no arc from home to itself

  /* ── STATE ────────────────────────────────────── */
  let W, H, R, cx, cy;
  let rot = -0.35;      // centre longitude = -rot ≈ 20°E (Europe / Africa)
  let rotVel = 0;
  let autoRot = true;
  let isDragging = false;
  let lastDragX = 0;
  let animId;
  const TILT_X = 0.42;  // axial pitch — leans the pole for a 3D feel
  const TILT_Z = -0.12; // slight roll — leaning-axis look
  let parX = 0, parY = 0, parTX = 0, parTY = 0;   // mouse parallax (lerped)
  const packets = [];

  /* ── MATH ─────────────────────────────────────── */
  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    cx = W / 2; cy = H / 2;
    R  = Math.min(W, H) * 0.38;
  }
  function toXYZ(lat, lng) {
    const φ = lat * Math.PI / 180, λ = lng * Math.PI / 180;
    // x = east-west (east → +x → right), y = north-south, z = depth (toward viewer)
    return [Math.cos(φ)*Math.sin(λ), Math.sin(φ), Math.cos(φ)*Math.cos(λ)];
  }
  function rotY([x,y,z], a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [x*c+z*s, y, -x*s+z*c];
  }
  function rotX([x,y,z], a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [x, y*c-z*s, y*s+z*c];
  }
  function rotZ([x,y,z], a) {
    const c = Math.cos(a), s = Math.sin(a);
    return [x*c-y*s, x*s+y*c, z];
  }
  /* full view transform: spin + axial tilt + mouse parallax */
  function view(v) {
    return rotZ(rotX(rotY(v, rot + parY), TILT_X + parX), TILT_Z);
  }
  function vgeo(lat, lng) { return view(toXYZ(lat, lng)); }
  function proj([x,y,z]) { return { sx: cx+x*R, sy: cy-y*R, z }; }
  function slerp(a, b, t) {
    const dot = Math.min(1, Math.max(-1, a[0]*b[0]+a[1]*b[1]+a[2]*b[2]));
    const ang = Math.acos(dot);
    if (ang < 1e-4) return a;
    const sa = Math.sin((1-t)*ang)/Math.sin(ang), sb = Math.sin(t*ang)/Math.sin(ang);
    return [sa*a[0]+sb*b[0], sa*a[1]+sb*b[1], sa*a[2]+sb*b[2]];
  }
  /* ── DRAW HELPERS ─────────────────────────────── */
  function drawGraticule() {
    ctx.strokeStyle = 'rgba(255,255,255,0.055)'; ctx.lineWidth = 0.5;
    for (let lng = -180; lng < 180; lng += 30) {
      ctx.beginPath(); let mv = false;
      for (let lat = -85; lat <= 85; lat += 3) {
        const xyz = vgeo(lat,lng);
        if (xyz[2]<0.02) { mv=false; continue; }
        const {sx,sy} = proj(xyz);
        mv ? ctx.lineTo(sx,sy) : (ctx.moveTo(sx,sy), mv=true);
      }
      ctx.stroke();
    }
    for (const lat of [-60,-30,0,30,60]) {
      ctx.beginPath(); let mv = false;
      for (let lng = -180; lng <= 180; lng += 3) {
        const xyz = vgeo(lat,lng);
        if (xyz[2]<0.02) { mv=false; continue; }
        const {sx,sy} = proj(xyz);
        mv ? ctx.lineTo(sx,sy) : (ctx.moveTo(sx,sy), mv=true);
      }
      ctx.stroke();
    }
  }

  /* arcs: home base → every project country, subtle brand orange */
  function drawArcs(points) {
    const va = toXYZ(HOME.lat, HOME.lng);
    for (const pt of points) {
      if (isHome(pt)) continue;
      const vb = toXYZ(pt.lat, pt.lng);
      ctx.beginPath(); let mv = false;
      for (let k = 0; k <= 30; k++) {
        const t = k/30, s = slerp(va, vb, t);
        const lift = 1 + 0.16*Math.sin(Math.PI*t);
        const p = view([s[0]*lift, s[1]*lift, s[2]*lift]);
        if (p[2] < 0) { mv = false; continue; }
        const {sx,sy} = proj(p);
        mv ? ctx.lineTo(sx,sy) : (ctx.moveTo(sx,sy), mv=true);
      }
      ctx.strokeStyle = 'rgba(249,115,22,0.20)'; ctx.lineWidth = 1; ctx.stroke();
    }
  }

  /* light packets travelling along the arcs */
  function spawnPacket(points) {
    const pt = points[Math.floor(Math.random()*points.length)];
    if (isHome(pt)) return;
    packets.push({ to: pt, t: 0, spd: 0.006 + Math.random()*0.005 });
  }
  function drawPackets() {
    const va = toXYZ(HOME.lat, HOME.lng);
    for (let i = packets.length-1; i >= 0; i--) {
      const p = packets[i]; p.t += p.spd;
      if (p.t >= 1) { packets.splice(i,1); continue; }
      const vb = toXYZ(p.to.lat, p.to.lng);
      const s = slerp(va, vb, p.t), lift = 1 + 0.16*Math.sin(Math.PI*p.t);
      const xyz = view([s[0]*lift, s[1]*lift, s[2]*lift]);
      if (xyz[2] < 0) continue;
      const {sx,sy} = proj(xyz);
      ctx.shadowColor = '#F97316'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(sx, sy, 1.9, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(255,178,110,0.95)'; ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  /* glowing pulse markers on project countries */
  function drawMarkers(points, now) {
    points.forEach((pt, i) => {
      const xyz = vgeo(pt.lat, pt.lng);
      if (xyz[2] < 0.05) return;
      const {sx,sy,z} = proj(xyz);
      const active = geoPills[i] && geoPills[i].classList.contains('active');
      let alpha = Math.min(1, (z-0.05)*3);
      if (active) alpha = 1;
      const pulse = (Math.sin(now/1100 + i*1.7) + 1) / 2;
      // expanding ring
      ctx.beginPath(); ctx.arc(sx, sy, 4 + pulse*9, 0, Math.PI*2);
      ctx.strokeStyle = `rgba(249,115,22,${(0.45*alpha*(1-pulse)).toFixed(2)})`;
      ctx.lineWidth = 1.2; ctx.stroke();
      // core dot
      ctx.shadowColor = '#F97316'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(sx, sy, 2.4, 0, Math.PI*2);
      ctx.fillStyle = `rgba(249,115,22,${(0.95*alpha).toFixed(2)})`; ctx.fill();
      ctx.shadowBlur = 0;
    });
  }

  /* ── LAND MASK (hand-built equirect continents, 360x180) ── */
  const LAND = { w:360, h:180, b64:'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//8AFb///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///+x/////76fAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gD/p////////AAAAAAAAAACxBwAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAA///uAf//////+AAAABrvwAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAeHznn/h////////4AAAABXsAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAEcIA5MfAI///////8AAAAAPFAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAABoCGc8X/AH///////4AAAAAAAAAAAAAB4AAAAB9+AAAAAAAAAAAAAAAAAAAAAD/wMzz8AAAP/////2AAAAAAAAAAAAD4AAAA////AAAB/oAAAAAAAAAAAAAACAwACAcAAAAP/////+AAAAAAAAAAAAMAAAAX///6AAAAAAAAAAAAAAAAAAAAP+Ac8+M/gAAD////+8AAAAAAAAAAAA4AAAH///+O+HAAHAAAAAAAAAAAAAAAf/+4/Y/94AAD////+wAAAAAAAAAAABwAHhH///////8AHwAAAAAwAAAAAAAAON/8E4//9AADf////gAAAAAAAAAAABwAPZ+///////4nv/gAAAAAAAH8gAAAAAP+A8f//8AA3///ogAAAAAABtgAAAAAfv/////////////8AAAAAB///+B/2H/+DnDxf8AAz////AAAAAAA//wAAAA8Pv//////////////9H8wAP////////QsDPzwD8AAf///wAAAAAAG///wIBe/3+/////////////////+AD////////+//fz4Y/wA7//4AAAAAAAD///+I////v//////////////////4EP///////////5gD/8A///gAAAAAAAf//5+P///8//////////////////7w/////////////qAD+QAP/wABr8AAAAf8f+D///////////////////////AwAf///////////zwx/AAP/wAAP8AAAB/4/+f//////////////////////4AMAf//////////+DBAbwAH/AAADAAAAN/j/////////////////////////+AAH///////////4AwgHQAD/AAAAAAAAf/H///////////////////////n/6AAP///////////wAA/AAAB+AAAAAAAB/+H//////////////////////jP+AAAH/9z////////gAA/wAAAMAAAAAACB//D7////////////////////+A/YAAAA/xAD///////gAA/wQAAAAAAAAAAB9/Ab///////////////////+ODgAAAAAB0AAX//////4AA/94AAAAAAAAAYA5+C///////////////////4AAHQAAAAABcAAP//////8AAf/+AAAAAAAAB8AA+i///////////////////wAAfgAAAAAMAAAC///////wAf/+AAAAAAAAAYAOeH///////////////////AAA/gAAAABQAAADf//////8Af//AAAAAAAAAcAPQH//////////////////8AAA/AAAAAEAAAAAP///////z///4AAAAAAADuAEDv//////////////////+AAA+AAAAAAAAAABP///////x///8AAAAAAAPHAf/////////////////////4AA8AAAAAAAAAAAn///////x///8AAAAAAAPPx//////////////////////6AA4AAAAAAAAAAAD///////////6AAAAAAAAPH//////////////////////6AAwAAAAAAAAAAAC///////////kAAAAAAAAQP//////////////////////zAAAAAAAAAAAAAABv////////+MMAAAAAAAAC///////////////////////7AAAAAAAAAAAAAAAL////////7wPgAAAAAAAf///////////////////////yAAAAAAAAAAAAAAAP/////////gCgAAAAAAAD///////////////////////iAAAAAAAAAAAAAAAP/////////pAAAAAAAAAD/////vP////////////////BAAAAAAAAAAAAAAAP/////////+AAAAAAAAAB//v//GP///////////////+AAAAAAAAAAAAAAAAP////////8wAAAAAAAAAB//P/+EP///////////////8CAAAAAAAAAAAAAAAP////////wgAAAAAAAADj/jz/+AD///////////////4HgAAAAAAAAAAAAAAP////////gAAAAAAAAAH/4Fw/4AA//////////////+ACAAAAAAAAAAAAAAAP////////gAAAAAAAAAH/wAcP8PA//////////////8AAAAAAAAAAAAAAAAAP///////8AAAAAAAAAAH/gMHfV///////////////v4AMAAAAAAAAAAAAAAAP///////8AAAAAAAAAAH/IMCOH//////////////+ZwAMAAAAAAAAAAAAAAAH///////oAAAAAAAQAAH/AACGP//////////////8BwAMAAAAAAAAAAAAAAAH///////wAAAAAAAAAAH+AAYDH//////////////+g4AYAAAAAAAAAAAAAAAD///////wAAAAAAAAAAAgf+AABs//////////////g4D4AAAAAAAAAAAAAAAB///////wAAAAAAAAAAAh/+AAAA//////////////A4fwAAAAAAAAAAAAAAAB///////gAAAAAAAAAAB//8AAAA//////////////Ah2AAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAAD//+AAAB//////////////gjwAAAAAAAAAAAAAAAAAH/////4AAAAAAAAAAQH///4GAB//////////////gBAAAAAAAAAAAAAAAAAAG/////4AAAAAAAAAAAP///8PwD//////////////gCAAAAAAAAAAAAAAAAAACf////4AAAAAAAAAAAP////v////////////////gAAAAAAAAAAAAAAAAAAABv//xAYAAAAAAAAAAAP//////3//H///////////gAAAAAAAAAAAAAAAAAAAAv//AAYAAAAAAAAAAAf/////////H///////////wAAAAAAAAAAAAAAAAAAAB3/+AAcAAAAAAAAAAB///////8//h///////////gAAAAAAAAAAAAAAAAAAAAZ/+AAMAAAAAAAAAAD///////8//wH//////////AAAAAAAAAAAAAAAAAAAAAJ/+AAEAAAAAAAAAAH///////+f/wB/f////////AAAAAAAAAAAAAAAAAAAAAI/8AAAAAAAAAAAAAH///////+f/44Af///////8QAAAAAAAAAAAAAAAAAAAACf8AAAAAAAAAAAAAP///////+H//+AP///////4gAAAAAAAAAAAAAAAAAAAAAP8AAvAAAAAAAAAAP////////H///AD///////ggAAAAAAAAAAAAAAAAAAAAAH8AQBggAAAAAAAAf////////n//+ADf/4P//YAAAAAAAAAAAAAAAAAAAAAAAH+A4AYAAAAAAAAAP////////j//+AAf/4H/+IAAAAAAAAAAAAAAAgAAAAAAAH/B4ABwAAAAAAAAP////////h//8AAf/gD/8YAAAAAAAAAAAAAAAAAAAAAAAD/lwAD8AAAAAAAAP////////x//4AAf/AD/8QAAAAAAAAAAAAAAAAAAAAAAAAf/wAAAAAAAAAAAP////////4//gAAf+AB/+AAwAAAAAAAAAAAAAAAAAAAAAAH/wAAAAAAAAAAAP////////4f+AAAf8AD//AAwAAAAAAAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAf////////8/8AAAPwAAP/gAgAAAAAAAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAf////////+fgAAAPwAAP/gAwAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAf/////////eAAAAHwAAP/gAsAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAf/////////gBAAAHwAAM/gAKAAAAAAAAAAAAAAAAAAAAAAAADABIAAAAAAAAH/////////gIAAADwAAEfgALAAAAAAAAAAAAAAAAAAAAAAAADgPfIAAAAAAAH/////////34AAADwAAIPABIAAAAAAAAAAAAAAAAAAAAAAAAAyPf+AAAAAAAD//////////4AAADoAAIEACBAAAAAAAAAAAAAAAAAAAAAAAAA8///AAAAAAAB//////////wAAABIAAMAAEHAAAAAAAAAAAAAAAAAAAAAAAAAE///gAAAAAAB//////////wAAAAMAAEAAADgIAAAAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAf/////////gAAAAMAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAP/B///////gAAAAAABDgAeAAAAAAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAACAA3//////AAAAAAAAxgA+AAAAAAAAAAAAAAAAAAAAAAAAAAAf///4AAAAAAAAAD/////+AAAAAAAAZgB8BAAAAAAAAAAAAAAAAAAAAAAAAAB////4AAAAAAAAAD/////8AAAAAAAAMwH8AIAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAD/////wAAAAAAAAHQf8AIAAAAAAAAAAAAAAAAAAAAAAAAD////4AAAAAAAAAH/////gAAAAAAAAHgf8cIAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAH/////AAAAAAAAAD4f8ASgAAAAAAAAAAAAAAAAAAAAAAAH////+4AAAAAAAAH/////AAAAAAAAABwP50QwAAAAAAAAAAAAAAAAAAAAAAAH/////+AAAAAAAAD////+AAAAAAAAAB8P5wAL4AgAAAAAAAAAAAAAAAAAAAAD//////4AAAAAAAB////8AAAAAAAAAA8AxQif/AAAAAAAAAAAAAAAAAAAAAAH//////8AAAAAAAA////4AAAAAAAAAAcAAQAD/gAAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////4AAAAAAAAAAMABAAI/ywAAAAAAAAAAAAAAAAAAAAD///////gAAAAAAA////4AAAAAAAAAADgAAAIf8BAAAAAAAAAAAAAAAAAAAAD///////gAAAAAAAf///4AAAAAAAAAAB+AABA/4AAAAAAAAAAAAAAAAAAAAAB///////gAAAAAAAf///4AAAAAAAAAAAAfsgAOMAAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAf///8AAAAAAAAAAAABCAAAGgAAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAP///+AAAAAAAAAAAAAAAAAAgBAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAP///8AAAAAAAAAAAAAACgCAEAAAAAAAAAAAAAAAAAAAAAf/////8AAAAAAAAf///8AQAAAAAAAAAAAAB+CAAAAAAAQAAAAAAAAAAAAAAAP/////4AAAAAAAAf///+AQAAAAAAAAAAAAD8DAAAAAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAA////+AwAAAAAAAAAAAA38DgAAAAAAAAAAAAAAAAAAAAAAH/////4AAAAAAAA////+BwAAAAAAAAAAAD/8HgAAAAAAAAAAAAAAAAAAAAAAB/////4AAAAAAAA////8PwAAAAAAAAAAAH//XgAABABAAAAAgAAAAAAAAAAAAf////4AAAAAAAA////wPgAAAAAAAAAAAP//3wAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAA////gPgAAAAAAAAAAAP///wAAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgAAAAAAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgEAAAAAAAAAD////+AAIAAAAAAAAAIAAAAAAAAAAP////gAAAAAAAAP//+AfAAAAAAAAAAAf////+AAEAAAAAAAAAAAAAAAAAAAAP////AAAAAAAAAP///AfAAAAAAAAAAA//////AAAAAAAAAAAAAAAAAAAAAAAP///4AAAAAAAAAP//+APAAAAAAAAAAA//////gAAAAAAAAAAAAAAAAAAAAAAf///gAAAAAAAAAH//+AOAAAAAAAAAAB//////wAAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAH//4AEAAAAAAAAAAA//////4AAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAH//4AAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAAf//+AAAAAAAAAAD//wAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAAf//8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAA//AAAAAAAAAAAAAAP/////4AAAAAAAAAAAAAAAAAAAAAAf//wAAAAAAAAAAA/+AAAAAAAAAAAAAAP/AP//wAAAAAAAAAAAAAAAAAAAAAA//vgAAAAAAAAAAA/4AAAAAAAAAAAAAAP8AG//gAAAAAAAAAAAAAAAAAAAAAA//3AAAAAAAAAAAAQAAAAAAAAAAAAAAAOAAF//gAAAAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//AAABAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAgAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAQAAAAAAAAAAAAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABYAAAAcAAAAAAAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAADQAAAAAAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAHAAAAAAAAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAOAAAAAAAAAAAAAAAAAAF/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAH+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAP4AAAAAAL+HgBj/AAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAADf/gAAB//////////AAAAAAAAAAAAAAAAAAAAAAAABoAAAAAAAAAAAAAAAAB////8A////////////mAAAAAAAAAAAAAAAAAAAAAB38AAAAAAAAAAAAAAAGD////4D/////////////4AAAAAAAAAAAAAAAAAAAAAb+AAAAAAAAAAAM/gB//////4//////////////+gAAAAAAAAAAAAAAAAAAAD/8AAAAAAAA7+///////////5////////////////4AAAAAAAAAAAAAAHQABh5+AAAAAAAA//////////////////////////////gAAAAAAAAABgAAAP/+Gl/8AAAAAAAf/////////////////////////////+AAAAAAAAAAiARsAv/////+AAAAAAA//////////////////////////////sAAAAAAAAX////////////wAAAAAAF//////////////////////////////gAAAAAAAX///////////PwAAAAAAf///////////////////////////////gAAAAAD+P///////////8AAAAAAP////////////////////////////////zgAAAAAP///////////fgCAAD8A/////////////////////////////////+AAAAD4B///////////7wwAAD+AB///////////////////////////////+AAAAAAAA////////////wAAA/wAH///////////////////////////////+AAAAAAAP//////////////AAAA/////////////////////////////////+AAAAAAAH//////////////4D/n//////////////////////////////////8AAAAAH//////////////////////////////////////////////////////8A/wAP////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////' };
  const _landBits = (() => {
    const bin = atob(LAND.b64), a = new Uint8Array(bin.length);
    for (let i=0;i<bin.length;i++) a[i]=bin.charCodeAt(i);
    return a;
  })();
  function isLand(lat,lng){
    let x = Math.floor((lng+180)/360*LAND.w), y = Math.floor((90-lat)/180*LAND.h);
    if (x<0) x=0; else if (x>=LAND.w) x=LAND.w-1;
    if (y<0) y=0; else if (y>=LAND.h) y=LAND.h-1;
    const idx = y*LAND.w + x;
    return (_landBits[idx>>3] >> (7-(idx&7))) & 1;
  }

  /* ── MAIN DRAW — tilted dotted globe with depth ── */
  function draw(now) {
    ctx.clearRect(0,0,W,H);

    drawGraticule();

    // dotted sphere: faint see-through back hemisphere + twinkling land on the front
    for (let lat = -82; lat <= 82; lat += 3) {
      const r = Math.cos(lat*Math.PI/180);
      const step = Math.max(3, 3 / Math.max(r, 0.18));
      for (let lng = -180; lng < 180; lng += step) {
        const land = isLand(lat,lng);
        const xyz = vgeo(lat,lng);
        const {sx,sy,z} = proj(xyz);
        if (z < 0.02) {
          if (land) {           // ghost of the far side — gives the sphere depth
            ctx.fillStyle = 'rgba(255,255,255,0.05)';
            ctx.beginPath(); ctx.arc(sx, sy, 0.6, 0, Math.PI*2); ctx.fill();
          }
          continue;
        }
        if (land) {
          const tw = 0.05 * Math.sin(now*0.0012 + lat*0.7 + lng*0.35);
          ctx.fillStyle = `rgba(236,232,226,${(0.14 + z*0.42 + tw).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(sx, sy, 0.95 + z*0.85, 0, Math.PI*2); ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255,255,255,${(0.028 + z*0.05).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(sx, sy, 0.5 + z*0.4, 0, Math.PI*2); ctx.fill();
        }
      }
    }

    // volume: soft inner vignette toward the rim
    const vg = ctx.createRadialGradient(cx, cy, R*0.55, cx, cy, R);
    vg.addColorStop(0, 'rgba(249,115,22,0)');
    vg.addColorStop(1, 'rgba(249,115,22,0.07)');
    ctx.fillStyle = vg;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2); ctx.fill();

    // soft outer ring
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2);
    ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = 1; ctx.stroke();

    drawArcs(GEO);
    drawPackets();
    drawMarkers(GEO, now);
  }

  /* ── INTERACTION — drag to spin, auto-resume ──── */
  function setupInteraction() {
    canvas.style.cursor='grab';
    let lastTX=0;

    canvas.addEventListener('mousedown', e => {
      isDragging=true; lastDragX=e.clientX; rotVel=0; autoRot=false;
      canvas.style.cursor='grabbing'; e.preventDefault();
    });
    window.addEventListener('mousemove', e => {
      if (!isDragging) return;
      const dx=e.clientX-lastDragX; rotVel=dx*0.005; rot+=rotVel; lastDragX=e.clientX;
    });
    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging=false; autoRot=true; canvas.style.cursor='grab';
    });

    /* mouse parallax — tiny extra tilt following the cursor */
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', e => {
        parTX = (e.clientY / window.innerHeight - 0.5) * 0.10;
        parTY = (e.clientX / window.innerWidth  - 0.5) * 0.12;
      }, { passive: true });
    }

    canvas.addEventListener('touchstart',e=>{ isDragging=true; lastTX=e.touches[0].clientX; rotVel=0; autoRot=false; e.preventDefault(); },{passive:false});
    canvas.addEventListener('touchmove', e=>{ if(!isDragging)return; const dx=e.touches[0].clientX-lastTX; rotVel=dx*0.005; rot+=rotVel; lastTX=e.touches[0].clientX; e.preventDefault(); },{passive:false});
    window.addEventListener('touchend', ()=>{ isDragging=false; autoRot=true; });
  }

  /* ── COUNTRY PILLS: pin to real geo points, rotate with globe ── */
  const stageEl = canvas.closest('.globe-stage');
  const geoPills = stageEl ? [...stageEl.querySelectorAll('.geo-pill')] : [];
  const GEO = geoPills
    .map(p => ({ lat: parseFloat(p.dataset.lat), lng: parseFloat(p.dataset.lng) }))
    .filter(p => !Number.isNaN(p.lat) && !Number.isNaN(p.lng));
  function positionPills() {
    const cardOpen = stageEl && stageEl.classList.contains('has-card');
    const visible = [];
    for (const pill of geoPills) {
      const lat = parseFloat(pill.dataset.lat), lng = parseFloat(pill.dataset.lng);
      if (Number.isNaN(lat) || Number.isNaN(lng)) continue;
      const { sx, sy, z } = proj(vgeo(lat, lng));
      const isActive = pill.classList.contains('active');
      let op = Math.max(0, Math.min(1, (z + 0.12) / 0.32));   // fade out around the horizon
      if (cardOpen) op = isActive ? 0 : op * 0.08;   // focus mode: the card is the hero, the marker marks the spot
      pill.style.left = sx.toFixed(1) + 'px';   // sit exactly on the country's projected point
      pill.style.top  = sy.toFixed(1) + 'px';
      pill.style.opacity = op.toFixed(2);
      // the active pill must stay hoverable, or a hover-opened card would self-close
      pill.style.pointerEvents = ((cardOpen && !isActive) || op < 0.4) ? 'none' : 'auto';
      pill.style.zIndex = String(3 + Math.round((z + 1) * 4));
      if (op > 0.4) visible.push({ pill, x: sx, y: sy, z });
    }
    // declutter: in dense zones keep the front-most label, collapse the rest to flag-only
    visible.sort((a, b) => b.z - a.z);
    const placed = [];
    const THRESH = 82;
    for (const v of visible) {
      if (v.pill.classList.contains('active')) { v.pill.classList.remove('collapsed'); placed.push(v); continue; }
      const crowded = placed.some(p => Math.hypot(p.x - v.x, p.y - v.y) < THRESH);
      v.pill.classList.toggle('collapsed', crowded);
      if (!crowded) placed.push(v);
    }
  }

  /* ── ANIMATION LOOP ───────────────────────────── */
  let packetTimer = 0;
  let running = false;
  let inView  = true;

  function start() {
    if (running || !inView || document.hidden) return;
    running = true;
    animId = requestAnimationFrame(tick);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(animId);
  }

  function tick(now) {
    /* off-screen or backgrounded: drop the loop entirely rather than
       burning a canvas repaint per frame on something nobody can see */
    if (!inView || document.hidden) { running = false; return; }
    now = now || 0;
    const paused = stageEl && stageEl.classList.contains('has-card');
    if (!isDragging && !paused) {
      if (Math.abs(rotVel)>0.0003) { rot+=rotVel; rotVel*=0.94; }
      else if (autoRot)             { rot+=0.0022; }
    }
    // ease the parallax toward its target
    parX += (parTX - parX) * 0.06;
    parY += (parTY - parY) * 0.06;
    if (--packetTimer <= 0 && GEO.length) {
      if (packets.length < 4) spawnPacket(GEO);
      packetTimer = 40 + Math.floor(Math.random()*60);
    }
    draw(now);
    positionPills();
    animId=requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener('resize', resize, { passive:true });
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      inView ? start() : stop();
    }, { rootMargin: '120px' }).observe(canvas);
  }

  /* entrance: one decaying spin as the hero hands over, then the idle drift */
  document.addEventListener('al:ready', () => { rotVel = 0.052; autoRot = true; }, { once: true });

  setupInteraction();
  start();
})();

/* ════════════════════════════════════════════
   GLOBE COUNTRY PILLS + GLASS PROJECT CARD
════════════════════════════════════════════ */
(function initGeoPills() {
  const stage = document.querySelector('.globe-stage');
  const card  = document.getElementById('geo-card');
  if (!stage || !card) return;

  const DATA = {
    us: { name: 'United States', projects: [
      { title: 'Recruitment Platform',   meta: 'WeWeb · Xano · Stripe · 6 weeks' },
      { title: 'EdTech Teacher Platform', meta: 'WeWeb · Python · Auth0 · Twilio' } ] },
    ca: { name: 'Canada', projects: [
      { title: 'Internal CRM System',  meta: 'Bubble.io · Make · Automation' } ] },
    uk: { name: 'United Kingdom', projects: [
      { title: 'E-Bike & Scooter Rental Marketplace', meta: 'Bubble.io · Stripe · 3 user roles' },
      { title: 'AI Storyboarding SaaS', meta: 'Bubble.io · Python · Stripe' } ] },
    de: { name: 'Germany', projects: [
      { title: 'Visa Application Platform', meta: 'Bubble.io · DACH market' } ] },
    gr: { name: 'Greece', projects: [
      { title: 'B2B eCommerce (ERP replacement)', meta: 'Bubble.io · SQL · 8 weeks' } ] },
    ch: { name: 'Switzerland', projects: [
      { title: 'Web Portal (NDA)', meta: 'Bubble.io' } ] },
    nl: { name: 'Netherlands', projects: [
      { title: 'Logistics Dashboard',  meta: 'Bubble.io · REST API' } ] },
    ua: { name: 'Ukraine', projects: [
      { title: 'Volunteer Coordination Platform', meta: 'Bubble.io · Twilio · 3 days' },
      { title: 'B2B Catalogue Rebuild', meta: 'Vanilla JS · htmx · Supabase' },
      { title: 'Therapy Booking Module', meta: 'Bubble.io · Google Calendar · JS' } ] },
    pl: { name: 'Poland', projects: [
      { title: 'R&D, PoC & MVP Builds', meta: 'Bubble · Webflow · n8n · OpenAI API' },
      { title: 'Landing Page for a Contractor', meta: 'Built partly with Claude Code' } ] },
    fi: { name: 'Finland', projects: [
      { title: 'Construction Tender Platform', meta: 'Bubble.io · 3 user roles' } ] },
    ae: { name: 'United Arab Emirates', projects: [
      { title: 'CRM & Analytics Platform', meta: 'Bubble.io · API Integration' } ] },
    sg: { name: 'Singapore', projects: [
      { title: 'Fintech Dashboard',    meta: 'WeWeb · Xano · REST API' } ] },
    au: { name: 'Australia', projects: [
      { title: 'Travel Marketplace',   meta: 'Bubble.io · PWA' } ] },
    za: { name: 'South Africa', projects: [
      { title: 'Learning Management System', meta: 'EdTech · WeWeb · Xano' } ] },
  };

  const pills   = [...stage.querySelectorAll('.geo-pill')];
  const elCountry = card.querySelector('.geo-card-country');
  const elList    = card.querySelector('.geo-card-list');
  const elClose   = card.querySelector('.geo-card-close');
  let activeKey = null, hideTimer = null;

  function render(key) {
    const d = DATA[key]; if (!d) return;
    const pill = pills.find(p => p.dataset.country === key);
    const flag = pill ? (pill.querySelector('.flag')||{}).textContent || '' : '';
    elCountry.innerHTML = flag ? `<span class="geo-card-flag">${flag}</span>${d.name}` : d.name;
    elList.innerHTML = d.projects.map(p =>
      `<div class="geo-proj">
         <div class="geo-proj-title">${p.title}</div>
         <div class="geo-proj-meta">${p.meta}</div>
       </div>`).join('');
  }
  function openCard(key, pill) {
    clearTimeout(hideTimer);
    activeKey = key;
    render(key);
    // anchor the card just inside the stage, near the active pill's vertical band
    const sb = stage.getBoundingClientRect();
    const pb = pill.getBoundingClientRect();
    let top = pb.top - sb.top + pb.height/2 - 70;
    top = Math.max(12, Math.min(top, sb.height - card.offsetHeight - 12 || top));
    card.style.top = top + 'px';
    card.hidden = false;
    requestAnimationFrame(() => card.classList.add('show'));
    pills.forEach(p => p.classList.toggle('active', p.dataset.country === key));
    stage.classList.add('has-card');
  }
  function closeCard() {
    card.classList.remove('show');
    activeKey = null;
    pills.forEach(p => p.classList.remove('active'));
    stage.classList.remove('has-card');
    hideTimer = setTimeout(() => { card.hidden = true; }, 220);
  }

  pills.forEach(pill => {
    const key = pill.dataset.country;
    pill.addEventListener('mouseenter', () => openCard(key, pill));
    pill.addEventListener('focus',      () => openCard(key, pill));
    pill.addEventListener('click', e => {
      e.preventDefault();
      activeKey === key ? closeCard() : openCard(key, pill);
    });
    pill.addEventListener('mouseleave', () => {
      hideTimer = setTimeout(() => { if (!card.matches(':hover')) closeCard(); }, 160);
    });
  });

  card.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  card.addEventListener('mouseleave', closeCard);
  elClose.addEventListener('click', closeCard);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCard(); });
})();
