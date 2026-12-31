'use strict';
const I = {
 ru:{home:'Главная',catalog:'Места',deals:'Скидки',events:'События',add:'Добавить бизнес',
  eyebrow:'Городская платформа',h1a:'Ташкент',h1b:'изнутри',lead:'Места, куда хочется вернуться: еда, покупки, красота, развлечения, скидки и события — в одном городе и на одной странице.',
  search:'Найти место, блюдо, услугу…',find:'Найти',explore:'Категории',explore2:'Что ищем сегодня?',featured:'Выбор редакции',all:'Смотреть все',
  hot:'Выгодно сейчас',soon:'Афиша',soon2:'Ближайшие события',ctaT:'Ваше место должно быть здесь',ctaP:'Расскажите о заведении — мы свяжемся и подготовим карточку.',ctaB:'Подать заявку',
  catalogT:'Все места',allCats:'Все',district:'Все районы',anyPrice:'Любой чек',sort:'Сначала рекомендуемые',sortName:'По названию',sortPrice:'Сначала доступные',
  onlyDeals:'Только со скидками',found:'Найдено',empty:'Ничего не нашлось. Попробуйте изменить запрос или фильтры.',reset:'Сбросить фильтры',
  back:'Назад к списку',address:'Адрес',hours:'Часы работы',contacts:'Контакты',price:'Средний чек',call:'Позвонить',route:'Открыть на карте',site:'Сайт',share:'Поделиться',copied:'Ссылка скопирована',
  demo:'Демо',demoNote:'Это демонстрационная карточка: название, адрес и контакты вымышленные.',placeDeals:'Акции и события этого места',similar:'Похожие места',photo:'Фото',
  until:'до',noEvents:'Пока нет запланированных событий.',noDeals:'Пока нет действующих скидок.',dealsT:'Скидки',eventsT:'События',more:'Подробнее',
  formT:'Разместить бизнес',formP:'Заполните анкету. Кнопка откроет Telegram с готовым текстом — останется нажать «Отправить».',
  fName:'Название заведения',fCat:'Категория',fPerson:'Ваше имя',fPhone:'Телефон',fAddr:'Адрес',fDesc:'Коротко о бизнесе',fSend:'Открыть Telegram и отправить',fCopy:'Скопировать текст заявки',fEmail:'Отправить по почте',
  fDone:'Telegram открыт. Заявка придёт к нам только после того, как вы нажмёте «Отправить» в чате.',fCopied:'Текст заявки скопирован',fPreview:'Текст вашей заявки',fPhoneErr:'Введите номер полностью, например +998 90 123-45-67',noChannel:'Приём заявок пока не настроен.',
  reqTitle:'Заявка на размещение — TASHKENT INSIDE',notFound:'Страница не найдена',toHome:'На главную',loadErr:'Не удалось загрузить данные. Обновите страницу.',retry:'Обновить',
  foot:'Город изнутри — для жителей и гостей Ташкента.',admin:'Вход для редактора',credit:'Фото',menu:'Меню'},
 uz:{home:'Bosh sahifa',catalog:'Joylar',deals:'Chegirmalar',events:'Tadbirlar',add:'Biznes qo‘shish',
  eyebrow:'Shahar platformasi',h1a:'Toshkent',h1b:'ichkaridan',lead:'Qayta borgingiz keladigan joylar: taom, xaridlar, go‘zallik, hordiq, chegirmalar va tadbirlar — bitta shahar, bitta sahifada.',
  search:'Joy, taom yoki xizmat qidiring…',find:'Izlash',explore:'Turkumlar',explore2:'Bugun nima izlaymiz?',featured:'Tahririyat tanlovi',all:'Hammasi',
  hot:'Hozir foydali',soon:'Afisha',soon2:'Yaqin tadbirlar',ctaT:'Sizning joyingiz shu yerda bo‘lishi kerak',ctaP:'Muassasangiz haqida yozing — bog‘lanib, kartochka tayyorlaymiz.',ctaB:'Ariza yuborish',
  catalogT:'Barcha joylar',allCats:'Hammasi',district:'Barcha tumanlar',anyPrice:'Istalgan narx',sort:'Avval tavsiya etilgan',sortName:'Nomi bo‘yicha',sortPrice:'Avval hamyonbop',
  onlyDeals:'Faqat chegirmalilar',found:'Topildi',empty:'Hech narsa topilmadi. So‘rov yoki filtrlarni o‘zgartiring.',reset:'Filtrlarni tozalash',
  back:'Ro‘yxatga qaytish',address:'Manzil',hours:'Ish vaqti',contacts:'Aloqa',price:'O‘rtacha chek',call:'Qo‘ng‘iroq',route:'Xaritada ochish',site:'Sayt',share:'Ulashish',copied:'Havola nusxalandi',
  demo:'Namuna',demoNote:'Bu namunaviy kartochka: nomi, manzili va aloqa ma’lumotlari o‘ylab topilgan.',placeDeals:'Shu joyning aksiya va tadbirlari',similar:'O‘xshash joylar',photo:'Surat',
  until:'gacha',noEvents:'Hozircha rejalashtirilgan tadbir yo‘q.',noDeals:'Hozircha amaldagi chegirma yo‘q.',dealsT:'Chegirmalar',eventsT:'Tadbirlar',more:'Batafsil',
  formT:'Biznesni joylashtirish',formP:'Anketani to‘ldiring. Tugma Telegramni tayyor matn bilan ochadi — «Yuborish»ni bosish qoladi.',
  fName:'Muassasa nomi',fCat:'Turkum',fPerson:'Ismingiz',fPhone:'Telefon',fAddr:'Manzil',fDesc:'Biznes haqida qisqacha',fSend:'Telegramni ochib yuborish',fCopy:'Ariza matnini nusxalash',fEmail:'Pochta orqali yuborish',
  fDone:'Telegram ochildi. Ariza chatda «Yuborish»ni bosganingizdan keyingina bizga yetib keladi.',fCopied:'Ariza matni nusxalandi',fPreview:'Arizangiz matni',fPhoneErr:'Raqamni to‘liq kiriting, masalan +998 90 123-45-67',noChannel:'Ariza qabul qilish hali sozlanmagan.',
  reqTitle:'Joylashtirish uchun ariza — TASHKENT INSIDE',notFound:'Sahifa topilmadi',toHome:'Bosh sahifaga',loadErr:'Ma’lumotlarni yuklab bo‘lmadi. Sahifani yangilang.',retry:'Yangilash',
  foot:'Shahar ichkaridan — Toshkent aholisi va mehmonlari uchun.',admin:'Muharrir kirishi',credit:'Surat',menu:'Menyu'}
};
const HERO = ['chorsu','minor','hazrati-imam'];
let DB = null, lang = store.get('ti-lang') === 'uz' ? 'uz' : 'ru', heroTimer = null, lastList = '#/catalog';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const t = k => I[lang][k] ?? k;
const L = o => o ? (o[lang] || o.ru || o.uz || '') : '';
const norm = s => String(s).toLowerCase().replace(/ё/g,'е').replace(/[‘’ʻʼ'`]/g,'');
const app = $('#app');
const districtName = k => DISTRICTS[k] ? DISTRICTS[k][lang === 'ru' ? 0 : 1] : '';
const catName = k => CATS[k] ? CATS[k][lang] : '';
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const place = id => DB.places.find(p => p.id === id);
const deals = type => DB.deals.filter(d => d.type === type && isActive(d)).sort((a,b) => (a.start||a.end||'9').localeCompare(b.start||b.end||'9'));
const fmtDate = s => s ? new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'uz-Latn-UZ', {day:'numeric',month:'long',timeZone:'UTC'}).format(new Date(s+'T00:00:00Z')) : '';
const MONTHS_UZ = ['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
const date = s => !s ? '' : lang === 'uz' ? `${+s.slice(8)}-${MONTHS_UZ[+s.slice(5,7)-1]}` : fmtDate(s);
const img = (url, alt, cls='') => `<div class="ph ${cls}">${safeUrl(url) ? `<img src="${esc(safeUrl(url))}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : ''}</div>`;

function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 3200); }
async function copy(text){
  try{ await navigator.clipboard.writeText(text); return true; }
  catch(e){ const a = document.createElement('textarea'); a.value = text; document.body.append(a); a.select(); let ok = false; try{ ok = document.execCommand('copy'); }catch(_){} a.remove(); return ok; }
}

