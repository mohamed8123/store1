/* ==========================================================================
   WAFRA (وَفْرة) — Router, Event Delegation, Search Autocomplete & Countdown
   ========================================================================== */

window.Wafra = window.Wafra || {};

window.Wafra.App = (function () {
  const I18n = () => window.Wafra.I18n;
  const Data = () => window.Wafra.Data;
  const Store = () => window.Wafra.Store;
  const UI = () => window.Wafra.UI;

  const viewState = {
    route: 'home',
    productId: 'p1',
    filters: {
      cat: 'all',
      maxPrice: 1500,
      minRating: 0,
      inStockOnly: false,
      attr: '',
      search: '',
      sort: 'featured',
      mobileOpen: false
    },
    pdp: { colorIdx: 0, variantIdx: 0, angle: 0, qty: 1 },
    checkout: { step: 1, address: null, payment: 'card', completedOrder: null },
    account: { authMode: 'signin', tab: 'orders' }
  };

  let remainingSeconds = 5 * 3600 + 42 * 60 + 18;

  function getCountdownStrings() {
    const h = String(Math.floor(remainingSeconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
    const s = String(remainingSeconds % 60).padStart(2, '0');
    return { hrs: h, min: m, sec: s };
  }

  function startCountdownTimer() {
    setInterval(() => {
      remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 6 * 3600;
      const cd = getCountdownStrings();
      const hEl = document.getElementById('cd-hrs');
      const mEl = document.getElementById('cd-min');
      const sEl = document.getElementById('cd-sec');
      if (hEl) hEl.textContent = cd.hrs;
      if (mEl) mEl.textContent = cd.min;
      if (sEl) sEl.textContent = cd.sec;
    }, 1000);
  }

  function syncPreferencesUI() {
    const state = Store().getState();
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.style.setProperty('--font-scale', String(state.fontScale));
    I18n().setLang(state.lang);

    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) themeIcon.textContent = state.theme === 'dark' ? '☀️' : '🌙';

    const scaleLabel = document.getElementById('font-scale-label');
    if (scaleLabel) scaleLabel.textContent = `${Math.round(state.fontScale * 100)}%`;

    const userLabel = document.getElementById('header-user-label');
    if (userLabel) {
      userLabel.textContent = state.user ? state.user.name.split(' ')[0] : I18n().t('account');
    }
  }

  function highlightActiveNav() {
    document.querySelectorAll('.dept-link').forEach((link) => {
      link.classList.remove('is-active');
      if (viewState.route === 'home' && link.dataset.route === 'home') {
        link.classList.add('is-active');
      } else if (viewState.route === 'catalog' && link.dataset.route === 'catalog' && link.dataset.cat === viewState.filters.cat) {
        link.classList.add('is-active');
      } else if (viewState.route === 'cart' && link.dataset.route === 'cart') {
        link.classList.add('is-active');
      }
    });
  }

  function renderCurrentView() {
    const main = document.getElementById('main-content');
    if (!main) return;

    if (viewState.route === 'home') {
      main.innerHTML = UI().renderHome(getCountdownStrings());
    } else if (viewState.route === 'catalog') {
      main.innerHTML = UI().renderCatalog(viewState.filters);
    } else if (viewState.route === 'product') {
      main.innerHTML = UI().renderProductDetail(viewState.productId, viewState.pdp);
    } else if (viewState.route === 'cart') {
      main.innerHTML = UI().renderCartPage();
    } else if (viewState.route === 'checkout') {
      main.innerHTML = UI().renderCheckout(viewState.checkout);
    } else if (viewState.route === 'account') {
      main.innerHTML = UI().renderAccount(viewState.account);
    }

    UI().renderCartDrawer();
    highlightActiveNav();
  }

  function navigate(route, opts = {}) {
    viewState.route = route;
    if (opts.cat !== undefined) viewState.filters.cat = opts.cat;
    if (opts.search !== undefined) viewState.filters.search = opts.search;
    if (opts.productId) {
      viewState.productId = opts.productId;
      viewState.pdp = { colorIdx: 0, variantIdx: 0, angle: 0, qty: 1 };
    }
    if (route === 'checkout' && !opts.keepCompleted) {
      viewState.checkout.completedOrder = null;
      viewState.checkout.step = 1;
    }

    const hash = route === 'product'
      ? `#product/${viewState.productId}`
      : route === 'catalog' && viewState.filters.cat !== 'all'
      ? `#catalog?cat=${viewState.filters.cat}`
      : `#${route}`;

    if (window.location.hash !== hash) {
      history.replaceState(null, '', hash);
    }

    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function parseInitialHash() {
    const raw = window.location.hash.replace('#', '');
    if (!raw || raw === 'home') return navigate('home');
    if (raw.startsWith('product/')) {
      return navigate('product', { productId: raw.split('/')[1] });
    }
    if (raw.startsWith('catalog')) {
      const qs = raw.split('?')[1] || '';
      const params = new URLSearchParams(qs);
      return navigate('catalog', { cat: params.get('cat') || 'all' });
    }
    if (['cart', 'checkout', 'account'].includes(raw)) {
      return navigate(raw);
    }
    navigate('home');
  }

  function openCartDrawer() {
    document.getElementById('cart-backdrop').hidden = false;
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeCartDrawer() {
    document.getElementById('cart-backdrop').hidden = true;
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  function openPolicyModal(policyKey) {
    const policy = Data().policies[policyKey];
    if (!policy) return;
    document.getElementById('policy-modal-title').textContent = I18n().pick(policy.title);
    document.getElementById('policy-modal-body').innerHTML = I18n().pick(policy.body)
      .split('\n')
      .map((line) => `<p style="margin:0 0 0.75rem">${UI().escapeHtml(line)}</p>`)
      .join('');
    document.getElementById('policy-modal').hidden = false;
  }

  function closePolicyModal() {
    document.getElementById('policy-modal').hidden = true;
  }

  function handleSearchInput(val) {
    const dropdown = document.getElementById('search-dropdown');
    const q = val.trim().toLowerCase();
    if (!q) {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      return;
    }

    const matches = Data().products.filter((p) => {
      const text = `${p.name.ar} ${p.name.en} ${p.desc.ar} ${p.desc.en}`.toLowerCase();
      return text.includes(q);
    }).slice(0, 5);

    if (!matches.length) {
      dropdown.innerHTML = `<div style="padding:0.85rem;color:var(--text-muted);font-size:0.88rem">${I18n().t('searchEmpty')}</div>`;
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = matches.map((p) => {
      const cat = Data().categories.find((c) => c.id === p.category);
      const hex = p.colors[0] ? p.colors[0].hex : '#165B45';
      return `
        <button type="button" class="search-suggestion" data-action="open-product" data-id="${p.id}">
          <div class="search-suggestion__info">
            <div class="search-suggestion__thumb">${Data().getArtSvg(p.art, hex, 0)}</div>
            <div style="min-width:0">
              <div class="search-suggestion__title">${UI().escapeHtml(I18n().pick(p.name))}</div>
              <div class="search-suggestion__cat">${cat ? I18n().pick(cat.name) : ''}</div>
            </div>
          </div>
          <span class="search-suggestion__price">${UI().formatPrice(p.price)}</span>
        </button>
      `;
    }).join('');
    dropdown.hidden = false;
  }

  function bindEvents() {
    // Theme, Language, Font Scale Controls
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const next = Store().getState().theme === 'dark' ? 'light' : 'dark';
      Store().setTheme(next);
      syncPreferencesUI();
    });

    document.getElementById('lang-toggle').addEventListener('click', () => {
      const next = Store().getState().lang === 'ar' ? 'en' : 'ar';
      Store().setLang(next);
      syncPreferencesUI();
      renderCurrentView();
    });

    document.getElementById('font-inc').addEventListener('click', () => {
      Store().setFontScale(Store().getState().fontScale + 0.08);
      syncPreferencesUI();
    });

    document.getElementById('font-dec').addEventListener('click', () => {
      Store().setFontScale(Store().getState().fontScale - 0.08);
      syncPreferencesUI();
    });

    // Mobile nav menu
    document.getElementById('mobile-menu-toggle').addEventListener('click', (e) => {
      const nav = document.getElementById('dept-nav');
      const open = nav.classList.toggle('is-open');
      e.currentTarget.setAttribute('aria-expanded', String(open));
    });

    // Cart Drawer Triggers
    document.getElementById('cart-drawer-trigger').addEventListener('click', openCartDrawer);
    document.getElementById('close-cart-drawer').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);
    document.getElementById('close-policy-modal').addEventListener('click', closePolicyModal);
    document.getElementById('policy-modal').addEventListener('click', (e) => {
      if (e.target.id === 'policy-modal') closePolicyModal();
    });

    // Search Autocomplete & Submit
    const searchInput = document.getElementById('global-search-input');
    searchInput.addEventListener('input', (e) => handleSearchInput(e.target.value));
    document.getElementById('search-form').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('search-dropdown').hidden = true;
      navigate('catalog', { cat: 'all', search: searchInput.value.trim() });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#search-wrapper')) {
        document.getElementById('search-dropdown').hidden = true;
      }

      // Policy modal links
      const policyBtn = e.target.closest('[data-policy]');
      if (policyBtn) {
        openPolicyModal(policyBtn.dataset.policy);
        return;
      }

      // Route links
      const routeEl = e.target.closest('[data-route]');
      if (routeEl) {
        if (routeEl.dataset.action === 'close-drawer') closeCartDrawer();
        e.preventDefault();
        navigate(routeEl.dataset.route, { cat: routeEl.dataset.cat, search: '' });
        document.getElementById('dept-nav').classList.remove('is-open');
        return;
      }

      // Delegated UI actions
      const actEl = e.target.closest('[data-action]');
      if (!actEl) return;
      const action = actEl.dataset.action;

      if (action === 'open-product') {
        document.getElementById('search-dropdown').hidden = true;
        navigate('product', { productId: actEl.dataset.id });
      } else if (action === 'quick-add') {
        Store().addToCart(actEl.dataset.id, 1, 0, 0);
        UI().toast(I18n().t('addedToCart'));
        openCartDrawer();
      } else if (action === 'toggle-wishlist') {
        const saved = Store().toggleWishlist(actEl.dataset.id);
        UI().toast(saved ? I18n().t('savedWishlist') : I18n().t('removedWishlist'));
        renderCurrentView();
      } else if (action === 'cart-qty') {
        Store().updateCartQty(Number(actEl.dataset.idx), Number(actEl.dataset.delta));
        renderCurrentView();
      } else if (action === 'cart-remove') {
        Store().removeCartItem(Number(actEl.dataset.idx));
        renderCurrentView();
      } else if (action === 'pdp-angle') {
        viewState.pdp.angle = Number(actEl.dataset.angle);
        renderCurrentView();
      } else if (action === 'pdp-color') {
        viewState.pdp.colorIdx = Number(actEl.dataset.idx);
        renderCurrentView();
      } else if (action === 'pdp-variant') {
        viewState.pdp.variantIdx = Number(actEl.dataset.idx);
        renderCurrentView();
      } else if (action === 'pdp-qty') {
        viewState.pdp.qty = Math.max(1, viewState.pdp.qty + Number(actEl.dataset.delta));
        renderCurrentView();
      } else if (action === 'pdp-add-cart') {
        Store().addToCart(actEl.dataset.id, viewState.pdp.qty, viewState.pdp.variantIdx, viewState.pdp.colorIdx);
        UI().toast(I18n().t('addedToCart'));
        openCartDrawer();
      } else if (action === 'filter-attr') {
        viewState.filters.attr = actEl.dataset.attr;
        renderCurrentView();
      } else if (action === 'reset-filters') {
        viewState.filters = { cat: 'all', maxPrice: 1500, minRating: 0, inStockOnly: false, attr: '', search: '', sort: 'featured', mobileOpen: false };
        renderCurrentView();
      } else if (action === 'toggle-mobile-filters') {
        viewState.filters.mobileOpen = !viewState.filters.mobileOpen;
        renderCurrentView();
      } else if (action === 'co-prev') {
        viewState.checkout.step = Math.max(1, viewState.checkout.step - 1);
        renderCurrentView();
      } else if (action === 'co-next') {
        viewState.checkout.step = Math.min(3, viewState.checkout.step + 1);
        renderCurrentView();
      } else if (action === 'auth-mode') {
        viewState.account.authMode = actEl.dataset.mode;
        renderCurrentView();
      } else if (action === 'demo-login') {
        Store().login('أحمد العلي', 'ahmad@wafra.store');
        syncPreferencesUI();
        renderCurrentView();
      } else if (action === 'logout') {
        Store().logout();
        syncPreferencesUI();
        renderCurrentView();
      } else if (action === 'acc-tab') {
        viewState.account.tab = actEl.dataset.tab;
        renderCurrentView();
      }
    });

    // Delegated Form Submissions & Filter Inputs
    document.addEventListener('change', (e) => {
      const target = e.target;
      if (target.name === 'filter-cat') {
        viewState.filters.cat = target.value;
        renderCurrentView();
      } else if (target.name === 'filter-rating') {
        viewState.filters.minRating = Number(target.value);
        renderCurrentView();
      } else if (target.id === 'filter-instock') {
        viewState.filters.inStockOnly = target.checked;
        renderCurrentView();
      } else if (target.id === 'filter-max-price') {
        viewState.filters.maxPrice = Number(target.value);
        renderCurrentView();
      } else if (target.id === 'catalog-sort') {
        viewState.filters.sort = target.value;
        renderCurrentView();
      } else if (target.name === 'cart-ship' || target.name === 'co-ship') {
        Store().setShippingMethod(target.value);
        renderCurrentView();
      } else if (target.name === 'co-pay') {
        viewState.checkout.payment = target.value;
        renderCurrentView();
      }
    });

    document.addEventListener('input', (e) => {
      if (e.target.id === 'filter-max-price') {
        const lbl = document.getElementById('price-range-val');
        if (lbl) lbl.textContent = UI().formatPrice(e.target.value);
      }
    });

    document.addEventListener('submit', (e) => {
      const form = e.target;
      if (form.classList.contains('coupon-form')) {
        e.preventDefault();
        const code = form.querySelector('.coupon-input').value;
        const ok = Store().applyCoupon(code);
        UI().toast(ok ? I18n().t('couponApplied') : I18n().t('couponInvalid'));
        renderCurrentView();
      } else if (form.id === 'checkout-step1-form') {
        e.preventDefault();
        const fd = new FormData(form);
        viewState.checkout.address = Object.fromEntries(fd.entries());
        viewState.checkout.step = 2;
        renderCurrentView();
      } else if (form.id === 'checkout-step3-form') {
        e.preventDefault();
        const state = Store().getState();
        const addr = viewState.checkout.address || state.addresses[0];
        const order = Store().placeOrder({
          address: addr,
          shipping: state.shippingMethod,
          payment: viewState.checkout.payment
        });
        viewState.checkout.completedOrder = order;
        syncPreferencesUI();
        renderCurrentView();
      } else if (form.id === 'auth-form') {
        e.preventDefault();
        const fd = new FormData(form);
        const email = fd.get('email');
        const name = fd.get('name') || String(email).split('@')[0];
        Store().login(name, email);
        syncPreferencesUI();
        renderCurrentView();
      } else if (form.id === 'add-address-form') {
        e.preventDefault();
        const fd = new FormData(form);
        Store().addAddress({ ...Object.fromEntries(fd.entries()), isDefault: false });
        renderCurrentView();
      }
    });

    Store().subscribe(() => {
      UI().renderCartDrawer();
    });
  }

  function init() {
    syncPreferencesUI();
    bindEvents();
    parseInitialHash();
    startCountdownTimer();
  }

  return { init, navigate };
})();

document.addEventListener('DOMContentLoaded', window.Wafra.App.init);
