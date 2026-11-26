/* ==========================================================================
   WAFRA (وَفْرة) — Reactive Store, LocalStorage Persistence & REST API Adapter
   ========================================================================== */

window.Wafra = window.Wafra || {};

window.Wafra.Store = (function () {
  const STORAGE_KEY = 'wafra_store_v1';

  const defaultState = {
    theme: 'light',
    lang: 'ar',
    fontScale: 1,
    cart: [
      { productId: 'p1', qty: 1, variantIdx: 0, colorIdx: 0 },
      { productId: 'p11', qty: 1, variantIdx: 0, colorIdx: 0 }
    ],
    coupon: null,
    wishlist: ['p8', 'p4'],
    shippingMethod: 'standard', // 'standard' | 'express'
    user: null, // { name, email }
    addresses: [
      { id: 'addr-1', label: 'المنزل', fullName: 'أحمد العلي', phone: '0501234567', city: 'الرياض', district: 'حي الياسمين، شارع أنس بن مالك', isDefault: true }
    ],
    orders: [
      {
        id: 'WF-2026-4812',
        date: '2026-11-24',
        total: 438.15,
        payment: 'card',
        shipping: 'express',
        stage: 3, // 1: Confirmed, 2: Preparing, 3: On the way, 4: Delivered
        addressSummary: 'الرياض — حي الياسمين',
        items: [{ productId: 'p8', qty: 1, price: 379 }]
      }
    ]
  };

  let state = loadState();
  const listeners = new Set();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return { ...structuredClone(defaultState), ...parsed };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Fail silently if storage quota is restricted
    }
    listeners.forEach((fn) => fn(state));
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function getState() {
    return state;
  }

  /* ---------- Preferences ---------- */
  function setTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    saveState();
  }

  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'ar';
    window.Wafra.I18n.setLang(state.lang);
    saveState();
  }

  function setFontScale(scale) {
    const clamped = Math.min(1.2, Math.max(0.85, Math.round(scale * 100) / 100));
    state.fontScale = clamped;
    document.documentElement.style.setProperty('--font-scale', String(clamped));
    saveState();
  }

  /* ---------- Cart & Totals ---------- */
  function addToCart(productId, qty = 1, variantIdx = 0, colorIdx = 0) {
    const existing = state.cart.find(
      (i) => i.productId === productId && i.variantIdx === variantIdx && i.colorIdx === colorIdx
    );
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ productId, qty, variantIdx, colorIdx });
    }
    saveState();
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart.splice(index, 1);
    saveState();
  }

  function removeCartItem(index) {
    state.cart.splice(index, 1);
    saveState();
  }

  function clearCart() {
    state.cart = [];
    state.coupon = null;
    saveState();
  }

  function applyCoupon(code) {
    const normalized = String(code || '').trim().toUpperCase();
    const match = window.Wafra.Data.promoCodes[normalized];
    if (!match) return false;
    state.coupon = { code: normalized, ...match };
    saveState();
    return true;
  }

  function removeCoupon() {
    state.coupon = null;
    saveState();
  }

  function setShippingMethod(method) {
    state.shippingMethod = method === 'express' ? 'express' : 'standard';
    saveState();
  }

  function computeTotals() {
    const Data = window.Wafra.Data;
    const subtotal = state.cart.reduce((sum, item) => {
      const p = Data.getProductById(item.productId);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);

    let discount = 0;
    if (state.coupon && subtotal > 0) {
      discount = state.coupon.type === 'percent'
        ? (subtotal * state.coupon.value) / 100
        : Math.min(subtotal, state.coupon.value);
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const vat = afterDiscount * 0.15;
    let shipping = 0;
    if (subtotal > 0) {
      if (state.shippingMethod === 'express') {
        shipping = 29;
      } else {
        shipping = afterDiscount >= 250 ? 0 : 18;
      }
    }
    const total = afterDiscount + vat + shipping;
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);

    return { subtotal, discount, vat, shipping, total, count };
  }

  /* ---------- Wishlist ---------- */
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    let saved = false;
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
    } else {
      state.wishlist.push(productId);
      saved = true;
    }
    saveState();
    return saved;
  }

  /* ---------- Account, Addresses & Orders ---------- */
  function login(name, email) {
    state.user = { name: name || 'أحمد العلي', email: email || 'ahmad@wafra.store' };
    saveState();
  }

  function logout() {
    state.user = null;
    saveState();
  }

  function addAddress(addr) {
    const id = 'addr-' + Date.now();
    if (addr.isDefault) {
      state.addresses.forEach((a) => (a.isDefault = false));
    }
    state.addresses.unshift({ id, ...addr });
    saveState();
  }

  function placeOrder({ address, shipping, payment }) {
    const totals = computeTotals();
    const Data = window.Wafra.Data;
    const newOrder = {
      id: 'WF-2026-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toISOString().slice(0, 10),
      total: Number(totals.total.toFixed(2)),
      payment,
      shipping,
      stage: 1,
      addressSummary: `${address.city} — ${address.district}`,
      items: state.cart.map((c) => {
        const p = Data.getProductById(c.productId);
        return { productId: c.productId, qty: c.qty, price: p ? p.price : 0 };
      })
    };
    state.orders.unshift(newOrder);
    if (!state.user) {
      state.user = { name: address.fullName, email: 'guest@wafra.store' };
    }
    clearCart();
    return newOrder;
  }

  /* ---------- Future Backend REST API Adapter ---------- */
  const ApiService = {
    baseUrl: '/api/v1',
    async fetchProducts(query = {}) {
      // Swap with: return fetch(`${this.baseUrl}/products?` + new URLSearchParams(query)).then(r => r.json());
      return Promise.resolve(window.Wafra.Data.products);
    },
    async submitOrder(payload) {
      // Swap with: return fetch(`${this.baseUrl}/orders`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload) });
      return Promise.resolve(placeOrder(payload));
    }
  };

  return {
    getState,
    subscribe,
    setTheme,
    setLang,
    setFontScale,
    addToCart,
    updateCartQty,
    removeCartItem,
    clearCart,
    applyCoupon,
    removeCoupon,
    setShippingMethod,
    computeTotals,
    toggleWishlist,
    login,
    logout,
    addAddress,
    placeOrder,
    ApiService
  };
})();