function chrome(path){
  document.documentElement.lang = lang;
  const nav = [['#/catalog',t('catalog'),'catalog'],['#/discounts',t('deals'),'discounts'],['#/events',t('events'),'events']];
  $('#header').innerHTML = `<div class="wrap bar">
    <a class="logo" href="#/">TASHKENT<i>INSIDE</i></a>
    <nav class="nav" id="nav">${nav.map(n => `<a href="${n[0]}" class="${path===n[2]?'on':''}">${n[1]}</a>`).join('')}<a href="#/add" class="nav-add">${t('add')}</a></nav>
    <div class="tools">
      <div class="lang" role="group" aria-label="Til / Язык">${['ru','uz'].map(l => `<button type="button" data-lang="${l}" class="${l===lang?'on':''}" aria-pressed="${l===lang}">${l.toUpperCase()}</button>`).join('')}</div>
      <button type="button" class="burger" aria-label="${t('menu')}" aria-expanded="false"><span></span><span></span></button>
    </div></div>`;
  const s = DB.settings || {}, links = [];
  if (tgUser(s.telegram)) links.push(`<a href="https://t.me/${tgUser(s.telegram)}" target="_blank" rel="noopener">Telegram</a>`);
  if (igUser(s.instagram)) links.push(`<a href="https://instagram.com/${igUser(s.instagram)}" target="_blank" rel="noopener">Instagram</a>`);
  if (s.phone) links.push(`<a href="tel:${esc(s.phone.replace(/[^\d+]/g,''))}">${esc(s.phone)}</a>`);
  if (s.email) links.push(`<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>`);
  $('#footer').innerHTML = `<div class="wrap foot">
    <div><a class="logo" href="#/">TASHKENT<i>INSIDE</i></a><p>${t('foot')}</p></div>
    <div class="foot-col">${Object.keys(CATS).map(k => `<a href="#/catalog?cat=${k}">${catName(k)}</a>`).join('')}</div>
    <div class="foot-col">${links.join('')}<a href="#/add">${t('add')}</a><a href="admin.html">${t('admin')}</a></div>
  </div><div class="wrap legal">© ${today().slice(0,4)} TASHKENT INSIDE</div>`;
}

