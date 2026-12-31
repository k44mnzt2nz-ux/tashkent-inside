'use strict';
/* Админ-панель без сервера: изменения записываются в репозиторий через бесплатный GitHub API. */
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];
const root = $('#root');
let cfg = null, DB = null, tab = 'places', busy = false;

function toast(m){ const e=$('#toast'); e.textContent=m; e.classList.add('show'); clearTimeout(e._t); e._t=setTimeout(()=>e.classList.remove('show'),5000); }
const session = { get(){ try{ return sessionStorage.getItem('ti-admin'); }catch(e){ return null; } }, set(v){ try{ sessionStorage.setItem('ti-admin',v); }catch(e){} }, del(){ try{ sessionStorage.removeItem('ti-admin'); }catch(e){} } };

/* ---------- GitHub API ---------- */
async function gh(path, opts={}){
  let r;
  try{
    r = await fetch(`https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}${path}`, {
      ...opts, cache:'no-store',
      headers:{Accept:'application/vnd.github+json', Authorization:`Bearer ${cfg.token}`, ...(opts.body?{'Content-Type':'application/json'}:{})}
    });
  }catch(e){ throw new Error('Нет связи с GitHub. Проверьте интернет.'); }
  if (!r.ok){
    const msg = {401:'Токен неверный или просрочен.',403:'Нет доступа: у токена должно быть право Contents → Read and write.',404:'Не найден репозиторий, ветка или data.json. Проверьте данные входа.',409:'Конфликт версий — повторите сохранение.',422:'GitHub отклонил запрос. Повторите сохранение.'}[r.status];
    const err = new Error(msg || `Ошибка GitHub ${r.status}`); err.status = r.status; throw err;
  }
  return r.json();
}
const toB64 = bytes => { let s=''; for(let i=0;i<bytes.length;i+=0x8000) s+=String.fromCharCode(...bytes.subarray(i,i+0x8000)); return btoa(s); };
const fromB64 = b => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g,'')), c=>c.charCodeAt(0)));
const ref = () => cfg.branch ? `?ref=${encodeURIComponent(cfg.branch)}` : '';
async function loadData(){
  const f = await gh('/contents/data.json' + ref());
  // файлы больше 1 МБ API отдаёт без содержимого — берём blob
  const content = f.content ? f.content : (await gh('/git/blobs/' + f.sha)).content;
  const data = JSON.parse(fromB64(content));
  data.places ||= []; data.deals ||= []; data.settings ||= {};
  return {data, sha:f.sha};
}
/* Каждое изменение применяется к самой свежей версии файла */
async function commit(change, message){
  for (let attempt=0;;attempt++){
    const {data, sha} = await loadData();
    change(data);
    try{
      await gh('/contents/data.json', {method:'PUT', body:JSON.stringify({message, sha, content:toB64(new TextEncoder().encode(JSON.stringify(data,null,1))), ...(cfg.branch?{branch:cfg.branch}:{})})});
      DB = data; return;
    }catch(e){ if (e.status!==409 || attempt>=2) throw e; }
  }
}
/* Сжимаем фото в браузере и кладём в папку uploads */
async function upload(file){
  const url = URL.createObjectURL(file);
  try{
    const im = new Image(); im.src = url;
    try{ await im.decode(); }catch(e){ throw new Error('Не удалось прочитать фото. Используйте JPG или PNG.'); }
    const k = Math.min(1, 1600/Math.max(im.naturalWidth, im.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth*k); c.height = Math.round(im.naturalHeight*k);
    const x = c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height);
    const content = c.toDataURL('image/jpeg', .82).split(',')[1];
    const path = `uploads/${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}.jpg`;
    await gh('/contents/'+path, {method:'PUT', body:JSON.stringify({message:'Загружено фото', content, ...(cfg.branch?{branch:cfg.branch}:{})})});
    return path;
  } finally { URL.revokeObjectURL(url); }
}
async function run(btn, fn){
  if (busy) return; busy = true; const label = btn?.textContent;
  if (btn){ btn.disabled = true; btn.textContent = 'Подождите…'; }
  try{ await fn(); }catch(e){ console.error(e); toast(e.message); }
  finally{ busy = false; if (btn?.isConnected){ btn.disabled=false; btn.textContent=label; } }
}

