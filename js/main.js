/* ===================== Инжир · цветы · декор ===================== */
const WA_PHONE = '79049898383';

/* ---------- Каталог ----------
   price: число в рублях или null («Цена по запросу»).
   img: путь к фото; если файла нет — показывается нежная заглушка. */
const PRODUCTS = [
  { id: 'oblako',    cat: 'author',   name: 'Белое облако',       comp: 'Крупные белые цветы, гипсофила, сухие листья в фирменной упаковке «буфф»', price: null, img: 'images/buket_beloe_oblako.jpg', tone: 'ph--cream' },
  { id: 'paris',     cat: 'author',   name: 'Небо Парижа',        comp: 'Голубая гортензия, крупный аллиум, эустома, ромашки',                      price: null, img: 'images/buket_nebo_parizha.jpg',  tone: 'ph--lilac' },
  { id: 'lunar',     cat: 'author',   name: 'Лунный сад',         comp: 'Гортензия, молюцелла, амарант, каллы — бело-зелёный букет с подвесами',     price: null, img: 'images/ingir_zelenyj_buket.jpg', tone: 'ph--sage' },
  { id: 'duet',      cat: 'author',   name: 'Дуэт',               comp: 'Пара букетов: кремовый и бордовый, со светлыми цветами и сухоцветами',       price: null, img: 'images/ingir_oblozhka_plyush.jpg',          tone: 'ph--pink' },
  { id: 'white-hort', cat: 'mono',    name: 'Белые гортензии',    comp: 'Пышные белые гортензии в белой упаковке с сердечком',                       price: null, img: 'images/ingir_gortenziya_2.jpg',  tone: 'ph--cream' },
  { id: 'shepot',    cat: 'mono',     name: 'Шёпот',              comp: 'Монобукет из белой гипсофилы с кремовой лентой',                           price: null, img: 'images/ingir_gipsofila.jpg',     tone: 'ph--cream' },
  { id: 'hortensia', cat: 'mono',     name: 'Розовая гортензия',  comp: 'Пышная розовая гортензия с бордовой бархатной лентой',                      price: null, img: 'images/buket_gortenziya.jpg',    tone: 'ph--pink' },
  { id: 'protea',    cat: 'monocomp', name: 'Протея',             comp: 'Королевские протеи в вазе — редкий цветок для особенного повода',            price: null, img: 'images/mono_proteya.jpg',       tone: 'ph--soft' },
  { id: 'forsythia', cat: 'monocomp', name: 'Форзиция',           comp: 'Солнечные ветви форзиции в вазе — весна в доме',                            price: null, img: 'images/mono_forziciya.jpg',     tone: 'ph--cream' },
  { id: 'ornitogal', cat: 'monocomp', name: 'Орнитогалум',        comp: 'Белоснежные соцветия орнитогалума в вазе, долго стоят',                     price: null, img: 'images/mono_ornitogalum.jpg',   tone: 'ph--sage' },
  { id: 'autumn',    cat: 'comp',     name: 'Осенний сад',        comp: 'Георгины, космея, львиный зев и базилик в розовой керамической вазе',      price: null, img: 'images/ingir_georginy_v_vaze.jpg', tone: 'ph--pink' },
  { id: 'artichoke', cat: 'comp',     name: 'Артишоки',           comp: 'Композиция с артишоками в корзине с бантом',                               price: null, img: 'images/comp_artishoki.jpg',     tone: 'ph--sage' },
  { id: 'pot',       cat: 'comp',     name: 'Сад в горшке',       comp: 'Розовые пионовидные розы и ветки в глиняном горшке',                       price: null, img: 'images/comp_gorshok.jpg',       tone: 'ph--pink' },
  { id: 'winter',    cat: 'season',   name: 'Зимняя сказка',      comp: 'Новогодние композиции и ёлочки: хвоя, хлопок, декор',                      price: null, img: 'images/season_novyj_god.jpg',   tone: 'ph--lilac' },
];

const CAT_NAMES = { author: 'Авторский', mono: 'Монобукет', monocomp: 'Монокомпозиция', comp: 'Композиция', season: 'Сезонное' };