function card(p){
  const d = deals('discount').find(x => x.placeId === p.id);
  return `<a class="card reveal" href="#/place/${encodeURIComponent(p.id)}">
    <div class="card-media">${img(p.image, L(p.name))}
      <div class="tags">${d && d.value ? `<span class="tag hot">${esc(d.value)}</span>` : ''}${p.demo ? `<span class="tag">${t('demo')}</span>` : ''}</div></div>
    <div class="card-meta"><span>${esc(catName(p.category))}</span>${p.price ? `<span>${'$'.repeat(p.price)}</span>` : ''}</div>
    <h3>${esc(L(p.name))}</h3><p>${esc(L(p.short))}</p>
    <address>${esc(L(p.address))}</address></a>`;
}
function dealCard(d){
  const p = place(d.placeId);
  const when = d.type === 'event' ? [date(d.start), d.end && d.end !== d.start ? date(d.end) : ''].filter(Boolean).join(' — ')
    : d.end ? (lang === 'ru' ? `${t('until')} ${date(d.end)} ${d.end.slice(0,4)}` : `${date(d.end)} ${d.end.slice(0,4)} ${t('until')}`) : '';
  const tag = p ? 'a' : 'div';
  return `<${tag} class="deal reveal" ${p ? `href="#/place/${encodeURIComponent(p.id)}"` : ''}>
    ${img(d.image || p?.image, L(d.title))}
    <div class="deal-body">
      <div class="card-meta"><span>${p ? esc(L(p.name)) : ''}</span>${d.demo ? `<span>${t('demo')}</span>` : ''}</div>
      ${d.value ? `<strong>${esc(d.value)}</strong>` : d.type === 'event' && d.start ? `<strong>${+d.start.slice(8)}<small>${esc(date(d.start).replace(/^\d+[\s-]*/,''))}</small></strong>` : ''}
      <h3>${esc(L(d.title))}</h3><p>${esc(L(d.description))}</p><em>${esc(when)}</em></div></${tag}>`;
}
const head = (eyebrow, title, href) => `<div class="sec-head reveal"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div>${href ? `<a class="link" href="${href}">${t('all')} →</a>` : ''}</div>`;