/* ---------- Вход ---------- */
function guessRepo(){
  const m = location.hostname.match(/^([^.]+)\.github\.io$/i);
  if (!m) return {owner:'', repo:''};
  return {owner:m[1], repo:location.pathname.split('/').filter(Boolean).filter(s=>!s.endsWith('.html'))[0] || location.hostname};
}
function login(){
  const g = guessRepo();
  root.innerHTML = `<a class="link" href="index.html">← На сайт</a><h1>Админ-панель</h1>
  <div class="box"><p><b>Как получить ключ доступа (один раз)</b></p><ol>
    <li>Откройте <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">страницу создания токена GitHub</a>.</li>
    <li>Название любое, срок — например 90 дней.</li>
    <li>Repository access → <b>Only select repositories</b> → выберите репозиторий этого сайта.</li>
    <li>Permissions → добавьте <b>Contents</b> и выберите <b>Read and write</b>.</li>
    <li>Нажмите Generate token, скопируйте и вставьте ниже.</li></ol></div>
  <form class="form" id="login">
    <label class="field"><span>Логин GitHub</span><input name="owner" required value="${esc(g.owner)}" autocapitalize="off" autocorrect="off"></label>
    <label class="field"><span>Репозиторий</span><input name="repo" required value="${esc(g.repo)}" autocapitalize="off" autocorrect="off"></label>
    <label class="field full"><span>Токен</span><input name="token" type="password" required autocomplete="current-password" autocapitalize="off"></label>
    <label class="field full"><span>Ветка <span class="hint">(оставьте пустым для основной)</span></span><input name="branch" autocapitalize="off"></label>
    <label class="check full"><input type="checkbox" name="remember"><span>Запомнить на этом устройстве (только на личном телефоне)</span></label>
    <div class="full"><button class="btn">Войти</button></div>
  </form>`;
  $('#login').onsubmit = e => { e.preventDefault(); const f = e.target;
    run(e.submitter || $('button',f), async () => {
      cfg = {owner:f.owner.value.trim(), repo:f.repo.value.trim(), token:f.token.value.trim(), branch:f.branch.value.trim()};
      DB = (await loadData()).data;
      const s = JSON.stringify(cfg);
      f.remember.checked ? store.set('ti-admin', s) : session.set(s);
      list();
    });
  };
}
function logout(){ store.del('ti-admin'); session.del(); cfg = DB = null; login(); }