/* ---------- Отзывы (фрагменты из 2ГИС) ---------- */
const REVIEWS = [
  { name: 'Невеста',          text: 'Учли все мои пожелания, и результат меня покорил', what: 'свадебный букет',            date: 'сентябрь 2026' },
  { name: 'Алия',             text: 'Собрала красивейший букет на определённую сумму',  what: 'букет для мужчины',          date: 'март 2026' },
  { name: 'Иван',             text: 'Собрали под мой бюджет классную композицию',       what: 'композиция для девушки',     date: 'январь 2026' },
  { name: 'Сергей Б.',        text: 'Флорист собрал букет в нужную сумму',              what: 'букет',                      date: 'август 2025' },
  { name: 'Анна',             text: 'Всегда есть ассортимент, вежливые и талантливые флористы', what: 'постоянная клиентка', date: 'июнь 2025' },
  { name: 'Елена',            text: 'Мгновенно был сделан букет — какой именно хотелось', what: 'букет',                    date: 'октябрь 2024' },
  { name: 'Игорь',            text: 'Через час букет был у моей жены',                  what: 'букет с доставкой',          date: 'май 2020' },
  { name: 'Тимофей Логинов',  text: 'Всегда есть возможность удивить жену интересным букетом', what: 'букеты',              date: 'декабрь 2019' },
];

/* Позиции карточек в «вазе»: [x, y] в долях сцены, поворот */
const POS_DESKTOP = [
  [.13, .50, -9], [.28, .24, -6], [.50, .14, -1], [.72, .24, 6],
  [.87, .50, 9],  [.26, .74, -5], [.74, .74, 5],  [.50, .37, 2],
];
const POS_MOBILE = [
  [.175, .11, -6], [.5, .10, 0], [.825, .11, 6],
  [.175, .32, -4], [.5, .31, 2], [.825, .32, 4],
  [.17, .53, -5],  [.83, .53, 5],
];
const FLOWER_COLORS = ['#EBC7CA', '#E3DAEA', '#F6E7D8', '#D9A3AA', '#CFD8EA', '#F1CFD3', '#E8D3C0', '#DCC6DE'];

/* ===================== helpers ===================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => n.toLocaleString('ru-RU') + ' ₽';
const waLink = text => `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(text)}`;

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('is-on'), 2200);
}

// открыть WhatsApp; если браузер заблокировал окно — показать ссылку под формой
function openWA(text, form) {
  const url = waLink(text);
  let w = null;
  try { w = window.open(url, '_blank'); } catch (e) {}
  let a = form.querySelector('.wa-go');
  if (!a) {
    a = document.createElement('a');
    a.className = 'btn btn--ghost btn--wide wa-go';
    a.target = '_blank'; a.rel = 'noopener';
    a.textContent = 'Открыть WhatsApp с текстом заказа';
    form.appendChild(a);
  }
  a.href = url;
  if (!w) toast('Нажмите «Открыть WhatsApp» под формой');
}

function phBox(cls, img, alt) {
  return `<div class="ph ${cls}"><img src="${img}" alt="${alt}" loading="lazy" onerror="this.remove()"></div>`;
}

/* ===================== каталог ===================== */
function renderProducts() {
  const wrap = $('#products');
  wrap.innerHTML = PRODUCTS.map(p => `
    <article class="product" data-cat="${p.cat}">
      <div class="product__img ph ${p.tone}">
        <img src="${p.img}" alt="${p.name} — ${p.comp}" loading="lazy" onerror="this.remove()">
        <span class="product__tag">${CAT_NAMES[p.cat]}</span>
      </div>
      <h3>${p.name}</h3>
      <p class="product__comp">${p.comp}</p>
      <div class="product__bottom">
        <div class="product__price">${p.price ? 'от ' + fmt(p.price) : 'Цена по запросу'}<small>${p.price ? 'финальную назовёт флорист' : 'подберём под ваш бюджет'}</small></div>
        <button class="add-btn" data-add="${p.id}">В заказ</button>
      </div>
    </article>`).join('') + `
    <article class="product product--budget" data-cat="all">
      <div class="product__img ph"><span class="product__tag">Индивидуально</span></div>
      <h3>Букет под ваш бюджет</h3>
      <p class="product__comp">Назовите сумму и повод — флорист соберёт букет из свежих цветов в наличии</p>
      <div class="product__bottom">
        <div class="product__price">Любая сумма<small>фото перед отправкой</small></div>
        <a class="add-btn" href="#budget" style="text-decoration:none">Собрать</a>
      </div>
    </article>`;
}