function home(){
  const slides = [...HERO.map(place).filter(Boolean)];
  if (!slides.length) slides.push(...DB.places.slice(0,3));
  const feat = DB.places.filter(p => p.featured).slice(0,6);
  const ds = deals('discount').slice(0,3), ev = deals('event').slice(0,3);
  app.innerHTML = `
  <section class="hero">
    <div class="hero-slides">${slides.map((p,i) => `<div class="slide ${i?'':'on'}">${safeUrl(p.image) ? `<img src="${esc(safeUrl(p.image))}" alt="${esc(L(p.name))}" onerror="this.remove()">` : ''}
      ${p.credit ? `<a class="credit" href="${esc(safeUrl(p.credit.url))}" target="_blank" rel="noopener">${t('credit')}: ${esc(p.credit.author)}</a>` : ''}</div>`).join('')}</div>
    <div class="wrap hero-in">
      <span class="eyebrow">${t('eyebrow')}</span>
      <h1><span>${t('h1a')}</span><em>${t('h1b')}</em></h1>
      <p>${t('lead')}</p>
      <form class="search" id="heroSearch" role="search"><input type="search" name="q" placeholder="${t('search')}" aria-label="${t('search')}"><button class="btn">${t('find')}</button></form>
    </div>
  </section>
  <section class="wrap sec">${head(t('explore'), t('explore2'))}
    <div class="cats">
      ${Object.entries(CATS).map(([k,c]) => `<a class="cat reveal" href="#/catalog?cat=${k}">${icon(c.icon)}<b>${c[lang]}</b><span>${DB.places.filter(p=>p.category===k).length}</span></a>`).join('')}
      <a class="cat accent reveal" href="#/discounts">${icon('M5 19 19 5M7.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm9 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z')}<b>${t('deals')}</b><span>${deals('discount').length}</span></a>
      <a class="cat accent reveal" href="#/events">${icon('M4 6h16v14H4zM4 10h16M8 3v5m8-5v5')}<b>${t('events')}</b><span>${deals('event').length}</span></a>
    </div></section>
  ${feat.length ? `<section class="wrap sec">${head(t('featured'), t('catalogT'), '#/catalog')}<div class="grid">${feat.map(card).join('')}</div></section>` : ''}
  ${ds.length ? `<section class="band"><div class="wrap sec">${head(t('hot'), t('dealsT'), '#/discounts')}<div class="deals">${ds.map(dealCard).join('')}</div></div></section>` : ''}
  ${ev.length ? `<section class="wrap sec">${head(t('soon'), t('soon2'), '#/events')}<div class="deals">${ev.map(dealCard).join('')}</div></section>` : ''}
  <section class="wrap sec"><div class="cta reveal"><h2>${t('ctaT')}</h2><p>${t('ctaP')}</p><a class="btn light" href="#/add">${t('ctaB')}</a></div></section>`;
  $('#heroSearch').onsubmit = e => { e.preventDefault(); location.hash = '#/catalog?q=' + encodeURIComponent(e.target.q.value.trim()); };
  const els = $$('.slide');
  if (els.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    let i = 0; heroTimer = setInterval(() => { els[i].classList.remove('on'); i = (i+1) % els.length; els[i].classList.add('on'); }, 6000);
  }
}

