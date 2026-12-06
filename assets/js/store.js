/* Data layer: talks to Supabase when configured, otherwise runs in PREVIEW MODE
   (everything saved in this browser only) so the site and admin can be tried instantly. */
(function () {
  const CFG = window.AEC_CONFIG || {};
  const KEYS = { content: 'aec_preview_content', cache: 'aec_content_cache', enq: 'aec_preview_enquiries', session: 'aec_preview_session' };
  const live = !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY && window.supabase);
  const sb = live ? window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
  }) : null;

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const lsGet = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const lsSet = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); };

  /* Fill anything missing from saved content with defaults (arrays are taken as saved). */
  function merge(base, over) {
    if (Array.isArray(base)) return Array.isArray(over) ? over : clone(base);
    if (base && typeof base === 'object') {
      const out = {};
      Object.keys(base).forEach((k) => { out[k] = merge(base[k], over && typeof over === 'object' ? over[k] : undefined); });
      return out;
    }
    return (over === undefined || over === null) ? base : over;
  }
  const withDefaults = (saved) => merge(window.AEC.defaults, saved || {});

  /* ---------- image compression (runs in the browser before upload) ---------- */
  function compress(file, maxSide, quality) {
    return new Promise((resolve, reject) => {
      if (/svg|gif/.test(file.type)) return resolve(file);
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const r = Math.min(1, maxSide / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob((b) => b ? resolve(b) : reject(new Error('Could not process image')), 'image/webp', quality);
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('That file is not a readable image')); };
      img.src = url;
    });
  }
  const blobToDataUrl = (b) => new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(f.result); f.onerror = rej; f.readAsDataURL(b); });

  const store = {
    live,
    mode: live ? 'live' : 'preview',
    adminEmail: CFG.ADMIN_EMAIL,
    clone, merge,

    cached() { return withDefaults(lsGet(KEYS.cache)); },

    async load() {
      if (live) {
        const { data, error } = await sb.from('site_content').select('content').eq('id', 'main').maybeSingle();
        if (error) throw error;
        if (data && data.content) lsSet(KEYS.cache, data.content);
        return withDefaults(data && data.content);
      }
      return withDefaults(lsGet(KEYS.content));
    },

    async save(content) {
      if (live) {
        const { error } = await sb.from('site_content').upsert({ id: 'main', content, updated_at: new Date().toISOString() });
        if (error) throw error;
        lsSet(KEYS.cache, content);
      } else {
        lsSet(KEYS.content, content);
      }
    },

    async uploadImage(file, opts) {
      opts = opts || {};
      if (!/^image\//.test(file.type)) throw new Error('Please choose an image file');
      if (file.size > 25 * 1024 * 1024) throw new Error('Image is larger than 25 MB');
      if (live) {
        const blob = await compress(file, opts.maxSide || 1800, 0.86);
        const ext = blob.type === 'image/webp' ? 'webp' : (file.type.split('/')[1] || 'png').replace('+xml', '');
        const path = 'uploads/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.' + ext;
        const { error } = await sb.storage.from('site-media').upload(path, blob, { cacheControl: '31536000', contentType: blob.type });
        if (error) throw error;
        return sb.storage.from('site-media').getPublicUrl(path).data.publicUrl;
      }
      const blob = await compress(file, 900, 0.78);
      return blobToDataUrl(blob);
    },

    auth: {
      async session() {
        if (live) { const { data } = await sb.auth.getSession(); return data.session ? { email: data.session.user.email } : null; }
        return lsGet(KEYS.session);
      },
      async signIn(email, password) {
        email = (email || '').trim().toLowerCase();
        if (live) {
          const { data, error } = await sb.auth.signInWithPassword({ email, password });
          if (error) throw new Error(error.message === 'Invalid login credentials' ? 'Incorrect email or password.' : error.message);
          if ((data.user.email || '').toLowerCase() !== String(CFG.ADMIN_EMAIL).toLowerCase()) {
            await sb.auth.signOut(); throw new Error('This account does not have admin access.');
          }
          return { email: data.user.email };
        }
        if (!email || !password) throw new Error('Enter an email and password.');
        const s = { email }; lsSet(KEYS.session, s); return s;
      },
      async signOut() { if (live) await sb.auth.signOut(); else localStorage.removeItem(KEYS.session); },
      async resetPassword(email) {
        if (!live) throw new Error('Password reset works once Supabase is connected.');
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
        if (error) throw error;
      },
      async updatePassword(pw) {
        if (!live) throw new Error('Password change works once Supabase is connected.');
        const { error } = await sb.auth.updateUser({ password: pw });
        if (error) throw error;
      },
      onChange(cb) { if (live) sb.auth.onAuthStateChange((evt) => cb(evt)); }
    },

    enquiries: {
      async submit(e) {
        const row = { name: e.name || '', phone: e.phone || '', email: e.email || '', message: e.message || '' };
        if (live) {
          const { error } = await sb.from('enquiries').insert(row);
          if (error) throw error;
          return;
        }
        const all = lsGet(KEYS.enq) || [];
        all.unshift(Object.assign({ id: 'e' + Date.now(), handled: false, created_at: new Date().toISOString() }, row));
        lsSet(KEYS.enq, all);
      },
      async list() {
        if (live) {
          const { data, error } = await sb.from('enquiries').select('*').order('created_at', { ascending: false }).limit(500);
          if (error) throw error;
          return data;
        }
        return lsGet(KEYS.enq) || [];
      },
      async setHandled(id, handled) {
        if (live) { const { error } = await sb.from('enquiries').update({ handled }).eq('id', id); if (error) throw error; return; }
        const all = (lsGet(KEYS.enq) || []).map((x) => x.id === id ? Object.assign(x, { handled }) : x); lsSet(KEYS.enq, all);
      },
      async remove(id) {
        if (live) { const { error } = await sb.from('enquiries').delete().eq('id', id); if (error) throw error; return; }
        lsSet(KEYS.enq, (lsGet(KEYS.enq) || []).filter((x) => x.id !== id));
      }
    }
  };

  window.AEC.store = store;
})();
