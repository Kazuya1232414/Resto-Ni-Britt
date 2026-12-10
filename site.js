/* Britt's Resto: shared by every page. Load before the page's own script. */

/* One place for the business details and hours. Change them here. */
const BRAND = {
  name: "Britt's Resto",
  address: 'Malaria Rd, Barangay 185, Caloocan City',
  phone: '0917 555 2022',
  openHour: 10,   // 10:00 AM
  closeHour: 22,  // 10:00 PM
  tz: 'Asia/Manila',
  bilaoLeadDays: 2,   // bilao orders need at least this many days notice
  bilaoDownPct: 50,   // down payment, in percent
  payName: "Britt's Resto",
  payNumber: '0917 555 2022',   // GCash / Maya number that receives bilao down payments. Change it here.
  hourLabel(h) { return (h % 12 || 12) + ':00 ' + (h < 12 ? 'AM' : 'PM'); },
  minutesNow(d = new Date()) {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: this.tz, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
    return (+p.find(x => x.type === 'hour').value % 24) * 60 + +p.find(x => x.type === 'minute').value;
  },
  /* Today in Manila as YYYY-MM-DD, and date maths on that string */
  today(d = new Date()) { return new Intl.DateTimeFormat('en-CA', { timeZone: this.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(d); },
  addDays(iso, n) { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); },
  weekday(d = new Date()) { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(new Intl.DateTimeFormat('en-US', { timeZone: this.tz, weekday: 'short' }).format(d)); },
  isOpen(d) { const t = this.minutesNow(d); return t >= this.openHour * 60 && t < this.closeHour * 60; }
};

/* The tray is saved in this browser, so it survives refreshes and moving between pages. */
const BrittsStore = {
  key: 'britts.tray.v1',
  load() {
    try { const s = JSON.parse(localStorage.getItem(this.key)); if (s && Array.isArray(s.items)) return s; } catch (e) { /* storage blocked or empty */ }
    return { items: [], rice: false };
  },
  save(state) { try { localStorage.setItem(this.key, JSON.stringify(state)); } catch (e) { /* ignore */ } },
  clear() { try { localStorage.removeItem(this.key); } catch (e) { /* ignore */ } }
};

document.addEventListener('DOMContentLoaded', () => {
  /* Open now / Closed badge, next to the tray button */
  const trayBtn = document.querySelector('.top .tray-btn');
  if (trayBtn) {
    const badge = document.createElement('span');
    badge.className = 'open-badge';
    badge.setAttribute('role', 'status');
    const paint = () => {
      const open = BRAND.isOpen();
      const text = open ? 'Open now' : 'Closed';
      const note = open ? 'until ' + BRAND.hourLabel(BRAND.closeHour) : 'opens ' + BRAND.hourLabel(BRAND.openHour);
      badge.classList.toggle('is-open', open);
      badge.setAttribute('aria-label', `${text}, ${note}`);
      badge.title = `${text}, ${note}`;
      badge.innerHTML = `<i aria-hidden="true"></i><span class="ob-text">${text}</span> <small>${note}</small>`;
    };
    paint(); setInterval(paint, 60000);
    const box = document.createElement('div');
    box.className = 'top-right';
    trayBtn.before(box);
    box.append(badge, trayBtn);
  }

  /* Back-to-top button */
  const up = document.createElement('button');
  up.className = 'to-top'; up.type = 'button'; up.setAttribute('aria-label', 'Back to top'); up.textContent = '↑';
  up.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.body.append(up);
  addEventListener('scroll', () => up.classList.toggle('show', scrollY > 900), { passive: true });

  /* Floating "View tray" button on phones, hidden while the tray itself is on screen */
  const countEl = document.getElementById('trayCount'), order = document.getElementById('order');
  if (countEl && order) {
    const fab = document.createElement('a');
    fab.className = 'fab'; fab.href = '#order'; fab.hidden = true;
    const sync = () => { const n = +countEl.textContent || 0; fab.hidden = n === 0; fab.innerHTML = `View tray <b>${n}</b>`; };
    new MutationObserver(sync).observe(countEl, { childList: true, characterData: true, subtree: true });
    sync();
    document.body.append(fab);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => fab.classList.toggle('at-tray', e.isIntersecting)).observe(order);
  }
});


/* ---------- Tray with per-item add-ons and notes (shared by index.html and full-menu.html) ----------
   Needs menu-data.js (catalog, peso, addonsFor, notesAllowed, isSoldOut) and the tray markup on the page. */