function catalog(params){
  const f = {q:params.get('q')||'', cat:params.get('cat')||'', district:params.get('d')||'', price:params.get('p')||'', sort:params.get('s')||'', deals:params.get('deals')==='1'};
  const opt = (v,l,cur) => `<option value="${v}" ${v===cur?'selected':''}>${l}</option>`;
  app.innerHTML = `<section class="wrap page">
    <span class="eyebrow">TASHKENT INSIDE</span><h1 class="title" id="catTitle"></h1>
    <div class="filters">
      <div class="search flat"><input type="search" id="q" placeholder="${t('search')}" aria-label="${t('search')}" value="${esc(f.q)}"></div>
      <div class="chips" id="chips">${[['',t('allCats')],...Object.keys(CATS).map(k=>[k,catName(k)])].map(([k,l]) => `<button type="button" data-cat="${k}">${l}</button>`).join('')}</div>
      <div class="selects">
        <select id="district" aria-label="${t('district')}">${opt('',t('district'),f.district)}${Object.keys(DISTRICTS).map(k=>opt(k,districtName(k),f.district)).join('')}</select>
        <select id="price" aria-label="${t('price')}">${opt('',t('anyPrice'),f.price)}${['1','2','3'].map(v=>opt(v,'$'.repeat(+v),f.price)).join('')}</select>
        <select id="sort">${opt('',t('sort'),f.sort)}${opt('name',t('sortName'),f.sort)}${opt('price',t('sortPrice'),f.sort)}</select>
        <label class="check"><input type="checkbox" id="onlyDeals" ${f.deals?'checked':''}><span>${t('onlyDeals')}</span></label>
      </div>
    </div>
    <p class="count" id="count" aria-live="polite"></p><div id="results"></div></section>`;
  const run = () => {
    const words = norm(f.q).split(/\s+/).filter(Boolean);
    const discounted = new Set(deals('discount').map(d=>d.placeId));
    let list = DB.places.filter(p => {
      const hay = norm([p.name, p.short, p.description, p.address].flatMap(o=>o?[o.ru,o.uz]:[]).concat(CATS[p.category]?.ru, CATS[p.category]?.uz, ...(DISTRICTS[p.district]||[])).join(' '));
      return (!f.cat || p.category===f.cat) && (!f.district || p.district===f.district) && (!f.price || String(p.price)===f.price)
        && (!f.deals || discounted.has(p.id)) && words.every(w => hay.includes(w));
    });
    if (f.sort==='name') list.sort((a,b)=>L(a.name).localeCompare(L(b.name), lang));
    else if (f.sort==='price') list.sort((a,b)=>(a.price||0)-(b.price||0));
    else list.sort((a,b)=>(b.featured?1:0)-(a.featured?1:0));
    $('#catTitle').textContent = f.cat ? catName(f.cat) : t('catalogT');
    $$('#chips button').forEach(b => { b.classList.toggle('on', b.dataset.cat===f.cat); b.setAttribute('aria-pressed', b.dataset.cat===f.cat); });
    $('#count').textContent = `${t('found')}: ${list.length}`;
    $('#results').innerHTML = list.length ? `<div class="grid">${list.map(card).join('')}</div>` : `<div class="empty"><p>${t('empty')}</p><button type="button" class="btn" id="reset">${t('reset')}</button></div>`;
    const r = $('#reset'); if (r) r.onclick = () => { if (location.hash === '#/catalog') render(); else location.hash = '#/catalog'; };
    const u = new URLSearchParams();
    if (f.q) u.set('q',f.q); if (f.cat) u.set('cat',f.cat); if (f.district) u.set('d',f.district); if (f.price) u.set('p',f.price); if (f.sort) u.set('s',f.sort); if (f.deals) u.set('deals','1');
    lastList = '#/catalog' + (u.size ? '?'+u : '');
    history.replaceState(null,'',lastList);
    observe();
  };
  $('#q').oninput = e => { f.q = e.target.value; run(); };
  $('#chips').onclick = e => { const b = e.target.closest('button'); if (b){ f.cat = b.dataset.cat; run(); } };
  $('#district').onchange = e => { f.district = e.target.value; run(); };
  $('#price').onchange = e => { f.price = e.target.value; run(); };
  $('#sort').onchange = e => { f.sort = e.target.value; run(); };
  $('#onlyDeals').onchange = e => { f.deals = e.target.checked; run(); };
  run();
}

