/* Public website: renders every section from the editable content (see defaults.js / admin panel). */
(function () {
  const S = AEC.store, I = AEC.icons;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => {
    u = String(u || '').trim();
    if (!u) return '';
    return /^(https?:\/\/|data:image\/|\/|\.\/|assets\/|#|tel:|mailto:)/i.test(u) ? u : 'https://' + u;
  };
  const svg = (name) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[name] || I.star) + '</svg>';
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  const lerpRGB = (c1, c2, t) => 'rgb(' + [0, 1, 2].map((i) => Math.round(lerp(c1[i], c2[i], t))).join(',') + ')';

  let C = null; // current content
  const waNum = () => String(C.settings.whatsapp || '').replace(/\D/g, '');
  const wa = (text) => 'https://wa.me/' + waNum() + (text ? '?text=' + encodeURIComponent(text) : '');
  const telHref = () => 'tel:' + String(C.settings.phone || '').replace(/[^\d+]/g, '');
  const linkOr = (l, fallbackText) => safeUrl(l) || wa(fallbackText);
  const head = (o, center) =>
    '<div class="sec-head reveal' + (center ? ' center' : '') + '"><div class="chip">' + esc(o.eyebrow) + '</div><h2>' + esc(o.title) +
    (o.accent ? ' <span class="accent">' + esc(o.accent) + '</span>' : '') + '</h2>' + (o.lede ? '<p class="lede">' + esc(o.lede) + '</p>' : '') + '</div>';

  /* ---------------- render ---------------- */
  function render(soft) {
    const c = C, s = c.settings;
    document.body.classList.toggle('soft', !!soft);

    // theme + meta
    const root = document.documentElement.style;
    if (s.primary) root.setProperty('--blue', s.primary);
    if (s.accent) { root.setProperty('--blue-2', s.accent); }
    document.title = s.seoTitle || s.brandName;
    const md = $('meta[name=description]'); if (md) md.content = s.seoDescription || '';
    const tc = $('meta[name=theme-color]'); if (tc) tc.content = s.primary || '#1E3A8A';
    $('#favicon').href = safeUrl(s.favicon) || safeUrl(s.logo);
    $('#navLogo').src = safeUrl(s.logo); $('#navLogo').alt = s.brandName + ' logo';

    // promo
    const p = c.promo;
    $('#promo').hidden = !(p.active && p.text);
    $('#promoText').textContent = p.text || '';
    const pl = $('#promoLink'); pl.textContent = p.linkText || ''; pl.hidden = !p.linkText; pl.href = linkOr(p.link, 'Hi, I would like a quote.');

    // header icons + floating whatsapp
    $('#navPhone').href = telHref(); $('#navPhone').innerHTML = svg('phone');
    $('#navMail').href = 'mailto:' + s.email; $('#navMail').innerHTML = svg('mail');
    $('#navWa').href = wa('Hi, I found you on your website.'); $('#navWa').innerHTML = svg('whatsapp');
    $('#fabWa').href = wa('Hi, I found you on your website.'); $('#fabWa').innerHTML = svg('whatsapp');

    // hero
    const h = c.hero;
    $('#heroEyebrow').textContent = h.eyebrow;
    $('#heroTitle').innerHTML = '<span class="line"><span>' + esc(h.line1) + '</span></span><span class="line"><span>' + esc(h.line2) + ' <span class="accent">' + esc(h.accent) + '</span></span></span>';
    $('#heroSub').textContent = h.sub;
    $('#heroCtas').innerHTML =
      '<a class="btn btn-primary" href="' + esc(safeUrl(h.cta1Link) || '#products') + '">' + esc(h.cta1Text) + ' →</a>' +
      '<a class="btn btn-ghost" target="_blank" rel="noopener" href="' + esc(linkOr(h.cta2Link, 'Hi, I would like to know more.')) + '">' + esc(h.cta2Text) + '</a>';
    $('#heroStats').innerHTML = h.stats.map((x) => '<div class="stat"><div class="num" data-count="' + esc(x.value) + '">' + esc(x.value) + '</div><div class="lbl">' + esc(x.label) + '</div></div>').join('');
    $('#heroCue').textContent = h.scrollCue;

    // story captions
    $('#cap1').textContent = c.story.caption1; $('#cap2').textContent = c.story.caption2;

    // band + marquee
    const b = c.band;
    $('#band').innerHTML = '<div class="chip reveal">' + esc(b.eyebrow) + '</div><h2 class="reveal" style="margin-top:18px">' + esc(b.title) + ' <span class="accent">' + esc(b.accent) + '</span></h2><p class="reveal">' + esc(b.text) + '</p>';
    const items = c.marquee.map((m) => '<span>' + esc(m.text) + '<i>◆</i></span>').join('');
    $('#marquee').innerHTML = items.repeat(Math.max(2, Math.ceil(14 / Math.max(1, c.marquee.length)))) ; // enough to fill, then doubled below
    $('#marquee').innerHTML += $('#marquee').innerHTML;

    // about
    const a = c.about;
    $('#aboutWrap').innerHTML =
      '<div class="about-copy reveal"><div class="chip">' + esc(a.eyebrow) + '</div><h2 style="margin-top:18px">' + esc(a.title) + ' <span class="accent">' + esc(a.accent) + '</span></h2>' +
      '<p>' + esc(a.para1) + '</p><p>' + esc(a.para2) + '</p>' +
      '<div class="facts">' + a.facts.map((f) => '<div><div class="t">' + esc(f.t) + '</div><div class="d">' + esc(f.d) + '</div></div>').join('') + '</div></div>' +
      '<div class="about-img reveal"><div class="frame"><img src="' + esc(safeUrl(a.image)) + '" alt="' + esc(a.tag) + '" loading="lazy"><div class="tag">' + esc(a.tag) + '</div></div></div>';

    // collections
    const col = c.collections;
    $('#collectionsWrap').innerHTML = head(col) + '<div class="hub-grid">' + col.items.map((x) =>
      '<div class="hub-card reveal"><img src="' + esc(safeUrl(x.image)) + '" alt="' + esc(x.title) + '" loading="lazy"><div class="hub-body"><div class="k">' + esc(x.kicker) + '</div><h3>' + esc(x.title) + '</h3><p>' + esc(x.desc) + '</p></div></div>').join('') + '</div>';

    // banner
    const bn = c.banner, bs = $('#banner');
    bs.hidden = !bn.active;
    bs.innerHTML = '<div class="banner reveal"><img src="' + esc(safeUrl(bn.image)) + '" alt="" loading="lazy"><div class="banner-body"><div class="chip">' + esc(bn.eyebrow) + '</div><h3>' + esc(bn.title) + '</h3><p>' + esc(bn.text) + '</p><a class="btn btn-white" target="_blank" rel="noopener" href="' + esc(linkOr(bn.btnLink, 'Hi, I need a project quote.')) + '">' + esc(bn.btnText) + ' →</a></div></div>';

    // products
    const pr = c.products;
    const cats = Array.from(new Set(pr.items.map((x) => x.category).filter(Boolean)));
    $('#productsWrap').innerHTML = head(pr) +
      '<div class="filterbar reveal"><button class="fbtn active" data-cat="">All</button>' + cats.map((k) => '<button class="fbtn" data-cat="' + esc(k) + '">' + esc(k) + '</button>').join('') + '</div>' +
      '<div class="prod-grid" id="prodGrid">' + pr.items.map((x, i) =>
        '<article class="prod-card reveal" data-i="' + i + '" data-cat="' + esc(x.category) + '" tabindex="0">' +
        '<div class="prod-thumb">' + (x.badge ? '<span class="prod-badge">' + esc(x.badge) + '</span>' : '') + '<img src="' + esc(safeUrl(x.image)) + '" alt="' + esc(x.name) + '" loading="lazy"></div>' +
        '<div class="prod-body"><div class="prod-cat">' + esc(x.category) + '</div><div class="prod-name">' + esc(x.name) + '</div>' +
        '<div class="prod-specs">' + String(x.specs || '').split(',').filter((t) => t.trim()).map((t) => '<span>' + esc(t.trim()) + '</span>').join('') + '</div>' +
        '<div class="prod-cta">View details <svg viewBox="0 0 24 24">' + I.arrow + '</svg></div></div></article>').join('') + '</div>';

    // spotlight
    const sp = c.spotlight;
    $('#spotlightWrap').innerHTML =
      '<div class="spot-img reveal"><img src="' + esc(safeUrl(sp.image)) + '" alt="' + esc(sp.colOurs) + '" loading="lazy"></div>' +
      '<div class="reveal"><div class="chip">' + esc(sp.eyebrow) + '</div><h2 style="margin-top:18px">' + esc(sp.title) + ' <span class="accent">' + esc(sp.accent) + '</span></h2><p class="lede">' + esc(sp.lede) + '</p>' +
      '<table class="compare"><tr><th>Feature</th><th class="ours">' + esc(sp.colOurs) + '</th><th>' + esc(sp.colTheirs) + '</th></tr>' +
      sp.rows.map((r) => '<tr><td>' + esc(r.feature) + '</td><td class="win">' + esc(r.ours) + '</td><td class="lose">' + esc(r.theirs) + '</td></tr>').join('') + '</table></div>';

    // why
    const w = c.why;
    $('#whyWrap').innerHTML = head(w) + '<div class="value-grid">' + w.items.map((x) =>
      '<div class="value-card reveal"><div class="ico">' + svg(x.icon) + '</div><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></div>').join('') + '</div>';

    // applications
    const ap = c.apps;
    $('#appsWrap').innerHTML = head(ap) + '<div class="app-grid">' + ap.items.map((x) =>
      '<div class="app-card reveal"><div class="ico">' + svg(x.icon) + '</div><h4>' + esc(x.title) + '</h4><p>' + esc(x.text) + '</p></div>').join('') + '</div>';

    // wholesale
    const wh = c.wholesale;
    $('#wholesale').innerHTML = '<div class="wholesale reveal"><div class="wh-inner"><div><div class="chip">' + esc(wh.eyebrow) + '</div><h2>' + esc(wh.title) + ' <span class="accent">' + esc(wh.accent) + '</span></h2><p class="lede">' + esc(wh.lede) + '</p>' +
      '<div class="wh-btns"><a class="btn btn-white" target="_blank" rel="noopener" href="' + esc(wa('I would like to discuss a bulk / project order.')) + '">' + esc(wh.btn1Text) + '</a><a class="btn btn-line" href="' + esc(telHref()) + '">' + esc(wh.btn2Text) + ' · ' + esc(s.phone) + '</a></div></div>' +
      '<div class="wh-stats">' + wh.stats.map((x) => '<div class="wh-stat"><div class="num" data-count="' + esc(x.value) + '">' + esc(x.value) + '</div><div class="lbl">' + esc(x.label) + '</div></div>').join('') + '</div></div></div>';

    // testimonials
    const t = c.testimonials;
    $('#testWrap').innerHTML = head(t) + '<div class="test-grid">' + t.items.map((x) =>
      '<div class="test-card reveal"><div class="stars-row">★★★★★</div><p class="quote">“' + esc(x.quote) + '”</p><div class="who"><div class="avatar">' + esc(String(x.name || '?').trim().charAt(0).toUpperCase()) + '</div><div><div class="n">' + esc(x.name) + '</div><div class="r">' + esc(x.role) + '</div></div></div></div>').join('') + '</div>';

    // gallery
    const g = c.gallery;
    $('#galleryWrap').innerHTML = head(g) + '<div class="gal-grid">' + g.items.map((x) =>
      '<div class="gal-item reveal" data-src="' + esc(safeUrl(x.image)) + '"><img src="' + esc(safeUrl(x.image)) + '" alt="' + esc(x.tag) + '" loading="lazy">' + (x.tag ? '<span class="gal-tag">' + esc(x.tag) + '</span>' : '') + '</div>').join('') + '</div>';

    // faq
    const f = c.faq;
    $('#faqWrap').innerHTML = head(f) + '<div class="faq-list">' + f.items.map((x, i) =>
      '<div class="faq-item reveal' + (i === 0 ? ' open' : '') + '"><button class="faq-q" aria-expanded="' + (i === 0) + '"><span>' + esc(x.q) + '</span><span class="pm">+</span></button><div class="faq-a"><p>' + esc(x.a) + '</p></div></div>').join('') + '</div>';

    // contact
    const ct = c.contact, addr = String(s.address || '').split('\n').filter(Boolean);
    $('#contactWrap').innerHTML = head(ct) +
      '<div class="contact-grid"><div class="contact-card reveal">' +
      '<div class="c-row"><div class="ico">' + svg('phone') + '</div><div><div class="k">Call / WhatsApp</div><a class="v" href="' + esc(telHref()) + '">' + esc(s.phone) + '</a></div></div>' +
      '<div class="c-row"><div class="ico">' + svg('mail') + '</div><div><div class="k">Email</div><a class="v" href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></div></div>' +
      '<div class="c-row"><div class="ico">' + svg('pin') + '</div><div><div class="k">Showroom</div><div class="v">' + addr.map(esc).join('<br>') + '</div></div></div>' +
      '<div class="c-row"><div class="ico">' + svg('clock') + '</div><div><div class="k">Hours</div><div class="v">' + esc(s.hours) + '</div></div></div>' +
      '<div class="ctas" style="opacity:1;animation:none;margin:0 0 20px;justify-content:flex-start"><a class="btn btn-primary" target="_blank" rel="noopener" href="' + esc(wa('Hi, I would like to know more.')) + '">WhatsApp Us</a><a class="btn btn-ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(s.mapQuery) + '">Get Directions</a></div>' +
      '<div class="map"><iframe loading="lazy" title="Map" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(s.mapQuery) + '&output=embed"></iframe></div></div>' +
      '<form class="contact-card form reveal" id="enqForm" novalidate><h3>' + esc(ct.formTitle) + '</h3><p class="note">' + esc(ct.formNote) + '</p>' +
      '<div class="field"><label for="f_name">Full name *</label><input id="f_name" name="name" autocomplete="name" required></div>' +
      '<div class="field two"><div><label for="f_phone">Phone / WhatsApp</label><input id="f_phone" name="phone" type="tel" autocomplete="tel"></div><div><label for="f_email">Email</label><input id="f_email" name="email" type="email" autocomplete="email"></div></div>' +
      '<div class="field"><label for="f_msg">What do you need? *</label><textarea id="f_msg" name="message" rows="4" placeholder="e.g. 20 ceiling fans for a residential project"></textarea></div>' +
      '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn btn-primary" style="width:100%" type="submit">Send Enquiry</button><div class="form-msg" id="formMsg" role="status"></div></form></div>';

    // footer
    const ft = c.footer;
    const soc = [['instagram', 'IG'], ['facebook', 'FB'], ['youtube', 'YT']].filter((x) => ft[x[0]]).map((x) => '<a href="' + esc(safeUrl(ft[x[0]])) + '" target="_blank" rel="noopener" aria-label="' + x[0] + '">' + x[1] + '</a>').join('');
    $('#footer').innerHTML = '<div class="foot-in"><div class="foot-grid"><div><div class="foot-logo"><img src="' + esc(safeUrl(s.logo)) + '" alt="' + esc(s.brandName) + '"></div><p>' + esc(ft.blurb) + '</p>' + (soc ? '<div class="socials">' + soc + '</div>' : '') + '</div>' +
      '<div><h4>Quick Links</h4><ul><li><a href="#about">About Us</a></li><li><a href="#products">Products</a></li><li><a href="#wholesale">Wholesale Orders</a></li><li><a href="#gallery">Gallery</a></li><li><a href="#faq">FAQ</a></li><li><a href="#contact">Contact</a></li></ul></div>' +
      '<div><h4>Categories</h4><ul>' + ft.categories.map((x) => '<li>' + esc(x.text) + '</li>').join('') + '</ul></div>' +
      '<div><h4>Get In Touch</h4><ul><li>' + addr.map(esc).join(', ') + '</li><li><a href="' + esc(telHref()) + '">' + esc(s.phone) + '</a></li><li><a href="' + esc(wa('')) + '" target="_blank" rel="noopener">WhatsApp: ' + esc(s.phone) + '</a></li><li><a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></li></ul></div></div>' +
      '<div class="foot-bottom"><span>' + esc(ft.copyright) + '</span><span>' + esc(ft.tagline) + ' · <a href="admin/">Admin</a></span></div></div>';

    wireDynamic();
  }

  /* ---------------- behaviours that need fresh DOM after each render ---------------- */
  let revealIO, countIO, parallaxEl;
  function wireDynamic() {
    // stagger + reveal
    $$('.reveal').forEach((el) => {
      const sibs = Array.from(el.parentElement.children).filter((x) => x.classList.contains('reveal'));
      el.style.setProperty('--i', Math.min(sibs.indexOf(el), 8));
      if (!revealIO) return;
      revealIO.observe(el);
    });
    // count up
    $$('[data-count]').forEach((el) => countIO && countIO.observe(el));
    parallaxEl = $('.about-img img');
    // filters
    $$('.fbtn').forEach((b) => b.addEventListener('click', () => {
      $$('.fbtn').forEach((x) => x.classList.remove('active')); b.classList.add('active');
      const cat = b.dataset.cat;
      $$('.prod-card').forEach((cd) => cd.classList.toggle('hide', !!cat && cd.dataset.cat !== cat));
    }));
    // quick view
    $$('.prod-card').forEach((cd) => {
      const open = () => openProduct(parseInt(cd.dataset.i, 10));
      cd.addEventListener('click', open);
      cd.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
    // gallery
    $$('.gal-item').forEach((g) => g.addEventListener('click', () => { $('#lbImg').src = g.dataset.src; openModal('#lbModal'); }));
    // faq
    $$('.faq-item').forEach((it) => {
      const a = $('.faq-a', it), q = $('.faq-q', it);
      if (it.classList.contains('open')) a.style.maxHeight = a.scrollHeight + 'px';
      q.addEventListener('click', () => {
        const was = it.classList.contains('open');
        $$('.faq-item').forEach((o) => { o.classList.remove('open'); $('.faq-a', o).style.maxHeight = 0; $('.faq-q', o).setAttribute('aria-expanded', 'false'); });
        if (!was) { it.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; q.setAttribute('aria-expanded', 'true'); }
      });
    });
    // enquiry form
    const form = $('#enqForm');
    if (form) form.addEventListener('submit', onSubmit);
  }

  async function onSubmit(e) {
    e.preventDefault();
    const f = e.target, msg = $('#formMsg'), btn = $('button[type=submit]', f);
    const v = (n) => (f.elements[n].value || '').trim();
    msg.className = 'form-msg';
    if (v('website')) return; // honeypot
    if (!v('name') || !v('message') || (!v('phone') && !v('email'))) { msg.className = 'form-msg err'; msg.textContent = 'Please enter your name, what you need, and a phone number or email.'; return; }
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      await S.enquiries.submit({ name: v('name'), phone: v('phone'), email: v('email'), message: v('message') });
      msg.className = 'form-msg ok'; msg.textContent = 'Thank you! Your enquiry has been received — we will get back to you shortly.';
      const wtxt = 'Hi, I am ' + v('name') + '. ' + v('message');
      msg.innerHTML += ' <a href="' + esc(wa(wtxt)) + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Message us on WhatsApp too →</a>';
      f.reset();
    } catch (err) {
      msg.className = 'form-msg err'; msg.textContent = 'Sorry, something went wrong. Please WhatsApp us on ' + C.settings.phone + '.';
    }
    btn.disabled = false; btn.textContent = 'Send Enquiry';
  }

  /* ---------------- modals ---------------- */
  function openModal(sel) { const m = $(sel); m.classList.add('show'); m.setAttribute('aria-hidden', 'false'); }
  function closeModals() { $$('.modal.show').forEach((m) => { m.classList.remove('show'); m.setAttribute('aria-hidden', 'true'); }); }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModals(); });
  $$('.modal').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m || e.target.hasAttribute('data-close')) closeModals(); }));

  function openProduct(i) {
    const p = C.products.items[i]; if (!p) return;
    $('#pvImg').src = safeUrl(p.image); $('#pvImg').alt = p.name;
    $('#pvCat').textContent = p.category; $('#pvName').textContent = p.name; $('#pvDesc').textContent = p.desc || '';
    $('#pvSpecs').innerHTML = String(p.specs || '').split(',').filter((t) => t.trim()).map((t) => '<span>' + esc(t.trim()) + '</span>').join('');
    const w = $('#pvWa'); w.href = wa('Hi, I\'m interested in: ' + p.name + '.'); w.textContent = 'Enquire on WhatsApp';
    $('#pvCall').href = telHref();
    openModal('#pvModal');
  }

  /* ---------------- announcement popup ---------------- */
  function maybeAnnounce() {
    const a = C.announcement;
    if (!a.active) return;
    if (a.expires && new Date(a.expires + 'T23:59:59') < new Date()) return;
    const key = [a.title, a.message, a.image].join('|');
    let seen = null; try { seen = sessionStorage.getItem('aec_ann_seen'); } catch (e) {}
    if (seen === key) return;
    $('#annEyebrow').textContent = a.eyebrow; $('#annTitle').textContent = a.title; $('#annMessage').textContent = a.message;
    const img = $('#annImg'); if (a.image) { img.src = safeUrl(a.image); img.hidden = false; } else img.hidden = true;
    const cta = $('#annCta'); cta.textContent = a.ctaText || 'Learn more'; cta.href = linkOr(a.ctaLink, 'Hi, I saw your offer: ' + a.title);
    $('#annEyebrow').hidden = !a.eyebrow;
    setTimeout(() => { openModal('#annModal'); try { sessionStorage.setItem('aec_ann_seen', key); } catch (e) {} }, 1200);
  }

  /* ---------------- story animation (unchanged logic) ---------------- */
  const story = $('.story');
  const sky = $('#sky'), sun = $('#sun'), moon = $('#moon'), stars = $('#stars'), lampglow = $('#lampglow'), roadglow = $('#roadglow'), bulb = $('#bulb');
  const cap1 = $('#cap1'), cap2 = $('#cap2');
  const buildingRects = $$('#buildings > rect:not(.win)'), windowRects = $$('#buildings .win'), beams = $$('.beam2');
  const dayTop = [214, 234, 255], dayBot = [255, 255, 255], nightTop = [16, 35, 74], nightBot = [30, 58, 120];
  for (let i = 0; i < 70; i++) { const st = document.createElement('div'); st.className = 'star'; st.style.left = Math.random() * 100 + '%'; st.style.top = Math.random() * 55 + '%'; st.style.opacity = (0.3 + Math.random() * 0.7).toFixed(2); stars.appendChild(st); }
  windowRects.forEach((w) => w.setAttribute('fill', 'rgba(15,35,64,0.12)'));

  function onScroll() {
    // global
    const docH = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.width = (docH > 0 ? (scrollY / docH) * 100 : 0) + '%';
    $('#nav').classList.toggle('scrolled', scrollY > 10);
    $('#fabTop').classList.toggle('show', scrollY > 700);

    // story
    const rect = story.getBoundingClientRect();
    const total = story.offsetHeight - innerHeight;
    const p = clamp(-rect.top / total, 0, 1);
    sky.style.background = 'linear-gradient(180deg,' + lerpRGB(dayTop, nightTop, p) + ' 0%,' + lerpRGB(dayBot, nightBot, p) + ' 100%)';
    const sp = clamp(p / 0.62, 0, 1);
    sun.style.left = lerp(18, 66, sp) + '%';
    sun.style.top = lerp(18, 62, Math.sin(sp * Math.PI * 0.5)) + '%';
    sun.style.opacity = 1 - smooth(0.42, 0.6, p);
    moon.style.left = '78%';
    moon.style.top = lerp(30, 18, smooth(0.55, 1, p)) + '%';
    moon.style.opacity = smooth(0.5, 0.72, p);
    stars.style.opacity = smooth(0.55, 0.85, p);
    const lampOn = smooth(0.5, 0.68, p);
    lampglow.style.opacity = lampOn; roadglow.style.opacity = lampOn; bulb.style.opacity = lampOn;
    beams.forEach((b) => (b.style.opacity = lampOn * 0.85));
    const bc = lerpRGB([220, 234, 251], [26, 44, 82], p);
    buildingRects.forEach((r) => r.setAttribute('fill', bc));
    const winOn = smooth(0.48, 0.7, p);
    windowRects.forEach((w) => w.setAttribute('fill', winOn > 0.05 ? 'rgba(255,205,90,' + (0.15 + 0.7 * winOn) + ')' : 'rgba(255,255,255,0.15)'));
    cap1.style.opacity = 1 - smooth(0.22, 0.4, p);
    cap1.style.transform = 'translate(-50%,' + lerp(12, -8, 1 - smooth(0.22, 0.4, p)) + 'px)';
    cap2.style.opacity = smooth(0.62, 0.8, p);
    cap2.style.transform = 'translate(-50%,' + lerp(12, 0, smooth(0.62, 0.8, p)) + 'px)';

    // about image parallax
    if (parallaxEl) {
      const r = parallaxEl.parentElement.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) parallaxEl.style.transform = 'translateY(' + (((r.top - innerHeight / 2) / innerHeight) * 22) + 'px) scale(1.06)';
    }
  }

  function countUp(el) {
    const raw = el.dataset.count, m = String(raw).match(/^(\D*)(\d[\d,]*)(.*)$/);
    if (!m) return;
    const target = parseInt(m[2].replace(/,/g, ''), 10), dur = 1400, t0 = performance.now();
    (function step(now) {
      const t = clamp((now - t0) / dur, 0, 1), v = Math.round(target * (1 - Math.pow(1 - t, 3)));
      el.textContent = m[1] + v + m[3];
      if (t < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------------- boot ---------------- */
  function initObservers() {
    revealIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }), { threshold: 0.12 });
    countIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { countUp(e.target); countIO.unobserve(e.target); } }), { threshold: 0.6 });
  }

  $('#burger').addEventListener('click', () => {
    const open = $('#mobileMenu').classList.toggle('open'); $('#burger').setAttribute('aria-expanded', open);
  });
  $('#mobileMenu').addEventListener('click', (e) => { if (e.target.tagName === 'A') { $('#mobileMenu').classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); } });
  $('#fabTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  (async function boot() {
    initObservers();
    C = S.cached();
    const hasCache = !!localStorage.getItem('aec_content_cache');
    if (S.live && !hasCache) { // first-ever visit: wait briefly for the real content to avoid a flash of defaults
      try { C = await Promise.race([S.load(), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 2500))]); } catch (e) {}
    } else if (!S.live) {
      C = await S.load();
    }
    render(false); onScroll();
    document.body.classList.remove('is-loading');
    maybeAnnounce();
    if (S.live) {
      S.load().then((fresh) => {
        if (JSON.stringify(fresh) !== JSON.stringify(C)) { C = fresh; render(true); onScroll(); }
      }).catch(() => {});
    } else {
      const b = document.createElement('div');
      b.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:500;background:#0F2340;color:#fff;font:600 11px "IBM Plex Mono",monospace;padding:8px 12px;border-radius:100px;opacity:.85';
      b.textContent = 'PREVIEW MODE · Supabase not connected yet'; document.body.appendChild(b);
    }
  })();
})();
