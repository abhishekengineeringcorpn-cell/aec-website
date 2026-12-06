/* AEC admin panel — schema-driven editor. Every field below edits the same content object the website renders. */
(function () {
  const store = AEC.store;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- schema ---------- */
  const T = (k, label, o) => Object.assign({ k, label, type: 'text' }, o);
  const TA = (k, label, o) => Object.assign({ k, label, type: 'textarea' }, o);
  const IMG = (k, label, o) => Object.assign({ k, label, type: 'image' }, o);
  const heading = (extra) => [T('eyebrow', 'Small label above heading'), T('title', 'Heading'), T('accent', 'Highlighted part of heading', { hint: 'Shown in blue italics after the heading' })].concat(extra || []);

  const SECTIONS = [
    { group: 'Site' },
    { id: 'settings', label: 'Brand & contact', lead: 'Logo, phone, email, address and colours. These are used everywhere on the site.', blocks: [
      { title: 'Brand', fields: [
        T('brandName', 'Business name'),
        IMG('logo', 'Logo', { hint: 'Shown top-left. A wide logo on a transparent or white background works best.' }),
        IMG('favicon', 'Browser tab icon (optional)', { hint: 'Small square image. Leave empty to use the logo.', maxSide: 256 })] },
      { title: 'Contact details', cols: 2, fields: [
        T('phone', 'Phone number', { hint: 'As shown to visitors, e.g. +91 91630 71142' }),
        T('whatsapp', 'WhatsApp number', { hint: 'Digits only with country code, e.g. 919163071142' }),
        T('email', 'Email address'),
        T('hours', 'Opening hours'),
        TA('address', 'Showroom address', { hint: 'One line per row' }),
        T('mapQuery', 'Map search text', { hint: 'What Google Maps should search for' })] },
      { title: 'Colours', cols: 2, fields: [
        { k: 'primary', label: 'Main colour', type: 'color' }, { k: 'accent', label: 'Accent colour', type: 'color' }] },
      { title: 'Google search appearance', fields: [
        T('seoTitle', 'Page title'), TA('seoDescription', 'Page description', { hint: 'About 150 characters works best' })] }
    ], path: 'settings' },
    { id: 'announcement', label: 'Announcement popup', lead: 'A popup shown when visitors arrive — ideal for seasonal offers. It shows once per visit.', blocks: [
      { title: 'Popup', fields: [
        { k: 'active', label: 'Show the popup on the website', type: 'toggle' },
        T('eyebrow', 'Small label', { hint: 'e.g. Diwali Offer' }), T('title', 'Title'), TA('message', 'Message'),
        IMG('image', 'Picture (optional)'),
        T('ctaText', 'Button text'), T('ctaLink', 'Button link', { hint: 'Leave empty to open WhatsApp with a message about this offer' }),
        { k: 'expires', label: 'Stop showing after (optional)', type: 'date', hint: 'The popup hides itself after this date' }] }
    ], path: 'announcement' },
    { id: 'promo', label: 'Top offer strip', lead: 'The thin line above the menu.', blocks: [
      { title: 'Strip', fields: [{ k: 'active', label: 'Show the strip', type: 'toggle' }, T('text', 'Text'), T('linkText', 'Link text'), T('link', 'Link', { hint: 'Leave empty to open WhatsApp' })] }
    ], path: 'promo' },

    { group: 'Home page' },
    { id: 'hero', label: 'Top banner', lead: 'The first thing visitors see.', blocks: [
      { title: 'Heading', fields: [T('eyebrow', 'Small label'), T('line1', 'Line 1'), T('line2', 'Line 2'), T('accent', 'Highlighted word'), TA('sub', 'Intro paragraph')] },
      { title: 'Buttons', cols: 2, fields: [T('cta1Text', 'Button 1 text'), T('cta1Link', 'Button 1 link', { hint: 'e.g. #products' }), T('cta2Text', 'Button 2 text'), T('cta2Link', 'Button 2 link', { hint: 'Empty = WhatsApp' })] },
      { title: 'Numbers', list: 'stats', item: 'label', add: 'Add number', fields: [T('value', 'Number', { hint: 'e.g. 30+ or 10K+' }), T('label', 'Label')], cols: 2 },
      T('scrollCue', 'Scroll hint text')
    ], path: 'hero' },
    { id: 'story', label: 'Day → night story', lead: 'The two captions in the scroll animation. (The animation itself is fixed.)', blocks: [
      { title: 'Captions', fields: [T('caption1', 'Daytime caption'), T('caption2', 'Night-time caption')] }], path: 'story' },
    { id: 'band', label: 'Intro band', blocks: [{ title: 'Band', fields: heading().slice(0, 1).concat([T('title', 'Heading'), T('accent', 'Highlighted part'), TA('text', 'Text')]) }], path: 'band' },
    { id: 'marquee', label: 'Scrolling strip', lead: 'Words that scroll across the page.', root: true, list: 'marquee', item: 'text', add: 'Add phrase', simple: 'text' },
    { id: 'about', label: 'About us', blocks: [
      { title: 'Text', fields: heading([TA('para1', 'Paragraph 1'), TA('para2', 'Paragraph 2')]) },
      { title: 'Picture', fields: [IMG('image', 'About picture'), T('tag', 'Caption on the picture')] },
      { title: 'Highlights', list: 'facts', item: 't', add: 'Add highlight', fields: [T('t', 'Title'), T('d', 'Description')] }], path: 'about' },
    { id: 'collections', label: 'Collections (3 ranges)', blocks: [
      { title: 'Heading', fields: heading([TA('lede', 'Intro')]) },
      { title: 'Collections', list: 'items', item: 'title', add: 'Add collection', fields: [T('kicker', 'Small label'), T('title', 'Title'), TA('desc', 'Description', { rows: 2 }), IMG('image', 'Picture')] }], path: 'collections' },
    { id: 'banner', label: 'Wide banner', lead: 'A full-width promotional image band.', blocks: [
      { title: 'Banner', fields: [{ k: 'active', label: 'Show banner', type: 'toggle' }, IMG('image', 'Background picture'), T('eyebrow', 'Small label'), T('title', 'Heading'), TA('text', 'Text'), T('btnText', 'Button text'), T('btnLink', 'Button link', { hint: 'Empty = WhatsApp' })] }], path: 'banner' },

    { group: 'Products' },
    { id: 'products', label: 'Products', lead: 'Add, remove and reorder products. Filter buttons are created automatically from the "Category" you type.', blocks: [
      { title: 'Heading', fields: heading([TA('lede', 'Intro')]) },
      { title: 'Products', list: 'items', item: 'name', add: 'Add product', fields: [
        T('name', 'Product name'), T('category', 'Category', { hint: 'e.g. Ceiling Fans — products with the same category are grouped' }),
        IMG('image', 'Photo'), T('badge', 'Badge (optional)', { hint: 'e.g. Best Seller, New, Offer' }),
        T('specs', 'Key specs', { hint: 'Separate with commas: 1200mm, 70W, 5-Star' }), TA('desc', 'Description')] }], path: 'products' },
    { id: 'spotlight', label: 'Product comparison', blocks: [
      { title: 'Heading', fields: heading([TA('lede', 'Intro'), IMG('image', 'Picture'), T('colOurs', 'Your product column title'), T('colTheirs', 'Other product column title')]) },
      { title: 'Comparison rows', list: 'rows', item: 'feature', add: 'Add row', cols: 3, fields: [T('feature', 'Feature'), T('ours', 'Yours'), T('theirs', 'Others')] }], path: 'spotlight' },

    { group: 'Trust & info' },
    { id: 'why', label: 'Why choose us', blocks: [
      { title: 'Heading', fields: heading() },
      { title: 'Reasons', list: 'items', item: 'title', add: 'Add reason', fields: [{ k: 'icon', label: 'Icon', type: 'icon' }, T('title', 'Title'), TA('text', 'Text', { rows: 2 })] }], path: 'why' },
    { id: 'apps', label: 'Applications', blocks: [
      { title: 'Heading', fields: heading([TA('lede', 'Intro')]) },
      { title: 'Applications', list: 'items', item: 'title', add: 'Add application', fields: [{ k: 'icon', label: 'Icon', type: 'icon' }, T('title', 'Title'), TA('text', 'Text', { rows: 2 })] }], path: 'apps' },
    { id: 'wholesale', label: 'Wholesale block', blocks: [
      { title: 'Text', fields: heading([TA('lede', 'Intro'), T('btn1Text', 'Button 1 text (WhatsApp)'), T('btn2Text', 'Button 2 text (Call)')]) },
      { title: 'Numbers', list: 'stats', item: 'label', add: 'Add number', cols: 2, fields: [T('value', 'Number'), T('label', 'Label')] }], path: 'wholesale' },
    { id: 'testimonials', label: 'Testimonials', blocks: [
      { title: 'Heading', fields: heading() },
      { title: 'Testimonials', list: 'items', item: 'name', add: 'Add testimonial', fields: [TA('quote', 'What the customer said'), T('name', 'Customer name'), T('role', 'Who they are', { hint: 'e.g. Builder · Kolkata' })] }], path: 'testimonials' },
    { id: 'gallery', label: 'Gallery', lead: 'Upload showroom and installation photos. Click a photo on the website to enlarge it.', blocks: [
      { title: 'Heading', fields: heading([TA('lede', 'Intro')]) },
      { title: 'Photos', list: 'items', item: 'tag', add: 'Add photo', fields: [IMG('image', 'Photo'), T('tag', 'Short tag', { hint: 'e.g. Showroom, Street, Garden' })] }], path: 'gallery' },
    { id: 'faq', label: 'FAQ', blocks: [
      { title: 'Heading', fields: heading([TA('lede', 'Intro')]) },
      { title: 'Questions', list: 'items', item: 'q', add: 'Add question', fields: [T('q', 'Question'), TA('a', 'Answer')] }], path: 'faq' },
    { id: 'contact', label: 'Contact section', lead: 'Phone, email, address and hours come from "Brand & contact".', blocks: [
      { title: 'Text', fields: heading([T('formTitle', 'Enquiry form title'), T('formNote', 'Note under the title')]) }], path: 'contact' },
    { id: 'footer', label: 'Footer', blocks: [
      { title: 'Footer', fields: [TA('blurb', 'Short description'), T('copyright', 'Copyright line'), T('tagline', 'Tagline'), T('instagram', 'Instagram link'), T('facebook', 'Facebook link'), T('youtube', 'YouTube link')] },
      { title: 'Footer product list', list: 'categories', item: 'text', add: 'Add item', simple: 'text' }], path: 'footer' },

    { group: 'Inbox & account' },
    { id: 'enquiries', label: 'Enquiries', special: true },
    { id: 'account', label: 'Account & backup', special: true }
  ];

  /* ---------- state ---------- */
  let draft = null, saved = null, current = 'settings', dirty = false, enqCount = 0;
  const clone = store.clone;
  const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const set = (o, path, v) => { const ks = path.split('.'); const last = ks.pop(); ks.reduce((a, k) => a[k], o)[last] = v; };
  const abs = (u) => (!u ? '' : /^(https?:|data:|blob:|\/)/.test(u) ? u : '../' + u);

  function toast(msg, bad) { const t = $('#toast'); t.textContent = msg; t.className = 'toast show' + (bad ? ' bad' : ''); clearTimeout(toast.t); toast.t = setTimeout(() => { t.className = 'toast'; }, bad ? 5000 : 2600); }
  function setDirty(d) {
    dirty = d; $('#saveBtn').disabled = !d; $('#discardBtn').disabled = !d;
    const s = $('#status'); s.textContent = d ? 'Unsaved changes' : 'All changes published'; s.className = 'status' + (d ? ' dirty' : '');
  }
  window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- rendering ---------- */
  function fieldHTML(f, base, i) {
    const path = base + '.' + f.k, v = get(draft, path), id = 'f_' + path.replace(/\./g, '_');
    const hint = f.hint ? '<span class="hint">' + esc(f.hint) + '</span>' : '';
    switch (f.type) {
      case 'toggle': return '<label class="tog"><input type="checkbox" data-path="' + path + '" ' + (v ? 'checked' : '') + '> ' + esc(f.label) + '</label><div style="height:14px"></div>';
      case 'textarea': return '<label>' + esc(f.label) + '<textarea data-path="' + path + '" rows="' + (f.rows || 4) + '">' + esc(v) + '</textarea>' + hint + '</label>';
      case 'date': return '<label>' + esc(f.label) + '<input type="date" data-path="' + path + '" value="' + esc(v) + '">' + hint + '</label>';
      case 'color': return '<label>' + esc(f.label) + '<div class="sw"><input type="color" data-color="' + path + '" value="' + esc(v) + '"><input type="text" data-path="' + path + '" value="' + esc(v) + '" maxlength="7"></div></label>';
      case 'icon': return '<label>' + esc(f.label) + '<div class="iconpick"><svg viewBox="0 0 24 24">' + (AEC.icons[v] || '') + '</svg><select data-path="' + path + '">' +
        AEC.iconNames.map((n) => '<option value="' + n + '"' + (n === v ? ' selected' : '') + '>' + n + '</option>').join('') + '</select></div></label>';
      case 'image': return '<div class="imgf"><label style="margin-bottom:0">' + esc(f.label) + '</label><div class="img"><div class="thumb" style="background-image:url(\'' + esc(abs(v)).replace(/'/g, '%27') + '\')"></div>' +
        '<div class="img-actions"><div class="row"><button type="button" class="btn sm" data-upload="' + path + '" data-max="' + (f.maxSide || 1800) + '">⬆ Upload photo</button>' +
        (v ? '<button type="button" class="btn sm danger" data-clear="' + path + '">Remove</button>' : '') + '</div>' +
        '<input type="text" data-path="' + path + '" value="' + esc(String(v).startsWith('data:') ? '' : v) + '" placeholder="…or paste an image link"></div></div>' + hint + '<div style="height:14px"></div></div>';
      default: return '<label>' + esc(f.label) + '<input type="text" data-path="' + path + '" value="' + esc(v) + '">' + hint + '</label>';
    }
  }
  const fieldsGrid = (fields, base, cols) => '<div class="' + (cols === 2 ? 'grid2' : '') + '">' + fields.map((f) => fieldHTML(f, base)).join('') + '</div>';

  function listHTML(blk, base) {
    const lp = base ? base + '.' + blk.list : blk.list;
    const arr = get(draft, lp) || [];
    let h = '';
    arr.forEach((it, i) => {
      const title = (blk.simple ? it[blk.simple] : it[blk.item]) || 'Untitled';
      if (blk.simple) {
        h += '<div class="simple"><input type="text" data-path="' + lp + '.' + i + '.' + blk.simple + '" value="' + esc(it[blk.simple]) + '">' +
          mv(lp, i, arr.length) + '</div>';
      } else {
        h += '<details class="item"' + (blk.open ? ' open' : '') + '><summary><span class="n">' + (i + 1) + '</span><span class="t">' + esc(title) + '</span><span class="tb">' + mv(lp, i, arr.length) + '</span></summary><div class="body">' +
          (blk.cols === 3 ? '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:0 16px">' + blk.fields.map((f) => fieldHTML(f, lp + '.' + i)).join('') + '</div>' : fieldsGrid(blk.fields, lp + '.' + i, blk.cols)) + '</div></details>';
      }
    });
    if (!arr.length) h += '<div class="empty">Nothing here yet.</div>';
    h += '<button type="button" class="btn" data-add="' + lp + '">+ ' + esc(blk.add || 'Add') + '</button>';
    return h;
  }
  const mv = (lp, i, n) => '<button type="button" class="btn sm" data-mv="' + lp + '|' + i + '|-1" ' + (i === 0 ? 'disabled' : '') + ' title="Move up">↑</button>' +
    '<button type="button" class="btn sm" data-mv="' + lp + '|' + i + '|1" ' + (i === n - 1 ? 'disabled' : '') + ' title="Move down">↓</button>' +
    '<button type="button" class="btn sm danger" data-del="' + lp + '|' + i + '" title="Delete">✕</button>';

  function renderNav() {
    let h = '';
    SECTIONS.forEach((s) => {
      if (s.group) h += '<h6>' + esc(s.group) + '</h6>';
      else h += '<button data-go="' + s.id + '" class="' + (s.id === current ? 'on' : '') + '">' + esc(s.label) + (s.id === 'enquiries' && enqCount ? '<span class="badge">' + enqCount + '</span>' : '') + '</button>';
    });
    $('#nav').innerHTML = h;
  }

  async function renderMain() {
    const s = SECTIONS.find((x) => x.id === current); const m = $('#main');
    $('#topTitle').textContent = s.label;
    if (s.id === 'enquiries') return renderEnquiries(m);
    if (s.id === 'account') return renderAccount(m);
    let h = '<h2>' + esc(s.label) + '</h2><p class="lead">' + esc(s.lead || '') + '</p>';
    if (s.root) {
      h += '<div class="card">' + listHTML({ list: s.list, item: s.item, add: s.add, simple: s.simple }, '') + '</div>';
    } else {
      s.blocks.forEach((b) => {
        if (b.type) { h += '<div class="card">' + fieldHTML(b, s.path) + '</div>'; return; }
        h += '<div class="card"><h3>' + esc(b.title) + '</h3>' + (b.list ? listHTML(b, s.path) : fieldsGrid(b.fields, s.path, b.cols)) + '</div>';
      });
    }
    m.innerHTML = h;
  }

  async function renderEnquiries(m) {
    m.innerHTML = '<h2>Enquiries</h2><p class="lead">Messages sent through the contact form on your website.</p><div id="enqList" class="muted">Loading…</div>';
    try {
      const list = await store.enquiries.list();
      enqCount = list.filter((x) => !x.handled).length; renderNav();
      $('#enqList').outerHTML = list.length ? list.map((e) => {
        const d = new Date(e.created_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
        const ph = String(e.phone || '').replace(/\D/g, '');
        const wa = ph ? 'https://wa.me/' + (ph.length === 10 ? '91' + ph : ph) + '?text=' + encodeURIComponent('Hello ' + e.name + ', thank you for contacting ' + draft.settings.brandName + '.') : '';
        return '<div class="enq' + (e.handled ? '' : ' new') + '"><div class="meta"><b>' + esc(e.name) + '</b> · ' + esc(d) + (e.handled ? ' · ✓ handled' : '') + '</div>' +
          '<div class="meta">' + (e.phone ? '📞 ' + esc(e.phone) + ' &nbsp; ' : '') + (e.email ? '✉ ' + esc(e.email) : '') + '</div><p>' + esc(e.message) + '</p>' +
          '<div class="acts">' + (wa ? '<a class="btn sm" target="_blank" rel="noopener" href="' + wa + '">Reply on WhatsApp</a>' : '') +
          (e.email ? '<a class="btn sm" href="mailto:' + esc(e.email) + '">Reply by email</a>' : '') +
          '<button class="btn sm" data-handled="' + esc(e.id) + '|' + (e.handled ? 0 : 1) + '">' + (e.handled ? 'Mark as new' : 'Mark as handled') + '</button>' +
          '<button class="btn sm danger" data-enqdel="' + esc(e.id) + '">Delete</button></div></div>';
      }).join('') : '<div class="card empty">No enquiries yet. They will appear here when visitors use the contact form.</div>';
    } catch (err) { $('#enqList').textContent = 'Could not load enquiries: ' + err.message; }
  }

  function renderAccount(m) {
    m.innerHTML = '<h2>Account &amp; backup</h2><p class="lead">Signed in as <b>' + esc(store.adminEmail) + '</b></p>' +
      '<div class="card"><h3>Change password</h3><label>New password<input type="password" id="newPw" autocomplete="new-password" minlength="10"><span class="hint">At least 10 characters.</span></label>' +
      '<button class="btn primary" id="pwBtn">Update password</button></div>' +
      '<div class="card"><h3>Backup</h3><p class="muted" style="margin-top:0">Download a copy of all your website content, or restore one.</p>' +
      '<button class="btn" id="expBtn">⬇ Download backup</button> <label class="btn" style="margin:0">⬆ Restore backup<input type="file" id="impFile" accept="application/json" hidden></label></div>' +
      '<div class="card"><h3>Start over</h3><p class="muted" style="margin-top:0">Restore all text and pictures to the original version. This is not published until you press Save &amp; Publish.</p><button class="btn danger" id="resetBtn">Restore original content</button></div>' +
      '<div class="card"><button class="btn" id="logoutBtn">Sign out</button></div>';
  }

  /* ---------- events ---------- */
  function mutateList(lp, fn) { const arr = get(draft, lp); fn(arr); setDirty(true); renderMain(); }

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.color) { set(draft, t.dataset.color, t.value); const tx = t.parentNode.querySelector('[data-path]'); if (tx) tx.value = t.value; setDirty(true); return; }
    if (!t.dataset.path) return;
    let v = t.type === 'checkbox' ? t.checked : t.value;
    set(draft, t.dataset.path, v); setDirty(true);
    if (t.type === 'text' && /^#[0-9a-f]{6}$/i.test(v)) { const c = t.parentNode.querySelector('[data-color]'); if (c) c.value = v; }
    const th = t.closest('.imgf') && t.closest('.imgf').querySelector('.thumb'); if (th) th.style.backgroundImage = "url('" + abs(v) + "')";
    const sum = t.closest('details.item'); if (sum && /\.(name|title|q|label|feature|text|t|tag)$/.test(t.dataset.path)) { const tt = sum.querySelector('summary .t'); if (tt && /\.\d+\.[a-zA-Z]+$/.test(t.dataset.path)) tt.textContent = v || 'Untitled'; }
  });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('select[data-path]')) { set(draft, t.dataset.path, t.value); setDirty(true); const sv = t.parentNode.querySelector('svg'); if (sv) sv.innerHTML = AEC.icons[t.value] || ''; }
    if (t.id === 'impFile' && t.files[0]) importBackup(t.files[0]);
    if (t.dataset.fileFor) { /* handled via picker */ }
  });

  function pickFile(cb) {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
    i.onchange = () => { if (i.files[0]) cb(i.files[0]); }; i.click();
  }

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button,summary'); if (!b) return;
    if (b.closest('summary') && e.target.closest('.tb')) e.preventDefault();
    const d = b.dataset;
    if (d.go) { current = d.go; $('#side').classList.remove('open'); renderNav(); renderMain(); window.scrollTo(0, 0); }
    else if (d.add) { mutateList(d.add, (arr) => { const proto = arr[0] ? Object.keys(arr[0]).reduce((o, k) => (o[k] = (k === 'icon' ? 'star' : ''), o), {}) : { text: '' }; arr.push(proto); }); setTimeout(() => { const its = document.querySelectorAll('details.item'); const last = its[its.length - 1]; if (last) { last.open = true; last.scrollIntoView({ block: 'center' }); const inp = last.querySelector('input[type=text],textarea'); if (inp) inp.focus(); } }, 30); }
    else if (d.del) { const [lp, i] = d.del.split('|'); if (confirm('Delete this item?')) mutateList(lp, (arr) => arr.splice(+i, 1)); }
    else if (d.mv) { const [lp, i, dir] = d.mv.split('|'); mutateList(lp, (arr) => { const a = +i, c = a + +dir; if (c < 0 || c >= arr.length) return; [arr[a], arr[c]] = [arr[c], arr[a]]; }); }
    else if (d.clear) { set(draft, d.clear, ''); setDirty(true); renderMain(); }
    else if (d.upload) {
      pickFile(async (file) => {
        b.disabled = true; b.textContent = 'Uploading…';
        try { const url = await store.uploadImage(file, { maxSide: +d.max || 1800 }); set(draft, d.upload, url); setDirty(true); toast('Photo added — press Save & Publish to make it live'); }
        catch (err) { toast(err.message, true); }
        renderMain();
      });
    }
    else if (d.handled) { const [id, v] = d.handled.split('|'); try { await store.enquiries.setHandled(id, v === '1'); renderMain(); } catch (err) { toast(err.message, true); } }
    else if (d.enqdel) { if (confirm('Delete this enquiry permanently?')) try { await store.enquiries.remove(d.enqdel); renderMain(); } catch (err) { toast(err.message, true); } }
    else if (b.id === 'pwBtn') {
      const pw = $('#newPw').value; if (pw.length < 10) return toast('Use at least 10 characters', true);
      try { await store.auth.updatePassword(pw); $('#newPw').value = ''; toast('Password updated'); } catch (err) { toast(err.message, true); }
    }
    else if (b.id === 'expBtn') {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' }));
      a.download = 'aec-website-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
    }
    else if (b.id === 'resetBtn') { if (confirm('Restore all content to the original version? You can still discard this before publishing.')) { draft = clone(AEC.defaults); setDirty(true); renderMain(); toast('Original content restored — not yet published'); } }
    else if (b.id === 'logoutBtn') { await store.auth.signOut(); location.reload(); }
  });

  function importBackup(file) {
    const r = new FileReader();
    r.onload = () => { try { const o = JSON.parse(r.result); if (!o || typeof o !== 'object' || !o.settings) throw 0; draft = store.merge(AEC.defaults, o); setDirty(true); renderMain(); toast('Backup loaded — press Save & Publish to apply'); } catch (e) { toast('That file is not a valid backup', true); } };
    r.readAsText(file);
  }

  function cleanForSave(c) {
    const o = clone(c);
    o.settings.whatsapp = String(o.settings.whatsapp || '').replace(/\D/g, '');
    o.settings.phone = String(o.settings.phone || '').trim();
    o.settings.email = String(o.settings.email || '').trim();
    ['primary', 'accent'].forEach((k) => { if (!/^#[0-9a-f]{6}$/i.test(o.settings[k])) o.settings[k] = AEC.defaults.settings[k]; });
    return o;
  }

  $('#saveBtn').onclick = async () => {
    const b = $('#saveBtn'); b.disabled = true; b.textContent = 'Publishing…';
    try {
      const out = cleanForSave(draft);
      if (out.settings.email && !/^\S+@\S+\.\S+$/.test(out.settings.email)) throw new Error('Please check the email address in Brand & contact');
      await store.save(out); draft = clone(out); saved = clone(out); setDirty(false); toast('Published — your website is updated');
      if (current !== 'account') renderMain();
    } catch (err) {
      const q = /quota/i.test(err.name + err.message);
      toast(q ? 'Browser storage is full (preview mode). Use smaller photos, or connect Supabase.' : 'Could not publish: ' + err.message, true); b.disabled = false;
    }
    b.textContent = 'Save & Publish';
  };
  $('#discardBtn').onclick = () => { if (confirm('Discard all unsaved changes?')) { draft = clone(saved); setDirty(false); renderMain(); } };
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 's' && !$('#appView').hidden) { e.preventDefault(); if (dirty) $('#saveBtn').click(); } });
  $('#menuBtn').onclick = () => $('#side').classList.toggle('open');

  /* ---------- auth + boot ---------- */
  function show(id) { ['loginView', 'recoveryView', 'appView'].forEach((v) => { $('#' + v).hidden = v !== id; }); }
  async function enterApp() {
    show('appView');
    try { saved = await store.load(); } catch (e) { saved = store.cached(); toast('Could not load saved content: ' + e.message, true); }
    draft = clone(saved); setDirty(false); renderNav(); renderMain();
    store.enquiries.list().then((l) => { enqCount = l.filter((x) => !x.handled).length; renderNav(); }).catch(() => {});
  }

  $('#loginForm').addEventListener('submit', async (e) => {
    e.preventDefault(); const b = $('#loginBtn'); b.disabled = true; b.textContent = 'Signing in…'; $('#loginErr').textContent = '';
    try { await store.auth.signIn($('#loginEmail').value, $('#loginPass').value); $('#loginPass').value = ''; await enterApp(); }
    catch (err) { $('#loginErr').textContent = err.message; }
    b.disabled = false; b.textContent = 'Sign in';
  });
  $('#forgotBtn').onclick = async () => {
    const em = $('#loginEmail').value.trim(); $('#loginErr').style.color = '';
    if (!em) { $('#loginErr').textContent = 'Enter your email above first.'; return; }
    try { await store.auth.resetPassword(em); $('#loginErr').style.color = '#16a34a'; $('#loginErr').textContent = 'If that email is registered, a reset link is on its way.'; }
    catch (err) { $('#loginErr').textContent = err.message; }
  };
  $('#recoveryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await store.auth.updatePassword($('#recPass').value); history.replaceState(null, '', location.pathname); await enterApp(); toast('Password updated'); }
    catch (err) { $('#recErr').textContent = err.message; }
  });

  (async function boot() {
    if (!store.live) $('#previewBanner').hidden = false;
    $('#loginEmail').value = store.adminEmail || '';
    store.auth.onChange((evt) => { if (evt === 'PASSWORD_RECOVERY') show('recoveryView'); });
    if (/type=recovery/.test(location.hash)) { show('recoveryView'); return; }
    const s = await store.auth.session();
    if (s && String(s.email).toLowerCase() === String(store.adminEmail).toLowerCase() || (s && !store.live)) await enterApp(); else show('loginView');
  })();
})();