function placePage(id){
  const p = place(id);
  if (!p) return notFound();
  document.title = `${L(p.name)} — TASHKENT INSIDE`;
  const photos = [p.image, ...(p.gallery||[])].filter(safeUrl);
  const actions = [];
  const phone = String(p.phone||'').replace(/[^\d+]/g,'');
  if (!p.demo){
    if (phone) actions.push(`<a class="btn" href="tel:${esc(phone)}">${t('call')}</a>`);
    if (tgUser(p.telegram)) actions.push(`<a class="btn ghost" target="_blank" rel="noopener" href="https://t.me/${tgUser(p.telegram)}">Telegram</a>`);
    if (igUser(p.instagram)) actions.push(`<a class="btn ghost" target="_blank" rel="noopener" href="https://instagram.com/${igUser(p.instagram)}">Instagram</a>`);
    if (safeUrl(p.website)) actions.push(`<a class="btn ghost" target="_blank" rel="noopener" href="${esc(safeUrl(p.website))}">${t('site')}</a>`);
    const q = p.mapQuery || [L(p.name), L(p.address), 'Tashkent'].join(', ');
    actions.push(`<a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}">${t('route')}</a>`);
  }
  actions.push(`<button type="button" class="btn ghost" id="share">${t('share')}</button>`);
  const own = DB.deals.filter(d => d.placeId===p.id && isActive(d));
  const similar = DB.places.filter(x => x.category===p.category && x.id!==p.id).slice(0,3);
  const row = (k,v) => v ? `<div class="row"><dt>${k}</dt><dd>${v}</dd></div>` : '';
  app.innerHTML = `<article class="wrap page">
    <a class="link" href="${esc(lastList)}">← ${t('back')}</a>
    <div class="place-hero" id="mainPhoto">${img(photos[0], L(p.name))}</div>
    ${p.credit && p.image ? `<a class="credit static" href="${esc(safeUrl(p.credit.url))}" target="_blank" rel="noopener">${t('credit')}: ${esc(p.credit.author)} · Wikimedia Commons</a>` : ''}
    ${photos.length>1 ? `<div class="thumbs">${photos.map((u,i)=>`<button type="button" data-src="${esc(u)}" class="${i?'':'on'}" aria-label="${t('photo')} ${i+1}">${img(u,'')}</button>`).join('')}</div>` : ''}
    <div class="place-grid">
      <div><span class="eyebrow">${esc(catName(p.category))}${p.district?' · '+districtName(p.district):''}</span>
        <h1 class="title">${esc(L(p.name))}</h1><p class="big">${esc(L(p.short))}</p>
        <p class="text">${esc(L(p.description))}</p>${p.demo?`<p class="note">${t('demoNote')}</p>`:''}</div>
      <aside class="info"><dl>
        ${row(t('address'), esc(L(p.address)))}${row(t('hours'), esc(L(p.hours)))}
        ${row(t('price'), p.price?'$'.repeat(p.price):'')}${row(t('contacts'), esc(p.phone))}</dl>
        <div class="actions">${actions.join('')}</div></aside>
    </div>
    ${own.length ? `<div class="sec">${head(t('hot'), t('placeDeals'))}<div class="deals">${own.map(dealCard).join('')}</div></div>` : ''}
    ${similar.length ? `<div class="sec">${head(esc(catName(p.category)), t('similar'))}<div class="grid">${similar.map(card).join('')}</div></div>` : ''}
  </article>`;
  $$('.thumbs button').forEach(b => b.onclick = () => { $('#mainPhoto').innerHTML = img(b.dataset.src, L(p.name)); $$('.thumbs button').forEach(x=>x.classList.toggle('on',x===b)); });
  $('#share').onclick = async () => {
    if (navigator.share){ try{ await navigator.share({title:L(p.name), url:location.href}); return; }catch(e){ if (e.name==='AbortError') return; } }
    if (await copy(location.href)) toast(t('copied'));
  };
}

function listPage(type){
  const list = deals(type), title = type==='event' ? t('eventsT') : t('dealsT');
  app.innerHTML = `<section class="wrap page"><span class="eyebrow">TASHKENT INSIDE</span><h1 class="title">${title}</h1>
    ${list.length ? `<div class="deals">${list.map(dealCard).join('')}</div>` : `<div class="empty"><p>${type==='event'?t('noEvents'):t('noDeals')}</p><a class="btn" href="#/catalog">${t('catalog')}</a></div>`}</section>`;
}

