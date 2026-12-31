/* Общие константы и помощники для сайта и админки */
const CATS = {
  restaurants:{ru:'Рестораны',uz:'Restoranlar',icon:'M7 3v8m-3-8v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 1-3 4-3 7v3h3m0-10v18'},
  cafes:{ru:'Кафе',uz:'Kafelar',icon:'M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zm13 1h1a3 3 0 0 1 0 6h-1M8 3v3m4-3v3'},
  shops:{ru:'Магазины',uz:'Do‘konlar',icon:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2'},
  beauty:{ru:'Красота',uz:'Go‘zallik',icon:'M12 3c1 5 4 8 9 9-5 1-8 4-9 9-1-5-4-8-9-9 5-1 8-4 9-9z'},
  fun:{ru:'Развлечения',uz:'Ko‘ngilochar',icon:'M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 8v10'},
  sights:{ru:'Интересные места',uz:'Qiziqarli joylar',icon:'M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'}
};
const DISTRICTS = {
  almazar:['Алмазарский','Olmazor'], bektemir:['Бектемирский','Bektemir'], mirabad:['Мирабадский','Mirobod'],
  mirzo:['Мирзо-Улугбекский','Mirzo Ulug‘bek'], sergeli:['Сергелийский','Sergeli'], chilanzar:['Чиланзарский','Chilonzor'],
  shaykhantahur:['Шайхантахурский','Shayxontohur'], uchtepa:['Учтепинский','Uchtepa'], yakkasaray:['Яккасарайский','Yakkasaroy'],
  yangihayot:['Янгихаётский','Yangihayot'], yashnabad:['Яшнабадский','Yashnobod'], yunusabad:['Юнусабадский','Yunusobod']
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Разрешаем только безопасные ссылки и пути к картинкам */
const safeUrl = u => { u = String(u ?? '').trim(); return /^https?:\/\//i.test(u) || /^uploads\/[\w.-]+$/.test(u) ? u : ''; };
const today = () => new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Tashkent'}).format(new Date());
const isActive = d => !d.end || d.end >= today();
const tgUser = v => String(v ?? '').trim().replace(/^(https?:\/\/)?(t\.me\/|@)/i, '').replace(/[^\w]/g, '');
const igUser = v => String(v ?? '').trim().replace(/^(https?:\/\/)?(www\.)?(instagram\.com\/|@)/i, '').replace(/[^\w.].*$/, '');
const store = {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} }
};