function initTray() {
  const $ = id => document.getElementById(id);
  const list = $('trayList'), rice = $('rice'), countEl = $('trayCount'), status = $('orderStatus');
  const lines = [], open = new Set();
  let uid = 0;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const say = t => { status.textContent = t; };
  const unit = (item, ln) => addonsFor(item).filter(a => ln.add.includes(a.n)).reduce((s, a) => s + a.p, 0);
  const note = document.createElement('p');
  note.className = 'bilao-note'; note.hidden = true;
  list.after(note);

  const items = () => lines.map(ln => {
    const it = catalog.get(ln.n); if (!it) return null;
    const ao = addonsFor(it).filter(a => ln.add.includes(a.n));
    return { n: it.n, p: it.p, q: ln.q, i: it.i || '', m: !!it.meal, c: it.c || '', x: ao.reduce((s, a) => s + a.p, 0), add: ao.map(a => ({ n: a.n, p: a.p })), note: ln.note };
  }).filter(Boolean);

  function draw() {
    const active = document.activeElement;
    const focus = active && list.contains(active) ? active.dataset.f : null;
    let total = 0, count = 0, meals = 0, bilao = 0;
    const rows = lines.map(ln => {
      const item = catalog.get(ln.n); if (!item) return '';
      const opts = addonsFor(item), canNote = notesAllowed(item);
      const each = item.p + unit(item, ln), sub = each * ln.q;
      total += sub; count += ln.q;
      if (item.meal) meals += ln.q;
      if (item.c === 'bilao') bilao += sub;
      const mods = [...ln.add.map(a => '+ ' + a), ln.note ? 'Note: ' + ln.note : ''].filter(Boolean).join(' · ');
      const custom = (opts.length || canNote) ? `<details class="t-opts" data-open="${ln.id}"${open.has(ln.id) ? ' open' : ''}><summary data-f="${ln.id}:s">${opts.length ? 'Add-ons and notes' : 'Add a note'}</summary><div class="o-body">`
        + opts.map((o, k) => `<label class="addon"><input type="checkbox" data-ao="${ln.id}" data-a="${k}" data-f="${ln.id}:a${k}"${ln.add.includes(o.n) ? ' checked' : ''}> ${esc(o.n)} (+${peso(o.p)})</label>`).join('')
        + (canNote ? `<label class="note-in">Note for the kitchen<input type="text" maxlength="80" data-note="${ln.id}" data-f="${ln.id}:n" value="${esc(ln.note)}" placeholder="${item.c === 'bilao' ? 'Greeting, allergy, pick-up person' : 'No onions, less spicy'}"></label>` : '')
        + (ln.q > 1 ? `<button type="button" class="t-split" data-split="${ln.id}">Make 1 separate</button>` : '')
        + '</div></details>' : '';
      return `<li><span class="t-name"><span>${esc(ln.n)}</span>${mods ? `<span class="t-mods">${esc(mods)}</span>` : ''}<span class="q-step"><button type="button" data-qn="${ln.id}" data-d="-1" data-f="${ln.id}:m" aria-label="One less ${esc(ln.n)}">−</button><output>${ln.q}</output><button type="button" data-qn="${ln.id}" data-d="1" data-f="${ln.id}:p" aria-label="One more ${esc(ln.n)}">+</button></span>${custom}</span><span>${peso(sub)}<button type="button" data-rm="${ln.id}">Remove</button></span></li>`;
    }).filter(Boolean);
    if (rice.checked && meals) { rows.push(`<li><span>${meals} × Extra rice</span><span>${peso(meals * 15)}</span></li>`); total += meals * 15; }
    list.innerHTML = rows.length ? rows.join('') : '<li class="empty">Your tray is empty. Add dishes from the menu.</li>';
    $('trayTotal').textContent = peso(total);
    countEl.textContent = count;
    note.hidden = !bilao;
    if (bilao) note.textContent = `Your tray has a bilao. Order at least ${BRAND.bilaoLeadDays} days ahead. At checkout you pick the date and pay a ${BRAND.bilaoDownPct}% down payment (${peso(Math.ceil(total * BRAND.bilaoDownPct / 100))} for this tray).`;
    BrittsStore.save({ ...BrittsStore.load(), items: items(), rice: rice.checked });
    if (focus) { const el = list.querySelector(`[data-f="${focus}"]`); if (el) el.focus(); }
  }

  function add(name, button) {
    const item = catalog.get(name); if (!item) return;
    if (isSoldOut(item)) { say(`${item.n} is sold out today.`); return; }
    const hit = lines.find(l => l.n === name && !l.add.length && !l.note);
    if (hit) hit.q++; else lines.push({ id: ++uid, n: name, q: 1, add: [], note: '' });
    draw();
    say(`Added ${name} to your tray.`);
    countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
    if (button) {
      const original = button.innerHTML;
      button.textContent = 'Added'; button.classList.add('added');
      setTimeout(() => { button.innerHTML = original; button.classList.remove('added'); }, 1000);
    }
  }

  function load(saved) {
    lines.length = 0;
    const gone = [];
    (saved.items || []).forEach(s => {
      const it = catalog.get(s.n);
      if (!it || !(s.q > 0)) return;
      if (isSoldOut(it)) { gone.push(it.n); return; }
      const names = addonsFor(it).map(a => a.n);
      lines.push({ id: ++uid, n: it.n, q: Math.floor(s.q), add: (s.add || []).map(a => (a && a.n) || a).filter(a => names.includes(a)), note: notesAllowed(it) ? String(s.note || '').slice(0, 80) : '' });
    });
    rice.checked = !!saved.rice;
    draw();
    if (gone.length) say(`${gone.join(', ')} sold out and was removed from your tray.`);
  }

  document.addEventListener('click', e => {
    const addBtn = e.target.closest('button[data-id]');
    if (addBtn) add(addBtn.dataset.id, addBtn);
    const step = e.target.closest('button[data-qn]');
    if (step) {
      const k = lines.findIndex(l => l.id === +step.dataset.qn); if (k < 0) return;
      lines[k].q += Number(step.dataset.d);
      if (lines[k].q <= 0) lines.splice(k, 1);
      draw();
    }
    const rm = e.target.closest('[data-rm]');
    if (rm) { const k = lines.findIndex(l => l.id === +rm.dataset.rm); if (k > -1) { lines.splice(k, 1); draw(); } }
    const split = e.target.closest('[data-split]');
    if (split) {
      const k = lines.findIndex(l => l.id === +split.dataset.split);
      if (k > -1 && lines[k].q > 1) {
        const src = lines[k], copy = { id: ++uid, n: src.n, q: 1, add: [...src.add], note: src.note };
        src.q--; lines.splice(k + 1, 0, copy); open.add(copy.id); draw();
      }
    }
  });
  list.addEventListener('change', e => {
    const box = e.target.closest('[data-ao]'), txt = e.target.closest('[data-note]');
    if (box) {
      const ln = lines.find(l => l.id === +box.dataset.ao), name = addonsFor(catalog.get(ln.n))[+box.dataset.a].n;
      ln.add = box.checked ? [...ln.add, name] : ln.add.filter(a => a !== name);
      draw();
    }
    if (txt) {
      const ln = lines.find(l => l.id === +txt.dataset.note);
      ln.note = txt.value.trim().slice(0, 80);
      BrittsStore.save({ ...BrittsStore.load(), items: items(), rice: rice.checked });
      const mods = txt.closest('.t-name').querySelector('.t-mods');
      if (mods) mods.textContent = [...ln.add.map(a => '+ ' + a), ln.note ? 'Note: ' + ln.note : ''].filter(Boolean).join(' · ');
      else draw();
    }
  });
  list.addEventListener('toggle', e => {
    const d = e.target.closest && e.target.closest('details[data-open]'); if (!d) return;
    if (d.open) open.add(+d.dataset.open); else open.delete(+d.dataset.open);
  }, true);
  rice.addEventListener('change', draw);

  /* Checkout hand-off: same link format as before, with add-ons and notes included */
  $('placeOrder').addEventListener('click', () => {
    if (!lines.length) { say('Add at least one dish to your tray first.'); return; }
    location.href = 'checkout.html#t=' + encodeURIComponent(JSON.stringify({ items: items(), rice: rice.checked, code: BrittsStore.load().code }));
  });

  /* Bring back the saved tray, or the one sent back from checkout */
  load(BrittsStore.load());
  try {
    const m = location.hash.match(/^#t=(.+)$/);
    if (m) {
      const saved = JSON.parse(decodeURIComponent(m[1]));
      if (saved.code) BrittsStore.save({ ...BrittsStore.load(), code: saved.code });
      load(saved);
      history.replaceState(null, '', location.pathname + '#order');
      $('order').scrollIntoView();
    }
  } catch (e) { /* ignore a broken checkout link */ }
}

/* ---------- Testimonials (sample reviews) shown as a carousel on every page that has #quotes ---------- */
const TESTIMONIALS = [
  { stars: 5, text: "I eat here three times a week between classes. Adobo, rice, and iced tea for ₱89, and I'm full until dinner.", name: 'Caing Samantha Nicole', role: 'Engineering Student' },
  { stars: 5, text: 'The barkada deal is our payday tradition. The sisig is still sizzling when it gets to the table.', name: 'Joshua Calonge', role: 'Senior Editor' },
  { stars: 4, text: 'We reserve the long table every Sunday. The staff know our order before we sit down.', name: 'The Montano Family', role: 'Regulars since 2023' },
  { stars: 5, text: 'We ordered the Large pancit bihon bilao for my lola’s birthday. Fifteen of us ate and there was still some left to take home.', name: 'Remelyn Delit', role: 'Birthday bilao order' },
  { stars: 5, text: 'Delivery got to our dorm in under 40 minutes and the rice was still hot. The Budget Meal B is my go-to before exams.', name: 'Mark Joseph Sarmiento.', role: 'Educ Student' },
  { stars: 4, text: 'The halo-halo is huge for the price. Come early if you want the sisig, because it runs out fast at lunch.', name: 'Carina Pantig', role: 'Weekend regular' },
  { stars: 5, text: 'I booked the function room for our office Christmas lunch. Easy to order, on time, and nobody left hungry.', name: 'Joshua Kawaling', role: 'Home Office' }
];

document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('quotes');
  if (!track) return;
  track.innerHTML = TESTIMONIALS.map(t => `<blockquote><span class="stars" aria-label="${t.stars} out of 5">${'★'.repeat(t.stars)}${'☆'.repeat(5 - t.stars)}</span><p>“${t.text}”</p><footer><b>${t.name}</b>${t.role}</footer></blockquote>`).join('');
  const cards = [...track.children], dots = document.getElementById('quoteDots');
  const prev = document.getElementById('quotePrev'), next = document.getElementById('quoteNext'), pauseBtn = document.getElementById('quotePause');
  const gap = () => parseFloat(getComputedStyle(track).columnGap) || 16;
  const step = () => cards[0].offsetWidth + gap();
  const perView = () => Math.max(1, Math.round(track.clientWidth / step()));
  const pages = () => Math.ceil(cards.length / perView());
  const current = () => Math.min(pages() - 1, Math.round(track.scrollLeft / (step() * perView())));
  const buildDots = () => {
    dots.innerHTML = Array.from({ length: pages() }, (_, i) => `<button type="button" aria-label="Go to review group ${i + 1}"></button>`).join('');
    paint();
  };
  const paint = () => [...dots.children].forEach((d, i) => d.setAttribute('aria-current', String(i === current())));
  const goTo = page => track.scrollTo({ left: page * step() * perView(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const move = dir => goTo((current() + dir + pages()) % pages());
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  dots.addEventListener('click', e => { const i = [...dots.children].indexOf(e.target.closest('button')); if (i > -1) goTo(i); });
  track.addEventListener('scroll', () => requestAnimationFrame(paint), { passive: true });
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); });
  addEventListener('resize', buildDots);
  buildDots();

  /* Slides on its own every 6 seconds. Stops on hover, focus, touch, or when the visitor presses Pause. */
  let timer = null, userPaused = matchMedia('(prefers-reduced-motion: reduce)').matches, hold = false;
  const sync = () => {
    clearInterval(timer);
    pauseBtn.textContent = userPaused ? 'Play' : 'Pause';
    pauseBtn.setAttribute('aria-label', userPaused ? 'Start automatic sliding' : 'Pause automatic sliding');
    if (!userPaused && !hold) timer = setInterval(() => move(1), 6000);
  };
  pauseBtn.addEventListener('click', () => { userPaused = !userPaused; sync(); });
  const box = track.closest('.carousel');
  ['mouseenter', 'focusin', 'touchstart'].forEach(ev => box.addEventListener(ev, () => { hold = true; sync(); }, { passive: true }));
  ['mouseleave', 'focusout'].forEach(ev => box.addEventListener(ev, () => { hold = false; sync(); }));
  sync();
});