function applyFilter(f) {
  $$('.filter').forEach(b => b.classList.toggle('is-active', b.dataset.filter === f));
  $$('.product').forEach(p => {
    p.hidden = !(f === 'all' || p.dataset.cat === f || p.dataset.cat === 'all');
    if (!p.hidden) { p.style.animation = 'none'; p.offsetHeight; p.style.animation = ''; }
  });
}

/* ===================== корзина ===================== */
let cart = {};
try { cart = JSON.parse(localStorage.getItem('ingir_cart') || '{}') || {}; } catch (e) {}
const saveCart = () => { try { localStorage.setItem('ingir_cart', JSON.stringify(cart)); } catch (e) {} };

function renderCart() {
  const ids = Object.keys(cart).filter(id => PRODUCTS.find(p => p.id === id));
  const count = ids.reduce((s, id) => s + cart[id], 0);
  const badge = $('.cart-btn__count');
  badge.hidden = !count;
  badge.textContent = count;

  $('#cartItems').innerHTML = ids.length ? ids.map(id => {
    const p = PRODUCTS.find(x => x.id === id);
    return `<div class="citem">
      ${phBox('citem__img ' + p.tone, p.img, p.name)}
      <div><b>${p.name}</b><small>${p.price ? 'от ' + fmt(p.price) : 'цена по запросу'}</small></div>
      <div class="qty"><button data-dec="${id}" aria-label="Меньше">−</button><span>${cart[id]}</span><button data-inc="${id}" aria-label="Больше">+</button></div>
    </div>`;
  }).join('') : '<p class="drawer__empty">Пока пусто. Выберите букет в каталоге или опишите желаемое в комментарии — флорист соберёт его для вас.</p>';

  $$('.add-btn[data-add]').forEach(b => {
    const on = !!cart[b.dataset.add];
    b.classList.toggle('is-added', on);
    b.textContent = on ? 'В заказе ✓' : 'В заказ';
  });
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCart(); renderCart();
  const btn = $('.cart-btn');
  btn.classList.remove('bump'); btn.offsetWidth; btn.classList.add('bump');
  toast('Букет добавлен в заказ');
}