/* ---------- Списки ---------- */
function list(){
  const tabs = {places:'Заведения', deals:'Акции и события', settings:'Контакты сайта'};
  root.innerHTML = `<div class="top"><a class="link" href="index.html">← На сайт</a><button type="button" class="link" id="out">Выйти</button></div>
    <h1>Админ-панель</h1>
    <p class="status">После сохранения изменения появятся на сайте через 1–2 минуты, когда GitHub Pages обновит страницу.</p>
    <div class="chips tabs">${Object.entries(tabs).map(([k,v])=>`<button type="button" data-tab="${k}" class="${k===tab?'on':''}">${v}</button>`).join('')}</div><div id="body"></div>`;
  $('#out').onclick = logout;
  $$('.tabs button').forEach(b => b.onclick = () => { tab = b.dataset.tab; list(); });
  const body = $('#body');
  if (tab==='settings') return settings(body);
  const isPlace = tab==='places';
  body.innerHTML = `<button type="button" class="btn" id="new">+ ${isPlace?'Добавить заведение':'Добавить акцию или событие'}</button>
    <div class="field" style="margin:14px 0"><input type="search" id="find" placeholder="Поиск по названию"></div><div id="items"></div>`;
  $('#new').onclick = () => isPlace ? editPlace() : editDeal();
  const draw = () => {
    const q = $('#find').value.toLowerCase();
    const items = DB[tab].filter(x => [(isPlace?x.name:x.title)?.ru, (isPlace?x.name:x.title)?.uz].join(' ').toLowerCase().includes(q));
    $('#items').innerHTML = items.map(x => {
      const p = isPlace ? x : DB.places.find(p=>p.id===x.placeId);
      const sub = isPlace ? `${CATS[x.category]?.ru||''}${x.demo?' · демо':''}` : `${x.type==='event'?'Событие':'Скидка'} · ${p?p.name.ru:'без заведения'}${isActive(x)?'':' · ЗАВЕРШЕНО'}${x.demo?' · демо':''}`;
      const src = safeUrl(x.image || p?.image);
      return `<div class="item"><div class="ph">${src?`<img src="${esc(src)}" alt="" onerror="this.remove()">`:''}</div>
        <div><b>${esc((isPlace?x.name:x.title).ru)}</b><small>${esc(sub)}</small></div>
        <div class="actions"><button type="button" class="btn ghost" data-edit="${esc(x.id)}">Изменить</button><button type="button" class="btn danger" data-del="${esc(x.id)}">Удалить</button></div></div>`;
    }).join('') || '<div class="empty">Пока пусто</div>';
    $$('[data-edit]').forEach(b => b.onclick = () => (isPlace?editPlace:editDeal)(DB[tab].find(x=>x.id===b.dataset.edit)));
    $$('[data-del]').forEach(b => b.onclick = () => {
      const id = b.dataset.del, kind = tab;
      if (!confirm(isPlace ? 'Удалить заведение вместе с его акциями и событиями?' : 'Удалить эту запись?')) return;
      run(b, async () => {
        await commit(d => { d[kind] = d[kind].filter(x=>x.id!==id); if (kind==='places') d.deals = d.deals.filter(x=>x.placeId!==id); }, 'Удаление записи');
        toast('Удалено'); list();
      });
    });
  };
  $('#find').oninput = draw; draw();
}

