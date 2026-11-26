/* ==========================================================================
   WAFRA (وَفْرة) — UI Renderers for All Storefront Views & Drawers
   ========================================================================== */

window.Wafra = window.Wafra || {};

window.Wafra.UI = (function () {
  const I18n = () => window.Wafra.I18n;
  const Data = () => window.Wafra.Data;
  const Store = () => window.Wafra.Store;

  function formatPrice(val) {
    return `${Number(val).toFixed(2).replace(/\.00$/, '')} ${I18n().t('currency')}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = message;
    region.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2800);
  }

  function renderProductCard(product) {
    const t = I18n().t;
    const pick = I18n().pick;
    const state = Store().getState();
    const isSaved = state.wishlist.includes(product.id);
    const cat = Data().categories.find((c) => c.id === product.category);
    const mainHex = product.colors[0] ? product.colors[0].hex : '#165B45';

    let badgeHtml = '';
    if (!product.inStock) {
      badgeHtml = `<span class="badge-chip badge-chip--stock-out">${t('outOfStock')}</span>`;
    } else if (product.oldPrice) {
      const pct = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
      badgeHtml = `<span class="badge-chip badge-chip--sale">-${pct}%</span>`;
    } else if (product.badge === 'new') {
      badgeHtml = `<span class="badge-chip badge-chip--new">${t('newLabel')}</span>`;
    }

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card__media" data-action="open-product" data-id="${product.id}">
          <div class="product-card__badges">${badgeHtml}</div>
          <button
            type="button"
            class="wishlist-btn ${isSaved ? 'is-saved' : ''}"
            data-action="toggle-wishlist"
            data-id="${product.id}"
            aria-label="${t('saveWishlist')}"
          >${isSaved ? '♥' : '♡'}</button>
          ${Data().getArtSvg(product.art, mainHex, 0)}
        </div>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span>${cat ? pick(cat.name) : ''}</span>
            <span class="product-card__rating">★ ${product.rating} (${product.reviewsCount})</span>
          </div>
          <h3 class="product-card__title" data-action="open-product" data-id="${product.id}">${escapeHtml(pick(product.name))}</h3>
          <div class="product-card__swatches">
            ${product.colors.map((c) => `<span class="swatch-dot" style="background:${c.hex}" title="${escapeHtml(pick(c.name))}"></span>`).join('')}
            <span style="font-size:0.75rem;color:var(--text-muted)">${escapeHtml(pick(product.variants[0]))}</span>
          </div>
          <div class="product-card__footer">
            <div class="price-stack">
              <span class="price-current">${formatPrice(product.price)}</span>
              ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
            </div>
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-action="quick-add"
              data-id="${product.id}"
              ${product.inStock ? '' : 'disabled style="opacity:0.5;cursor:not-allowed"'}
            >${product.inStock ? t('addToCart') : t('outOfStock')}</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- 1. Landing Page ---------- */
  function renderHome(countdown) {
    const t = I18n().t;
    const pick = I18n().pick;
    const products = Data().products;
    const flashDeals = products.filter((p) => p.isFlashDeal).slice(0, 4);
    const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 8);

    return `
      <section class="hero-section">
        <div class="container hero-grid">
          <div class="hero-primary">
            <div>
              <span class="hero-pill">✦ ${t('heroPill')}</span>
            </div>
            <div>
              <h1 class="hero-title">${t('heroTitle')}</h1>
              <p class="hero-desc">${t('heroDesc')}</p>
            </div>
            <div class="hero-actions">
              <a href="#catalog" class="btn hero-btn-light" data-route="catalog" data-cat="all">${t('heroCtaPrimary')}</a>
              <a href="#deals-section" class="btn hero-btn-ghost">${t('heroCtaDeals')}</a>
            </div>
          </div>

          <div class="hero-pillars">
            <a href="#catalog?cat=kitchen" class="pillar-card pillar-card--amber" data-route="catalog" data-cat="kitchen">
              <div>
                <span class="pillar-card__tag">${t('pillarKitchenTag')}</span>
                <h2>${t('pillarKitchenTitle')}</h2>
                <p>${t('pillarKitchenDesc')}</p>
                <strong style="color:var(--accent-amber);font-size:0.88rem">${t('exploreNow')}</strong>
              </div>
              <div class="pillar-card__art">${Data().getArtSvg('pan', '#1F5140', 0)}</div>
            </a>

            <a href="#catalog?cat=electronics" class="pillar-card pillar-card--tech" data-route="catalog" data-cat="electronics">
              <div>
                <span class="pillar-card__tag">${t('pillarTechTag')}</span>
                <h2>${t('pillarTechTitle')}</h2>
                <p>${t('pillarTechDesc')}</p>
                <strong style="color:var(--accent-tech);font-size:0.88rem">${t('exploreNow')}</strong>
              </div>
              <div class="pillar-card__art">${Data().getArtSvg('headphones', '#1E3A5F', 0)}</div>
            </a>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="section-head">
            <div>
              <h2 class="section-head__title">${t('catsTitle')}</h2>
              <p class="section-head__sub">${t('catsSub')}</p>
            </div>
          </div>
          <div class="categories-grid">
            ${Data().categories.map((cat) => `
              <a href="#catalog?cat=${cat.id}" class="cat-card" data-route="catalog" data-cat="${cat.id}">
                <div class="cat-card__visual">${Data().getArtSvg(cat.art, '#165B45', 0)}</div>
                <span class="cat-card__name">${pick(cat.name)}</span>
                <span class="cat-card__count">${Data().getCategoryCount(cat.id)} ${t('productCountUnit')}</span>
              </a>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section-block" id="deals-section">
        <div class="container">
          <div class="deals-banner">
            <div class="deals-banner__top">
              <div>
                <span class="deals-badge">⏱ ${t('dealsBadge')}</span>
                <h2 class="section-head__title">${t('dealsTitle')}</h2>
                <p class="section-head__sub">${t('dealsSub')}</p>
              </div>
              <div class="countdown-box" aria-label="العداد التنازلي للعرض">
                <div class="countdown-unit"><strong id="cd-hrs">${countdown.hrs}</strong><span>${t('hrs')}</span></div>
                <div class="countdown-unit"><strong id="cd-min">${countdown.min}</strong><span>${t('min')}</span></div>
                <div class="countdown-unit"><strong id="cd-sec">${countdown.sec}</strong><span>${t('sec')}</span></div>
              </div>
            </div>
            <div class="products-grid">
              ${flashDeals.map(renderProductCard).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="section-head">
            <div>
              <h2 class="section-head__title">${t('bestSellersTitle')}</h2>
              <p class="section-head__sub">${t('bestSellersSub')}</p>
            </div>
            <a href="#catalog" class="btn btn-outline btn-sm" data-route="catalog" data-cat="all">${t('viewAll')}</a>
          </div>
          <div class="products-grid">
            ${bestSellers.map(renderProductCard).join('')}
          </div>
        </div>
      </section>

      <section class="section-block">
        <div class="container">
          <div class="section-head">
            <div>
              <h2 class="section-head__title">${t('reviewsTitle')}</h2>
              <p class="section-head__sub">${t('reviewsSub')}</p>
            </div>
          </div>
          <div class="reviews-grid">
            ${Data().reviews.map((rev) => `
              <article class="review-card">
                <div class="review-card__stars">${'★'.repeat(rev.rating)}</div>
                <p class="review-card__text">"${escapeHtml(pick(rev.text))}"</p>
                <div class="review-card__author">
                  <div>
                    <strong>${escapeHtml(pick(rev.name))}</strong>
                    <div style="color:var(--text-muted);font-size:0.78rem">${escapeHtml(pick(rev.product))}</div>
                  </div>
                  <span class="review-verified">✓ ${t('verifiedBuyer')}</span>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* ---------- 2. Catalog View with Advanced Filters ---------- */
  function renderCatalog(filters) {
    const t = I18n().t;
    const pick = I18n().pick;
    const all = Data().products;

    const filtered = all.filter((p) => {
      if (filters.cat !== 'all' && p.category !== filters.cat) return false;
      if (p.price > filters.maxPrice) return false;
      if (p.rating < filters.minRating) return false;
      if (filters.inStockOnly && !p.inStock) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const text = `${p.name.ar} ${p.name.en} ${p.desc.ar} ${p.desc.en}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      if (filters.attr) {
        const attrText = [
          ...p.colors.map((c) => `${c.name.ar} ${c.name.en}`),
          ...p.variants.map((v) => `${v.ar} ${v.en}`)
        ].join(' ').toLowerCase();
        if (!attrText.includes(filters.attr.toLowerCase())) return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (filters.sort === 'price-asc') return a.price - b.price;
      if (filters.sort === 'price-desc') return b.price - a.price;
      if (filters.sort === 'rating') return b.rating - a.rating;
      return Number(b.isBestSeller) - Number(a.isBestSeller);
    });

    const attrOptions = [
      { key: '', label: { ar: 'الكل', en: 'All' } },
      { key: 'أسود', label: { ar: 'أسود / كربوني', en: 'Black' } },
      { key: 'أخضر', label: { ar: 'أخضر / زيتوني', en: 'Green / Olive' } },
      { key: 'لتر', label: { ar: 'سعات باللتر', en: 'Liter Sizes' } },
      { key: 'كجم', label: { ar: 'أوزان بالكيلو', en: 'Kilogram Packs' } }
    ];

    return `
      <div class="container catalog-layout">
        <aside class="filters-panel ${filters.mobileOpen ? 'is-open' : ''}" id="filters-panel">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <h2 style="margin:0;font-size:1.05rem">${t('filtersTitle')}</h2>
            <button type="button" class="link-btn" style="font-size:0.82rem;color:var(--accent-amber);font-weight:700" data-action="reset-filters">${t('clearFilters')}</button>
          </div>

          <div class="filter-group">
            <h3>${t('filterCategory')}</h3>
            <div class="filter-list">
              <label class="filter-check">
                <input type="radio" name="filter-cat" value="all" ${filters.cat === 'all' ? 'checked' : ''} />
                <span>${t('navAll')}</span>
              </label>
              ${Data().categories.map((c) => `
                <label class="filter-check">
                  <input type="radio" name="filter-cat" value="${c.id}" ${filters.cat === c.id ? 'checked' : ''} />
                  <span>${pick(c.name)} (${Data().getCategoryCount(c.id)})</span>
                </label>
              `).join('')}
            </div>
          </div>

          <div class="filter-group">
            <h3>${t('filterPrice')}: <strong id="price-range-val">${formatPrice(filters.maxPrice)}</strong></h3>
            <input type="range" id="filter-max-price" min="50" max="1500" step="25" value="${filters.maxPrice}" style="width:100%;accent-color:var(--brand-primary)" />
          </div>

          <div class="filter-group">
            <h3>${t('filterRating')}</h3>
            <div class="filter-list">
              ${[0, 4.5, 4.8].map((r) => `
                <label class="filter-check">
                  <input type="radio" name="filter-rating" value="${r}" ${filters.minRating === r ? 'checked' : ''} />
                  <span>${r === 0 ? (I18n().getLang() === 'ar' ? 'كل التقييمات' : 'All Ratings') : `★ ${r}+`}</span>
                </label>
              `).join('')}
            </div>
          </div>

          <div class="filter-group">
            <h3>${t('filterAvailability')}</h3>
            <label class="filter-check">
              <input type="checkbox" id="filter-instock" ${filters.inStockOnly ? 'checked' : ''} />
              <span>${t('inStockOnly')}</span>
            </label>
          </div>

          <div class="filter-group">
            <h3>${t('filterAttr')}</h3>
            <div class="color-filter-grid">
              ${attrOptions.map((opt) => `
                <button type="button" class="chip-toggle ${filters.attr === opt.key ? 'is-selected' : ''}" data-action="filter-attr" data-attr="${opt.key}">
                  ${pick(opt.label)}
                </button>
              `).join('')}
            </div>
          </div>
        </aside>

        <div>
          <div class="catalog-toolbar">
            <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap">
              <button type="button" class="btn btn-outline btn-sm mobile-filter-trigger" data-action="toggle-mobile-filters">${t('toggleFilters')}</button>
              <strong style="font-size:1.05rem">${t('catalogTitle')}</strong>
              <span style="color:var(--text-muted);font-size:0.88rem">(${filtered.length} ${t('resultsCount')})</span>
            </div>
            <div style="display:flex;align-items:center;gap:0.5rem">
              <label for="catalog-sort" style="font-size:0.86rem;color:var(--text-muted)">${t('sortBy')}:</label>
              <select id="catalog-sort" class="select-input">
                <option value="featured" ${filters.sort === 'featured' ? 'selected' : ''}>${t('sortFeatured')}</option>
                <option value="price-asc" ${filters.sort === 'price-asc' ? 'selected' : ''}>${t('sortPriceAsc')}</option>
                <option value="price-desc" ${filters.sort === 'price-desc' ? 'selected' : ''}>${t('sortPriceDesc')}</option>
                <option value="rating" ${filters.sort === 'rating' ? 'selected' : ''}>${t('sortRating')}</option>
              </select>
            </div>
          </div>

          ${filtered.length
            ? `<div class="products-grid" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">${filtered.map(renderProductCard).join('')}</div>`
            : `<div class="surface-card" style="text-align:center;padding:3rem 1.5rem">
                <p style="margin:0 0 1rem;color:var(--text-secondary)">${t('noResults')}</p>
                <button type="button" class="btn btn-primary" data-action="reset-filters">${t('clearFilters')}</button>
              </div>`
          }
        </div>
      </div>
    `;
  }

  /* ---------- 3. Product Details Page ---------- */
  function renderProductDetail(productId, uiState) {
    const t = I18n().t;
    const pick = I18n().pick;
    const p = Data().getProductById(productId) || Data().products[0];
    const cat = Data().categories.find((c) => c.id === p.category);
    const activeColorIdx = uiState.colorIdx || 0;
    const activeVariantIdx = uiState.variantIdx || 0;
    const activeAngle = uiState.angle || 0;
    const qty = uiState.qty || 1;
    const activeHex = (p.colors[activeColorIdx] && p.colors[activeColorIdx].hex) || '#165B45';
    const isSaved = Store().getState().wishlist.includes(p.id);
    const related = Data().products.filter((item) => item.category === p.category && item.id !== p.id).slice(0, 4);

    return `
      <div class="container" style="padding-block:1.75rem">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="#home" data-route="home">${t('navHome')}</a>
          <span>/</span>
          <a href="#catalog?cat=${p.category}" data-route="catalog" data-cat="${p.category}">${cat ? pick(cat.name) : ''}</a>
          <span>/</span>
          <span style="color:var(--text-primary);font-weight:600">${escapeHtml(pick(p.name))}</span>
        </nav>

        <div class="pdp-grid">
          <div class="pdp-gallery">
            <div class="pdp-main-visual">
              ${Data().getArtSvg(p.art, activeHex, activeAngle)}
            </div>
            <div class="pdp-thumbs">
              ${[0, 1, 2].map((idx) => `
                <button type="button" class="pdp-thumb ${activeAngle === idx ? 'is-active' : ''}" data-action="pdp-angle" data-angle="${idx}" aria-label="View ${idx + 1}">
                  ${Data().getArtSvg(p.art, activeHex, idx)}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="pdp-info">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem">
              <span class="badge-chip ${p.inStock ? 'badge-chip--new' : 'badge-chip--stock-out'}">${p.inStock ? t('inStock') : t('outOfStock')}</span>
              <span class="product-card__rating">★ ${p.rating} (${p.reviewsCount})</span>
            </div>

            <h1 class="pdp-title">${escapeHtml(pick(p.name))}</h1>

            <div class="pdp-price-row">
              <span class="pdp-price">${formatPrice(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old" style="font-size:1rem">${formatPrice(p.oldPrice)}</span>` : ''}
            </div>

            <p style="margin:0;color:var(--text-secondary)">${escapeHtml(pick(p.desc))}</p>

            <div>
              <div style="font-size:0.86rem;font-weight:700;margin-bottom:0.45rem">${t('filterAttr')}:</div>
              <div class="variant-row">
                ${p.colors.map((c, idx) => `
                  <button type="button" class="variant-btn ${activeColorIdx === idx ? 'is-active' : ''}" data-action="pdp-color" data-idx="${idx}">
                    <span class="swatch-dot" style="display:inline-block;vertical-align:middle;margin-inline-end:6px;background:${c.hex}"></span>
                    ${escapeHtml(pick(c.name))}
                  </button>
                `).join('')}
              </div>
            </div>

            <div>
              <div style="font-size:0.86rem;font-weight:700;margin-bottom:0.45rem">${t('pdpVariant')}:</div>
              <div class="variant-row">
                ${p.variants.map((v, idx) => `
                  <button type="button" class="variant-btn ${activeVariantIdx === idx ? 'is-active' : ''}" data-action="pdp-variant" data-idx="${idx}">
                    ${escapeHtml(pick(v))}
                  </button>
                `).join('')}
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:0.85rem;flex-wrap:wrap;margin-top:0.35rem">
              <div class="qty-stepper" aria-label="${t('pdpQty')}">
                <button type="button" data-action="pdp-qty" data-delta="-1">−</button>
                <span>${qty}</span>
                <button type="button" data-action="pdp-qty" data-delta="1">+</button>
              </div>
              <button
                type="button"
                class="btn btn-primary"
                style="flex:1;min-width:170px"
                data-action="pdp-add-cart"
                data-id="${p.id}"
                ${p.inStock ? '' : 'disabled style="opacity:0.5"'}
              >${p.inStock ? t('addToCart') : t('outOfStock')}</button>
              <button type="button" class="btn btn-outline" data-action="toggle-wishlist" data-id="${p.id}">
                ${isSaved ? '♥ ' + t('savedWishlist') : '♡ ' + t('saveWishlist')}
              </button>
            </div>

            <div style="margin-top:0.75rem">
              <h3 style="margin:0 0 0.4rem;font-size:1rem">${t('pdpSpecs')}</h3>
              <table class="specs-table">
                <tbody>
                  ${p.specs.map((row) => `
                    <tr>
                      <th>${escapeHtml(pick(row.k))}</th>
                      <td>${escapeHtml(pick(row.v))}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        ${related.length ? `
          <section style="margin-top:3rem">
            <h2 class="section-head__title" style="margin-bottom:1.15rem">${t('pdpRelated')}</h2>
            <div class="products-grid">${related.map(renderProductCard).join('')}</div>
          </section>
        ` : ''}
      </div>
    `;
  }

  /* ---------- 4. Cart Drawer & Full Cart Page ---------- */
  function renderCartItemsHtml() {
    const t = I18n().t;
    const pick = I18n().pick;
    const state = Store().getState();
    if (!state.cart.length) {
      return `
        <div style="text-align:center;padding:2.5rem 1rem">
          <p style="color:var(--text-secondary);margin-bottom:1rem">${t('cartEmpty')}</p>
          <a href="#catalog" class="btn btn-primary" data-route="catalog" data-cat="all" data-action="close-drawer">${t('browseStore')}</a>
        </div>
      `;
    }

    return state.cart.map((item, idx) => {
      const p = Data().getProductById(item.productId);
      if (!p) return '';
      const hex = (p.colors[item.colorIdx] && p.colors[item.colorIdx].hex) || '#165B45';
      const variantLabel = p.variants[item.variantIdx] ? pick(p.variants[item.variantIdx]) : '';
      return `
        <div class="cart-item">
          <div class="cart-item__thumb">${Data().getArtSvg(p.art, hex, 0)}</div>
          <div style="min-width:0">
            <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(pick(p.name))}</div>
            <div style="font-size:0.76rem;color:var(--text-muted)">${escapeHtml(variantLabel)}</div>
            <div style="font-weight:700;color:var(--brand-primary);font-size:0.88rem;margin-top:0.2rem">${formatPrice(p.price * item.qty)}</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.35rem">
            <div class="qty-stepper" style="height:30px">
              <button type="button" style="width:28px;height:30px" data-action="cart-qty" data-idx="${idx}" data-delta="-1">−</button>
              <span style="min-width:26px;font-size:0.85rem">${item.qty}</span>
              <button type="button" style="width:28px;height:30px" data-action="cart-qty" data-idx="${idx}" data-delta="1">+</button>
            </div>
            <button type="button" class="link-btn" style="font-size:0.75rem;color:var(--danger)" data-action="cart-remove" data-idx="${idx}">✕</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderSummaryBlock(includeCoupon = true) {
    const t = I18n().t;
    const state = Store().getState();
    const totals = Store().computeTotals();
    return `
      ${includeCoupon ? `
        <form class="coupon-form" style="display:flex;gap:0.5rem;margin-bottom:0.9rem">
          <input type="text" class="text-input coupon-input" style="flex:1;min-width:0" placeholder="${t('couponPlaceholder')}" value="${state.coupon ? state.coupon.code : ''}" />
          <button type="submit" class="btn btn-ghost btn-sm">${t('applyCoupon')}</button>
        </form>
      ` : ''}
      <div class="summary-line"><span>${t('subtotal')}</span><span>${formatPrice(totals.subtotal)}</span></div>
      ${totals.discount > 0 ? `<div class="summary-line" style="color:var(--success)"><span>${t('discount')} (${state.coupon.code})</span><span>−${formatPrice(totals.discount)}</span></div>` : ''}
      <div class="summary-line"><span>${t('vat')}</span><span>${formatPrice(totals.vat)}</span></div>
      <div class="summary-line"><span>${t('shipping')}</span><span>${totals.shipping === 0 && totals.subtotal > 0 ? t('freeShipping') : formatPrice(totals.shipping)}</span></div>
      <div class="summary-line summary-line--total"><span>${t('total')}</span><span style="color:var(--brand-primary)">${formatPrice(totals.total)}</span></div>
    `;
  }

  function renderCartDrawer() {
    const t = I18n().t;
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    const badge = document.getElementById('header-cart-count');
    const totals = Store().computeTotals();

    if (badge) badge.textContent = String(totals.count);
    if (body) body.innerHTML = renderCartItemsHtml();
    if (footer) {
      footer.innerHTML = Store().getState().cart.length
        ? `
          ${renderSummaryBlock(true)}
          <div style="display:grid;gap:0.5rem;margin-top:0.85rem">
            <a href="#checkout" class="btn btn-primary" data-route="checkout" data-action="close-drawer">${t('proceedCheckout')}</a>
            <a href="#cart" class="btn btn-outline btn-sm" data-route="cart" data-action="close-drawer">${t('viewFullCart')}</a>
          </div>
        `
        : '';
    }
  }

  function renderCartPage() {
    const t = I18n().t;
    const state = Store().getState();
    return `
      <div class="container">
        <h1 style="margin:1.75rem 0 0.25rem;font-size:1.65rem">${t('cartTitle')}</h1>
        <div class="two-col-layout">
          <div class="surface-card" style="display:flex;flex-direction:column;gap:0.85rem">
            ${renderCartItemsHtml()}
          </div>
          <div class="surface-card">
            ${state.cart.length ? `
              <div style="margin-bottom:1rem">
                <strong style="display:block;margin-bottom:0.5rem;font-size:0.92rem">${t('stepShipping')}</strong>
                <label class="choice-card ${state.shippingMethod === 'standard' ? 'is-selected' : ''}" style="margin-bottom:0.5rem">
                  <input type="radio" name="cart-ship" value="standard" ${state.shippingMethod === 'standard' ? 'checked' : ''} />
                  <div><strong>${t('shippingStd')}</strong></div>
                </label>
                <label class="choice-card ${state.shippingMethod === 'express' ? 'is-selected' : ''}">
                  <input type="radio" name="cart-ship" value="express" ${state.shippingMethod === 'express' ? 'checked' : ''} />
                  <div><strong>${t('shippingExp')} (+29 ${t('currency')})</strong></div>
                </label>
              </div>
              ${renderSummaryBlock(true)}
              <a href="#checkout" class="btn btn-primary" style="width:100%;margin-top:1rem" data-route="checkout">${t('proceedCheckout')}</a>
            ` : `<p style="margin:0;color:var(--text-muted)">${t('cartEmpty')}</p>`}
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- 5. Simplified 3-Step Checkout ---------- */
  function renderCheckout(checkoutState) {
    const t = I18n().t;
    const state = Store().getState();

    if (checkoutState.completedOrder) {
      return `
        <div class="container" style="padding-block:3rem;max-width:640px">
          <div class="surface-card" style="text-align:center;padding:2.5rem 1.5rem">
            <div style="width:64px;height:64px;border-radius:50%;background:var(--success-soft);color:var(--success);display:grid;place-items:center;font-size:1.8rem;margin:0 auto 1rem">✓</div>
            <h1 style="margin:0 0 0.5rem">${t('orderSuccessTitle')}</h1>
            <p style="color:var(--text-secondary);margin:0 0 1rem">${t('orderNumber')} <strong>${checkoutState.completedOrder.id}</strong> — ${t('orderSuccessDesc')}</p>
            <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap">
              <a href="#account" class="btn btn-primary" data-route="account">${t('trackOrderBtn')}</a>
              <a href="#home" class="btn btn-outline" data-route="home">${t('continueShopping')}</a>
            </div>
          </div>
        </div>
      `;
    }

    if (!state.cart.length) {
      return `<div class="container" style="padding-block:3rem"><div class="surface-card" style="text-align:center;padding:2.5rem"><p>${t('cartEmpty')}</p><a href="#catalog" class="btn btn-primary" data-route="catalog" data-cat="all">${t('browseStore')}</a></div></div>`;
    }

    const defAddr = state.addresses[0] || { fullName: '', phone: '', city: '', district: '' };
    const addr = checkoutState.address || { ...defAddr };

    return `
      <div class="container">
        <h1 style="margin:1.75rem 0 1rem;font-size:1.65rem">${t('checkoutTitle')}</h1>
        <div class="stepper-bar">
          <div class="step-pill ${checkoutState.step === 1 ? 'is-active' : checkoutState.step > 1 ? 'is-done' : ''}">${t('stepAddress')}</div>
          <div class="step-pill ${checkoutState.step === 2 ? 'is-active' : checkoutState.step > 2 ? 'is-done' : ''}">${t('stepShipping')}</div>
          <div class="step-pill ${checkoutState.step === 3 ? 'is-active' : ''}">${t('stepPayment')}</div>
        </div>

        <div class="two-col-layout">
          <div class="surface-card">
            ${checkoutState.step === 1 ? `
              <form id="checkout-step1-form" class="form-grid">
                <div class="form-field">
                  <label>${t('fullName')}</label>
                  <input required name="fullName" class="text-input" value="${escapeHtml(addr.fullName)}" />
                </div>
                <div class="form-field">
                  <label>${t('phone')}</label>
                  <input required name="phone" class="text-input" value="${escapeHtml(addr.phone)}" />
                </div>
                <div class="form-field">
                  <label>${t('city')}</label>
                  <input required name="city" class="text-input" value="${escapeHtml(addr.city)}" />
                </div>
                <div class="form-field">
                  <label>${t('district')}</label>
                  <input required name="district" class="text-input" value="${escapeHtml(addr.district)}" />
                </div>
                <div class="form-field form-field--full">
                  <button type="submit" class="btn btn-primary">${t('stepShipping')} →</button>
                </div>
              </form>
            ` : ''}

            ${checkoutState.step === 2 ? `
              <div style="display:flex;flex-direction:column;gap:0.75rem">
                <label class="choice-card ${state.shippingMethod === 'standard' ? 'is-selected' : ''}">
                  <input type="radio" name="co-ship" value="standard" ${state.shippingMethod === 'standard' ? 'checked' : ''} />
                  <div><strong>${t('shippingStd')}</strong><div style="font-size:0.84rem;color:var(--text-muted)">18 ${t('currency')} (${t('freeShipping')} > 250)</div></div>
                </label>
                <label class="choice-card ${state.shippingMethod === 'express' ? 'is-selected' : ''}">
                  <input type="radio" name="co-ship" value="express" ${state.shippingMethod === 'express' ? 'checked' : ''} />
                  <div><strong>${t('shippingExp')}</strong><div style="font-size:0.84rem;color:var(--text-muted)">29 ${t('currency')}</div></div>
                </label>
                <div style="display:flex;gap:0.6rem;margin-top:0.5rem">
                  <button type="button" class="btn btn-outline" data-action="co-prev">←</button>
                  <button type="button" class="btn btn-primary" style="flex:1" data-action="co-next">${t('stepPayment')} →</button>
                </div>
              </div>
            ` : ''}

            ${checkoutState.step === 3 ? `
              <form id="checkout-step3-form" style="display:flex;flex-direction:column;gap:0.75rem">
                <label class="choice-card ${checkoutState.payment === 'cod' ? 'is-selected' : ''}">
                  <input type="radio" name="co-pay" value="cod" ${checkoutState.payment === 'cod' ? 'checked' : ''} />
                  <div><strong>${t('payCod')}</strong></div>
                </label>
                <label class="choice-card ${checkoutState.payment === 'card' ? 'is-selected' : ''}">
                  <input type="radio" name="co-pay" value="card" ${checkoutState.payment === 'card' ? 'checked' : ''} />
                  <div><strong>${t('payCard')}</strong></div>
                </label>
                ${checkoutState.payment === 'card' ? `
                  <div class="form-grid" style="padding:0.75rem;background:var(--bg-canvas);border-radius:var(--radius-sm)">
                    <div class="form-field form-field--full">
                      <label>${t('cardNumber')}</label>
                      <input required class="text-input" placeholder="4532 •••• •••• 8810" />
                    </div>
                    <div class="form-field">
                      <label>${t('cardExpiry')}</label>
                      <input required class="text-input" placeholder="09/28" />
                    </div>
                    <div class="form-field">
                      <label>${t('cardCvv')}</label>
                      <input required class="text-input" placeholder="123" maxlength="4" />
                    </div>
                  </div>
                ` : ''}
                <label class="choice-card ${checkoutState.payment === 'wallet' ? 'is-selected' : ''}">
                  <input type="radio" name="co-pay" value="wallet" ${checkoutState.payment === 'wallet' ? 'checked' : ''} />
                  <div><strong>${t('payWallet')}</strong></div>
                </label>
                <div style="display:flex;gap:0.6rem;margin-top:0.5rem">
                  <button type="button" class="btn btn-outline" data-action="co-prev">←</button>
                  <button type="submit" class="btn btn-amber" style="flex:1">${t('placeOrder')}</button>
                </div>
              </form>
            ` : ''}
          </div>

          <div class="surface-card">
            <h3 style="margin:0 0 0.85rem">${t('cartTitle')} (${Store().computeTotals().count})</h3>
            ${renderSummaryBlock(false)}
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- 6. Customer Account & Order Tracking ---------- */
  function renderAccount(accountState) {
    const t = I18n().t;
    const state = Store().getState();

    if (!state.user) {
      const isRegister = accountState.authMode === 'signup';
      return `
        <div class="container" style="padding-block:2.5rem;max-width:520px">
          <div class="surface-card">
            <div style="display:flex;gap:0.5rem;margin-bottom:1.25rem">
              <button type="button" class="btn ${!isRegister ? 'btn-primary' : 'btn-ghost'}" style="flex:1" data-action="auth-mode" data-mode="signin">${t('signIn')}</button>
              <button type="button" class="btn ${isRegister ? 'btn-primary' : 'btn-ghost'}" style="flex:1" data-action="auth-mode" data-mode="signup">${t('signUp')}</button>
            </div>
            <form id="auth-form" style="display:flex;flex-direction:column;gap:0.85rem">
              ${isRegister ? `
                <div class="form-field">
                  <label>${t('fullName')}</label>
                  <input required name="name" class="text-input" placeholder="أحمد العلي" />
                </div>
              ` : ''}
              <div class="form-field">
                <label>${t('email')}</label>
                <input required type="email" name="email" id="auth-email" class="text-input" placeholder="name@example.com" />
              </div>
              <div class="form-field">
                <label>${t('password')}</label>
                <input required type="password" name="password" id="auth-pass" class="text-input" placeholder="••••••••" />
              </div>
              <button type="submit" class="btn btn-primary">${isRegister ? t('signUp') : t('signIn')}</button>
              <button type="button" class="btn btn-outline btn-sm" data-action="demo-login">${t('demoFill')}</button>
            </form>
          </div>
        </div>
      `;
    }

    const activeTab = accountState.tab || 'orders';
    const stages = [t('statusConfirmed'), t('statusPreparing'), t('statusShipping'), t('statusDelivered')];
    const wishlistProducts = Data().products.filter((p) => state.wishlist.includes(p.id));

    return `
      <div class="container" style="padding-block:2rem">
        <div class="surface-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;margin-bottom:1.25rem">
          <div>
            <h1 style="margin:0;font-size:1.4rem">${escapeHtml(state.user.name)}</h1>
            <span style="color:var(--text-muted);font-size:0.88rem">${escapeHtml(state.user.email)}</span>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-action="logout">${t('signOut')}</button>
        </div>

        <div class="account-tabs">
          <button type="button" class="btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-ghost'}" data-action="acc-tab" data-tab="orders">${t('tabOrders')} (${state.orders.length})</button>
          <button type="button" class="btn ${activeTab === 'addresses' ? 'btn-primary' : 'btn-ghost'}" data-action="acc-tab" data-tab="addresses">${t('tabAddresses')} (${state.addresses.length})</button>
          <button type="button" class="btn ${activeTab === 'wishlist' ? 'btn-primary' : 'btn-ghost'}" data-action="acc-tab" data-tab="wishlist">${t('tabWishlist')} (${wishlistProducts.length})</button>
        </div>

        ${activeTab === 'orders' ? `
          <div style="display:flex;flex-direction:column;gap:1rem">
            ${state.orders.map((ord) => `
              <div class="surface-card">
                <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem">
                  <strong>${t('orderNumber')} ${ord.id}</strong>
                  <span style="color:var(--text-muted);font-size:0.86rem">${ord.date} • ${escapeHtml(ord.addressSummary)}</span>
                  <strong style="color:var(--brand-primary)">${formatPrice(ord.total)}</strong>
                </div>
                <div class="order-timeline">
                  ${stages.map((label, idx) => `
                    <div class="timeline-step ${idx + 1 <= ord.stage ? 'is-reached' : ''}">${label}</div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${activeTab === 'addresses' ? `
          <div class="two-col-layout" style="padding-block:0">
            <div style="display:flex;flex-direction:column;gap:0.85rem">
              ${state.addresses.map((a) => `
                <div class="surface-card">
                  <strong>${escapeHtml(a.fullName)} — ${escapeHtml(a.city)}</strong>
                  <div style="color:var(--text-secondary);font-size:0.9rem;margin-top:0.25rem">${escapeHtml(a.district)} • ${escapeHtml(a.phone)}</div>
                </div>
              `).join('')}
            </div>
            <form id="add-address-form" class="surface-card" style="display:flex;flex-direction:column;gap:0.75rem">
              <h3 style="margin:0">${t('addAddress')}</h3>
              <input required name="fullName" class="text-input" placeholder="${t('fullName')}" />
              <input required name="phone" class="text-input" placeholder="${t('phone')}" />
              <input required name="city" class="text-input" placeholder="${t('city')}" />
              <input required name="district" class="text-input" placeholder="${t('district')}" />
              <button type="submit" class="btn btn-primary">${t('addAddress')}</button>
            </form>
          </div>
        ` : ''}

        ${activeTab === 'wishlist' ? `
          ${wishlistProducts.length
            ? `<div class="products-grid">${wishlistProducts.map(renderProductCard).join('')}</div>`
            : `<div class="surface-card"><p style="margin:0;color:var(--text-muted)">${t('cartEmpty')}</p></div>`
          }
        ` : ''}
      </div>
    `;
  }

  return {
    toast,
    renderHome,
    renderCatalog,
    renderProductDetail,
    renderCartDrawer,
    renderCartPage,
    renderCheckout,
    renderAccount,
    formatPrice,
    escapeHtml
  };
})();