function openDrawer(open = true) {
  $('#drawer').classList.toggle('is-open', open);
  $('#drawer').setAttribute('aria-hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function submitOrder(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const ids = Object.keys(cart).filter(id => PRODUCTS.find(p => p.id === id));
  const lines = ['Здравствуйте! Хочу оформить заказ с сайта «Инжир».', ''];
  if (ids.length) {
    lines.push('Букеты:');
    ids.forEach(id => lines.push(`• ${PRODUCTS.find(p => p.id === id).name} × ${cart[id]}`));
  } else {
    lines.push('Букет: на усмотрение флориста');
  }
  lines.push('', `Имя: ${f.get('name')}`, `Телефон: ${f.get('phone')}`, `Получение: ${f.get('way')}`);
  if (f.get('way') === 'Доставка' && f.get('address')) lines.push(`Адрес: ${f.get('address')}`);
  if (f.get('date') || f.get('time')) lines.push(`Когда: ${[f.get('date'), f.get('time')].filter(Boolean).join(', ')}`);
  if (f.get('card')) lines.push(`Текст открытки: ${f.get('card')}`);
  openWA(lines.join('\n'), e.target);
}

/* ===================== ваза с отзывами ===================== */
function flowerSVG(color) {
  // маленький цветок-роза для уголка карточки
  return `<svg class="rcard__flower" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M8 30c6-2 10-6 12-11" stroke="#839877" stroke-width="2" fill="none"/>
    <path d="M6 34c2-6 7-8 11-7-2 5-6 8-11 7z" fill="#A9B8A0"/>
    <g fill="${color}" stroke="#fff" stroke-width="1">
      <circle cx="22" cy="12" r="9"/>
      <circle cx="15" cy="16" r="6"/><circle cx="29" cy="16" r="6"/><circle cx="22" cy="20" r="6"/>
    </g>
    <path d="M22 9c3 0 4 3 2 5s-5 0-4-2" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

function renderReviews() {
  $('#reviewCards').innerHTML = REVIEWS.map((r, i) => `
    <button class="rcard" data-review="${i}" style="--d:${(i * .7).toFixed(1)}s" aria-label="Отзыв: ${r.name}">
      ${flowerSVG(FLOWER_COLORS[i % FLOWER_COLORS.length])}
      <div class="rcard__stars">★★★★★</div>
      <div class="rcard__name">${r.name}</div>
      <p class="rcard__text">«${r.text}»</p>
      <div class="rcard__meta">${r.what} · ${r.date}</div>
    </button>`).join('');
  layoutVase();
}

function layoutVase() {
  const stage = $('#vaseStage');
  const mobile = window.matchMedia('(max-width: 860px)').matches;
  const pos = mobile ? POS_MOBILE : POS_DESKTOP;
  $$('.rcard').forEach((c, i) => {
    const [x, y, r] = pos[i % pos.length];
    c.style.left = x * 100 + '%';
    c.style.top = y * 100 + '%';
    c.style.setProperty('--r', r + 'deg');
  });
  requestAnimationFrame(() => drawStems(stage));
}

function drawStems(stage) {
  const svg = $('#stems');
  const S = stage.getBoundingClientRect();
  const V = $('#vase').getBoundingClientRect();
  if (!S.width) return;
  svg.setAttribute('viewBox', `0 0 ${S.width} ${S.height}`);
  const mx = V.left - S.left + V.width / 2;
  const my = V.top - S.top + V.height * 0.06;
  const w = S.width;
  const mouthHalf = V.width * 0.16;
  let out = '';

  const leaf = (x, y, ang, size, fill) =>
    `<path d="M0 0 C ${size * .4} ${-size * .45}, ${size * .9} ${-size * .3}, ${size} 0 C ${size * .9} ${size * .3}, ${size * .4} ${size * .45}, 0 0 Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${ang})"/>`;

  // стебли к карточкам
  $$('.rcard').forEach((c, i) => {
    const sx = mx + (((i % 5) - 2) / 2) * mouthHalf;
    const sy = my + 4;
    const ex = parseFloat(c.style.left) / 100 * S.width;
    const ey = parseFloat(c.style.top) / 100 * S.height;
    const dy = sy - ey;
    const c1x = sx + (ex - sx) * .15, c1y = sy - dy * .55;
    const c2x = ex, c2y = ey + dy * .35;
    out += `<path d="M${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}" stroke="#93A687" stroke-width="${Math.max(1.6, w * .0026)}" fill="none" stroke-linecap="round"/>`;
    // листик на середине стебля
    const t = .5, it = 1 - t;
    const lx = it ** 3 * sx + 3 * it ** 2 * t * c1x + 3 * it * t ** 2 * c2x + t ** 3 * ex;
    const ly = it ** 3 * sy + 3 * it ** 2 * t * c1y + 3 * it * t ** 2 * c2y + t ** 3 * ey;
    const side = ex < mx ? 1 : -1;
    out += leaf(lx, ly, side > 0 ? -150 : -30, w * .045, i % 2 ? '#A9B8A0' : '#BCC9B2');
  });

  // декоративные «шапки» гортензий у горлышка
  const heads = [[-.11, -.075, '#F1CFD3'], [.115, -.06, '#E3DAEA'], [-.045, -.12, '#F6E7D8'], [.05, -.105, '#EBC7CA'], [0, -.04, '#F3DCDC']];
  heads.forEach(([dx, dyy, col], k) => {
    const hx = mx + dx * w, hy = my + dyy * w;
    const r = w * .042;
    out += `<path d="M${mx + (dx > 0 ? 4 : -4)} ${my + 6} Q ${mx + dx * w * .4} ${hy + r * 1.2}, ${hx} ${hy}" stroke="#93A687" stroke-width="2" fill="none"/>`;
    out += leaf(hx, hy + r * .7, dx > 0 ? 20 : 160, r * 1.3, '#A9B8A0');
    let petals = '';
    for (let j = 0; j < 11; j++) {
      const a = j * 2.399 + k, d = r * Math.sqrt((j + .5) / 11) * .85;
      const px = hx + Math.cos(a) * d, py = hy + Math.sin(a) * d;
      petals += `<g transform="translate(${px} ${py}) rotate(${j * 33})"><path d="M0 ${-r * .28} L${r * .28} 0 L0 ${r * .28} L${-r * .28} 0 Z" fill="${col}" stroke="#fff" stroke-width="1" stroke-linejoin="round"/><circle r="${r * .05}" fill="#C98A93"/></g>`;
    }
    out += `<circle cx="${hx}" cy="${hy}" r="${r * 1.05}" fill="${col}" opacity=".55"/>` + petals;
  });

  svg.innerHTML = out;
}

function openReview(i) {
  const r = REVIEWS[i];
  $('#modalText').textContent = `«${r.text}»`;
  $('#modalAuthor').textContent = r.name;
  $('#modalMeta').textContent = `${r.what} · ${r.date} · отзыв из 2ГИС`;
  const m = $('#reviewModal');
  m.classList.add('is-open');
  m.setAttribute('aria-hidden', 'false');
}
function closeModal() {
  const m = $('#reviewModal');
  m.classList.remove('is-open');
  m.setAttribute('aria-hidden', 'true');
}

/* ===================== init ===================== */
document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  renderProducts();
  renderCart();
  renderReviews();

  // фильтры
  $('.filters').addEventListener('click', e => {
    const b = e.target.closest('.filter');
    if (b) applyFilter(b.dataset.filter);
  });
  $$('[data-filter-link]').forEach(a => a.addEventListener('click', () => applyFilter(a.dataset.filterLink)));

  // корзина
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      if (cart[add.dataset.add]) openDrawer(); else addToCart(add.dataset.add);
    }
    const inc = e.target.closest('[data-inc]');
    const dec = e.target.closest('[data-dec]');
    if (inc) { cart[inc.dataset.inc]++; saveCart(); renderCart(); }
    if (dec) { const id = dec.dataset.dec; if (--cart[id] <= 0) delete cart[id]; saveCart(); renderCart(); }
    if (e.target.closest('#drawer [data-close]')) openDrawer(false);
    if (e.target.closest('#reviewModal [data-close]')) closeModal();
    const rc = e.target.closest('[data-review]');
    if (rc) openReview(+rc.dataset.review);
  });
  $('.cart-btn').addEventListener('click', () => openDrawer());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { openDrawer(false); closeModal(); } });
  $('#orderForm').addEventListener('submit', submitOrder);
  $$('#orderForm input[name="way"]').forEach(r => r.addEventListener('change', () => {
    $('#orderForm .addr').style.display = $('#orderForm input[name="way"]:checked').value === 'Доставка' ? '' : 'none';
  }));

  // букет под бюджет
  $('#budgetForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    openWA(`Здравствуйте! Хочу букет под бюджет.\nБюджет: ${f.get('budget')}\nПовод: ${f.get('reason')}\nОттенки: ${f.get('tone')}`, e.target);
  });

  // мобильное меню
  const header = $('.header');
  $('.burger').addEventListener('click', () => {
    const open = header.classList.toggle('menu-open');
    $('.burger').setAttribute('aria-expanded', open);
  });
  $$('.mobile-nav a').forEach(a => a.addEventListener('click', () => header.classList.remove('menu-open')));

  // перерисовка стеблей
  new ResizeObserver(() => layoutVase()).observe($('#vaseStage'));
});