/* ---------- Формы ---------- */
const inp = (name,label,val='',extra='',cls='') => `<label class="field ${cls}"><span>${label}</span><input name="${name}" value="${esc(val)}" ${extra}></label>`;
const area = (name,label,val='') => `<label class="field full"><span>${label}</span><textarea name="${name}" rows="4">${esc(val)}</textarea></label>`;
const sel = (name,label,opts,val) => `<label class="field"><span>${label}</span><select name="${name}">${opts.map(([v,l])=>`<option value="${esc(v)}" ${String(v)===String(val)?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
const chk = (name,label,on) => `<label class="check full"><input type="checkbox" name="${name}" ${on?'checked':''}><span>${label}</span></label>`;
const bi = (f,k) => ({ru:f[k+'_ru'].value.trim(), uz:f[k+'_uz'].value.trim() || f[k+'_ru'].value.trim()});
const newId = () => 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const photoField = val => `<div class="field full"><span>Фото</span><input type="file" name="file" accept="image/*">
  <span class="hint">Загрузите своё фото (только то, на которое у вас есть права) или вставьте ссылку:</span>
  <input name="image" value="${esc(val)}" placeholder="https://…">
  ${safeUrl(val)?`<img class="preview" src="${esc(safeUrl(val))}" alt="">`:''}</div>`;
const checkImage = v => { if (v && !safeUrl(v)) throw new Error('Ссылка на фото должна начинаться с https://'); return v; };
function formShell(title, inner){
  root.innerHTML = `<button type="button" class="link" id="back">← К списку</button><h1>${title}</h1><form class="form" id="edit">${inner}
    <div class="full sticky"><button class="btn">Сохранить</button> <button type="button" class="btn ghost" id="cancel">Отмена</button></div></form>`;
  $('#back').onclick = $('#cancel').onclick = () => { if (!busy) list(); };
  scrollTo(0,0);
  return $('#edit');
}

function editPlace(p){
  const isNew = !p; p = p || {name:{},short:{},description:{},address:{},hours:{},gallery:[],category:'restaurants',district:'mirabad',price:2};
  let gallery = [...(p.gallery||[])];
  const two = (k,l,req) => inp(k+'_ru', l+' (RU)', p[k]?.ru, req?'required':'') + inp(k+'_uz', l+' (UZ)', p[k]?.uz);
  const f = formShell(isNew?'Новое заведение':'Изменить заведение', `
    ${two('name','Название',true)}
    ${sel('category','Категория',Object.entries(CATS).map(([k,v])=>[k,v.ru]),p.category)}
    ${sel('district','Район',Object.entries(DISTRICTS).map(([k,v])=>[k,v[0]]),p.district)}
    ${two('short','Короткое описание',true)}
    ${area('description_ru','Описание (RU)',p.description?.ru)}${area('description_uz','Описание (UZ)',p.description?.uz)}
    ${two('address','Адрес',true)}
    ${two('hours','Часы работы')}
    ${sel('price','Уровень цен',[[0,'Не указывать'],[1,'$'],[2,'$$'],[3,'$$$']],p.price||0)}
    ${inp('phone','Телефон',p.demo?'':p.phone,'type="tel" placeholder="+998 …"')}
    ${inp('telegram','Telegram (username)',p.telegram,'autocapitalize="off"')}
    ${inp('instagram','Instagram (username)',p.instagram,'autocapitalize="off"')}
    ${inp('website','Сайт',p.website,'type="url" placeholder="https://…"')}
    ${inp('mapQuery','Запрос для карты (необязательно)',p.mapQuery)}
    ${photoField(p.image||'')}
    <div class="field full"><span>Дополнительные фото</span><input type="file" name="more" accept="image/*" multiple><div class="gal" id="gal"></div></div>
    ${chk('featured','Показывать в «Выборе редакции» на главной',p.featured)}
    ${chk('demo','Демо-карточка (вымышленные данные, кнопки контактов скрыты)',p.demo)}
    <p class="hint full">Если поле UZ пустое, будет показан русский текст.</p>`);
  const drawGal = () => { $('#gal').innerHTML = gallery.map((u,i)=>`<figure><img src="${esc(safeUrl(u))}" alt=""><button type="button" data-i="${i}" aria-label="Убрать фото">×</button></figure>`).join('');
    $$('#gal button').forEach(b=>b.onclick=()=>{ gallery.splice(+b.dataset.i,1); drawGal(); }); };
  drawGal();
  f.onsubmit = e => { e.preventDefault(); run(e.submitter || $('.sticky .btn',f), async () => {
    let image = checkImage(f.image.value.trim());
    if (f.file.files[0]) image = await upload(f.file.files[0]);
    const extra = []; for (const file of f.more.files) extra.push(await upload(file));
    const obj = {
      id: p.id || newId(), category:f.category.value, district:f.district.value,
      name:bi(f,'name'), short:bi(f,'short'), description:{ru:f.description_ru.value.trim(), uz:f.description_uz.value.trim()||f.description_ru.value.trim()},
      address:bi(f,'address'), hours:bi(f,'hours'), price:+f.price.value,
      phone:f.phone.value.trim(), telegram:tgUser(f.telegram.value), instagram:igUser(f.instagram.value), website:f.website.value.trim(), mapQuery:f.mapQuery.value.trim(),
      image, gallery:[...gallery, ...extra], featured:f.featured.checked, demo:f.demo.checked,
      credit: image === p.image ? (p.credit||null) : null
    };
    await commit(d => { const i = d.places.findIndex(x=>x.id===obj.id); if (i>=0) d.places[i]=obj; else d.places.unshift(obj); }, `${isNew?'Добавлено':'Изменено'} заведение: ${obj.name.ru}`);
    toast('Сохранено. Сайт обновится через 1–2 минуты.'); list();
  }); };
}

function editDeal(x){
  const isNew = !x; x = x || {type:'discount',title:{},description:{},placeId:'',value:'',start:'',end:'',image:''};
  const f = formShell(isNew?'Новая акция или событие':'Изменить', `
    ${sel('type','Тип',[['discount','Скидка / акция'],['event','Событие']],x.type)}
    ${sel('placeId','Заведение',[['','— без заведения —'],...DB.places.map(p=>[p.id,p.name.ru])],x.placeId)}
    ${inp('title_ru','Заголовок (RU)',x.title.ru,'required')}${inp('title_uz','Заголовок (UZ)',x.title.uz)}
    ${area('description_ru','Описание (RU)',x.description?.ru)}${area('description_uz','Описание (UZ)',x.description?.uz)}
    ${inp('value','Размер скидки (например −20%)',x.value,'maxlength="10"')}
    <span></span>
    ${inp('start','Дата начала',x.start,'type="date"')}${inp('end','Дата окончания',x.end,'type="date"')}
    ${photoField(x.image||'')}
    ${chk('demo','Демо-запись',x.demo)}
    <p class="hint full">После даты окончания запись скрывается с сайта. Для события укажите дату начала. Без своего фото берётся фото заведения.</p>`);
  f.onsubmit = e => { e.preventDefault(); run(e.submitter || $('.sticky .btn',f), async () => {
    const type = f.type.value, start = f.start.value;
    let end = f.end.value;
    if (type==='event' && !start) throw new Error('Для события укажите дату начала.');
    if (type==='event' && !end) end = start;
    if (start && end && end < start) throw new Error('Дата окончания раньше даты начала.');
    let image = checkImage(f.image.value.trim());
    if (f.file.files[0]) image = await upload(f.file.files[0]);
    const obj = {id:x.id||newId(), type, placeId:f.placeId.value, title:bi(f,'title'),
      description:{ru:f.description_ru.value.trim(), uz:f.description_uz.value.trim()||f.description_ru.value.trim()},
      value:type==='event'?'':f.value.value.trim(), start, end, image, demo:f.demo.checked};
    await commit(d => { const i=d.deals.findIndex(y=>y.id===obj.id); if (i>=0) d.deals[i]=obj; else d.deals.unshift(obj); }, `${isNew?'Добавлено':'Изменено'}: ${obj.title.ru}`);
    toast('Сохранено. Сайт обновится через 1–2 минуты.'); list();
  }); };
}

function settings(body){
  const s = DB.settings;
  body.innerHTML = `<p class="hint" style="margin-bottom:14px">На этот Telegram (и почту) посетители отправляют заявки на размещение. Они же показаны в подвале сайта.</p>
    <form class="form" id="set">
    ${inp('telegram','Telegram (username)',s.telegram,'autocapitalize="off"')}
    ${inp('email','Email',s.email,'type="email"')}
    ${inp('phone','Телефон',s.phone,'type="tel"')}
    ${inp('instagram','Instagram (username)',s.instagram,'autocapitalize="off"')}
    <div class="full"><button class="btn">Сохранить</button></div></form>`;
  $('#set').onsubmit = e => { e.preventDefault(); const f = e.target; run(e.submitter || $('button',f), async () => {
    const next = {telegram:tgUser(f.telegram.value), email:f.email.value.trim(), phone:f.phone.value.trim(), instagram:igUser(f.instagram.value)};
    if (!next.telegram && !next.email) throw new Error('Оставьте Telegram или email — иначе заявки некуда отправлять.');
    await commit(d => { d.settings = next; }, 'Изменены контакты сайта');
    toast('Контакты сохранены'); list();
  }); };
}

(async function(){
  const saved = session.get() || store.get('ti-admin');
  if (!saved) return login();
  root.innerHTML = '<div class="loading">Загрузка…</div>';
  try{ cfg = JSON.parse(saved); DB = (await loadData()).data; list(); }
  catch(e){ login(); toast(e.message); }
})();