function addPage(){
  const s = DB.settings || {}, tg = tgUser(s.telegram);
  const field = (n,l,extra='') => `<label class="field"><span>${l}</span><input name="${n}" required maxlength="120" ${extra}></label>`;
  app.innerHTML = `<section class="wrap page narrow"><span class="eyebrow">TASHKENT INSIDE</span><h1 class="title">${t('formT')}</h1>
    <p class="big">${tg || s.email ? t('formP') : t('noChannel')}</p>
    ${tg || s.email ? `<form id="reqForm" class="form">
      ${field('biz',t('fName'))}
      <label class="field"><span>${t('fCat')}</span><select name="cat">${Object.keys(CATS).map(k=>`<option value="${k}">${catName(k)}</option>`).join('')}</select></label>
      ${field('person',t('fPerson'),'autocomplete="name"')}
      ${field('phone',t('fPhone'),'type="tel" inputmode="tel" autocomplete="tel" placeholder="+998 90 123-45-67"')}
      ${field('addr',t('fAddr'))}
      <label class="field full"><span>${t('fDesc')}</span><textarea name="desc" rows="4" maxlength="800" required></textarea></label>
      <div class="actions full">
        ${tg?`<button class="btn" value="tg">${t('fSend')}</button>`:''}
        ${s.email?`<button class="btn ghost" value="mail">${t('fEmail')}</button>`:''}
        <button class="btn ghost" value="copy">${t('fCopy')}</button></div>
      <div class="full" id="done" hidden><p class="note" id="doneMsg"></p><label class="field"><span>${t('fPreview')}</span><textarea id="preview" rows="8" readonly></textarea></label></div>
    </form>` : ''}</section>`;
  const form = $('#reqForm'); if (!form) return;
  form.phone.oninput = () => form.phone.setCustomValidity('');
  form.phone.onchange = () => form.phone.setCustomValidity(form.phone.value.replace(/\D/g,'').length >= 9 ? '' : t('fPhoneErr'));
  form.onsubmit = async e => {
    e.preventDefault();
    if (form.phone.value.replace(/\D/g,'').length < 9){ form.phone.setCustomValidity(t('fPhoneErr')); form.reportValidity(); return; }
    const v = Object.fromEntries(new FormData(form));
    const text = [t('reqTitle'), '', `${t('fName')}: ${v.biz}`, `${t('fCat')}: ${catName(v.cat)}`, `${t('fPerson')}: ${v.person}`, `${t('fPhone')}: ${v.phone}`, `${t('fAddr')}: ${v.addr}`, `${t('fDesc')}: ${v.desc}`].join('\n');
    const how = e.submitter?.value || (tg ? 'tg' : 'mail');
    $('#done').hidden = false; $('#preview').value = text;
    if (how==='tg'){ window.open(`https://t.me/${tg}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); $('#doneMsg').textContent = t('fDone'); }
    else if (how==='mail'){ location.href = `mailto:${s.email}?subject=${encodeURIComponent(t('reqTitle'))}&body=${encodeURIComponent(text)}`; $('#doneMsg').textContent = t('fPreview'); }
    else { const ok = await copy(text); $('#doneMsg').textContent = ok ? t('fCopied') : t('fPreview'); }
    $('#done').scrollIntoView({behavior:'smooth', block:'nearest'});
  };
}

function notFound(){ app.innerHTML = `<section class="wrap page"><h1 class="title">${t('notFound')}</h1><a class="btn" href="#/">${t('toHome')}</a></section>`; }

let io;
function observe(){
  if (!('IntersectionObserver' in window)){ $$('.reveal').forEach(e=>e.classList.add('in')); return; }
  io ||= new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -5% 0px'});
  $$('.reveal:not(.in)').forEach((el,i) => { el.style.transitionDelay = (i%3)*80 + 'ms'; io.observe(el); });
}

function render(){
  clearInterval(heroTimer);
  const [path, query=''] = location.hash.replace(/^#\/?/,'').split('?');
  const [page, arg] = path.split('/');
  document.title = 'TASHKENT INSIDE — ' + (lang==='ru' ? 'городская платформа Ташкента' : 'Toshkent shahar platformasi');
  chrome(page);
  document.body.classList.toggle('is-home', !page);
  if (!page) home();
  else if (page==='catalog') catalog(new URLSearchParams(query));
  else if (page==='place'){ let id = ''; try{ id = decodeURIComponent(arg||''); }catch(e){} placePage(id); }
  else if (page==='discounts') listPage('discount');
  else if (page==='events') listPage('event');
  else if (page==='add') addPage();
  else notFound();
  observe();
}

$('#header').addEventListener('click', e => {
  const l = e.target.closest('[data-lang]');
  if (l){ lang = l.dataset.lang; store.set('ti-lang', lang); const y = scrollY; render(); scrollTo(0,y); return; }
  const b = e.target.closest('.burger');
  if (b){ const open = $('#header').classList.toggle('open'); b.setAttribute('aria-expanded', open); }
  else if (e.target.closest('.nav a')) $('#header').classList.remove('open');
});
addEventListener('scroll', () => $('#header').classList.toggle('solid', scrollY > 30), {passive:true});
addEventListener('hashchange', () => { $('#header').classList.remove('open'); render(); scrollTo(0,0); });

async function start(){
  try{
    const r = await fetch('data.json?v=' + Date.now(), {cache:'no-store'});
    if (!r.ok) throw new Error(r.status);
    DB = await r.json();
    render();
  }catch(e){
    console.error(e);
    app.innerHTML = `<section class="wrap page"><h1 class="title">TASHKENT INSIDE</h1><p class="big">${t('loadErr')}</p><button class="btn" onclick="location.reload()">${t('retry')}</button></section>`;
  }
}
start();
