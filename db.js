// Data layer. Read: bina login ke. Write: Supabase (jab online + logged in) + localStorage fallback.
const DB = (() => {
  let client = null;
  try {
    if (window.supabase && LF_CONFIG.supabaseUrl) {
      client = window.supabase.createClient(LF_CONFIG.supabaseUrl, LF_CONFIG.supabaseAnonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    }
  } catch (e) { client = null; }

  const LS = {
    get: (k, def = []) => {
      try { const v = localStorage.getItem('lf_' + k); return v ? JSON.parse(v) : def; }
      catch (e) { return def; }
    },
    set: (k, v) => {
      try { localStorage.setItem('lf_' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  async function safeSelect(table, opts = {}) {
    if (!client) return null;
    try {
      let q = client.from(table).select(opts.cols || '*');
      if (opts.eq) for (const [k, v] of opts.eq) q = q.eq(k, v);
      if (opts.order) q = q.order(opts.order, { ascending: !!opts.asc });
      if (opts.limit) q = q.limit(opts.limit);
      const { data, error } = await q;
      if (error) return null;
      return data;
    } catch (e) { return null; }
  }

  return {
    client: () => client,
    online: () => !!client,
    LS,

    async getSession() {
      if (!client) return null;
      try { const { data } = await client.auth.getSession(); return data.session; }
      catch (e) { return null; }
    },

    async getProfile() {
      const local = LS.get('profile', null);
      const sess = await this.getSession();
      if (!sess) return local;
      const meta = sess.user.user_metadata || {};
      const rows = await safeSelect('profiles', { eq: [['id', sess.user.id]], limit: 1 });
      const row = rows && rows[0];
      const profile = {
        id: sess.user.id,
        email: sess.user.email,
        name: (row && row.name) || meta.name || (local && local.name) || '',
        role: (row && row.role) || meta.role || (local && local.role) || 'user',
        city: (row && row.city) || (local && local.city) || '',
        state: (row && row.state) || (local && local.state) || '',
        neighbourhood: (row && row.neighbourhood) || (local && local.neighbourhood) || ''
      };
      LS.set('profile', profile);
      return profile;
    },

    async updateProfile(patch) {
      const cur = LS.get('profile', {}) || {};
      const next = { ...cur, ...patch };
      LS.set('profile', next);
      const sess = await this.getSession();
      if (client && sess) {
        try {
          await client.auth.updateUser({ data: { name: next.name, role: next.role } });
          await client.from('profiles').upsert({
            id: sess.user.id,
            name: next.name || '',
            role: next.role || 'user',
            city: next.city || null,
            state: next.state || null,
            neighbourhood: next.neighbourhood || null
          });
        } catch (e) {}
      }
      return next;
    },

    async signUp(email, password, name, role) {
      if (!client) {
        const local = { id: 'local-' + Date.now(), email, name, role: role || 'user' };
        LS.set('profile', local);
        return { user: local, localOnly: true };
      }
      const { data, error } = await client.auth.signUp({ email, password, options: { data: { name, role } } });
      if (error) throw error;
      LS.set('profile', { id: data.user && data.user.id, email, name, role: role || 'user' });
      return data;
    },

    async signIn(email, password) {
      if (!client) throw new Error('Supabase offline');
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await this.getProfile();
      return data;
    },

    async signOut() {
      if (client) { try { await client.auth.signOut(); } catch (e) {} }
      LS.set('profile', null);
    },

    // --- Price Entries ---
    async loadEntries() {
      const remote = await safeSelect('price_entries', { order: 'created_at', asc: false, limit: 500 });
      const local = LS.get('entries', []);
      if (remote) {
        const seen = new Set(remote.map(r => r.id));
        return remote.concat(local.filter(l => !seen.has(l.id)));
      }
      return local;
    },

    async addEntry(e) {
      const localArr = LS.get('entries', []);
      if (client) {
        const s = await this.getSession();
        if (!s) throw new Error('LOGIN_REQUIRED');
        const row = {
          created_by: s.user.id,
          kind: e.kind,
          name: e.name,
          category: e.cat || e.category,
          brand: e.brand || null,
          qty: e.qty,
          unit: e.unit || null,
          price: e.price,
          currency: e.currency || 'INR',
          shop: e.shop || null,
          shop_id: e.shopId || e.shop_id || null,
          shop_location: e.shopLoc || e.shop_location || null,
          city: e.city,
          state: e.state || null,
          neighbourhood: e.nb || e.neighbourhood || null,
          tags: e.tags || [],
          observed_on: e.date || e.observed_on,
          notes: e.notes || null,
          transport: e.transport || null,
          status: e.status || 'unverified',
          source: e.source || 'community',
          re_eval_requested: !!e.reEvalRequested
        };
        const { data, error } = await client.from('price_entries').insert(row).select();
        if (!error && data && data[0]) return { online: true, row: data[0] };
      }
      localArr.unshift(e);
      LS.set('entries', localArr);
      return { online: false, row: e };
    },

    // --- Expenses ---
    async loadExpenses() {
      const s = await this.getSession();
      if (client && s) {
        const remote = await safeSelect('expenses', { eq: [['user_id', s.user.id]], order: 'spent_on', asc: false });
        if (remote) {
          const mapped = remote.map(r => ({ id: r.id, name: r.name, amount: Number(r.amount), cat: r.category || 'other', date: r.spent_on }));
          LS.set('expenses', mapped);
          return mapped;
        }
      }
      return LS.get('expenses', []);
    },

    async addExpense(exp) {
      const arr = LS.get('expenses', []);
      const s = await this.getSession();
      if (client && s) {
        try {
          const { data, error } = await client.from('expenses').insert({
            user_id: s.user.id,
            name: exp.name,
            amount: exp.amount,
            category: exp.cat,
            spent_on: exp.date
          }).select();
          if (!error && data && data[0]) {
            const saved = { id: data[0].id, name: data[0].name, amount: Number(data[0].amount), cat: data[0].category || 'other', date: data[0].spent_on };
            arr.unshift(saved);
            LS.set('expenses', arr);
            return saved;
          }
        } catch (e) {}
      }
      const localItem = { ...exp, id: exp.id || ('exp-' + Date.now()) };
      arr.unshift(localItem);
      LS.set('expenses', arr);
      return localItem;
    },

    async deleteExpense(id) {
      const arr = LS.get('expenses', []).filter(x => x.id !== id);
      LS.set('expenses', arr);
      const s = await this.getSession();
      if (client && s && id && !String(id).startsWith('exp-')) {
        try { await client.from('expenses').delete().eq('id', id).eq('user_id', s.user.id); } catch (e) {}
      }
      return arr;
    },

    // --- Shops ---
    async loadShops() {
      const remote = await safeSelect('shops', { order: 'created_at', asc: false });
      const local = LS.get('shops', []);
      if (remote) {
        const mapped = remote.map(r => ({
          id: r.id, ownerId: r.owner_id, biz: r.biz_name, type: r.biz_type,
          address: r.address || '', city: r.city, state: r.state || '', nb: r.neighbourhood || '',
          tags: r.tags || [], isBlocked: !!r.is_blocked, reportCount: r.report_count || 0, demo: false
        }));
        const seen = new Set(mapped.map(x => x.id));
        return mapped.concat(local.filter(l => !seen.has(l.id)));
      }
      return local;
    },

    async saveShop(shop) {
      const local = LS.get('shops', []);
      const s = await this.getSession();
      if (client && s) {
        try {
          const payload = {
            owner_id: s.user.id,
            biz_name: shop.biz,
            biz_type: shop.type || null,
            address: shop.address || null,
            city: shop.city,
            state: shop.state || null,
            neighbourhood: shop.nb || null,
            tags: shop.tags || []
          };
          const isUuid = shop.id && !String(shop.id).startsWith('shop-');
          const res = isUuid
            ? await client.from('shops').update(payload).eq('id', shop.id).select()
            : await client.from('shops').insert(payload).select();
          if (!res.error && res.data && res.data[0]) {
            const r = res.data[0];
            const saved = {
              id: r.id, ownerId: r.owner_id, biz: r.biz_name, type: r.biz_type,
              address: r.address || '', city: r.city, state: r.state || '', nb: r.neighbourhood || '',
              tags: r.tags || [], isBlocked: !!r.is_blocked, reportCount: r.report_count || 0, demo: false
            };
            const idx = local.findIndex(x => x.id === saved.id || x.ownerId === saved.ownerId);
            if (idx >= 0) local[idx] = saved; else local.unshift(saved);
            LS.set('shops', local);
            return saved;
          }
        } catch (e) {}
      }
      const saved = {
        ...shop,
        id: shop.id || ('shop-' + Date.now()),
        ownerId: (s && s.user.id) || shop.ownerId || 'local-owner',
        isBlocked: shop.isBlocked || false,
        reportCount: shop.reportCount || 0,
        demo: false
      };
      const idx = local.findIndex(x => x.id === saved.id);
      if (idx >= 0) local[idx] = saved; else local.unshift(saved);
      LS.set('shops', local);
      return saved;
    },

    // --- Coupons ---
    async loadCoupons() {
      const remote = await safeSelect('coupons', { order: 'created_at', asc: false });
      const local = LS.get('coupons', []);
      if (remote) {
        const mapped = remote.map(r => ({
          id: r.id, shopId: r.shop_id, code: r.code, type: r.discount_type,
          value: Number(r.discount_value), minSpend: Number(r.min_spend || 0),
          validUntil: r.valid_until || '',
          desc: r.description || '', active: r.active !== false
        }));
        const seen = new Set(mapped.map(x => x.id));
        return mapped.concat(local.filter(l => !seen.has(l.id)));
      }
      return local;
    },

    async saveCoupon(c) {
      const local = LS.get('coupons', []);
      const s = await this.getSession();
      if (client && s) {
        try {
          const { data, error } = await client.from('coupons').insert({
            shop_id: c.shopId, owner_id: s.user.id, code: c.code,
            discount_type: c.type, discount_value: c.value,
            min_spend: c.minSpend || 0, valid_until: c.validUntil || null,
            description: c.desc || '', active: true
          }).select();
          if (!error && data && data[0]) {
            const r = data[0];
            const saved = { id: r.id, shopId: r.shop_id, code: r.code, type: r.discount_type, value: Number(r.discount_value), minSpend: Number(r.min_spend || 0), validUntil: r.valid_until || '', desc: r.description || '', active: r.active };
            local.unshift(saved); LS.set('coupons', local); return saved;
          }
        } catch (e) {}
      }
      const saved = { ...c, id: 'cpn-' + Date.now(), active: true };
      local.unshift(saved); LS.set('coupons', local);
      return saved;
    },

    async toggleCoupon(id) {
      const local = LS.get('coupons', []);
      const item = local.find(x => x.id === id);
      if (item) item.active = !item.active;
      LS.set('coupons', local);
      const s = await this.getSession();
      if (client && s && item && !String(id).startsWith('cpn-')) {
        try { await client.from('coupons').update({ active: item.active }).eq('id', id); } catch (e) {}
      }
      return local;
    },

    // --- Reviews ---
    async loadReviews() {
      const remote = await safeSelect('reviews', { order: 'created_at', asc: false, limit: 300 });
      const local = LS.get('reviews', []);
      if (remote) {
        const mapped = remote.map(r => ({
          id: r.id, shopId: r.shop_id, userName: r.user_name || 'User',
          rating: r.rating, comment: r.comment || '', date: (r.created_at || '').slice(0, 10)
        }));
        const seen = new Set(mapped.map(x => x.id));
        return mapped.concat(local.filter(l => !seen.has(l.id)));
      }
      return local;
    },

    async addReview(rev) {
      const local = LS.get('reviews', []);
      const s = await this.getSession();
      if (client && s) {
        try {
          const { data, error } = await client.from('reviews').insert({
            shop_id: rev.shopId, user_id: s.user.id, user_name: rev.userName,
            rating: rev.rating, comment: rev.comment
          }).select();
          if (!error && data && data[0]) {
            const r = data[0];
            const saved = { id: r.id, shopId: r.shop_id, userName: r.user_name, rating: r.rating, comment: r.comment, date: (r.created_at || '').slice(0, 10) };
            local.unshift(saved); LS.set('reviews', local); return saved;
          }
        } catch (e) {}
      }
      const saved = { ...rev, id: 'rev-' + Date.now(), date: new Date().toISOString().slice(0, 10) };
      local.unshift(saved); LS.set('reviews', local);
      return saved;
    },

    // --- Buyer-Seller Chat ---
    async loadMessages() {
      const remote = await safeSelect('shop_messages', { order: 'created_at', asc: true, limit: 300 });
      const local = LS.get('messages', []);
      if (remote) {
        const mapped = remote.map(r => ({
          id: r.id, shopId: r.shop_id, senderName: r.sender_name || 'User',
          senderRole: r.sender_role || 'user', text: r.message, time: (r.created_at || '').slice(11, 16)
        }));
        const seen = new Set(mapped.map(x => x.id));
        return mapped.concat(local.filter(l => !seen.has(l.id)));
      }
      return local;
    },

    async sendMessage(msg) {
      const local = LS.get('messages', []);
      const s = await this.getSession();
      if (client && s) {
        try {
          const { data, error } = await client.from('shop_messages').insert({
            shop_id: msg.shopId, sender_id: s.user.id, sender_name: msg.senderName,
            sender_role: msg.senderRole || 'user', message: msg.text
          }).select();
          if (!error && data && data[0]) {
            const r = data[0];
            const saved = { id: r.id, shopId: r.shop_id, senderName: r.sender_name, senderRole: r.sender_role, text: r.message, time: new Date().toTimeString().slice(0, 5) };
            local.push(saved); LS.set('messages', local); return saved;
          }
        } catch (e) {}
      }
      const saved = { ...msg, id: 'msg-' + Date.now(), time: new Date().toTimeString().slice(0, 5) };
      local.push(saved); LS.set('messages', local);
      return saved;
    },

    // --- Reports & 5-Strike Auto-Block ---
    loadReports() { return LS.get('reports', []); },
    saveReports(arr) { LS.set('reports', arr); },

    // --- Dynamic Tags & Seller Subscription ---
    loadCustomTags() { return LS.get('custom_tags', []); },
    saveCustomTags(arr) { LS.set('custom_tags', arr); },
    loadSubscription() { return LS.get('subscription', null); },
    saveSubscription(sub) { LS.set('subscription', sub); return sub; },
    loadReEvals() { return LS.get('re_evals', []); },
    saveReEvals(arr) { LS.set('re_evals', arr); },

    // --- Promotions (Demo / Timeline) ---
    async loadPromotions() {
      const remote = await safeSelect('promotions', { order: 'created_at', asc: false });
      const local = LS.get('promotions', []);
      if (remote) {
        const mapped = remote.map(r => ({
          id: r.id, shopId: r.shop_id, productName: r.product_name,
          budgetPerDay: Number(r.budget_per_day), days: r.days,
          startDate: r.start_date, scope: r.scope, status: r.status
        }));
        const seen = new Set(mapped.map(x => x.id));
        return mapped.concat(local.filter(l => !seen.has(l.id)));
      }
      return local;
    },

    async savePromotion(p) {
      const local = LS.get('promotions', []);
      const s = await this.getSession();
      if (client && s) {
        try {
          const { data, error } = await client.from('promotions').insert({
            shop_id: p.shopId, owner_id: s.user.id, product_name: p.productName,
            budget_per_day: p.budgetPerDay, days: p.days, start_date: p.startDate,
            scope: p.scope, status: 'demo_scheduled'
          }).select();
          if (!error && data && data[0]) {
            const r = data[0];
            const saved = { id: r.id, shopId: r.shop_id, productName: r.product_name, budgetPerDay: Number(r.budget_per_day), days: r.days, startDate: r.start_date, scope: r.scope, status: r.status };
            local.unshift(saved); LS.set('promotions', local); return saved;
          }
        } catch (e) {}
      }
      const saved = { ...p, id: 'promo-' + Date.now(), status: 'demo_scheduled' };
      local.unshift(saved); LS.set('promotions', local);
      return saved;
    },

    // --- Mandi (Agmarknet data.gov.in) ---
    async fetchMandiPrices(query = '') {
      if (!LF_CONFIG.dataGovKey || !LF_CONFIG.dataGovResourceId) return { ok: false, records: [] };
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      try {
        let url = `https://api.data.gov.in/resource/${LF_CONFIG.dataGovResourceId}?api-key=${encodeURIComponent(LF_CONFIG.dataGovKey)}&format=json&limit=15`;
        if (query) url += `&filters[commodity]=${encodeURIComponent(query)}`;
        const res = await fetch(url, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) return { ok: false, records: [] };
        const json = await res.json();
        const recs = (json && json.records) || [];
        return {
          ok: recs.length > 0,
          records: recs.map((r, i) => ({
            id: 'mandi-' + i + '-' + (r.commodity || ''),
            kind: 'product',
            name: r.commodity || 'Mandi Commodity',
            cat: 'grocery',
            brand: r.variety || '',
            qty: 1,
            unit: 'quintal (100 kg)',
            price: Number(r.modal_price || r.max_price || r.min_price || 0),
            currency: 'INR',
            shop: (r.market || 'Mandi') + ' Mandi',
            city: r.district || r.market || 'India',
            state: r.state || '',
            nb: r.market || '',
            date: r.arrival_date || new Date().toISOString().slice(0, 10),
            status: 'verified',
            source: 'agmarknet'
          })).filter(x => x.price > 0)
        };
      } catch (e) {
        clearTimeout(timer);
        return { ok: false, records: [] };
      }
    }
  };
})();
