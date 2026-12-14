(function () {
  'use strict';

  const STORAGE_KEY = 'suyash_bags_state_v1';

  const CATALOG = {
    'commuter-pack': {
      name: 'Ridgeline Commuter Pack 22L',
      categoryLabel: 'Backpacks',
      meta: 'Slate Blue · Waxed Canvas · 16" Laptop Sleeve',
      specsSuffix: 'Waxed Canvas · 16" Laptop Sleeve',
      sku: 'SB-CMP-22',
      price: 128.00,
      img: 'images/bag_commuter_pack.jpg',
      video: 'images/backpack-video.mp4',
      angles: {
        0: { src: 'images/bag_commuter_pack.jpg', mirror: false },
        90: { src: 'images/bag_commuter_pack_90.jpg', mirror: false },
        180: { src: 'images/bag_commuter_pack_180.jpg', mirror: false },
        270: { src: 'images/bag_commuter_pack_90.jpg', mirror: true }
      },
      gallery: [
        { type: 'image', src: 'images/bag_commuter_pack.jpg', alt: 'Ridgeline Commuter Pack 22L front studio view', mirror: false },
        { type: 'image', src: 'images/bag_commuter_pack_90.jpg', alt: 'Ridgeline Commuter Pack 22L side gusset view', mirror: false },
        { type: 'image', src: 'images/bag_commuter_pack_180.jpg', alt: 'Ridgeline Commuter Pack 22L quilted rear mesh panel', mirror: false },
        { type: 'image', src: 'images/bag_commuter_pack_90.jpg', alt: 'Ridgeline Commuter Pack 22L opposite profile', mirror: true }
      ],
      capacity: '22 Liters',
      dimensions: '18.5" × 12" × 6.5"',
      material: '18oz Waxed Cotton Canvas & YKK Zippers',
      fit: 'Up to 16" laptop + daily essentials',
      description: 'Structured daily commuter pack with weather-sealed seams, suspended laptop sleeve, and contoured shoulder harness.',
      defaultColor: 'Slate Blue',
      colors: [
        { name: 'Slate Blue', hex: '#2C76A5' },
        { name: 'Charcoal Black', hex: '#2E3134' },
        { name: 'Field Olive', hex: '#4F6348' }
      ]
    },
    'weekender-duffel': {
      name: 'Harbor Weekender Duffel 40L',
      categoryLabel: 'Duffels',
      meta: 'Sand Canvas · Cognac Trim · Cabin Carry-On',
      specsSuffix: 'Cognac Trim · Cabin Carry-On',
      sku: 'SB-WKD-40',
      price: 164.00,
      img: 'images/bag_weekender_duffel.jpg',
      video: 'images/duffel-video.mp4',
      angles: {
        0: { src: 'images/bag_weekender_duffel.jpg', mirror: false },
        90: { src: 'images/bag_weekender_duffel_90.jpg', mirror: false },
        180: { src: 'images/bag_weekender_duffel_180.jpg', mirror: false },
        270: { src: 'images/bag_weekender_duffel_90.jpg', mirror: true }
      },
      gallery: [
        { type: 'image', src: 'images/bag_weekender_duffel.jpg', alt: 'Harbor Weekender Duffel 40L front studio view', mirror: false },
        { type: 'image', src: 'images/bag_weekender_duffel_90.jpg', alt: 'Harbor Weekender Duffel 40L leather gusset end', mirror: false },
        { type: 'image', src: 'images/bag_weekender_duffel_180.jpg', alt: 'Harbor Weekender Duffel 40L rear trolley strap view', mirror: false },
        { type: 'image', src: 'images/bag_weekender_duffel_90.jpg', alt: 'Harbor Weekender Duffel 40L opposite end profile', mirror: true }
      ],
      capacity: '40 Liters',
      dimensions: '21.5" × 13" × 9.5"',
      material: '18oz Sand Canvas & Full-Grain Leather Trim',
      fit: '3–4 day trip · Overhead cabin compliant',
      description: 'Wide-mouth cabin duffel with reinforced cognac leather handles, dedicated shoe tunnel, and detachable padded strap.',
      defaultColor: 'Sand Canvas',
      colors: [
        { name: 'Sand Canvas', hex: '#C9B393' },
        { name: 'Deep Navy', hex: '#1D334A' },
        { name: 'Espresso Brown', hex: '#5C4033' }
      ]
    },
    'everyday-tote': {
      name: 'Metro Everyday Zip Tote',
      categoryLabel: 'Totes',
      meta: 'Deep Navy · Ballistic Nylon · Water-Resistant',
      specsSuffix: 'Ballistic Nylon · Water-Resistant',
      sku: 'SB-TOT-16',
      price: 84.00,
      img: 'images/bag_everyday_tote.jpg',
      video: 'images/tote-video.mp4',
      angles: {
        0: { src: 'images/bag_everyday_tote.jpg', mirror: false },
        90: { src: 'images/bag_everyday_tote_90.jpg', mirror: false },
        180: { src: 'images/bag_everyday_tote_180.jpg', mirror: false },
        270: { src: 'images/bag_everyday_tote_90.jpg', mirror: true }
      },
      gallery: [
        { type: 'image', src: 'images/bag_everyday_tote.jpg', alt: 'Metro Everyday Zip Tote front studio view', mirror: false },
        { type: 'image', src: 'images/bag_everyday_tote_90.jpg', alt: 'Metro Everyday Zip Tote side silhouette', mirror: false },
        { type: 'image', src: 'images/bag_everyday_tote_180.jpg', alt: 'Metro Everyday Zip Tote rear trolley sleeve', mirror: false },
        { type: 'image', src: 'images/bag_everyday_tote_90.jpg', alt: 'Metro Everyday Zip Tote opposite profile', mirror: true }
      ],
      capacity: '16 Liters',
      dimensions: '15.5" × 13" × 5.5"',
      material: '840D Ballistic Nylon & Coated Base',
      fit: '15" laptop + water bottle + folio',
      description: 'Stand-up zippered work tote with quick-access slip pocket, luggage pass-through sleeve, and reinforced webbing straps.',
      defaultColor: 'Deep Navy',
      colors: [
        { name: 'Deep Navy', hex: '#1D334A' },
        { name: 'Storm Gray', hex: '#636B73' },
        { name: 'Cerulean Blue', hex: '#2C76A5' }
      ]
    },
    'crossbody-sling': {
      name: 'Trail Crossbody Sling 6L',
      categoryLabel: 'Slings',
      meta: 'Olive Charcoal · Ripstop · Quick-Release Buckle',
      specsSuffix: 'Ripstop · Quick-Release Buckle',
      sku: 'SB-SLG-06',
      price: 68.00,
      img: 'images/bag_crossbody_sling.jpg',
      video: 'images/sling-video.mp4',
      angles: {
        0: { src: 'images/bag_crossbody_sling.jpg', mirror: false },
        90: { src: 'images/bag_crossbody_sling_90.jpg', mirror: false },
        180: { src: 'images/bag_crossbody_sling_180.jpg', mirror: false },
        270: { src: 'images/bag_crossbody_sling_270.jpg', mirror: true }
      },
      gallery: [
        { type: 'image', src: 'images/bag_crossbody_sling.jpg', alt: 'Trail Crossbody Sling 6L front studio view', mirror: false },
        { type: 'image', src: 'images/bag_crossbody_sling_90.jpg', alt: 'Trail Crossbody Sling 6L clasp gusset view', mirror: false },
        { type: 'image', src: 'images/bag_crossbody_sling_180.jpg', alt: 'Trail Crossbody Sling 6L rear zip pad', mirror: false },
        { type: 'image', src: 'images/bag_crossbody_sling_270.jpg', alt: 'Trail Crossbody Sling 6L opposite wing view', mirror: true }
      ],
      capacity: '6 Liters',
      dimensions: '12.5" × 7" × 4"',
      material: '420D Weather-Resistant Ripstop Nylon',
      fit: '11" tablet, mirrorless camera & travel kit',
      description: 'Compact ambidextrous sling with magnetic quick-release buckle, hidden passport pocket, and breathable mesh back panel.',
      defaultColor: 'Olive Charcoal',
      colors: [
        { name: 'Olive Charcoal', hex: '#4B5340' },
        { name: 'Slate Blue', hex: '#2C76A5' },
        { name: 'Sandstone', hex: '#BFA98A' }
      ]
    }
  };

  const DEFAULT_BAG = {
    'commuter-pack': 1,
    'weekender-duffel': 1,
    'everyday-tote': 1
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  const saved = loadState();
  const bag = saved && saved.bag ? saved.bag : { ...DEFAULT_BAG };
  const wishlist = saved && saved.wishlist ? saved.wishlist : {};
  const selectedColors = saved && saved.selectedColors ? saved.selectedColors : {};
  let shippingCost = saved && typeof saved.shippingCost === 'number' ? saved.shippingCost : 0;
  let promoApplied = Boolean(saved && saved.promoApplied);
  let activeFilter = 'all';
  let searchQuery = '';
  let activeSort = 'featured';

  Object.keys(CATALOG).forEach(function (id) {
    if (!selectedColors[id]) {
      selectedColors[id] = CATALOG[id].defaultColor;
    }
  });

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ bag, wishlist, selectedColors, shippingCost, promoApplied })
      );
    } catch (_) {
      // Ignore storage quota or private browsing errors
    }
  }

  // DOM References
  const views = {
    shop: document.getElementById('view-shop'),
    bag: document.getElementById('view-bag'),
    account: document.getElementById('view-account')
  };

  const siteHeader = document.querySelector('.site-header');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const headerBagBtn = document.getElementById('header-bag-btn');
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const headerAccountBtn = document.getElementById('header-account-btn');
  const headerBagLabel = document.getElementById('header-bag-label');
  const bagItemsList = document.getElementById('bag-items-list');
  const bagCountLabel = document.getElementById('bag-count-label');
  const subtotalEl = document.getElementById('summary-subtotal');
  const discountRowEl = document.getElementById('discount-row');
  const discountEl = document.getElementById('summary-discount');
  const shippingEl = document.getElementById('summary-shipping');
  const taxEl = document.getElementById('summary-tax');
  const totalEl = document.getElementById('summary-total');
  const payLabelEl = document.getElementById('pay-cta-label');
  const payBtnEl = document.getElementById('pay-cta-btn');
  const promoInput = document.getElementById('promo-input');
  const promoBtn = document.getElementById('apply-promo-btn');
  const promoFeedback = document.getElementById('promo-feedback');
  const whatsappBtn = document.getElementById('whatsapp-inquiry-btn');
  const whatsappFeedback = document.getElementById('whatsapp-feedback');
  const orderConfirmEl = document.getElementById('order-confirmation');
  const checkoutEmailEl = document.getElementById('checkout-email');
  const checkoutFirstNameEl = document.getElementById('checkout-first-name');
  const checkoutLastNameEl = document.getElementById('checkout-last-name');
  const checkoutStreetEl = document.getElementById('checkout-street');
  const checkoutCityEl = document.getElementById('checkout-city');
  const checkoutStateEl = document.getElementById('checkout-state');
  const checkoutZipEl = document.getElementById('checkout-zip');

  // Catalog Search, Sort & Quick View DOM References
  const productGrid = document.getElementById('product-grid');
  const catalogSearchInput = document.getElementById('catalog-search');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  const catalogSortSelect = document.getElementById('catalog-sort');
  const catalogEmptyState = document.getElementById('catalog-empty-state');
  const resetCatalogBtn = document.getElementById('reset-catalog-btn');

  const qvModal = document.getElementById('quick-view-modal');
  const qvCloseBtn = document.getElementById('qv-close-btn');
  const qvViewport = document.getElementById('qv-gallery-viewport');
  const qvTrack = document.getElementById('qv-gallery-track');
  const qvPrevBtn = document.getElementById('qv-prev-btn');
  const qvNextBtn = document.getElementById('qv-next-btn');
  const qvSlideCounter = document.getElementById('qv-slide-counter');
  const qvThumbsEl = document.getElementById('qv-thumbs');
  const qvCategory = document.getElementById('qv-category');
  const qvSku = document.getElementById('qv-sku');
  const qvTitle = document.getElementById('qv-title');
  const qvPrice = document.getElementById('qv-price');
  const qvDescription = document.getElementById('qv-description');
  const qvCapacity = document.getElementById('qv-capacity');
  const qvDimensions = document.getElementById('qv-dimensions');
  const qvMaterial = document.getElementById('qv-material');
  const qvFit = document.getElementById('qv-fit');
  const qvColorName = document.getElementById('qv-color-name');
  const qvSwatches = document.getElementById('qv-swatches');
  const qvAddBtn = document.getElementById('qv-add-btn');
  const qvAskAiBtn = document.getElementById('qv-ask-ai-btn');
  const qvWishlistBtn = document.getElementById('qv-wishlist-btn');

  function formatCurrency(val) {
    return '$' + val.toFixed(2);
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  let currentView = 'shop';

  function updateScrollUI() {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    if (scrollProgressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      scrollProgressBar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
    }
  }

  function switchView(target) {
    const viewChanged = currentView !== target;
    currentView = target;
    document.body.classList.toggle('is-shop-view', target === 'shop');

    Object.keys(views).forEach(function (key) {
      const viewEl = views[key];
      if (!viewEl) return;
      const isTarget = key === target;
      viewEl.classList.toggle('hidden', !isTarget);
      if (isTarget && viewChanged) {
        viewEl.classList.remove('is-entering');
        void viewEl.offsetWidth;
        viewEl.classList.add('is-entering');
      }
    });

    if (headerBagBtn) {
      headerBagBtn.classList.toggle('is-active', target === 'bag');
    }
    if (headerAccountBtn) {
      headerAccountBtn.classList.toggle('is-active', target === 'account');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    requestAnimationFrame(updateScrollUI);
  }

  function applyFilter(cat, animate) {
    activeFilter = cat;
    const query = searchQuery.trim().toLowerCase();
    const cards = Array.from(document.querySelectorAll('.product-card'));

    cards.sort(function (a, b) {
      const idA = a.getAttribute('data-product-id');
      const idB = b.getAttribute('data-product-id');
      const itemA = CATALOG[idA];
      const itemB = CATALOG[idB];
      if (!itemA || !itemB) return 0;

      if (activeSort === 'price-asc') return itemA.price - itemB.price;
      if (activeSort === 'price-desc') return itemB.price - itemA.price;
      if (activeSort === 'name-asc') return itemA.name.localeCompare(itemB.name);
      return (parseInt(a.getAttribute('data-order'), 10) || 0) -
             (parseInt(b.getAttribute('data-order'), 10) || 0);
    });

    if (productGrid) {
      cards.forEach(function (card) {
        productGrid.appendChild(card);
      });
    }

    let visibleIdx = 0;
    cards.forEach(function (card) {
      const id = card.getAttribute('data-product-id');
      const item = CATALOG[id];
      const catMatch = cat === 'all' || card.getAttribute('data-category') === cat;
      const haystack = item
        ? (item.name + ' ' + item.meta + ' ' + item.categoryLabel + ' ' + item.sku + ' ' + (selectedColors[id] || '')).toLowerCase()
        : '';
      const searchMatch = !query || haystack.indexOf(query) !== -1;
      const match = catMatch && searchMatch;

      card.classList.toggle('hidden', !match);
      card.classList.remove('is-filtering-in');

      if (match) {
        if (animate) {
          card.classList.add('is-revealed');
          card.style.setProperty('--reveal-delay', '0ms');
          card.style.setProperty('--filter-delay', (visibleIdx * 45) + 'ms');
          void card.offsetWidth;
          card.classList.add('is-filtering-in');
        }
        visibleIdx += 1;
      }
    });

    if (catalogEmptyState) {
      catalogEmptyState.classList.toggle('hidden', visibleIdx > 0);
    }
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle('hidden', query.length === 0);
    }

    document.querySelectorAll('.filter-pill').forEach(function (pill) {
      pill.classList.toggle('is-active', pill.getAttribute('data-filter') === cat);
    });

    document.querySelectorAll('.nav-cat-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-filter') === cat);
    });
    requestAnimationFrame(updateScrollUI);
  }

  function triggerBagBump() {
    if (!headerBagBtn) return;
    headerBagBtn.classList.remove('is-bumping');
    void headerBagBtn.offsetWidth;
    headerBagBtn.classList.add('is-bumping');
  }

  function flyToBag(sourceBtn, onLand) {
    const card = sourceBtn.closest('.product-card');
    const sourceImg = card ? card.querySelector('.product-thumb-wrap img') : null;
    if (prefersReducedMotion() || !sourceImg || !headerBagBtn) {
      if (typeof onLand === 'function') onLand();
      return;
    }

    const startRect = sourceImg.getBoundingClientRect();
    const endRect = headerBagBtn.getBoundingClientRect();
    if (!startRect.width || !endRect.width) {
      if (typeof onLand === 'function') onLand();
      return;
    }

    const clone = document.createElement('img');
    clone.src = sourceImg.currentSrc || sourceImg.src;
    clone.alt = '';
    clone.setAttribute('aria-hidden', 'true');
    clone.className = 'fly-to-bag-clone';
    clone.style.left = startRect.left + 'px';
    clone.style.top = startRect.top + 'px';
    clone.style.width = startRect.width + 'px';
    clone.style.height = startRect.height + 'px';
    document.body.appendChild(clone);

    const targetSize = 28;
    const endLeft = endRect.left + (endRect.width - targetSize) / 2;
    const endTop = endRect.top + (endRect.height - targetSize) / 2;
    const midLeft = (startRect.left + endLeft) / 2;
    const midTop = Math.min(startRect.top, endTop) - 32;
    const midSize = Math.max(targetSize, startRect.width * 0.48);

    let finished = false;
    function finishFlight() {
      if (finished) return;
      finished = true;
      clone.remove();
      if (typeof onLand === 'function') onLand();
    }

    if (typeof clone.animate === 'function') {
      const anim = clone.animate(
        [
          {
            left: startRect.left + 'px',
            top: startRect.top + 'px',
            width: startRect.width + 'px',
            height: startRect.height + 'px',
            borderRadius: '8px',
            opacity: 0.96
          },
          {
            offset: 0.45,
            left: midLeft + 'px',
            top: midTop + 'px',
            width: midSize + 'px',
            height: midSize + 'px',
            borderRadius: '14px',
            opacity: 0.85
          },
          {
            left: endLeft + 'px',
            top: endTop + 'px',
            width: targetSize + 'px',
            height: targetSize + 'px',
            borderRadius: '9999px',
            opacity: 0.15
          }
        ],
        {
          duration: 500,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        }
      );
      anim.addEventListener('finish', finishFlight);
      setTimeout(finishFlight, 560);
    } else {
      clone.style.transition = 'all 480ms cubic-bezier(0.22, 1, 0.36, 1)';
      requestAnimationFrame(function () {
        clone.style.left = endLeft + 'px';
        clone.style.top = endTop + 'px';
        clone.style.width = targetSize + 'px';
        clone.style.height = targetSize + 'px';
        clone.style.borderRadius = '9999px';
        clone.style.opacity = '0.15';
      });
      setTimeout(finishFlight, 500);
    }
  }

  function syncShippingCards() {
    document.querySelectorAll('.shipping-card').forEach(function (card) {
      const cost = parseFloat(card.getAttribute('data-shipping-cost')) || 0;
      const selected = cost === shippingCost;
      card.classList.toggle('is-selected', selected);
      card.setAttribute('aria-pressed', String(selected));
    });
  }

  function createStepper(id, name, qty) {
    const group = document.createElement('div');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Quantity for ' + name);
    group.className = 'stepper';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.setAttribute('data-bag-dec', id);
    decBtn.setAttribute('aria-label', 'Decrease quantity');
    decBtn.disabled = qty <= 1;
    decBtn.className = 'stepper-btn';
    decBtn.innerHTML = '<span class="material-symbols-outlined icon-sm" aria-hidden="true">remove</span>';

    const input = document.createElement('input');
    input.type = 'number';
    input.inputMode = 'numeric';
    input.min = '1';
    input.max = '10';
    input.step = '1';
    input.value = String(qty);
    input.setAttribute('data-bag-input', id);
    input.setAttribute('aria-label', 'Quantity');
    input.className = 'stepper-input t-label-md tabular-nums';

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.setAttribute('data-bag-inc', id);
    incBtn.setAttribute('aria-label', 'Increase quantity');
    incBtn.disabled = qty >= 10;
    incBtn.className = 'stepper-btn';
    incBtn.innerHTML = '<span class="material-symbols-outlined icon-sm" aria-hidden="true">add</span>';

    group.appendChild(decBtn);
    group.appendChild(input);
    group.appendChild(incBtn);
    return group;
  }

  function createBagItemRow(id, item, qty) {
    const lineTotal = item.price * qty;

    const row = document.createElement('article');
    row.className = 'bag-item-row';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'bag-item-img-wrap';
    const img = document.createElement('img');
    img.src = item.img;
    img.alt = item.name;
    imgWrap.appendChild(img);

    const details = document.createElement('div');
    details.className = 'bag-item-details';

    const head = document.createElement('div');
    head.className = 'bag-item-head';
    const title = document.createElement('h3');
    title.className = 't-title-md';
    title.textContent = item.name;
    const price = document.createElement('span');
    price.className = 't-title-md tabular-nums';
    price.textContent = formatCurrency(lineTotal);
    head.appendChild(title);
    head.appendChild(price);

    const meta = document.createElement('p');
    meta.className = 't-body-sm text-muted';
    const activeColor = selectedColors[id] || item.defaultColor;
    meta.textContent = activeColor + ' · ' + item.specsSuffix;

    const sku = document.createElement('span');
    sku.className = 't-mono-sm text-muted';
    sku.textContent = 'SKU: ' + item.sku;

    const controls = document.createElement('div');
    controls.className = 'bag-item-controls';
    controls.appendChild(createStepper(id, item.name, qty));

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.setAttribute('data-bag-remove', id);
    removeBtn.setAttribute('aria-label', 'Remove ' + item.name);
    removeBtn.className = 'btn-icon';
    removeBtn.innerHTML = '<span class="material-symbols-outlined icon-lg" aria-hidden="true">delete_outline</span>';
    controls.appendChild(removeBtn);

    details.appendChild(head);
    details.appendChild(meta);
    details.appendChild(sku);
    details.appendChild(controls);

    row.appendChild(imgWrap);
    row.appendChild(details);
    return row;
  }

  function renderBag() {
    if (typeof onRenderBagDrawer === 'function') {
      onRenderBagDrawer();
    }
    bagItemsList.innerHTML = '';
    let subtotal = 0;
    let totalQty = 0;

    Object.keys(bag).forEach(function (id) {
      const qty = bag[id];
      const item = CATALOG[id];
      if (!item || qty <= 0) return;
      subtotal += item.price * qty;
      totalQty += qty;
      bagItemsList.appendChild(createBagItemRow(id, item, qty));
    });

    if (totalQty === 0) {
      const emptyWrap = document.createElement('div');
      emptyWrap.className = 'bag-empty-state';

      const emptyMsg = document.createElement('p');
      emptyMsg.className = 't-body-md text-muted';
      emptyMsg.textContent = 'Your shopping bag is empty. Browse our collection to add a bag.';

      const browseBtn = document.createElement('button');
      browseBtn.type = 'button';
      browseBtn.className = 'btn btn-secondary';
      browseBtn.textContent = 'Browse bags';
      browseBtn.addEventListener('click', function () {
        switchView('shop');
        applyFilter('all');
      });

      emptyWrap.appendChild(emptyMsg);
      emptyWrap.appendChild(browseBtn);
      bagItemsList.appendChild(emptyWrap);
    }

    headerBagLabel.textContent = 'Bag (' + totalQty + ')';
    bagCountLabel.textContent = totalQty === 1 ? '1 item' : totalQty + ' items';

    const discount = promoApplied ? subtotal * 0.15 : 0;
    const discounted = Math.max(0, subtotal - discount);
    const effShipping = totalQty === 0 ? 0 : shippingCost;
    const tax = discounted * 0.08;
    const total = discounted + effShipping + tax;

    subtotalEl.textContent = formatCurrency(subtotal);
    discountRowEl.classList.toggle('hidden', !(promoApplied && subtotal > 0));
    discountEl.textContent = '-' + formatCurrency(discount);
    shippingEl.textContent = effShipping === 0 ? 'Free' : formatCurrency(effShipping);
    shippingEl.className = 't-body-md tabular-nums ' + (effShipping === 0 ? 'text-success' : '');
    taxEl.textContent = formatCurrency(tax);
    totalEl.textContent = formatCurrency(total);
    payLabelEl.textContent = 'Pay ' + formatCurrency(total);
    payBtnEl.disabled = totalQty === 0;
    if (whatsappBtn) {
      whatsappBtn.disabled = totalQty === 0;
    }

    saveState();
  }

  // Color Swatch & Wishlist Synchronization
  let qvActiveId = null;
  let qvLastTrigger = null;
  let onModelColorChange = null;
  let onOpenProduct360 = null;
  let onRenderBagDrawer = null;
  let openBagDrawerFn = null;

  function syncColorUI(productId) {
    const item = CATALOG[productId];
    if (!item) return;
    const color = selectedColors[productId] || item.defaultColor;
    const card = document.querySelector('.product-card[data-product-id="' + productId + '"]');
    if (card) {
      card.querySelectorAll('.swatch-dot').forEach(function (dot) {
        const active = dot.getAttribute('data-color') === color;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
      const labelEl = card.querySelector('.swatch-label');
      if (labelEl) labelEl.textContent = color;
      const specsEl = card.querySelector('.product-specs');
      if (specsEl) specsEl.textContent = color + ' · ' + item.specsSuffix;
    }

    if (qvActiveId === productId && qvColorName && qvSwatches) {
      qvColorName.textContent = color;
      qvSwatches.querySelectorAll('.swatch-dot').forEach(function (dot) {
        const active = dot.getAttribute('data-color') === color;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
    }

    if (typeof onModelColorChange === 'function') {
      onModelColorChange(productId);
    }
  }

  function selectProductColor(productId, colorName) {
    if (!CATALOG[productId]) return;
    selectedColors[productId] = colorName;
    syncColorUI(productId);
    renderBag();
  }

  function syncWishlistUI(productId) {
    const isSaved = Boolean(wishlist[productId]);
    document.querySelectorAll('.wishlist-btn[data-wishlist-id="' + productId + '"]').forEach(function (btn) {
      btn.classList.toggle('is-wishlisted', isSaved);
      btn.setAttribute('aria-pressed', String(isSaved));
      const item = CATALOG[productId];
      if (item) {
        btn.setAttribute(
          'aria-label',
          (isSaved ? 'Remove ' : 'Save ') + item.name + (isSaved ? ' from wishlist' : ' to wishlist')
        );
      }
    });

    if (qvActiveId === productId && qvWishlistBtn) {
      qvWishlistBtn.classList.toggle('is-wishlisted', isSaved);
      qvWishlistBtn.setAttribute('aria-pressed', String(isSaved));
    }
  }

  function toggleWishlist(productId) {
    if (!CATALOG[productId]) return;
    wishlist[productId] = !wishlist[productId];
    syncWishlistUI(productId);
    saveState();
    if (typeof onRenderBagDrawer === 'function') {
      onRenderBagDrawer();
    }
  }

  function showAddButtonFeedback(btn) {
    if (btn.classList.contains('add-to-bag-btn--circle')) {
      const icon = btn.querySelector('.material-symbols-outlined');
      if (btn._addedTimer) clearTimeout(btn._addedTimer);
      btn.classList.add('is-added');
      if (icon) icon.textContent = 'check';
      btn._addedTimer = setTimeout(function () {
        btn.classList.remove('is-added');
        if (icon) icon.textContent = 'shopping_bag';
        btn._addedTimer = null;
      }, 1100);
      return;
    }

    const label = btn.querySelector('span:last-child');
    if (!label) return;
    if (!btn.dataset.origLabel) {
      btn.dataset.origLabel = label.textContent;
    }
    if (btn._addedTimer) {
      clearTimeout(btn._addedTimer);
    }
    btn.classList.add('is-added');
    label.textContent = '\u2713 Added';
    btn._addedTimer = setTimeout(function () {
      btn.classList.remove('is-added');
      label.textContent = btn.dataset.origLabel || 'Add to bag';
      btn._addedTimer = null;
    }, 1100);
  }

  let qvSlides = [];
  let qvSlideIdx = 0;

  function goToQvSlide(idx) {
    if (!qvTrack || !qvSlides.length) return;
    qvSlideIdx = ((idx % qvSlides.length) + qvSlides.length) % qvSlides.length;
    qvTrack.style.transform = 'translateX(-' + (qvSlideIdx * 100) + '%)';

    if (qvSlideCounter) {
      qvSlideCounter.textContent = (qvSlideIdx + 1) + ' / ' + qvSlides.length;
    }
    if (qvThumbsEl) {
      qvThumbsEl.querySelectorAll('.qv-thumb-btn').forEach(function (thumb, i) {
        const isCurrent = i === qvSlideIdx;
        thumb.classList.toggle('is-active', isCurrent);
        thumb.setAttribute('aria-selected', String(isCurrent));
      });
    }

    qvTrack.querySelectorAll('video').forEach(function (vid, idxInTrack) {
      const parentSlide = vid.closest('.qv-slide');
      const slideIdx = parentSlide ? parseInt(parentSlide.getAttribute('data-slide-idx'), 10) : idxInTrack;
      if (slideIdx === qvSlideIdx && !prefersReducedMotion()) {
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {
            vid.muted = true;
            vid.play().catch(function () {});
          });
        }
      } else {
        vid.pause();
      }
    });
  }

  function unloadQvVideos() {
    if (!qvTrack) return;
    qvTrack.querySelectorAll('video').forEach(function (v) {
      v.pause();
      v.removeAttribute('src');
      v.querySelectorAll('source').forEach(function (s) {
        s.removeAttribute('src');
      });
      try {
        v.load();
      } catch (_) {}
    });
  }

  function renderQvGallery(item) {
    if (!qvTrack || !qvThumbsEl) return;
    unloadQvVideos();
    qvTrack.style.transition = 'none';
    qvTrack.style.transform = 'translateX(0%)';
    qvTrack.innerHTML = '';
    qvThumbsEl.innerHTML = '';

    const imageSlides = (Array.isArray(item.gallery) && item.gallery.length
      ? item.gallery
      : [{ type: 'image', src: item.img, alt: item.name, mirror: false }]
    ).filter(function (s) {
      return s && s.type !== 'video';
    });

    qvSlides = imageSlides.slice();
    if (typeof item.video === 'string' && item.video.trim()) {
      qvSlides.push({
        type: 'video',
        src: item.video.trim(),
        poster: item.img,
        alt: item.name + ' product showcase video'
      });
    }
    qvSlideIdx = 0;

    function syncThumbGridAndIndices() {
      qvThumbsEl.style.gridTemplateColumns = 'repeat(' + Math.max(1, qvSlides.length) + ', 1fr)';
      qvTrack.querySelectorAll('.qv-slide').forEach(function (el, i) {
        el.setAttribute('data-slide-idx', String(i));
      });
      qvThumbsEl.querySelectorAll('.qv-thumb-btn').forEach(function (btn, i) {
        btn.setAttribute('data-thumb-idx', String(i));
      });
    }

    qvSlides.forEach(function (slide, idx) {
      const slideEl = document.createElement('div');
      slideEl.className = 'qv-slide' + (slide.type === 'video' ? ' qv-slide--video' : '');
      slideEl.setAttribute('data-slide-idx', String(idx));

      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = 'qv-thumb-btn' + (idx === 0 ? ' is-active' : '');
      thumbBtn.setAttribute('role', 'tab');
      thumbBtn.setAttribute('aria-selected', String(idx === 0));
      thumbBtn.setAttribute('data-thumb-idx', String(idx));
      thumbBtn.setAttribute('aria-label', slide.type === 'video' ? 'Play product video' : 'View slide ' + (idx + 1));

      const thumbImg = document.createElement('img');
      thumbImg.src = slide.type === 'video' ? (slide.poster || item.img) : slide.src;
      thumbImg.alt = '';
      if (slide.mirror) thumbImg.classList.add('is-mirrored');
      thumbBtn.appendChild(thumbImg);

      if (slide.type === 'video') {
        const badge = document.createElement('span');
        badge.className = 'qv-thumb-play-badge';
        const iconWrap = document.createElement('span');
        iconWrap.className = 'qv-thumb-play-icon';
        const iconSpan = document.createElement('span');
        iconSpan.className = 'material-symbols-outlined icon-sm';
        iconSpan.textContent = 'play_arrow';
        iconWrap.appendChild(iconSpan);
        badge.appendChild(iconWrap);
        thumbBtn.appendChild(badge);

        const vid = document.createElement('video');
        vid.controls = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.preload = 'metadata';
        vid.poster = slide.poster || item.img;
        const srcEl = document.createElement('source');
        srcEl.src = slide.src;
        srcEl.type = 'video/mp4';
        vid.appendChild(srcEl);

        function removeBrokenVideoSlide() {
          const dropIdx = parseInt(slideEl.getAttribute('data-slide-idx'), 10);
          if (slideEl.parentNode) slideEl.parentNode.removeChild(slideEl);
          if (thumbBtn.parentNode) thumbBtn.parentNode.removeChild(thumbBtn);
          if (!Number.isNaN(dropIdx)) {
            qvSlides.splice(dropIdx, 1);
          }
          syncThumbGridAndIndices();
          if (qvSlideIdx >= qvSlides.length) {
            goToQvSlide(Math.max(0, qvSlides.length - 1));
          } else {
            goToQvSlide(qvSlideIdx);
          }
        }

        vid.addEventListener('error', removeBrokenVideoSlide, { once: true });
        srcEl.addEventListener('error', removeBrokenVideoSlide, { once: true });
        vid.load();
        slideEl.appendChild(vid);
      } else {
        const img = document.createElement('img');
        img.src = slide.src;
        img.alt = slide.alt || item.name;
        img.draggable = false;
        if (slide.mirror) img.classList.add('is-mirrored');
        slideEl.appendChild(img);
      }

      thumbBtn.addEventListener('click', function () {
        const currentIdx = parseInt(thumbBtn.getAttribute('data-thumb-idx'), 10);
        goToQvSlide(Number.isNaN(currentIdx) ? 0 : currentIdx);
      });

      qvTrack.appendChild(slideEl);
      qvThumbsEl.appendChild(thumbBtn);
    });

    syncThumbGridAndIndices();
    goToQvSlide(0);
    requestAnimationFrame(function () {
      if (qvTrack) qvTrack.style.transition = '';
    });
  }

  function openQuickView(productId, triggerEl) {
    const item = CATALOG[productId];
    if (!item || !qvModal) return;

    qvActiveId = productId;
    qvLastTrigger = triggerEl || null;

    renderQvGallery(item);
    if (qvCategory) qvCategory.textContent = item.categoryLabel;
    if (qvSku) qvSku.textContent = 'SKU: ' + item.sku;
    if (qvTitle) qvTitle.textContent = item.name;
    if (qvPrice) qvPrice.textContent = formatCurrency(item.price);
    if (qvDescription) qvDescription.textContent = item.description;
    if (qvCapacity) qvCapacity.textContent = item.capacity;
    if (qvDimensions) qvDimensions.textContent = item.dimensions;
    if (qvMaterial) qvMaterial.textContent = item.material;
    if (qvFit) qvFit.textContent = item.fit;

    if (qvSwatches) {
      qvSwatches.innerHTML = '';
      const activeColor = selectedColors[productId] || item.defaultColor;
      item.colors.forEach(function (c) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'swatch-dot' + (c.name === activeColor ? ' is-active' : '');
        dot.style.setProperty('--swatch-color', c.hex);
        dot.setAttribute('aria-pressed', String(c.name === activeColor));
        dot.setAttribute('aria-label', c.name);
        dot.title = c.name;
        dot.addEventListener('click', function () {
          selectProductColor(productId, c.name);
        });
        qvSwatches.appendChild(dot);
      });
    }

    syncColorUI(productId);
    syncWishlistUI(productId);
    if (qvAddBtn) qvAddBtn.setAttribute('data-add-id', productId);
    if (qvAskAiBtn) qvAskAiBtn.setAttribute('data-ask-id', productId);

    qvModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (qvCloseBtn) qvCloseBtn.focus();
  }

  function closeQuickView() {
    if (!qvModal || qvModal.classList.contains('hidden')) return;
    unloadQvVideos();
    qvModal.classList.add('hidden');
    document.body.style.overflow = '';
    qvActiveId = null;
    if (qvLastTrigger && typeof qvLastTrigger.focus === 'function') {
      qvLastTrigger.focus();
    }
    qvLastTrigger = null;
  }

  // Navigation & Category Filtering
  document.querySelectorAll('[data-nav-view]').forEach(function (el) {
    el.addEventListener('click', function () {
      const target = el.getAttribute('data-nav-view');
      const filter = el.getAttribute('data-filter');
      switchView(target);
      if (filter) applyFilter(filter, true);
    });
  });

  document.querySelectorAll('.filter-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      applyFilter(pill.getAttribute('data-filter') || 'all', true);
    });
  });

  // Live Search & Sort Controls
  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', function () {
      searchQuery = catalogSearchInput.value || '';
      applyFilter(activeFilter, true);
    });
  }

  if (clearSearchBtn && catalogSearchInput) {
    clearSearchBtn.addEventListener('click', function () {
      catalogSearchInput.value = '';
      searchQuery = '';
      applyFilter(activeFilter, true);
      catalogSearchInput.focus();
    });
  }

  if (catalogSortSelect) {
    catalogSortSelect.addEventListener('change', function () {
      activeSort = catalogSortSelect.value || 'featured';
      applyFilter(activeFilter, true);
    });
  }

  if (resetCatalogBtn) {
    resetCatalogBtn.addEventListener('click', function () {
      if (catalogSearchInput) catalogSearchInput.value = '';
      if (catalogSortSelect) catalogSortSelect.value = 'featured';
      searchQuery = '';
      activeSort = 'featured';
      applyFilter('all', true);
    });
  }

  // Color Swatch Selection
  document.querySelectorAll('.swatch-dot[data-swatch-product]').forEach(function (dot) {
    dot.addEventListener('click', function () {
      const productId = dot.getAttribute('data-swatch-product');
      const colorName = dot.getAttribute('data-color');
      selectProductColor(productId, colorName);
    });
  });

  // Wishlist Heart Toggles
  document.querySelectorAll('.wishlist-btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const id = btn.getAttribute('data-wishlist-id');
      toggleWishlist(id);
    });
  });

  // Quick View Triggers, Whole-Card Click & Swipe Events
  document.querySelectorAll('[data-quick-view]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const id = btn.getAttribute('data-quick-view');
      openQuickView(id, btn);
    });
  });

  document.querySelectorAll('.product-card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.target.closest('button') || e.target.closest('a')) return;
      const id = card.getAttribute('data-product-id');
      if (id) openQuickView(id, card);
    });
  });

  if (qvPrevBtn) {
    qvPrevBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      goToQvSlide(qvSlideIdx - 1);
    });
  }

  if (qvNextBtn) {
    qvNextBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      goToQvSlide(qvSlideIdx + 1);
    });
  }

  if (qvViewport) {
    let qvSwipeStartX = 0;
    let qvSwiping = false;

    qvViewport.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button') || e.target.closest('video')) return;
      qvSwiping = true;
      qvSwipeStartX = e.clientX;
      qvViewport.classList.add('is-dragging');
    });

    qvViewport.addEventListener('pointerup', function (e) {
      if (!qvSwiping) return;
      qvSwiping = false;
      qvViewport.classList.remove('is-dragging');
      const deltaX = e.clientX - qvSwipeStartX;
      if (Math.abs(deltaX) > 36) {
        goToQvSlide(deltaX < 0 ? qvSlideIdx + 1 : qvSlideIdx - 1);
      }
    });

    qvViewport.addEventListener('pointercancel', function () {
      qvSwiping = false;
      qvViewport.classList.remove('is-dragging');
    });
  }

  if (qvCloseBtn) {
    qvCloseBtn.addEventListener('click', closeQuickView);
  }

  if (qvModal) {
    qvModal.addEventListener('click', function (e) {
      if (e.target === qvModal) closeQuickView();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeQuickView();
    } else if (qvModal && !qvModal.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') goToQvSlide(qvSlideIdx - 1);
      if (e.key === 'ArrowRight') goToQvSlide(qvSlideIdx + 1);
    }
  });

  if (qvWishlistBtn) {
    qvWishlistBtn.addEventListener('click', function () {
      if (qvActiveId) toggleWishlist(qvActiveId);
    });
  }

  if (qvAddBtn) {
    qvAddBtn.addEventListener('click', function () {
      const id = qvAddBtn.getAttribute('data-add-id');
      if (!CATALOG[id]) return;
      bag[id] = Math.min(10, (bag[id] || 0) + 1);
      if (orderConfirmEl) orderConfirmEl.classList.add('hidden');
      renderBag();
      triggerBagBump();
      showAddButtonFeedback(qvAddBtn);
    });
  }

  if (qvAskAiBtn) {
    qvAskAiBtn.addEventListener('click', function () {
      const id = qvAskAiBtn.getAttribute('data-ask-id');
      const item = CATALOG[id];
      closeQuickView();
      if (typeof window.__suyashAskAiAbout === 'function' && item) {
        window.__suyashAskAiAbout('Tell me about ' + item.name);
      }
    });
  }

  document.querySelectorAll('[data-arch-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filterVal = btn.getAttribute('data-arch-filter') || 'all';
      document.querySelectorAll('[data-arch-filter]').forEach(function (el) {
        el.classList.toggle('is-active', el === btn);
      });
      switchView('shop');
      applyFilter(filterVal, true);
      const catalogSection = document.getElementById('catalog-section');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Add to Bag
  document.querySelectorAll('.add-to-bag-btn').forEach(function (btn) {
    const label = btn.querySelector('span:last-child');
    if (label && !btn.dataset.origLabel) {
      btn.dataset.origLabel = label.textContent;
    }

    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-add-id');
      if (!CATALOG[id]) return;
      bag[id] = Math.min(10, (bag[id] || 0) + 1);
      if (orderConfirmEl) orderConfirmEl.classList.add('hidden');
      renderBag();
      flyToBag(btn, triggerBagBump);
      showAddButtonFeedback(btn);
    });
  });

  // Bag Stepper & Remove Actions
  bagItemsList.addEventListener('click', function (e) {
    const dec = e.target.closest('[data-bag-dec]');
    const inc = e.target.closest('[data-bag-inc]');
    const rem = e.target.closest('[data-bag-remove]');

    if (dec) {
      const id = dec.getAttribute('data-bag-dec');
      bag[id] = Math.max(1, (bag[id] || 1) - 1);
      renderBag();
    } else if (inc) {
      const id = inc.getAttribute('data-bag-inc');
      bag[id] = Math.min(10, (bag[id] || 1) + 1);
      renderBag();
    } else if (rem) {
      const id = rem.getAttribute('data-bag-remove');
      const row = rem.closest('.bag-item-row');
      if (row && !prefersReducedMotion()) {
        rem.disabled = true;
        row.classList.add('is-removing');
        setTimeout(function () {
          delete bag[id];
          renderBag();
        }, 200);
      } else {
        delete bag[id];
        renderBag();
      }
    }
  });

  bagItemsList.addEventListener('change', function (e) {
    const input = e.target.closest('[data-bag-input]');
    if (!input) return;
    const id = input.getAttribute('data-bag-input');
    let qty = parseInt(input.value, 10);
    if (isNaN(qty) || qty < 1) qty = 1;
    if (qty > 10) qty = 10;
    bag[id] = qty;
    renderBag();
  });

  // Shipping Option Selection (Click + Keyboard)
  document.querySelectorAll('.shipping-card').forEach(function (card) {
    function selectShipping() {
      shippingCost = parseFloat(card.getAttribute('data-shipping-cost')) || 0;
      syncShippingCards();
      renderBag();
    }

    card.addEventListener('click', selectShipping);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectShipping();
      }
    });
  });

  // Promo Code Application
  function applyPromoCode() {
    const code = (promoInput.value || '').trim().toUpperCase();
    promoFeedback.classList.remove('hidden', 'text-success', 'text-error');

    if (code === 'SUYASH15') {
      promoApplied = true;
      promoFeedback.textContent = 'SUYASH15 applied — 15% off your bag.';
      promoFeedback.classList.add('text-success');
    } else {
      promoApplied = false;
      promoFeedback.textContent = 'Code not recognized. Try SUYASH15 for 15% off.';
      promoFeedback.classList.add('text-error');
    }
    renderBag();
  }

  promoBtn.addEventListener('click', applyPromoCode);
  promoInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyPromoCode();
    }
  });

  // Pay CTA
  payBtnEl.addEventListener('click', function () {
    const email = (checkoutEmailEl && checkoutEmailEl.value.trim()) || 'aarav.mehta@domain.com';
    orderConfirmEl.textContent =
      'Order #SB-4093 confirmed. Tracking details sent to ' + email + '.';
    orderConfirmEl.classList.remove('hidden');
  });

  // WhatsApp Inquiry CTA
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function () {
      const lines = [];
      let subtotal = 0;
      let count = 0;

      Object.keys(bag).forEach(function (id) {
        const qty = bag[id];
        const item = CATALOG[id];
        if (!item || qty <= 0) return;
        count += 1;
        const lineTotal = item.price * qty;
        subtotal += lineTotal;
        const color = selectedColors[id] || item.defaultColor;
        lines.push(
          count + '. ' + item.name + ' (' + color + ') — Qty: ' + qty +
          ' — ' + formatCurrency(lineTotal) + ' [SKU: ' + item.sku + ']'
        );
      });

      if (count === 0) return;

      const discount = promoApplied ? subtotal * 0.15 : 0;
      const discounted = Math.max(0, subtotal - discount);
      const tax = discounted * 0.08;
      const total = discounted + shippingCost + tax;
      const shippingLabel = shippingCost === 0 ? 'Standard shipping (Free)' : 'Express courier (' + formatCurrency(shippingCost) + ')';
      const first = (checkoutFirstNameEl && checkoutFirstNameEl.value.trim()) || 'Customer';
      const last = (checkoutLastNameEl && checkoutLastNameEl.value.trim()) || '';
      const city = (checkoutCityEl && checkoutCityEl.value.trim()) || '';
      const state = (checkoutStateEl && checkoutStateEl.value.trim()) || '';
      const customerName = (first + ' ' + last).trim();
      const locationStr = city && state ? ' (' + city + ', ' + state + ')' : '';

      const messageParts = [
        "Hello Suyash Bags! I'd like to inquire about the following items in my bag:",
        '',
        lines.join('\n'),
        '',
        'Subtotal: ' + formatCurrency(subtotal)
      ];
      if (promoApplied && discount > 0) {
        messageParts.push('Promo (SUYASH15 - 15%): -' + formatCurrency(discount));
      }
      messageParts.push('Shipping: ' + shippingLabel);
      messageParts.push('Estimated Tax (8%): ' + formatCurrency(tax));
      messageParts.push('Estimated Total: ' + formatCurrency(total));
      messageParts.push('');
      messageParts.push('Customer: ' + customerName + locationStr);

      const waUrl = 'https://wa.me/?text=' + encodeURIComponent(messageParts.join('\n'));
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (whatsappFeedback) {
        whatsappFeedback.textContent = 'WhatsApp inquiry prepared for ' + count + (count === 1 ? ' item.' : ' items.');
        whatsappFeedback.classList.remove('hidden');
      }
    });
  }

  // =========================================================================
  // Account Settings Interactivity
  // =========================================================================
  const accountBanner = document.getElementById('account-status-banner');
  function showAccountNotice(message) {
    if (!accountBanner) return;
    accountBanner.textContent = message;
    accountBanner.classList.remove('hidden');
  }

  // Section nav highlight
  document.querySelectorAll('.account-nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      document.querySelectorAll('.account-nav-link').forEach(function (l) {
        l.classList.remove('is-active');
      });
      link.classList.add('is-active');
    });
  });

  // Track package toggle
  const trackBtn = document.getElementById('track-package-btn');
  const trackingDetails = document.getElementById('tracking-details');
  if (trackBtn && trackingDetails) {
    trackBtn.addEventListener('click', function () {
      const hidden = trackingDetails.classList.toggle('hidden');
      trackBtn.textContent = hidden ? 'Track package' : 'Hide tracking';
    });
  }

  // Personal details save & sync with checkout + header
  const saveProfileBtn = document.getElementById('save-profile-btn');
  const saveStatus = document.getElementById('profile-save-status');
  const profileHeading = document.getElementById('profile-heading');
  const profileSubtitle = document.getElementById('profile-subtitle');
  const profileFirstName = document.getElementById('profile-first-name');
  const profileLastName = document.getElementById('profile-last-name');
  const profileEmail = document.getElementById('profile-email');

  if (saveProfileBtn && saveStatus) {
    saveProfileBtn.addEventListener('click', function () {
      const first = (profileFirstName.value || 'Aarav').trim();
      const last = (profileLastName.value || 'Mehta').trim();
      const email = (profileEmail.value || 'aarav.mehta@domain.com').trim();

      if (profileHeading) profileHeading.textContent = first + ' ' + last;
      if (profileSubtitle) {
        profileSubtitle.textContent = email + ' · Seattle, WA · Member since March 2024';
      }
      if (checkoutFirstNameEl) checkoutFirstNameEl.value = first;
      if (checkoutLastNameEl) checkoutLastNameEl.value = last;
      if (checkoutEmailEl) checkoutEmailEl.value = email;

      saveStatus.classList.remove('hidden');
      setTimeout(function () {
        saveStatus.classList.add('hidden');
      }, 3000);
    });
  }

  // Saved addresses actions
  const addressesGrid = document.getElementById('saved-addresses-grid');
  if (addressesGrid) {
    addressesGrid.addEventListener('click', function (e) {
      const actionBtn = e.target.closest('[data-address-action]');
      if (!actionBtn) return;
      const card = actionBtn.closest('.address-card');
      if (!card) return;

      const action = actionBtn.getAttribute('data-address-action');
      if (action === 'set-default') {
        addressesGrid.querySelectorAll('.address-card').forEach(function (c) {
          c.classList.remove('is-default');
          const badge = c.querySelector('.address-default-badge');
          if (badge) badge.remove();
        });
        card.classList.add('is-default');
        const header = card.querySelector('.shipping-card-header');
        if (header && !header.querySelector('.address-default-badge')) {
          const badge = document.createElement('span');
          badge.className = 'badge-pill t-label-md address-default-badge';
          badge.textContent = 'Default';
          header.appendChild(badge);
        }
        showAccountNotice('Default shipping address updated.');
      } else if (action === 'use-checkout') {
        const lines = card.querySelectorAll('p');
        if (lines[0] && checkoutStreetEl) checkoutStreetEl.value = lines[0].textContent;
        if (lines[1] && checkoutCityEl && checkoutStateEl && checkoutZipEl) {
          const match = lines[1].textContent.match(/^([^,]+),\s*([A-Z]{2})\s+(\d{5})/);
          if (match) {
            checkoutCityEl.value = match[1];
            checkoutStateEl.value = match[2];
            checkoutZipEl.value = match[3];
          }
        }
        switchView('bag');
      } else if (action === 'remove') {
        card.remove();
        showAccountNotice('Saved address removed.');
      }
    });
  }

  const addAddressBtn = document.getElementById('add-address-btn');
  if (addAddressBtn) {
    addAddressBtn.addEventListener('click', function () {
      showAccountNotice('Address book is synced with your Carry Club profile.');
    });
  }

  const addCardBtn = document.getElementById('add-card-btn');
  if (addCardBtn) {
    addCardBtn.addEventListener('click', function () {
      showAccountNotice('New payment cards can be added securely during checkout.');
    });
  }

  const updateExpiryBtn = document.getElementById('update-expiry-btn');
  if (updateExpiryBtn) {
    updateExpiryBtn.addEventListener('click', function () {
      showAccountNotice('Visa ending in 4242 expiry verified through 09 / 2028.');
    });
  }

  // Notification preference switches
  document.querySelectorAll('.pref-switch').forEach(function (sw) {
    sw.addEventListener('click', function () {
      const next = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(next));
    });
  });

  // Security & Sign Out actions
  const signOutBtn = document.getElementById('sign-out-btn');
  if (signOutBtn) {
    signOutBtn.addEventListener('click', function () {
      showAccountNotice('Signed out preview — returning to storefront.');
      setTimeout(function () {
        switchView('shop');
      }, 600);
    });
  }

  const resetPwBtn = document.getElementById('reset-password-btn');
  if (resetPwBtn) {
    resetPwBtn.addEventListener('click', function () {
      const email = (profileEmail && profileEmail.value.trim()) || 'aarav.mehta@domain.com';
      showAccountNotice('Password reset link sent to ' + email + '.');
    });
  }

  const deleteAcctBtn = document.getElementById('delete-account-btn');
  if (deleteAcctBtn) {
    deleteAcctBtn.addEventListener('click', function () {
      showAccountNotice('Account deletion requires email confirmation for warranty protection.');
    });
  }

  // Scroll-Reveal Animations via IntersectionObserver
  function initScrollReveal() {
    const productCards = Array.from(document.querySelectorAll('.product-card'));
    const guaranteeCards = Array.from(document.querySelectorAll('.guarantee-card'));
    const targets = productCards.concat(guaranteeCards);
    if (!targets.length) return;

    productCards.forEach(function (el, idx) {
      el.classList.add('reveal-on-scroll');
      el.style.setProperty('--reveal-delay', (idx * 65) + 'ms');
    });

    guaranteeCards.forEach(function (el, idx) {
      el.classList.add('reveal-on-scroll');
      el.style.setProperty('--reveal-delay', (idx * 80) + 'ms');
    });

    const reduceMotion = prefersReducedMotion();

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) {
        el.classList.add('is-revealed');
        el.style.setProperty('--reveal-delay', '0ms');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add('is-revealed');
          obs.unobserve(el);

          const delay = parseInt(el.style.getPropertyValue('--reveal-delay'), 10) || 0;
          setTimeout(function () {
            el.style.setProperty('--reveal-delay', '0ms');
          }, delay + 450);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Subtle 3D Mouse-Tilt + Light Sheen on Product Cards
  function initCardTilt() {
    const coarsePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion() || coarsePointer) return;

    document.querySelectorAll('.product-card').forEach(function (card) {
      let rafId = null;

      card.addEventListener('mouseenter', function () {
        card.classList.add('is-tilting');
        card.style.setProperty('--sheen-opacity', '1');
      });

      card.addEventListener('mousemove', function (e) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function () {
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
          const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
          const tiltX = ((0.5 - py) * 7).toFixed(2) + 'deg';
          const tiltY = ((px - 0.5) * 7).toFixed(2) + 'deg';

          card.style.setProperty('--tilt-x', tiltX);
          card.style.setProperty('--tilt-y', tiltY);
          card.style.setProperty('--sheen-x', (px * 100).toFixed(1) + '%');
          card.style.setProperty('--sheen-y', (py * 100).toFixed(1) + '%');
          card.style.setProperty('--sheen-opacity', '1');
        });
      });

      card.addEventListener('mouseleave', function () {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.classList.remove('is-tilting');
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
        card.style.setProperty('--sheen-opacity', '0');
      });
    });
  }

  // Sticky Frosted-Glass Header & Scroll Progress Bar
  function initScrollHeader() {
    let ticking = false;
    function onScrollOrResize() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        updateScrollUI();
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateScrollUI();
  }

  // Light / Dark Theme Toggle & Persistence
  const THEME_STORAGE_KEY = 'suyash_bags_theme_v1';
  let currentTheme = 'light';
  let themeTransitionTimer = null;

  function applyTheme(theme, animate) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';

    if (animate && !prefersReducedMotion()) {
      document.documentElement.classList.add('theme-transitioning');
      if (themeTransitionTimer) clearTimeout(themeTransitionTimer);
      themeTransitionTimer = setTimeout(function () {
        document.documentElement.classList.remove('theme-transitioning');
        themeTransitionTimer = null;
      }, 320);
    }

    if (currentTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', currentTheme === 'dark' ? '#1C0E14' : '#FAF3F0');
    }

    if (typeof window.__suyashNotifyTheme === 'function') {
      window.__suyashNotifyTheme(currentTheme);
    }

    if (themeToggleBtn) {
      const isDark = currentTheme === 'dark';
      themeToggleBtn.setAttribute('aria-pressed', String(isDark));
      themeToggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
      themeToggleBtn.setAttribute(
        'title',
        isDark ? 'Switch to Light Mode (Soft Blush Cream & Plum)' : 'Switch to Dark Mode (Velvet Plum Noir)'
      );
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    } catch (_) {
      // Ignore storage quota or private browsing errors
    }
  }

  function initThemeToggle() {
    let initialTheme = 'light';
    try {
      const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (storedTheme === 'dark' || storedTheme === 'light') {
        initialTheme = storedTheme;
      }
    } catch (_) {
      // Fallback to light
    }

    applyTheme(initialTheme, false);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', function () {
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme, true);
      });
    }
  }

  // Interactive Variable-Font TextPressure (Vanilla Port)
  function initTextPressure() {
    const els = document.querySelectorAll('[data-text-pressure]');
    if (!els.length) return;

    const reduceMotion = prefersReducedMotion();

    els.forEach(function (el) {
      const rawText = (el.getAttribute('data-tp-text') || el.textContent || '').trim();
      if (!rawText) return;

      const opts = {
        flex: el.getAttribute('data-tp-flex') === 'true',
        alpha: el.getAttribute('data-tp-alpha') === 'true',
        stroke: el.getAttribute('data-tp-stroke') === 'true',
        width: el.getAttribute('data-tp-width') !== 'false',
        weight: el.getAttribute('data-tp-weight') !== 'false',
        italic: el.getAttribute('data-tp-italic') !== 'false',
        radius: parseFloat(el.getAttribute('data-tp-radius')) || 0.5,
        smoothing: parseFloat(el.getAttribute('data-tp-smoothing')) || 0.5,
        idle: el.getAttribute('data-tp-idle') || 'wave',
        idleSpeed: parseFloat(el.getAttribute('data-tp-idle-speed')) || 1,
        clickRipple: el.getAttribute('data-tp-click-ripple') !== 'false',
        strokeColor: el.getAttribute('data-tp-stroke-color') || '#E4A8AD',
        strokeWidth: parseFloat(el.getAttribute('data-tp-stroke-width')) || 3,
        minFontSize: parseFloat(el.getAttribute('data-tp-min-font-size')) || 36
      };

      el.setAttribute('aria-label', rawText);
      if (opts.flex) el.classList.add('text-pressure--flex');
      if (opts.stroke) {
        el.classList.add('text-pressure--stroke');
        el.style.setProperty('--tp-stroke-color', opts.strokeColor);
        el.style.setProperty('--tp-stroke-width', opts.strokeWidth + 'px');
      }

      // Build word & character spans without breaking word wrapping
      el.textContent = '';
      const chars = [];
      const words = rawText.split(/\s+/);

      words.forEach(function (word) {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'tp-word';
        wordSpan.setAttribute('aria-hidden', 'true');

        for (let i = 0; i < word.length; i += 1) {
          const charSpan = document.createElement('span');
          charSpan.className = 'tp-char';
          charSpan.textContent = word[i];
          wordSpan.appendChild(charSpan);
          chars.push({
            el: charSpan,
            idx: chars.length,
            wght: 480,
            wdth: 100,
            slnt: 0,
            alpha: 1
          });
        }
        el.appendChild(wordSpan);
      });

      if (reduceMotion) {
        chars.forEach(function (c) {
          c.el.style.fontVariationSettings = "'wght' 500, 'wdth' 100, 'slnt' 0";
        });
        return;
      }

      // Respect minFontSize on flex mode if enabled
      function updateFlexSize() {
        if (!opts.flex) return;
        const width = el.clientWidth || 320;
        const size = Math.max(opts.minFontSize, width / Math.max(4, rawText.length * 0.55));
        el.style.fontSize = size.toFixed(1) + 'px';
      }
      updateFlexSize();
      window.addEventListener('resize', updateFlexSize, { passive: true });

      const pointer = { x: 0, y: 0, active: false };
      const ripples = [];
      let isInView = true;

      if ('IntersectionObserver' in window) {
        const visObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              isInView = entry.isIntersecting;
            });
          },
          { threshold: 0.05 }
        );
        visObs.observe(el);
      }

      const hoverScope = el.closest('.hero-banner') || el;

      hoverScope.addEventListener('pointermove', function (e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      });

      hoverScope.addEventListener('pointerleave', function () {
        pointer.active = false;
      });

      if (opts.clickRipple) {
        el.addEventListener('click', function (e) {
          ripples.push({
            x: e.clientX,
            y: e.clientY,
            start: performance.now()
          });
        });
      }

      let lastTime = performance.now();
      const smoothRate = 1 - Math.min(0.92, Math.max(0.08, opts.smoothing * 0.85));

      function tick(now) {
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        const parentView = el.closest('.view-main');
        const viewVisible = !parentView || !parentView.classList.contains('hidden');

        if (viewVisible && isInView) {
          const containerRect = el.getBoundingClientRect();
          const maxDim = Math.max(160, Math.max(containerRect.width, containerRect.height));
          const influenceRadius = Math.max(110, maxDim * opts.radius);
          const timeSec = now / 1000;
          const lerpAlpha = 1 - Math.pow(1 - smoothRate, dt * 60);

          // Prune finished ripples (> 800ms)
          for (let r = ripples.length - 1; r >= 0; r -= 1) {
            if (now - ripples[r].start > 800) {
              ripples.splice(r, 1);
            }
          }

          chars.forEach(function (c) {
            const rect = c.el.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            let pressure = 0;

            if (opts.idle === 'wave') {
              const wave = Math.sin(timeSec * 2.2 * opts.idleSpeed - c.idx * 0.35) * 0.5 + 0.5;
              pressure = Math.max(pressure, wave * 0.34);
            }

            if (pointer.active) {
              const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
              const raw = Math.max(0, 1 - dist / influenceRadius);
              const eased = raw * raw * (3 - 2 * raw);
              pressure = Math.max(pressure, eased);
            }

            if (ripples.length > 0) {
              ripples.forEach(function (rip) {
                const elapsed = (now - rip.start) / 1000;
                const progress = elapsed / 0.8;
                const ringRadius = elapsed * 480;
                const dist = Math.hypot(rip.x - cx, rip.y - cy);
                const band = Math.exp(-Math.pow((dist - ringRadius) / 58, 2));
                const ripPressure = band * (1 - progress);
                pressure = Math.max(pressure, ripPressure);
              });
            }

            pressure = Math.min(1, Math.max(0, pressure));

            const targetWght = opts.weight ? 320 + pressure * 630 : 480;
            const targetWdth = opts.width ? 90 + pressure * 46 : 100;
            const targetSlnt = opts.italic ? -(pressure * 10) : 0;
            const targetAlpha = opts.alpha ? 0.35 + pressure * 0.65 : 1;

            c.wght += (targetWght - c.wght) * lerpAlpha;
            c.wdth += (targetWdth - c.wdth) * lerpAlpha;
            c.slnt += (targetSlnt - c.slnt) * lerpAlpha;
            c.alpha += (targetAlpha - c.alpha) * lerpAlpha;

            c.el.style.fontVariationSettings =
              "'wght' " + c.wght.toFixed(1) +
              ", 'wdth' " + c.wdth.toFixed(1) +
              ", 'slnt' " + c.slnt.toFixed(2);

            if (opts.alpha) {
              c.el.style.opacity = c.alpha.toFixed(3);
            }
          });
        }

        requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
  }

  // Interactive TextCursor Stamp Trail (Vanilla Port)
  function initTextCursor() {
    const containers = document.querySelectorAll('[data-text-cursor]');
    if (!containers.length) return;

    const coarsePointer =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion() || coarsePointer) return;

    containers.forEach(function (container) {
      const layer = container.querySelector('.tc-layer');
      if (!layer) return;

      const opts = {
        text: container.getAttribute('data-tc-text') || 'Hello',
        mode: container.getAttribute('data-tc-mode') || 'stamp',
        fontSize: parseFloat(container.getAttribute('data-tc-font-size')) || 28,
        spacing: parseFloat(container.getAttribute('data-tc-spacing')) || 88,
        maxPoints: Math.max(1, parseInt(container.getAttribute('data-tc-max-points'), 10) || 7),
        shrink: parseFloat(container.getAttribute('data-tc-shrink')) || 0.5,
        fade: parseFloat(container.getAttribute('data-tc-fade')) || 0.6,
        smoothing: parseFloat(container.getAttribute('data-tc-smoothing')) || 0.3,
        exitDuration: parseFloat(container.getAttribute('data-tc-exit-duration')) || 0.5,
        removalInterval: Math.max(16, parseInt(container.getAttribute('data-tc-removal-interval'), 10) || 30),
        followMouseDirection: container.getAttribute('data-tc-follow-mouse-direction') !== 'false',
        keepUpright: container.getAttribute('data-tc-keep-upright') !== 'false',
        randomFloat: container.getAttribute('data-tc-random-float') !== 'false',
        popIn: container.getAttribute('data-tc-pop-in') !== 'false'
      };

      const points = [];
      let isInside = false;
      let targetX = 0;
      let targetY = 0;
      let smoothX = 0;
      let smoothY = 0;
      let hasCursorPos = false;
      let lastMoveAt = 0;
      let rafId = null;
      let cleanupTimer = null;

      function updateTrailStyles() {
        const len = points.length;
        for (let i = 0; i < len; i += 1) {
          const pt = points[i];
          const ageRatio = len > 1 ? (len - 1 - i) / (len - 1) : 0;
          const scale = 1 - opts.shrink * ageRatio;
          const opacity = 0.78 * (1 - opts.fade * ageRatio);

          pt.el.style.transform =
            'translate3d(' + pt.x.toFixed(1) + 'px, ' + pt.y.toFixed(1) + 'px, 0) ' +
            'translate(-50%, -50%) rotate(' + pt.angle.toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
          pt.el.style.opacity = opacity.toFixed(3);
        }
      }

      function removePoint(pt) {
        if (!pt || pt.exiting) return;
        pt.exiting = true;
        pt.el.classList.add('is-exiting');
        pt.el.style.opacity = '0';
        setTimeout(function () {
          if (pt.el.parentNode) {
            pt.el.parentNode.removeChild(pt.el);
          }
        }, Math.round(opts.exitDuration * 1000) + 40);
      }

      function ensureCleanupTimer() {
        if (cleanupTimer) return;
        cleanupTimer = setInterval(function () {
          if (points.length === 0) {
            clearInterval(cleanupTimer);
            cleanupTimer = null;
            return;
          }
          if (Date.now() - lastMoveAt > 110) {
            const oldest = points.shift();
            removePoint(oldest);
            updateTrailStyles();
          }
        }, opts.removalInterval);
      }

      function stampPoint(x, y) {
        let angle = 0;
        if (opts.followMouseDirection && points.length > 0) {
          const prev = points[points.length - 1];
          const dx = x - prev.x;
          const dy = y - prev.y;
          if (Math.hypot(dx, dy) > 1) {
            angle = Math.atan2(dy, dx) * (180 / Math.PI);
            if (opts.keepUpright) {
              if (angle > 90) angle -= 180;
              if (angle < -90) angle += 180;
            }
          }
        }

        const stampEl = document.createElement('span');
        stampEl.className = 'tc-stamp';

        const innerEl = document.createElement('span');
        innerEl.className = 'tc-stamp-inner';
        innerEl.textContent = opts.text;
        innerEl.style.fontSize = opts.fontSize + 'px';
        innerEl.style.setProperty('--tc-exit-duration', (opts.exitDuration * 1000) + 'ms');

        if (opts.randomFloat) {
          const fx = ((Math.random() - 0.5) * 16).toFixed(1) + 'px';
          const fy = ((Math.random() - 0.5) * 16).toFixed(1) + 'px';
          const frot = ((Math.random() - 0.5) * 8).toFixed(1) + 'deg';
          innerEl.style.setProperty('--tc-float-x', fx);
          innerEl.style.setProperty('--tc-float-y', fy);
          innerEl.style.setProperty('--tc-float-rot', frot);
          innerEl.classList.add('is-floating');
        } else if (opts.popIn) {
          innerEl.classList.add('is-pop-in');
        }

        stampEl.appendChild(innerEl);
        layer.appendChild(stampEl);

        points.push({
          el: stampEl,
          x: x,
          y: y,
          angle: angle,
          exiting: false
        });

        while (points.length > opts.maxPoints) {
          const overflow = points.shift();
          removePoint(overflow);
        }

        updateTrailStyles();
        ensureCleanupTimer();
      }

      function stepCursor() {
        if (!isInside) {
          rafId = null;
          return;
        }

        const lerp = 1 - Math.min(0.88, Math.max(0.08, opts.smoothing));
        smoothX += (targetX - smoothX) * lerp;
        smoothY += (targetY - smoothY) * lerp;

        if (opts.mode === 'stamp') {
          if (points.length === 0) {
            stampPoint(smoothX, smoothY);
          } else {
            const last = points[points.length - 1];
            const dist = Math.hypot(smoothX - last.x, smoothY - last.y);
            if (dist >= opts.spacing) {
              stampPoint(smoothX, smoothY);
            }
          }
        }

        rafId = requestAnimationFrame(stepCursor);
      }

      container.addEventListener('pointermove', function (e) {
        const rect = container.getBoundingClientRect();
        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
        lastMoveAt = Date.now();

        if (!hasCursorPos) {
          smoothX = targetX;
          smoothY = targetY;
          hasCursorPos = true;
        }

        isInside = true;
        if (!rafId) {
          rafId = requestAnimationFrame(stepCursor);
        }
      });

      container.addEventListener('pointerleave', function () {
        isInside = false;
        hasCursorPos = false;
      });
    });
  }

  // Interactive TrueFocus Word Highlighter (Vanilla Port)
  function initTrueFocus() {
    const els = document.querySelectorAll('[data-true-focus]');
    if (!els.length) return;

    const reduceMotion = prefersReducedMotion();

    els.forEach(function (el) {
      const sentence = (el.getAttribute('data-tf-sentence') || el.textContent || '').trim();
      const words = sentence.split(/\s+/).filter(Boolean);
      if (!words.length) return;

      const opts = {
        manualMode: el.getAttribute('data-tf-manual-mode') === 'true',
        focusStyle: el.getAttribute('data-tf-focus-style') || 'brackets',
        easing: el.getAttribute('data-tf-easing') || 'smooth',
        order: el.getAttribute('data-tf-order') || 'sequential',
        blurAmount: parseFloat(el.getAttribute('data-tf-blur-amount')),
        focusScale: parseFloat(el.getAttribute('data-tf-focus-scale')),
        unfocusedOpacity: parseFloat(el.getAttribute('data-tf-unfocused-opacity')),
        borderColor: el.getAttribute('data-tf-border-color') || '#4A2532',
        cornerSize: parseFloat(el.getAttribute('data-tf-corner-size')) || 16,
        borderWidth: parseFloat(el.getAttribute('data-tf-border-width')) || 3,
        animationDuration: parseFloat(el.getAttribute('data-tf-animation-duration')),
        pauseBetweenAnimations: parseFloat(el.getAttribute('data-tf-pause-between-animations'))
      };

      if (isNaN(opts.blurAmount)) opts.blurAmount = 5;
      if (isNaN(opts.focusScale)) opts.focusScale = 1;
      if (isNaN(opts.unfocusedOpacity)) opts.unfocusedOpacity = 1;
      if (isNaN(opts.animationDuration)) opts.animationDuration = 0.5;
      if (isNaN(opts.pauseBetweenAnimations)) opts.pauseBetweenAnimations = 1;

      const easingMap = {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        ease: 'ease-in-out',
        linear: 'linear'
      };

      el.setAttribute('aria-label', sentence);
      el.style.setProperty('--tf-blur', opts.blurAmount + 'px');
      el.style.setProperty('--tf-focus-scale', String(opts.focusScale));
      el.style.setProperty('--tf-unfocused-opacity', String(opts.unfocusedOpacity));
      el.style.setProperty('--tf-border-color', opts.borderColor);
      el.style.setProperty('--tf-corner-size', opts.cornerSize + 'px');
      el.style.setProperty('--tf-border-width', opts.borderWidth + 'px');
      el.style.setProperty('--tf-duration', Math.round(opts.animationDuration * 1000) + 'ms');
      el.style.setProperty('--tf-easing', easingMap[opts.easing] || easingMap.smooth);

      el.textContent = '';
      const wordEls = [];

      words.forEach(function (word) {
        const span = document.createElement('span');
        span.className = 'tf-word';
        span.textContent = word;
        span.setAttribute('aria-hidden', 'true');
        el.appendChild(span);
        wordEls.push(span);
      });

      if (reduceMotion) {
        wordEls.forEach(function (w) {
          w.classList.add('is-focused');
        });
        return;
      }

      const frameEl = document.createElement('span');
      frameEl.className = 'tf-focus-frame' + (opts.focusStyle === 'box' ? ' tf-focus-frame--box' : '');
      frameEl.setAttribute('aria-hidden', 'true');

      if (opts.focusStyle === 'brackets') {
        ['tl', 'tr', 'bl', 'br'].forEach(function (corner) {
          const c = document.createElement('span');
          c.className = 'tf-corner tf-corner--' + corner;
          frameEl.appendChild(c);
        });
      }

      el.appendChild(frameEl);

      let currentIndex = opts.manualMode ? -1 : 0;
      let lastManualIndex = 0;
      let isHovered = false;
      let isInView = true;

      function updateFramePosition(index) {
        if (index < 0 || index >= wordEls.length) {
          frameEl.classList.remove('is-visible');
          return;
        }
        const target = wordEls[index];
        const x = target.offsetLeft;
        const y = target.offsetTop;
        const w = target.offsetWidth;
        const h = target.offsetHeight;
        if (!w || !h) return;

        frameEl.style.transform = 'translate3d(' + x + 'px, ' + y + 'px, 0)';
        frameEl.style.width = w + 'px';
        frameEl.style.height = h + 'px';
        frameEl.classList.add('is-visible');
      }

      function setFocus(index) {
        currentIndex = index;
        wordEls.forEach(function (w, i) {
          w.classList.toggle('is-focused', i === index);
        });
        updateFramePosition(index);
      }

      wordEls.forEach(function (w, idx) {
        w.addEventListener('pointerenter', function () {
          isHovered = true;
          lastManualIndex = idx;
          setFocus(idx);
        });
      });

      el.addEventListener('pointerleave', function () {
        isHovered = false;
        if (opts.manualMode) {
          setFocus(-1);
        }
      });

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              isInView = entry.isIntersecting;
              if (isInView && currentIndex >= 0) {
                updateFramePosition(currentIndex);
              }
            });
          },
          { threshold: 0.1 }
        );
        obs.observe(el);
      }

      window.addEventListener('resize', function () {
        if (currentIndex >= 0) updateFramePosition(currentIndex);
      }, { passive: true });

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          if (currentIndex >= 0) updateFramePosition(currentIndex);
        });
      }

      if (!opts.manualMode) {
        setFocus(0);
        const intervalMs = Math.max(
          300,
          Math.round((opts.animationDuration + opts.pauseBetweenAnimations) * 1000)
        );
        setInterval(function () {
          const parentView = el.closest('.view-main');
          const viewVisible = !parentView || !parentView.classList.contains('hidden');
          if (!viewVisible || !isInView || isHovered) return;

          let nextIndex = 0;
          if (opts.order === 'random' && wordEls.length > 1) {
            do {
              nextIndex = Math.floor(Math.random() * wordEls.length);
            } while (nextIndex === currentIndex);
          } else {
            nextIndex = (currentIndex + 1) % wordEls.length;
          }
          setFocus(nextIndex);
        }, intervalMs);
      } else {
        setFocus(lastManualIndex);
        setTimeout(function () {
          if (!isHovered) setFocus(-1);
        }, 10);
      }
    });
  }

  // Interactive ScrollExpand Showcase (Vanilla Port)
  function initScrollExpand() {
    const sections = document.querySelectorAll('[data-scroll-expand]');
    if (!sections.length) return;

    const reduceMotion = prefersReducedMotion();

    sections.forEach(function (section) {
      const mediaZoom = parseFloat(section.getAttribute('data-se-media-zoom')) || 1.35;
      section.style.setProperty('--se-media-zoom', String(mediaZoom));

      if (reduceMotion) {
        section.style.setProperty('--se-progress', '1');
        return;
      }

      let currentProgress = 0;
      let targetProgress = 0;
      let rafId = null;

      function computeTarget() {
        const parentView = section.closest('.view-main');
        if (parentView && parentView.classList.contains('hidden')) return;

        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const startY = vh * 0.92;
        const endY = vh * 0.22;
        const raw = (startY - rect.top) / Math.max(120, startY - endY);
        const clamped = Math.min(1, Math.max(0, raw));
        targetProgress = clamped * clamped * (3 - 2 * clamped);
      }

      function animateProgress() {
        const diff = targetProgress - currentProgress;
        if (Math.abs(diff) < 0.001) {
          currentProgress = targetProgress;
          section.style.setProperty('--se-progress', currentProgress.toFixed(4));
          rafId = null;
          return;
        }
        currentProgress += diff * 0.16;
        section.style.setProperty('--se-progress', currentProgress.toFixed(4));
        rafId = requestAnimationFrame(animateProgress);
      }

      function scheduleUpdate() {
        computeTarget();
        if (!rafId) {
          rafId = requestAnimationFrame(animateProgress);
        }
      }

      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate, { passive: true });
      computeTarget();
      currentProgress = targetProgress;
      section.style.setProperty('--se-progress', currentProgress.toFixed(4));
    });
  }

  // Interactive 360° Original Bag Studio Viewer
  function initModelViewer() {
    const viewerEl = document.getElementById('bag-model-viewer');
    const studioSection = document.getElementById('studio-360-section');
    const photoStage = document.getElementById('mv-photo-stage');
    const layerA = document.getElementById('mv-layer-a');
    const layerB = document.getElementById('mv-layer-b');
    const sheenEl = document.getElementById('mv-sheen');
    const plinthRing = document.getElementById('mv-plinth-ring');
    const angleBadge = document.getElementById('mv-angle-badge');
    const angleSlider = document.getElementById('mv-angle-slider');

    if (!viewerEl || !photoStage || !layerA || !layerB) return;

    const thumbBtns = document.querySelectorAll('[data-mv-select]');
    const presetBtns = document.querySelectorAll('[data-mv-angle]');
    const card360Btns = document.querySelectorAll('[data-open-360]');
    const activeNameEl = document.getElementById('mv-active-name');
    const activePriceEl = document.getElementById('mv-active-price');
    const activeColorEl = document.getElementById('mv-active-color');
    const swatchesEl = document.getElementById('mv-swatches');
    const mvAddBtn = document.getElementById('mv-add-btn');
    const autoRotateBtn = document.getElementById('mv-autorotate-btn');
    const zoomInBtn = document.getElementById('mv-zoom-in-btn');
    const zoomOutBtn = document.getElementById('mv-zoom-out-btn');
    const resetBtn = document.getElementById('mv-reset-btn');

    let activeId = 'commuter-pack';
    let autoRotate = viewerEl.getAttribute('data-mv-auto-rotate') !== 'false' && !prefersReducedMotion();
    let yawDeg = 0;
    let pitchDeg = 3;
    let zoom = 1.0;
    let velYaw = 0;
    let velPitch = 0;
    let targetYaw = null;
    let isDragging = false;
    let isScrubbing = false;
    let lastX = 0;
    let lastY = 0;
    let isInView = true;
    let currentSrcA = '';
    let currentSrcB = '';
    const preloadedSrcs = {};

    function preloadBagAngles(id) {
      const item = CATALOG[id];
      if (!item || !item.angles) return;
      [0, 90, 180, 270].forEach(function (deg) {
        const entry = item.angles[deg];
        if (!entry || preloadedSrcs[entry.src]) return;
        preloadedSrcs[entry.src] = true;
        const img = new Image();
        img.src = entry.src;
      });
    }

    function getAngleLabel(deg) {
      const norm = ((Math.round(deg) % 360) + 360) % 360;
      if (norm < 25 || norm >= 335) return 'Front';
      if (norm >= 25 && norm < 70) return 'Quarter';
      if (norm >= 70 && norm < 110) return 'Side';
      if (norm >= 110 && norm < 155) return 'Rear 3/4';
      if (norm >= 155 && norm < 205) return 'Rear';
      if (norm >= 205 && norm < 250) return 'Rear 3/4';
      if (norm >= 250 && norm < 290) return 'Opposite';
      return 'Quarter';
    }

    function getNearestPreset(norm) {
      const stops = [0, 90, 180, 270];
      let best = 0;
      let bestDist = 360;
      stops.forEach(function (stop) {
        const d = Math.abs((((norm - stop) + 540) % 360) - 180);
        if (d < bestDist) {
          bestDist = d;
          best = stop;
        }
      });
      return best;
    }

    function applyTransform() {
      const item = CATALOG[activeId];
      if (!item || !item.angles) return;

      const norm = ((yawDeg % 360) + 360) % 360;
      const quadrant = Math.floor(norm / 90) % 4;
      const stopA = quadrant * 90;
      const stopB = ((quadrant + 1) % 4) * 90;
      const tRaw = (norm - stopA) / 90;
      const tBlend = tRaw * tRaw * (3 - 2 * tRaw);

      const frameA = item.angles[stopA] || { src: item.img, mirror: false };
      const frameB = item.angles[stopB] || { src: item.img, mirror: false };

      if (currentSrcA !== frameA.src) {
        currentSrcA = frameA.src;
        layerA.src = frameA.src;
      }
      if (currentSrcB !== frameB.src) {
        currentSrcB = frameB.src;
        layerB.src = frameB.src;
      }

      // Smoothly crossfade and apply natural perspective parallax between studio views
      const tiltA = tRaw * 16;
      const tiltB = -(1 - tRaw) * 16;
      const shiftA = -tRaw * 14;
      const shiftB = (1 - tRaw) * 14;

      layerA.style.opacity = (1 - tBlend).toFixed(3);
      layerA.style.transform =
        'translateX(' + shiftA.toFixed(1) + 'px) ' +
        'rotateY(' + tiltA.toFixed(2) + 'deg) ' +
        (frameA.mirror ? 'scaleX(-1)' : 'scaleX(1)');

      layerB.style.opacity = tBlend.toFixed(3);
      layerB.style.transform =
        'translateX(' + shiftB.toFixed(1) + 'px) ' +
        'rotateY(' + tiltB.toFixed(2) + 'deg) ' +
        (frameB.mirror ? 'scaleX(-1)' : 'scaleX(1)');

      const microYaw = Math.sin((norm * Math.PI) / 45) * 3.5;
      photoStage.style.transform =
        'rotateX(' + (pitchDeg * 0.65).toFixed(2) + 'deg) ' +
        'rotateY(' + microYaw.toFixed(2) + 'deg) ' +
        'scale(' + zoom.toFixed(3) + ')';

      if (plinthRing) {
        plinthRing.style.transform = 'rotateX(72deg) rotateZ(' + (-yawDeg).toFixed(1) + 'deg)';
      }

      if (sheenEl) {
        const rad = (norm * Math.PI) / 180;
        const sheenShift = Math.sin(rad * 2) * 28;
        const sheenAlpha = 0.14 + Math.abs(Math.sin(rad * 2)) * 0.24;
        sheenEl.style.transform = 'translateX(' + sheenShift.toFixed(1) + '%)';
        sheenEl.style.opacity = sheenAlpha.toFixed(2);
      }

      const rounded = Math.round(norm) % 360;
      if (angleBadge) {
        angleBadge.textContent = rounded + '\u00B0 \u00B7 ' + getAngleLabel(rounded);
      }
      if (angleSlider && !isScrubbing) {
        angleSlider.value = String(rounded);
      }

      const nearest = getNearestPreset(norm);
      presetBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-mv-angle'), 10) === nearest);
      });
    }

    function syncModelUI() {
      const item = CATALOG[activeId];
      if (!item) return;
      const colorName = selectedColors[activeId] || item.defaultColor;

      preloadBagAngles(activeId);

      thumbBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-mv-select') === activeId);
      });

      layerA.alt = item.name + ' 360 studio view';
      currentSrcA = '';
      currentSrcB = '';

      if (activeNameEl) activeNameEl.textContent = item.name;
      if (activePriceEl) activePriceEl.textContent = formatCurrency(item.price);
      if (activeColorEl) activeColorEl.textContent = colorName;
      if (mvAddBtn) mvAddBtn.setAttribute('data-add-id', activeId);

      if (swatchesEl) {
        swatchesEl.innerHTML = '';
        item.colors.forEach(function (c) {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'swatch-dot' + (c.name === colorName ? ' is-active' : '');
          dot.style.setProperty('--swatch-color', c.hex);
          dot.setAttribute('aria-pressed', String(c.name === colorName));
          dot.setAttribute('aria-label', c.name);
          dot.title = c.name;
          dot.addEventListener('click', function () {
            selectProductColor(activeId, c.name);
          });
          swatchesEl.appendChild(dot);
        });
      }

      applyTransform();
    }

    onModelColorChange = function (changedId) {
      if (changedId === activeId) {
        syncModelUI();
      }
    };

    thumbBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-mv-select');
        if (CATALOG[id]) {
          activeId = id;
          syncModelUI();
        }
      });
    });

    presetBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const desired = parseInt(btn.getAttribute('data-mv-angle'), 10) || 0;
        const norm = ((yawDeg % 360) + 360) % 360;
        const delta = (((desired - norm) + 540) % 360) - 180;
        targetYaw = yawDeg + delta;
        velYaw = 0;
        autoRotate = false;
        if (autoRotateBtn) {
          autoRotateBtn.classList.remove('is-active');
          autoRotateBtn.setAttribute('aria-pressed', 'false');
        }
      });
    });

    function focusProduct360(id) {
      if (!CATALOG[id]) return;
      activeId = id;
      yawDeg = 0;
      pitchDeg = 3;
      velYaw = 0;
      velPitch = 0;
      targetYaw = 38;
      syncModelUI();
      if (studioSection) {
        studioSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    onOpenProduct360 = focusProduct360;

    card360Btns.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        focusProduct360(btn.getAttribute('data-open-360'));
      });
    });

    if (mvAddBtn) {
      mvAddBtn.addEventListener('click', function () {
        const id = mvAddBtn.getAttribute('data-add-id');
        if (!CATALOG[id]) return;
        bag[id] = Math.min(10, (bag[id] || 0) + 1);
        if (orderConfirmEl) orderConfirmEl.classList.add('hidden');
        renderBag();
        triggerBagBump();
        showAddButtonFeedback(mvAddBtn);
      });
    }

    if (autoRotateBtn) {
      autoRotateBtn.classList.toggle('is-active', autoRotate);
      autoRotateBtn.setAttribute('aria-pressed', String(autoRotate));
      autoRotateBtn.addEventListener('click', function () {
        autoRotate = !autoRotate;
        if (autoRotate) targetYaw = null;
        autoRotateBtn.classList.toggle('is-active', autoRotate);
        autoRotateBtn.setAttribute('aria-pressed', String(autoRotate));
      });
    }

    if (angleSlider) {
      angleSlider.addEventListener('pointerdown', function () {
        isScrubbing = true;
        targetYaw = null;
      });
      angleSlider.addEventListener('pointerup', function () {
        isScrubbing = false;
      });
      angleSlider.addEventListener('input', function () {
        yawDeg = parseFloat(angleSlider.value) || 0;
        velYaw = 0;
        targetYaw = null;
        applyTransform();
      });
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', function () {
        zoom = Math.min(1.4, +(zoom + 0.1).toFixed(2));
        applyTransform();
      });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', function () {
        zoom = Math.max(0.75, +(zoom - 0.1).toFixed(2));
        applyTransform();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        yawDeg = 0;
        pitchDeg = 3;
        zoom = 1.0;
        velYaw = 0;
        velPitch = 0;
        targetYaw = null;
        applyTransform();
      });
    }

    viewerEl.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button') || e.target.closest('input')) return;
      isDragging = true;
      targetYaw = null;
      lastX = e.clientX;
      lastY = e.clientY;
      velYaw = 0;
      velPitch = 0;
      viewerEl.classList.add('is-dragging');
      if (typeof viewerEl.setPointerCapture === 'function') {
        try {
          viewerEl.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    });

    viewerEl.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const dYaw = dx * 0.65;
      const dPitch = -dy * 0.22;
      yawDeg += dYaw;
      pitchDeg = Math.max(-14, Math.min(14, pitchDeg + dPitch));
      velYaw = dYaw * 36;
      velPitch = dPitch * 28;
      applyTransform();
    });

    function stopDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      viewerEl.classList.remove('is-dragging');
      if (e && typeof viewerEl.releasePointerCapture === 'function') {
        try {
          viewerEl.releasePointerCapture(e.pointerId);
        } catch (_) {}
      }
    }

    viewerEl.addEventListener('pointerup', stopDrag);
    viewerEl.addEventListener('pointercancel', stopDrag);

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            isInView = entry.isIntersecting;
          });
        },
        { threshold: 0.05 }
      );
      obs.observe(viewerEl);
    }

    Object.keys(CATALOG).forEach(preloadBagAngles);
    syncModelUI();

    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const parentView = viewerEl.closest('.view-main');
      const viewVisible = !parentView || !parentView.classList.contains('hidden');

      if (viewVisible && isInView && !isDragging && !isScrubbing) {
        if (targetYaw !== null) {
          const diff = targetYaw - yawDeg;
          if (Math.abs(diff) < 0.25) {
            yawDeg = targetYaw;
            targetYaw = null;
          } else {
            yawDeg += diff * Math.min(1, dt * 8.5);
          }
          applyTransform();
        } else if (Math.abs(velYaw) > 0.2 || Math.abs(velPitch) > 0.1) {
          yawDeg += velYaw * dt;
          pitchDeg = Math.max(-14, Math.min(14, pitchDeg + velPitch * dt));
          velYaw *= Math.pow(0.04, dt);
          velPitch *= Math.pow(0.04, dt);
          applyTransform();
        } else if (autoRotate) {
          yawDeg = (yawDeg + 28 * dt) % 360;
          applyTransform();
        }
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function initPixelCards() {
    const cards = document.querySelectorAll('[data-pixel-card]');
    if (!cards.length) return;

    function hexToRgb(hex) {
      const clean = (hex || '#E4A8AD').replace('#', '').trim();
      const full = clean.length === 3
        ? clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2]
        : clean;
      const num = parseInt(full, 16);
      if (Number.isNaN(num)) return { r: 228, g: 168, b: 173 };
      return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
      };
    }

    const themeListeners = [];
    window.__suyashNotifyTheme = function (theme) {
      themeListeners.forEach(function (fn) {
        fn(theme);
      });
    };

    cards.forEach(function (card) {
      const colorsRaw = card.getAttribute('data-pc-colors') || '#E4A8AD,#C4848A,#FAF3F0';
      let palette = colorsRaw.split(',').map(function (c) {
        return hexToRgb(c.trim());
      });
      let glowRgb = hexToRgb(currentTheme === 'dark' ? '#E4A8AD' : '#C4848A');
      const shape = card.getAttribute('data-pc-shape') || 'square';
      const origin = card.getAttribute('data-pc-origin') || 'center';
      const gap = Math.max(3, parseFloat(card.getAttribute('data-pc-gap')) || 5);
      const pixelSize = Math.max(1, parseFloat(card.getAttribute('data-pc-pixel-size')) || 2);
      const speed = Math.max(1, parseFloat(card.getAttribute('data-pc-speed')) || 35);
      const revealDuration = Math.max(100, parseFloat(card.getAttribute('data-pc-reveal-duration')) || 600);
      const spotlightStrength = Math.max(0, Math.min(1, parseFloat(card.getAttribute('data-pc-spotlight')) || 0.5));
      const glowStrength = Math.max(0, Math.min(1, parseFloat(card.getAttribute('data-pc-glow')) || 0.5));
      const baseOpacity = Math.max(0.05, Math.min(1, parseFloat(card.getAttribute('data-pc-opacity')) || 0.35));
      const fadeRate = Math.max(0.1, Math.min(1, parseFloat(card.getAttribute('data-pc-fade')) || 0.7));
      const radiusPx = parseFloat(card.getAttribute('data-pc-radius'));
      const clickPulse = card.getAttribute('data-pc-click-pulse') !== 'false';
      const intro = card.getAttribute('data-pc-intro') !== 'false';

      if (!Number.isNaN(radiusPx)) {
        card.style.borderRadius = radiusPx + 'px';
      }

      const canvas = document.createElement('canvas');
      canvas.className = 'pixel-card-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      card.insertBefore(canvas, card.firstChild);

      const glowEl = document.createElement('div');
      glowEl.className = 'pixel-card-glow';
      glowEl.setAttribute('aria-hidden', 'true');

      function applyCardThemeGlow() {
        const isDark = currentTheme === 'dark';
        glowRgb = hexToRgb(isDark ? '#E4A8AD' : '#C4848A');
        const activeColors = isDark
          ? ['#E4A8AD', '#C4848A', '#FAF3F0']
          : ['#E4A8AD', '#C4848A', '#FAF3F0'];
        palette = activeColors.map(hexToRgb);
        const baseGlowAlpha = isDark ? 0.24 : 0.22;
        const glowAlpha = Math.min(0.6, baseGlowAlpha * (glowStrength / 0.5));
        glowEl.style.background =
          'radial-gradient(circle at 50% 50%, rgba(' +
          glowRgb.r + ', ' + glowRgb.g + ', ' + glowRgb.b + ', ' + glowAlpha.toFixed(3) +
          ') 0%, transparent 70%)';
      }

      applyCardThemeGlow();
      card.insertBefore(glowEl, canvas.nextSibling);

      const spotEl = document.createElement('div');
      spotEl.className = 'pixel-card-spotlight';
      spotEl.setAttribute('aria-hidden', 'true');
      spotEl.style.opacity = '0';
      card.insertBefore(spotEl, glowEl.nextSibling);

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let width = 0;
      let height = 0;
      let pixels = [];
      let rafId = null;
      let lastTime = performance.now();
      let isHovered = false;
      let pointerX = 0;
      let pointerY = 0;
      let hasPointer = false;
      let triggerTime = 0;
      let mode = 'idle'; // 'appear' | 'disappear' | 'idle'
      let pulses = [];
      let introPlayed = false;

      function getOriginCoords() {
        if (origin === 'top-left') return { x: 0, y: 0 };
        if (origin === 'top-right') return { x: width, y: 0 };
        if (origin === 'bottom-left') return { x: 0, y: height };
        if (origin === 'bottom-right') return { x: width, y: height };
        return { x: width * 0.5, y: height * 0.5 };
      }

      function rebuildPixels() {
        const rect = card.getBoundingClientRect();
        width = Math.max(1, Math.floor(rect.width));
        height = Math.max(1, Math.floor(rect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const org = getOriginCoords();
        const maxDist = Math.max(1, Math.hypot(width, height) * 0.55);
        pixels = [];

        for (let y = 0; y < height; y += gap) {
          for (let x = 0; x < width; x += gap) {
            const dist = Math.hypot(x - org.x, y - org.y);
            const col = palette[Math.floor(Math.random() * palette.length)];
            pixels.push({
              x: x,
              y: y,
              col: col,
              delay: (dist / maxDist) * revealDuration,
              phase: Math.random() * Math.PI * 2,
              alpha: 0,
              scale: 0.4 + Math.random() * 0.6,
              speedMult: 0.65 + Math.random() * 0.7
            });
          }
        }
      }

      function updateSpotlightGradient() {
        if (!hasPointer || spotlightStrength <= 0) return;
        const baseSpotAlpha = currentTheme === 'dark' ? 0.22 : 0.15;
        const spotAlpha = Math.min(0.6, baseSpotAlpha * (spotlightStrength / 0.5));
        spotEl.style.background =
          'radial-gradient(200px circle at ' +
          pointerX.toFixed(1) + 'px ' + pointerY.toFixed(1) + 'px, rgba(' +
          glowRgb.r + ', ' + glowRgb.g + ', ' + glowRgb.b + ', ' + spotAlpha.toFixed(3) +
          ') 0%, transparent 72%)';
      }

      themeListeners.push(function () {
        applyCardThemeGlow();
        for (let i = 0; i < pixels.length; i++) {
          pixels[i].col = palette[i % palette.length];
        }
        updateSpotlightGradient();
      });

      function startLoop() {
        if (rafId !== null) return;
        lastTime = performance.now();
        rafId = requestAnimationFrame(render);
      }

      function render(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        const elapsed = now - triggerTime;

        ctx.clearRect(0, 0, width, height);

        // Update active click ripples
        for (let i = pulses.length - 1; i >= 0; i--) {
          pulses[i].radius += dt * 420;
          pulses[i].life -= dt * 1.4;
          if (pulses[i].life <= 0) {
            pulses.splice(i, 1);
          }
        }

        let anyVisible = pulses.length > 0 || isHovered;
        const speedSec = speed * 0.09;

        for (let i = 0; i < pixels.length; i++) {
          const p = pixels[i];

          if (mode === 'appear') {
            if (elapsed >= p.delay) {
              const shimmer = 0.52 + 0.48 * Math.sin(elapsed * 0.004 * speedSec * p.speedMult + p.phase);
              const targetA = baseOpacity * (0.45 + shimmer * 0.75);
              p.alpha += (targetA - p.alpha) * Math.min(1, dt * 10);
              p.scale = 0.75 + 0.55 * shimmer;
            }
          } else if (mode === 'disappear') {
            p.alpha -= dt * (1.2 + fadeRate * 1.8) * baseOpacity;
            if (p.alpha < 0) p.alpha = 0;
          }

          let boost = 0;
          if (hasPointer && spotlightStrength > 0 && isHovered) {
            const dx = p.x - pointerX;
            const dy = p.y - pointerY;
            const d2 = dx * dx + dy * dy;
            if (d2 < 14400) { // within 120px
              boost += (1 - Math.sqrt(d2) / 120) * 0.42 * spotlightStrength;
            }
          }

          for (let j = 0; j < pulses.length; j++) {
            const pulse = pulses[j];
            const distP = Math.hypot(p.x - pulse.x, p.y - pulse.y);
            const ringDiff = Math.abs(distP - pulse.radius);
            if (ringDiff < 36) {
              boost += (1 - ringDiff / 36) * pulse.life * 0.75;
            }
          }

          const finalAlpha = Math.min(0.95, p.alpha + boost);
          if (finalAlpha > 0.008) {
            anyVisible = true;
            const size = pixelSize * (p.scale + boost * 0.9);
            const drawX = p.x - size * 0.5;
            const drawY = p.y - size * 0.5;

            ctx.fillStyle = 'rgba(' + p.col.r + ',' + p.col.g + ',' + p.col.b + ',' + finalAlpha.toFixed(3) + ')';
            if (shape === 'circle') {
              ctx.beginPath();
              ctx.arc(p.x, p.y, size * 0.5, 0, Math.PI * 2);
              ctx.fill();
            } else {
              ctx.fillRect(drawX, drawY, size, size);
            }
          }
        }

        if (mode === 'disappear' && !anyVisible) {
          mode = 'idle';
          ctx.clearRect(0, 0, width, height);
          rafId = null;
          return;
        }

        rafId = requestAnimationFrame(render);
      }

      function triggerAppear() {
        if (prefersReducedMotion()) return;
        isHovered = true;
        mode = 'appear';
        triggerTime = performance.now();
        card.classList.add('is-active');
        spotEl.style.opacity = '1';
        startLoop();
      }

      function triggerDisappear() {
        isHovered = false;
        mode = 'disappear';
        card.classList.remove('is-active');
        spotEl.style.opacity = '0';
        startLoop();
      }

      card.addEventListener('pointerenter', function (e) {
        const rect = card.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hasPointer = true;
        updateSpotlightGradient();
        triggerAppear();
      });

      card.addEventListener('pointermove', function (e) {
        const rect = card.getBoundingClientRect();
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
        hasPointer = true;
        updateSpotlightGradient();
      });

      card.addEventListener('pointerleave', function () {
        hasPointer = false;
        triggerDisappear();
      });

      card.addEventListener('focusin', triggerAppear);
      card.addEventListener('focusout', triggerDisappear);

      if (clickPulse) {
        card.addEventListener('click', function (e) {
          if (prefersReducedMotion()) return;
          const rect = card.getBoundingClientRect();
          const px = e.clientX ? e.clientX - rect.left : width * 0.5;
          const py = e.clientY ? e.clientY - rect.top : height * 0.5;
          pulses.push({ x: px, y: py, radius: 4, life: 1.0 });
          if (mode === 'idle') {
            mode = 'disappear';
          }
          startLoop();
        });
      }

      rebuildPixels();
      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(rebuildPixels);
        ro.observe(card);
      } else {
        window.addEventListener('resize', rebuildPixels);
      }

      if (intro && !prefersReducedMotion() && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting && !introPlayed) {
                introPlayed = true;
                mode = 'appear';
                triggerTime = performance.now();
                card.classList.add('is-active');
                startLoop();
                window.setTimeout(function () {
                  if (!isHovered) {
                    triggerDisappear();
                  }
                }, Math.round(revealDuration + 320));
                io.disconnect();
              }
            });
          },
          { threshold: 0.25 }
        );
        io.observe(card);
      }
    });
  }

  function initAiChatbot() {
    const widgetEl = document.getElementById('ai-chat-widget');
    const panelEl = document.getElementById('ai-chat-panel');
    const fabEl = document.getElementById('ai-chat-fab');
    const closeBtn = document.getElementById('ai-chat-close-btn');
    const clearBtn = document.getElementById('ai-chat-clear-btn');
    const messagesEl = document.getElementById('ai-chat-messages');
    const chipsEl = document.getElementById('ai-chat-chips');
    const formEl = document.getElementById('ai-chat-form');
    const inputEl = document.getElementById('ai-chat-input');

    if (!widgetEl || !panelEl || !fabEl || !messagesEl || !formEl || !inputEl) return;

    const CHAT_STORAGE_KEY = 'suyash_ai_chat_v2';
    let isOpen = false;
    let isResponding = false;
    let lastProductIds = ['commuter-pack'];
    let history = [];

    const DEFAULT_CHIPS = [
      'Best for college & laptop',
      'Weekend travel bag',
      'Minimal daily carry'
    ];

    function addBagItem(id) {
      if (!CATALOG[id]) return;
      bag[id] = Math.min(10, (bag[id] || 0) + 1);
      if (orderConfirmEl) orderConfirmEl.classList.add('hidden');
      renderBag();
      triggerBagBump();
    }

    function openBag360(id) {
      if (!CATALOG[id]) return;
      switchView('shop');
      if (typeof onOpenProduct360 === 'function') {
        onOpenProduct360(id);
      }
    }

    function applyPromoFromChat() {
      promoApplied = true;
      if (promoInput) promoInput.value = 'SUYASH15';
      if (promoFeedback) {
        promoFeedback.textContent = 'SUYASH15 applied — 15% off your bag.';
        promoFeedback.classList.remove('hidden', 'text-error');
        promoFeedback.classList.add('text-success');
      }
      renderBag();
    }

    function summarizeBag() {
      let subtotal = 0;
      let totalQty = 0;
      const lines = [];

      Object.keys(bag).forEach(function (id) {
        const qty = bag[id];
        const item = CATALOG[id];
        if (!item || qty <= 0) return;
        totalQty += qty;
        subtotal += item.price * qty;
        const color = selectedColors[id] || item.defaultColor;
        lines.push('• ' + qty + '× ' + item.name + ' (' + color + ')');
      });

      const discount = promoApplied ? subtotal * 0.15 : 0;
      const discounted = Math.max(0, subtotal - discount);
      const shipping = totalQty === 0 ? 0 : shippingCost;
      const tax = discounted * 0.08;
      const total = discounted + shipping + tax;

      return { totalQty, subtotal, discount, shipping, tax, total, lines };
    }

    function extractProductMentions(text) {
      const q = text.toLowerCase();
      const found = [];
      if (q.includes('commuter') || q.includes('backpack') || q.includes('ridgeline') || q.includes('22l')) {
        found.push('commuter-pack');
      }
      if (q.includes('duffel') || q.includes('weekender') || q.includes('harbor') || q.includes('40l')) {
        found.push('weekender-duffel');
      }
      if (q.includes('tote') || q.includes('metro') || q.includes('16l')) {
        found.push('everyday-tote');
      }
      if (q.includes('sling') || q.includes('crossbody') || q.includes('trail') || q.includes('6l')) {
        found.push('crossbody-sling');
      }
      return found;
    }

    function generateAiReply(rawText) {
      const q = (rawText || '').trim().toLowerCase();
      const mentioned = extractProductMentions(q);
      if (mentioned.length) {
        lastProductIds = mentioned;
      }

      // 1. Live action intent ("add it", "add that", "view 360", "show 360")
      if (
        (/\badd\b/.test(q) || /\bbuy\b/.test(q)) &&
        (/\bit\b/.test(q) || /\bthat\b/.test(q) || /\bone\b/.test(q) || mentioned.length === 1)
      ) {
        const targetId = mentioned[0] || lastProductIds[0];
        const target = CATALOG[targetId];
        if (target) {
          addBagItem(targetId);
          const color = selectedColors[targetId] || target.defaultColor;
          const summary = summarizeBag();
          return {
            text:
              'Added ' + target.name + ' (' + color + ') to your carry bag!\n' +
              'Your carry bag now holds ' + summary.totalQty + (summary.totalQty === 1 ? ' item' : ' items') + '.',
            products: [targetId],
            actions: [
              { label: 'Open Recommended Bag →', type: 'open-qv', productId: targetId },
              { label: 'Open Carry Bag', type: 'open-bag' }
            ],
            chips: ['Best for college & laptop', 'Weekend travel bag', 'Minimal daily carry']
          };
        }
      }

      // 2. Promo / discount / coupon
      if (/promo|coupon|discount|code|offer|sale|suyash15|cheaper off|percent/.test(q)) {
        return {
          text:
            'Complimentary standard shipping and our lifetime stitching warranty are included on every Suyash Bags order.\n' +
            'Would you like help picking the right silhouette for your daily carry?',
          actions: [
            { label: 'Open Carry Bag', type: 'open-bag' }
          ],
          chips: ['Best for college & laptop', 'Weekend travel bag', 'Minimal daily carry']
        };
      }

      // 3. Bag / Cart / Checkout / WhatsApp inquiry
      if (/my bag|my cart|in cart|what is in|checkout|total|whatsapp|order summary/.test(q)) {
        const summary = summarizeBag();
        if (summary.totalQty === 0) {
          return {
            text: 'Your shopping bag is currently empty. Want me to recommend a daily commuter bag or weekend duffel?',
            products: ['commuter-pack', 'weekender-duffel'],
            chips: ['Best for 16" laptop', '3-day weekend trip', 'Under $90']
          };
        }
        return {
          text:
            'Here is what you have in your bag (' + summary.totalQty + (summary.totalQty === 1 ? ' item' : ' items') + '):\n' +
            summary.lines.join('\n') + '\n\n' +
            'Subtotal: ' + formatCurrency(summary.subtotal) +
            (summary.discount > 0 ? '\nPromo (SUYASH15 -15%): -' + formatCurrency(summary.discount) : '') +
            '\nEstimated Total (incl. tax): ' + formatCurrency(summary.total),
          actions: [
            { label: 'Open Bag & Checkout', type: 'open-bag' },
            ...(promoApplied ? [] : [{ label: 'Apply SUYASH15 (15% off)', type: 'apply-promo' }]),
            ...(whatsappBtn ? [{ label: 'Inquire on WhatsApp', type: 'whatsapp' }] : [])
          ],
          chips: ['Any promo codes?', 'Shipping & returns', 'Browse more bags']
        };
      }

      // 4. Wishlist / Saved
      if (/wishlist|saved|favorite|liked|heart/.test(q)) {
        const savedIds = Object.keys(wishlist).filter(function (id) {
          return wishlist[id] && CATALOG[id];
        });
        if (!savedIds.length) {
          return {
            text: 'You have not saved any bags to your wishlist yet. Tap the heart icon on any silhouette card—or tell me what you carry and I will match you with the right bag.',
            chips: ['Best for 16" laptop', 'Weather-sealed materials', 'Compare all bags']
          };
        }
        lastProductIds = savedIds;
        return {
          text: 'You have ' + savedIds.length + (savedIds.length === 1 ? ' bag' : ' bags') + ' saved in your wishlist:',
          products: savedIds,
          chips: ['Add it to my bag', 'Inspect in 360°', 'Review my bag']
        };
      }

      // 5. Shipping, warranty & returns
      if (/ship|delivery|return|refund|warranty|guarantee|repair|exchange/.test(q)) {
        return {
          text:
            'Suyash Bags Craft Guarantees:\n' +
            '• Shipping: Complimentary ground delivery over $150 (express upgrade available at checkout).\n' +
            '• Returns: 30-day hassle-free returns and exchanges.\n' +
            '• Warranty: Every seam, strap, and zipper buckle is backed by our 2-year stitch warranty.',
          actions: [
            { label: 'Review my bag', type: 'open-bag' }
          ],
          chips: ['Weather-resistant bags?', 'Any promo codes?', 'Compare all bags']
        };
      }

      // 6. Laptop / Commute / Work / Tech fit
      if (/laptop|macbook|computer|16|15|14|13|work|office|commute|tech/.test(q)) {
        lastProductIds = ['commuter-pack', 'everyday-tote'];
        const wants16 = q.includes('16');
        return {
          text: wants16
            ? 'For a 16" laptop, the Ridgeline Commuter Pack 22L is your exact match—it features a suspended 16" laptop sleeve, 18oz waxed cotton canvas, and coated YKK zippers.'
            : 'For daily work & laptop carry:\n• Up to 16" laptop: Ridgeline Commuter Pack 22L (suspended sleeve & ergonomic straps)\n• Up to 15" laptop + folio: Metro Everyday Zip Tote (ballistic nylon & trolley sleeve)\n• 11" tablet / camera only: Trail Crossbody Sling 6L (compact ripstop carry)',
          products: wants16 ? ['commuter-pack'] : ['commuter-pack', 'everyday-tote'],
          chips: ['Add Commuter Pack', 'Compare tote vs backpack', 'Inspect in 360°']
        };
      }

      // 7. Travel / Weekend / Cabin / Flight
      if (/trip|travel|weekend|flight|cabin|carry-on|carry on|overnight|vacation|plane|shoe/.test(q)) {
        lastProductIds = ['weekender-duffel', 'crossbody-sling'];
        return {
          text:
            'For 3–4 day trips and flights, pair the Harbor Weekender Duffel 40L (overhead cabin compliant with a dedicated shoe tunnel) with the Trail Crossbody Sling 6L (concealed rear passport zip pocket).',
          products: ['weekender-duffel', 'crossbody-sling'],
          chips: ['Add Harbor Weekender', 'Apply SUYASH15', 'Shipping & returns']
        };
      }

      // 8. Rain / Waterproof / Weather / Materials
      if (/rain|water|weather|monsoon|waxed|canvas|nylon|ripstop|material|fabric|durable/.test(q)) {
        lastProductIds = ['commuter-pack', 'everyday-tote', 'crossbody-sling'];
        return {
          text:
            'All four Suyash silhouettes use weather-resilient shells:\n' +
            '• Commuter Pack 22L: 18oz Waxed Cotton Canvas + coated YKK zippers\n' +
            '• Everyday Zip Tote: 840D Ballistic Nylon + coated water-resistant base\n' +
            '• Crossbody Sling 6L: 420D Weather-Resistant Ripstop Nylon\n' +
            '• Weekender Duffel 40L: Heavy 18oz Sand Canvas & Full-Grain Leather Trim',
          products: ['commuter-pack', 'everyday-tote'],
          chips: ['Best for 16" laptop', 'Inspect in 360°', '2-year warranty details']
        };
      }

      // 9. Compact / Everyday / Lightweight selection
      if (/under\s*\$?\s*(\d+)|cheap|budget|lightweight|compact|minimal|price/.test(q)) {
        lastProductIds = ['crossbody-sling', 'everyday-tote'];
        return {
          text:
            'For our lightest everyday silhouettes, look at the Trail Crossbody Sling 6L and the Metro Everyday Zip Tote. You can also apply promo code SUYASH15 at checkout for 15% off your bag.',
          products: ['crossbody-sling', 'everyday-tote'],
          actions: [{ label: 'Apply SUYASH15 (15% off)', type: 'apply-promo' }],
          chips: ['Apply SUYASH15', 'Compare all bags', 'Review my bag']
        };
      }

      // 10. Colors / Swatches inquiry
      if (/color|colour|shade|swatch|slate|olive|sand|navy|charcoal|espresso|black|blue/.test(q)) {
        const focusIds = mentioned.length ? mentioned : lastProductIds;
        const focusItem = CATALOG[focusIds[0]] || CATALOG['commuter-pack'];
        const colorNames = focusItem.colors.map(function (c) { return c.name; }).join(', ');
        return {
          text:
            focusItem.name + ' is available in: ' + colorNames + '.\n' +
            'Currently selected: ' + (selectedColors[focusIds[0]] || focusItem.defaultColor) + '.\n' +
            'Tap any swatch dot on the product card or 360° studio to switch shades.',
          products: [focusIds[0]],
          chips: ['Inspect in 360°', 'Add it to my bag', 'Compare all bags']
        };
      }

      // 11. Specific bag or 360 request
      if (mentioned.length || /360|spin|rotate|angle|view|side|back/.test(q)) {
        const focusIds = mentioned.length ? mentioned : lastProductIds;
        const focusId = focusIds[0] || 'commuter-pack';
        const item = CATALOG[focusId];
        if (/360|spin|rotate|angle/.test(q)) {
          openBag360(focusId);
        }
        return {
          text:
            item.name + ' (' + item.categoryLabel + '):\n' +
            item.description + '\n' +
            'Capacity: ' + item.capacity + ' · Dimensions: ' + item.dimensions + ' · Fit: ' + item.fit,
          products: focusIds,
          chips: ['What colors does it have?', 'Add it to my bag', 'Compare all bags']
        };
      }

      // 12. Full catalog comparison
      if (/compare|all bags|catalog|collection|difference|which bag|recommend|help|suggest/.test(q)) {
        lastProductIds = ['commuter-pack', 'weekender-duffel', 'everyday-tote', 'crossbody-sling'];
        return {
          text:
            'Here is a quick guide across our 4 signature bags:\n' +
            '• Ridgeline Commuter Pack 22L — Daily work & 16" laptop backpack\n' +
            '• Harbor Weekender Duffel 40L — 3–4 day cabin travel duffel\n' +
            '• Metro Everyday Zip Tote — Sleek 15" laptop tote with trolley sleeve\n' +
            '• Trail Crossbody Sling 6L — Light everyday carry, tablet & camera sling',
          products: ['commuter-pack', 'weekender-duffel', 'everyday-tote', 'crossbody-sling'],
          chips: ['Best for 16" laptop', 'Weather-sealed materials', 'Any promo codes?']
        };
      }

      // 13. Greeting / fallback
      if (/^(hi|hello|hey|yo|sup|good morning|good evening|namaste)\b/.test(q)) {
        return {
          text:
            'Welcome to Suyash Bags! I am your Carry Concierge. Tell me what you are carrying (like a 16" laptop, camera kit, or 3-day travel wardrobe) and I will match you with the right bag—or spin any piece in 360°.',
          chips: DEFAULT_CHIPS
        };
      }

      lastProductIds = ['commuter-pack', 'everyday-tote'];
      return {
        text:
          'I can help you pick the right bag by laptop size, trip length, budget, or materials—plus check your bag total, apply code SUYASH15 (15% off), or jump straight to a 360° view.',
        chips: DEFAULT_CHIPS
      };
    }

    function saveHistory() {
      try {
        sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify({
          history: history.slice(-24),
          lastProductIds: lastProductIds
        }));
      } catch (_) {}
    }

    function renderChips(chipList) {
      if (!chipsEl) return;
      chipsEl.innerHTML = '';
      (chipList || DEFAULT_CHIPS).forEach(function (label) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ai-chip-btn';
        btn.textContent = label;
        btn.addEventListener('click', function () {
          handleUserSubmit(label);
        });
        chipsEl.appendChild(btn);
      });
    }

    function createChatProductCard(id) {
      const item = CATALOG[id];
      if (!item) return null;
      const color = selectedColors[id] || item.defaultColor;

      const card = document.createElement('div');
      card.className = 'ai-prod-card';

      const img = document.createElement('img');
      img.className = 'ai-prod-thumb';
      img.src = item.img;
      img.alt = item.name;
      card.appendChild(img);

      const info = document.createElement('div');
      info.className = 'ai-prod-info';

      const top = document.createElement('div');
      top.className = 'ai-prod-top';
      const nameEl = document.createElement('span');
      nameEl.className = 'ai-prod-name';
      nameEl.textContent = item.name;
      const priceEl = document.createElement('span');
      priceEl.className = 'ai-prod-price tabular-nums';
      priceEl.textContent = formatCurrency(item.price);
      top.appendChild(nameEl);
      top.appendChild(priceEl);

      const meta = document.createElement('div');
      meta.className = 'ai-prod-meta';
      meta.textContent = color + ' · ' + item.capacity + ' · ' + item.fit;

      const actions = document.createElement('div');
      actions.className = 'ai-prod-actions';

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'ai-mini-btn ai-mini-btn--primary';
      addBtn.textContent = 'Add to bag';
      addBtn.addEventListener('click', function () {
        addBagItem(id);
        addBtn.textContent = 'Added ✓';
        window.setTimeout(function () {
          addBtn.textContent = 'Add to bag';
        }, 1200);
      });

      const spinBtn = document.createElement('button');
      spinBtn.type = 'button';
      spinBtn.className = 'ai-mini-btn';
      spinBtn.textContent = '360°';
      spinBtn.addEventListener('click', function () {
        openBag360(id);
        if (window.innerWidth <= 540) {
          setChatOpen(false);
        }
      });

      const specBtn = document.createElement('button');
      specBtn.type = 'button';
      specBtn.className = 'ai-mini-btn';
      specBtn.textContent = 'Specs';
      specBtn.addEventListener('click', function () {
        openQuickView(id, specBtn);
      });

      actions.appendChild(addBtn);
      actions.appendChild(spinBtn);
      actions.appendChild(specBtn);

      info.appendChild(top);
      info.appendChild(meta);
      info.appendChild(actions);
      card.appendChild(info);

      return card;
    }

    function appendMessageDOM(entry) {
      const msgEl = document.createElement('div');
      msgEl.className = 'ai-msg ai-msg--' + (entry.role === 'user' ? 'user' : 'bot');

      const bubble = document.createElement('div');
      bubble.className = 'ai-bubble';
      bubble.textContent = entry.text;
      msgEl.appendChild(bubble);

      if (entry.role === 'bot' && Array.isArray(entry.products) && entry.products.length) {
        const list = document.createElement('div');
        list.className = 'ai-product-cards';
        entry.products.forEach(function (id) {
          const card = createChatProductCard(id);
          if (card) list.appendChild(card);
        });
        msgEl.appendChild(list);
      }

      if (entry.role === 'bot' && Array.isArray(entry.actions) && entry.actions.length) {
        const actionRow = document.createElement('div');
        actionRow.className = 'ai-action-row';
        entry.actions.forEach(function (act) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ai-mini-btn ai-mini-btn--primary';
          btn.textContent = act.label;
          btn.addEventListener('click', function () {
            if (act.type === 'open-qv' && act.productId) {
              setChatOpen(false);
              const card = document.querySelector('.product-card[data-product-id="' + act.productId + '"]');
              if (card) {
                card.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
              }
              openQuickView(act.productId, card || btn);
            } else if (act.type === 'open-bag') {
              setChatOpen(false);
              if (typeof openBagDrawerFn === 'function') {
                openBagDrawerFn(btn);
              } else {
                switchView('bag');
              }
            } else if (act.type === 'apply-promo') {
              applyPromoFromChat();
              btn.textContent = 'SUYASH15 Applied ✓';
            } else if (act.type === 'whatsapp' && whatsappBtn) {
              whatsappBtn.click();
            }
          });
          actionRow.appendChild(btn);
        });
        msgEl.appendChild(actionRow);
      }

      messagesEl.appendChild(msgEl);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function showTypingIndicator() {
      const wrap = document.createElement('div');
      wrap.className = 'ai-msg ai-msg--bot';
      wrap.id = 'ai-typing-indicator';
      const bubble = document.createElement('div');
      bubble.className = 'ai-bubble ai-typing-bubble';
      for (let i = 0; i < 3; i++) {
        const dot = document.createElement('span');
        dot.className = 'ai-typing-dot';
        bubble.appendChild(dot);
      }
      wrap.appendChild(bubble);
      messagesEl.appendChild(wrap);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      return wrap;
    }

    function seedWelcome() {
      history = [
        {
          role: 'bot',
          text:
            'Hi! I am Suyash AI, your carry concierge.\n' +
            'Tap a starter prompt below or tell me what you pack daily—I will match the ideal silhouette and open its gallery for you.',
          products: [],
          actions: []
        }
      ];
      messagesEl.innerHTML = '';
      appendMessageDOM(history[0]);
      renderChips(DEFAULT_CHIPS);
      saveHistory();
    }

    function getSmartConciergeReply(clean) {
      const q = (clean || '').trim().toLowerCase();

      if (/college|campus|laptop|16"|16 inch|commute|school|study|university|backpack|ridgeline/.test(q) && !/tote/.test(q)) {
        lastProductIds = ['commuter-pack'];
        return {
          text:
            'For college and daily laptop carry, the Ridgeline Commuter Pack 22L is our standout match. ' +
            'Its suspended padded sleeve holds up to a 16" laptop safely inside weather-sealed waxed canvas with room for notebooks and chargers.',
          products: ['commuter-pack'],
          actions: [
            { label: 'Open Recommended Bag →', type: 'open-qv', productId: 'commuter-pack' }
          ],
          chips: ['Weekend travel bag', 'Minimal daily carry', 'Tell me about Metro Tote']
        };
      }

      if (/weekend|travel|trip|duffel|cabin|flight|getaway|overnight|40l|harbor/.test(q)) {
        lastProductIds = ['weekender-duffel'];
        return {
          text:
            'For weekend escapes and cabin carry, go with the Harbor Weekender Duffel 40L. ' +
            'It packs 3–4 days of outfits, includes a dedicated shoe tunnel, and pairs rugged 18oz canvas with cognac leather handles.',
          products: ['weekender-duffel'],
          actions: [
            { label: 'Open Recommended Bag →', type: 'open-qv', productId: 'weekender-duffel' }
          ],
          chips: ['Best for college & laptop', 'Minimal daily carry', 'Open Carry Bag']
        };
      }

      if (/minimal|daily carry|lightweight|sling|crossbody|errand|coffee|camera|hands-free|trail/.test(q)) {
        lastProductIds = ['crossbody-sling'];
        return {
          text:
            'For minimal, hands-free daily carry, the Trail Crossbody Sling 6L keeps everything streamlined. ' +
            'It fits your 11" tablet, phone, compact camera, and essentials with a magnetic quick-release buckle.',
          products: ['crossbody-sling'],
          actions: [
            { label: 'Open Recommended Bag →', type: 'open-qv', productId: 'crossbody-sling' }
          ],
          chips: ['Best for college & laptop', 'Weekend travel bag', 'Tell me about Metro Tote']
        };
      }

      if (/tote|metro|office|shoulder|15"|16l/.test(q)) {
        lastProductIds = ['everyday-tote'];
        return {
          text:
            'The Metro Everyday Zip Tote (16L) brings structured organization to workday carry—complete with a zip top, luggage sleeve, and space for a 15" laptop plus 1L bottle.',
          products: ['everyday-tote'],
          actions: [
            { label: 'Open Recommended Bag →', type: 'open-qv', productId: 'everyday-tote' }
          ],
          chips: ['Best for college & laptop', 'Weekend travel bag', 'Minimal daily carry']
        };
      }

      const reply = generateAiReply(clean);
      if (reply && typeof reply.text === 'string') {
        reply.text = reply.text.replace(/\s*[—·-]?\s*\$\d+(?:\.\d{2})?/g, '');
      }
      if (reply && Array.isArray(reply.products) && reply.products.length > 0) {
        const primaryId = reply.products[0];
        const actions = Array.isArray(reply.actions) ? reply.actions.slice() : [];
        const hasOpenQv = actions.some(function (a) {
          return a && a.type === 'open-qv';
        });
        if (!hasOpenQv && CATALOG[primaryId]) {
          actions.unshift({ label: 'Open Recommended Bag →', type: 'open-qv', productId: primaryId });
        }
        reply.actions = actions;
      }
      return reply;
    }

    function handleUserSubmit(text) {
      const clean = (text || '').trim();
      if (!clean || isResponding) return;

      inputEl.value = '';
      const userEntry = { role: 'user', text: clean };
      history.push(userEntry);
      appendMessageDOM(userEntry);
      saveHistory();

      isResponding = true;
      const typingEl = showTypingIndicator();
      const delay = prefersReducedMotion() ? 60 : 380;

      window.setTimeout(function () {
        if (typingEl && typingEl.parentNode) {
          typingEl.parentNode.removeChild(typingEl);
        }
        const reply = getSmartConciergeReply(clean);
        const botEntry = {
          role: 'bot',
          text: reply.text,
          products: reply.products || [],
          actions: reply.actions || []
        };
        history.push(botEntry);
        appendMessageDOM(botEntry);
        renderChips(reply.chips || DEFAULT_CHIPS);
        saveHistory();
        isResponding = false;
      }, delay);
    }

    function setChatOpen(open) {
      isOpen = open;
      panelEl.classList.toggle('hidden', !open);
      panelEl.setAttribute('aria-hidden', String(!open));
      fabEl.setAttribute('aria-expanded', String(open));
      if (open) {
        messagesEl.scrollTop = messagesEl.scrollHeight;
        window.setTimeout(function () {
          inputEl.focus();
        }, 40);
      }
    }

    window.__suyashAskAiAbout = function (promptText) {
      setChatOpen(true);
      if (promptText) {
        handleUserSubmit(promptText);
      }
    };

    fabEl.addEventListener('click', function () {
      setChatOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setChatOpen(false);
        fabEl.focus();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        lastProductIds = ['commuter-pack'];
        seedWelcome();
      });
    }

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      handleUserSubmit(inputEl.value);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen && (!qvModal || qvModal.classList.contains('hidden'))) {
        setChatOpen(false);
        fabEl.focus();
      }
    });

    // Restore conversation from sessionStorage or seed initial greeting
    let restored = false;
    try {
      const raw = sessionStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.history) && parsed.history.length) {
          history = parsed.history;
          if (Array.isArray(parsed.lastProductIds) && parsed.lastProductIds.length) {
            lastProductIds = parsed.lastProductIds;
          }
          messagesEl.innerHTML = '';
          history.forEach(appendMessageDOM);
          renderChips(DEFAULT_CHIPS);
          restored = true;
        }
      }
    } catch (_) {}

    if (!restored) {
      seedWelcome();
    }
  }

  function initVideoExperience() {
    const reduceMotion = prefersReducedMotion();

    function markVideoReady(videoEl) {
      if (!videoEl) return;
      function show() {
        videoEl.classList.add('is-ready');
      }
      if (videoEl.readyState >= 2) {
        show();
      } else {
        videoEl.addEventListener('canplay', show, { once: true });
        videoEl.addEventListener('loadeddata', show, { once: true });
      }
      videoEl.addEventListener('error', function () {
        videoEl.classList.remove('is-ready');
      });
    }

    // 1. Ambient Hero Background Video & Full-Screen Film Modal
    const heroVideo = document.getElementById('hero-bg-video');
    const heroWrap = document.querySelector('.hero-backdrop-media');
    markVideoReady(heroVideo);

    if (heroVideo && reduceMotion) {
      heroVideo.pause();
    }

    const filmModal = document.getElementById('film-modal');
    const filmVideo = document.getElementById('film-modal-video');
    const filmFallback = document.getElementById('film-fallback-poster');
    const filmCloseBtn = document.getElementById('film-close-btn');
    const filmPlayBtn = document.getElementById('film-play-btn');
    const filmMuteBtn = document.getElementById('film-mute-btn');
    const filmProgressTrack = document.getElementById('film-progress-track');
    const filmProgressFill = document.getElementById('film-progress-fill');
    const filmTimeLabel = document.getElementById('film-time-label');
    let filmLastTrigger = null;

    function formatFilmTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return '0:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return m + ':' + (s < 10 ? '0' + s : String(s));
    }

    function syncFilmButtons() {
      if (!filmVideo) return;
      if (filmPlayBtn) {
        const icon = filmPlayBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = filmVideo.paused ? 'play_arrow' : 'pause';
      }
      if (filmMuteBtn) {
        const icon = filmMuteBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = filmVideo.muted ? 'volume_off' : 'volume_up';
      }
    }

    function openFilmModal(trigger) {
      if (!filmModal || !filmVideo) return;
      filmLastTrigger = trigger || null;
      filmModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';

      if (filmFallback) filmFallback.classList.add('hidden');
      filmVideo.classList.remove('hidden');
      filmVideo.currentTime = 0;
      filmVideo.muted = false;

      const playPromise = filmVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(function () {
          filmVideo.muted = true;
          filmVideo.play().catch(function () {});
          syncFilmButtons();
        });
      }
      syncFilmButtons();
      if (filmCloseBtn) filmCloseBtn.focus();
    }

    function closeFilmModal() {
      if (!filmModal || filmModal.classList.contains('hidden')) return;
      if (filmVideo) filmVideo.pause();
      filmModal.classList.add('hidden');
      document.body.style.overflow = '';
      if (filmLastTrigger && typeof filmLastTrigger.focus === 'function') {
        filmLastTrigger.focus();
      }
      filmLastTrigger = null;
    }

    document.querySelectorAll('[data-watch-film]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openFilmModal(btn);
      });
    });

    if (filmCloseBtn) {
      filmCloseBtn.addEventListener('click', closeFilmModal);
    }

    if (filmModal) {
      filmModal.addEventListener('click', function (e) {
        if (e.target === filmModal) closeFilmModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && filmModal && !filmModal.classList.contains('hidden')) {
        closeFilmModal();
      }
    });

    if (filmVideo) {
      filmVideo.addEventListener('error', function () {
        filmVideo.classList.add('hidden');
        if (filmFallback) filmFallback.classList.remove('hidden');
      });

      filmVideo.addEventListener('timeupdate', function () {
        if (!filmVideo.duration) return;
        const pct = Math.min(100, (filmVideo.currentTime / filmVideo.duration) * 100);
        if (filmProgressFill) filmProgressFill.style.width = pct.toFixed(1) + '%';
        if (filmProgressTrack) filmProgressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
        if (filmTimeLabel) filmTimeLabel.textContent = formatFilmTime(filmVideo.currentTime);
      });

      filmVideo.addEventListener('play', syncFilmButtons);
      filmVideo.addEventListener('pause', syncFilmButtons);
      filmVideo.addEventListener('click', function () {
        if (filmVideo.paused) {
          filmVideo.play().catch(function () {});
        } else {
          filmVideo.pause();
        }
      });
    }

    if (filmPlayBtn && filmVideo) {
      filmPlayBtn.addEventListener('click', function () {
        if (filmVideo.paused) {
          filmVideo.play().catch(function () {});
        } else {
          filmVideo.pause();
        }
      });
    }

    if (filmMuteBtn && filmVideo) {
      filmMuteBtn.addEventListener('click', function () {
        filmVideo.muted = !filmVideo.muted;
        syncFilmButtons();
      });
    }

    if (filmProgressTrack && filmVideo) {
      filmProgressTrack.addEventListener('click', function (e) {
        if (!filmVideo.duration) return;
        const rect = filmProgressTrack.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        filmVideo.currentTime = ratio * filmVideo.duration;
      });
    }

    // 2. Interactive Video Hotspots in Editorial Feature Banner
    const editorialVideo = document.getElementById('editorial-craft-video');
    const editorialWrap = document.querySelector('.editorial-arch-media');
    const hotspotPins = document.querySelectorAll('.hotspot-pin');
    const hotspotCard = document.getElementById('editorial-hotspot-card');
    const hotspotTitle = document.getElementById('hotspot-card-title');
    const hotspotBody = document.getElementById('hotspot-card-body');
    const hotspotTag = document.getElementById('hotspot-card-tag');
    const hotspotClose = document.getElementById('hotspot-card-close');
    let activePin = null;

    markVideoReady(editorialVideo);
    if (editorialVideo && reduceMotion) {
      editorialVideo.pause();
    }

    function closeHotspot() {
      if (!hotspotCard) return;
      hotspotCard.classList.add('hidden');
      hotspotPins.forEach(function (pin) {
        pin.classList.remove('is-active');
        pin.setAttribute('aria-expanded', 'false');
      });
      activePin = null;
      if (editorialVideo && !reduceMotion) {
        editorialVideo.play().catch(function () {});
      }
    }

    hotspotPins.forEach(function (pin) {
      pin.addEventListener('click', function (e) {
        e.stopPropagation();
        if (activePin === pin) {
          closeHotspot();
          return;
        }
        activePin = pin;
        hotspotPins.forEach(function (other) {
          const isMatch = other === pin;
          other.classList.toggle('is-active', isMatch);
          other.setAttribute('aria-expanded', String(isMatch));
        });

        if (editorialVideo) {
          editorialVideo.pause();
        }
        if (hotspotTitle) hotspotTitle.textContent = pin.getAttribute('data-hotspot-title') || '';
        if (hotspotBody) hotspotBody.textContent = pin.getAttribute('data-hotspot-body') || '';
        if (hotspotTag) hotspotTag.textContent = pin.getAttribute('data-hotspot-tag') || 'Detail';

        if (hotspotCard) {
          const pinLeft = parseFloat(pin.style.left) || 50;
          const pinTop = parseFloat(pin.style.top) || 50;
          const clampedLeft = Math.min(72, Math.max(28, pinLeft));
          const preferBelow = pinTop < 36;
          hotspotCard.style.left = clampedLeft + '%';
          hotspotCard.style.top = pinTop + '%';
          hotspotCard.style.transform = preferBelow
            ? 'translate(-50%, 26px)'
            : 'translate(-50%, calc(-100% - 26px))';
          hotspotCard.classList.remove('hidden');
        }
      });
    });

    if (hotspotClose) {
      hotspotClose.addEventListener('click', function (e) {
        e.stopPropagation();
        closeHotspot();
      });
    }

    document.addEventListener('click', function (e) {
      if (!activePin || !hotspotCard) return;
      if (!hotspotCard.contains(e.target) && !e.target.closest('.hotspot-pin')) {
        closeHotspot();
      }
    });

    // 3. Interactive Lookbook ("Shop the Look & Size Fit")
    const lookbookVideo = document.getElementById('lookbook-motion-video');
    const lookbookFrame = document.querySelector('.lookbook-arch-frame');
    const lookbookFallbackImg = document.getElementById('lookbook-fallback-img');
    const lookbookFitToggle = document.getElementById('lookbook-fit-toggle');
    const lookbookScaleOverlay = document.getElementById('lookbook-scale-overlay');
    const lookbookScaleSize = document.getElementById('lookbook-scale-size');
    const lookbookScaleFit = document.getElementById('lookbook-scale-fit');
    const lookbookScaleStrap = document.getElementById('lookbook-scale-strap');
    const lookbookPillImg = document.getElementById('lookbook-pill-img');
    const lookbookPillName = document.getElementById('lookbook-pill-name');
    const lookbookRecImg = document.getElementById('lookbook-rec-img');
    const lookbookRecBadge = document.getElementById('lookbook-rec-badge');
    const lookbookRecTitle = document.getElementById('lookbook-rec-title');
    const lookbookRecSpecs = document.getElementById('lookbook-rec-specs');
    const lookbookRecAddBtn = document.getElementById('lookbook-rec-add');
    const lookbookMoodCards = document.querySelectorAll('[data-lookbook-scene]');
    const lookbookQvTriggers = document.querySelectorAll('[data-lookbook-open-qv]');

    const LOOKBOOK_SCENES = {
      commute: {
        productId: 'commuter-pack',
        badge: 'Daily Commute',
        specs: '22 Liters · Fits 16" Laptop + Daily Essentials',
        video: 'images/backpack-video.mp4',
        scale: [
          'Bag Size: 47 × 30 × 16 cm',
          'Fits: 16" Laptop + Charger + Jacket',
          'Strap: Contoured Padded Harness'
        ]
      },
      stroll: {
        productId: 'everyday-tote',
        badge: 'City Stroll',
        specs: '16 Liters · Fits 15" Laptop + 1L Bottle',
        video: 'images/hero-film.mp4',
        scale: [
          'Bag Size: 36 × 28 × 12 cm',
          'Fits: 15" Laptop + 1L Bottle',
          'Strap Drop: 26 cm Shoulder Fit'
        ]
      },
      weekend: {
        productId: 'weekender-duffel',
        badge: 'Weekend Escape',
        specs: '40 Liters · Overhead Cabin Compliant + Shoe Tunnel',
        video: 'images/duffel-video.mp4',
        scale: [
          'Bag Size: 54 × 33 × 24 cm',
          'Fits: 3–4 Day Wardrobe + Pair of Shoes',
          'Carry: Rolled Handles + Padded Sling'
        ]
      }
    };

    let activeLookScene = 'stroll';
    let currentVideoSrc = lookbookVideo ? (lookbookVideo.getAttribute('src') || 'images/hero-film.mp4') : 'images/hero-film.mp4';
    if (lookbookVideo) {
      const initSource = lookbookVideo.querySelector('source');
      if (initSource && initSource.getAttribute('src')) {
        currentVideoSrc = initSource.getAttribute('src');
      }
    }

    markVideoReady(lookbookVideo);
    if (lookbookVideo && reduceMotion) {
      lookbookVideo.pause();
    }

    function selectLookbookScene(sceneKey, triggerBtn) {
      const cfg = LOOKBOOK_SCENES[sceneKey];
      const item = cfg && CATALOG[cfg.productId];
      if (!cfg || !item) return;

      activeLookScene = sceneKey;

      lookbookMoodCards.forEach(function (card) {
        const isCurrent = card.getAttribute('data-lookbook-scene') === sceneKey;
        card.classList.toggle('is-active', isCurrent);
        card.setAttribute('aria-selected', String(isCurrent));
      });

      if (lookbookFallbackImg) {
        lookbookFallbackImg.src = item.img;
        lookbookFallbackImg.alt = item.name;
      }
      if (lookbookPillImg) {
        lookbookPillImg.src = item.img;
      }
      if (lookbookPillName) {
        lookbookPillName.textContent = item.name;
      }
      if (lookbookRecImg) {
        lookbookRecImg.src = item.img;
        lookbookRecImg.alt = item.name;
      }
      if (lookbookRecBadge) lookbookRecBadge.textContent = cfg.badge + ' · Featured';
      if (lookbookRecTitle) lookbookRecTitle.textContent = item.name;
      if (lookbookRecSpecs) lookbookRecSpecs.textContent = cfg.specs;
      if (lookbookRecAddBtn) lookbookRecAddBtn.setAttribute('data-add-id', cfg.productId);

      if (lookbookScaleSize) lookbookScaleSize.textContent = cfg.scale[0];
      if (lookbookScaleFit) lookbookScaleFit.textContent = cfg.scale[1];
      if (lookbookScaleStrap) lookbookScaleStrap.textContent = cfg.scale[2];

      const explicitClip = triggerBtn ? (triggerBtn.getAttribute('data-scene-video') || '').trim() : '';
      const desiredVideo = explicitClip || cfg.video || 'images/hero-film.mp4';
      if (lookbookVideo && desiredVideo && currentVideoSrc !== desiredVideo) {
        currentVideoSrc = desiredVideo;
        lookbookVideo.classList.remove('is-ready');
        lookbookVideo.poster = item.img;
        const srcTag = lookbookVideo.querySelector('source');
        if (srcTag) {
          srcTag.setAttribute('src', desiredVideo);
        } else {
          lookbookVideo.src = desiredVideo;
        }
        lookbookVideo.load();
        markVideoReady(lookbookVideo);
        if (!reduceMotion) {
          lookbookVideo.play().catch(function () {});
        }
      }
    }

    lookbookMoodCards.forEach(function (card) {
      card.addEventListener('click', function () {
        selectLookbookScene(card.getAttribute('data-lookbook-scene'), card);
      });
    });

    lookbookQvTriggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cfg = LOOKBOOK_SCENES[activeLookScene];
        if (cfg && CATALOG[cfg.productId]) {
          openQuickView(cfg.productId, btn);
        }
      });
    });

    if (lookbookFitToggle && lookbookScaleOverlay) {
      lookbookFitToggle.addEventListener('click', function () {
        const nextPressed = lookbookFitToggle.getAttribute('aria-pressed') !== 'true';
        lookbookFitToggle.setAttribute('aria-pressed', String(nextPressed));
        lookbookFitToggle.classList.toggle('is-active', nextPressed);
        lookbookScaleOverlay.classList.toggle('is-visible', nextPressed);
        lookbookScaleOverlay.setAttribute('aria-hidden', String(!nextPressed));
      });
    }

    // 4. Scroll-Driven Parallax & Viewport Auto-Pause
    const parallaxTargets = [];
    if (heroWrap) {
      parallaxTargets.push({ el: heroWrap, video: heroVideo, strength: 12, visible: true });
    }
    if (editorialWrap) {
      parallaxTargets.push({ el: editorialWrap, video: editorialVideo, strength: 14, visible: false });
    }
    if (lookbookFrame) {
      parallaxTargets.push({ el: lookbookFrame, video: lookbookVideo, strength: 0, visible: false });
    }

    if ('IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            const match = parallaxTargets.find(function (t) {
              return t.el === entry.target;
            });
            if (!match) return;
            match.visible = entry.isIntersecting;
            if (match.video && !reduceMotion) {
              if (entry.isIntersecting && !(match.video === editorialVideo && activePin)) {
                match.video.play().catch(function () {});
              } else if (!entry.isIntersecting) {
                match.video.pause();
              }
            }
          });
        },
        { threshold: 0.05 }
      );
      parallaxTargets.forEach(function (t) {
        videoObserver.observe(t.el);
      });
    }

    if (!reduceMotion && parallaxTargets.length) {
      let ticking = false;
      function updateVideoParallax() {
        ticking = false;
        const vh = window.innerHeight || 1;
        parallaxTargets.forEach(function (item) {
          if (!item.visible) return;
          const rect = item.el.getBoundingClientRect();
          const centerNorm = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const yOffset = Math.max(-item.strength, Math.min(item.strength, centerNorm * -item.strength));
          const scale = 1.01 + Math.min(0.03, Math.abs(centerNorm) * 0.03);
          item.el.style.setProperty('--video-parallax-y', yOffset.toFixed(1) + 'px');
          item.el.style.setProperty('--video-parallax-scale', scale.toFixed(3));
        });
      }

      window.addEventListener(
        'scroll',
        function () {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateVideoParallax);
          }
        },
        { passive: true }
      );
      requestAnimationFrame(updateVideoParallax);
    }
  }

  function initCapacitySimulator() {
    const simSection = document.getElementById('capacity-simulator');
    const chipsGrid = document.getElementById('cap-items-grid');
    const summaryEl = document.getElementById('cap-selected-summary');
    const metersList = document.getElementById('cap-meters-list');
    const bestImg = document.getElementById('cap-best-img');
    const bestTitle = document.getElementById('cap-best-title');
    const bestStatus = document.getElementById('cap-best-status');
    const bestDesc = document.getElementById('cap-best-desc');
    const bestViewBtn = document.getElementById('cap-best-view-btn');

    if (!simSection || !chipsGrid || !metersList) return;

    const PACK_ITEMS = {
      'laptop-16': { label: '16" Laptop', liters: 3.5, minBagLiters: 18, note: '16" sleeve fit' },
      'tablet-13': { label: '13" Tablet', liters: 1.8, minBagLiters: 12, note: '13" tablet clearance' },
      'bottle-1l': { label: '1L Water Bottle', liters: 1.6, minBagLiters: 12, note: 'upright bottle depth' },
      'tech-pouch': { label: 'Charger & Tech Pouch', liters: 1.5, minBagLiters: 4, note: 'cables & brick' },
      'notebook': { label: 'Hardcover Notebook', liters: 1.4, minBagLiters: 10, note: 'A5/B5 hardcover' },
      'headphones': { label: 'Over-Ear Headphones', liters: 2.2, minBagLiters: 6, note: 'protective case' },
      'clothes-2d': { label: 'Weekend Clothes (2 Days)', liters: 16.5, minBagLiters: 30, note: 'overnight packing' },
      'umbrella': { label: 'Compact Umbrella', liters: 1.2, minBagLiters: 6, note: 'weather pocket' }
    };

    const BAGS = [
      { id: 'crossbody-sling', volumeL: 6, label: 'Trail Crossbody Sling 6L' },
      { id: 'everyday-tote', volumeL: 16, label: 'Metro Everyday Zip Tote (16L)' },
      { id: 'commuter-pack', volumeL: 22, label: 'Ridgeline Commuter Pack 22L' },
      { id: 'weekender-duffel', volumeL: 40, label: 'Harbor Weekender Duffel 40L' }
    ];

    const selectedSet = new Set(['laptop-16', 'tech-pouch', 'notebook']);
    let currentBestId = 'commuter-pack';

    function evaluateBag(bagDef, chosenIds, totalLiters) {
      if (totalLiters === 0) {
        return {
          pct: 0,
          barPct: 0,
          statusText: 'Empty — Select items above',
          stateClass: 'is-roomy',
          fitsCleanly: true
        };
      }

      const blockingItem = chosenIds.find(function (key) {
        return PACK_ITEMS[key] && PACK_ITEMS[key].minBagLiters > bagDef.volumeL;
      });
      const rawPct = Math.round((totalLiters / bagDef.volumeL) * 100);
      const barPct = Math.min(100, blockingItem ? Math.max(rawPct, 96) : rawPct);

      if (blockingItem) {
        const blocker = PACK_ITEMS[blockingItem];
        const statusMsg =
          blockingItem === 'clothes-2d'
            ? 'Overpacked — Switch to Duffel'
            : 'Too small for ' + blocker.label;
        return {
          pct: Math.max(rawPct, 100),
          barPct: 100,
          statusText: statusMsg,
          stateClass: 'is-overpacked',
          fitsCleanly: false
        };
      }

      if (rawPct > 100) {
        return {
          pct: rawPct,
          barPct: 100,
          statusText: 'Overpacked — Switch Up',
          stateClass: 'is-overpacked',
          fitsCleanly: false
        };
      }

      if (rawPct >= 82) {
        return {
          pct: rawPct,
          barPct: barPct,
          statusText: 'Snug Near-Full Fit',
          stateClass: 'is-tight',
          fitsCleanly: true
        };
      }

      if (rawPct >= 25) {
        return {
          pct: rawPct,
          barPct: barPct,
          statusText: 'Comfortable Everyday Fit',
          stateClass: 'is-comfortable',
          fitsCleanly: true
        };
      }

      return {
        pct: rawPct,
        barPct: barPct,
        statusText: 'Roomy Light Carry',
        stateClass: 'is-roomy',
        fitsCleanly: true
      };
    }

    function updateSimulator() {
      const chosenIds = Array.from(selectedSet);
      let totalLiters = 0;
      chosenIds.forEach(function (id) {
        if (PACK_ITEMS[id]) totalLiters += PACK_ITEMS[id].liters;
      });

      if (summaryEl) {
        summaryEl.textContent =
          chosenIds.length + (chosenIds.length === 1 ? ' item' : ' items') + ' · ' + totalLiters.toFixed(1) + ' L packed';
      }

      const evaluations = BAGS.map(function (bagDef) {
        return {
          bagDef: bagDef,
          evalResult: evaluateBag(bagDef, chosenIds, totalLiters)
        };
      });

      let bestMatch = evaluations.find(function (entry) {
        return entry.evalResult.fitsCleanly && entry.evalResult.pct <= 88;
      });
      if (!bestMatch) {
        bestMatch = evaluations.find(function (entry) {
          return entry.evalResult.fitsCleanly;
        });
      }
      if (!bestMatch) {
        bestMatch = evaluations[evaluations.length - 1];
      }

      currentBestId = bestMatch.bagDef.id;
      const bestProduct = CATALOG[currentBestId];

      metersList.innerHTML = '';
      evaluations.forEach(function (entry) {
        const isBest = entry.bagDef.id === currentBestId;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'cap-meter-card ' + entry.evalResult.stateClass + (isBest ? ' is-best' : '');
        card.setAttribute('aria-label', 'Inspect ' + entry.bagDef.label + ' — ' + entry.evalResult.statusText);

        const head = document.createElement('div');
        head.className = 'cap-meter-head';

        const titleWrap = document.createElement('span');
        titleWrap.className = 'cap-meter-title';
        titleWrap.textContent = entry.bagDef.label + (isBest ? ' ★ Best Match' : '');

        const pctEl = document.createElement('span');
        pctEl.className = 'cap-meter-pct tabular-nums';
        pctEl.textContent = entry.evalResult.pct + '% Full';

        head.appendChild(titleWrap);
        head.appendChild(pctEl);

        const track = document.createElement('div');
        track.className = 'cap-meter-track';
        const fill = document.createElement('div');
        fill.className = 'cap-meter-fill';
        fill.style.width = entry.evalResult.barPct + '%';
        track.appendChild(fill);

        const meta = document.createElement('div');
        meta.className = 'cap-meter-meta';

        const badge = document.createElement('span');
        badge.className = 'cap-meter-badge';
        badge.textContent = entry.evalResult.statusText;

        const capLabel = document.createElement('span');
        capLabel.textContent = entry.bagDef.volumeL + 'L volume';

        meta.appendChild(badge);
        meta.appendChild(capLabel);

        card.appendChild(head);
        card.appendChild(track);
        card.appendChild(meta);

        card.addEventListener('click', function () {
          openQuickView(entry.bagDef.id, card);
        });

        metersList.appendChild(card);
      });

      if (bestProduct) {
        if (bestImg) {
          bestImg.src = bestProduct.img;
          bestImg.alt = bestProduct.name;
        }
        if (bestTitle) {
          bestTitle.textContent = bestProduct.name;
        }
        if (bestStatus) {
          bestStatus.textContent = bestMatch.evalResult.statusText + ' · ' + bestMatch.evalResult.pct + '% Full';
        }
        if (bestDesc) {
          bestDesc.textContent = chosenIds.length
            ? bestProduct.description
            : 'Select your everyday carry items on the left to compare real-world capacity across all silhouettes.';
        }
      }
    }

    chipsGrid.querySelectorAll('.cap-chip[data-pack-id]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const packId = chip.getAttribute('data-pack-id');
        if (!packId || !PACK_ITEMS[packId]) return;
        if (selectedSet.has(packId)) {
          selectedSet.delete(packId);
          chip.classList.remove('is-selected');
          chip.setAttribute('aria-pressed', 'false');
        } else {
          selectedSet.add(packId);
          chip.classList.add('is-selected');
          chip.setAttribute('aria-pressed', 'true');
        }
        updateSimulator();
      });
    });

    if (bestViewBtn) {
      bestViewBtn.addEventListener('click', function () {
        if (currentBestId) {
          openQuickView(currentBestId, bestViewBtn);
        }
      });
    }

    updateSimulator();
  }

  function initBagDrawer() {
    const backdrop = document.getElementById('bag-drawer-backdrop');
    const drawer = document.getElementById('bag-drawer');
    const closeBtn = document.getElementById('bag-drawer-close');
    const countBadge = document.getElementById('drawer-bag-count');
    const listEl = document.getElementById('drawer-bag-list');
    const wishlistSection = document.getElementById('drawer-wishlist-section');
    const wishlistList = document.getElementById('drawer-wishlist-list');
    const waFeedback = document.getElementById('drawer-wa-feedback');
    const waBtn = document.getElementById('drawer-whatsapp-btn');

    if (!backdrop || !drawer || !listEl) return;

    let lastTrigger = null;

    function openDrawer(triggerEl) {
      lastTrigger = triggerEl || document.activeElement;
      renderDrawer();
      backdrop.classList.remove('hidden');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () {
        backdrop.classList.add('is-open');
      });
      if (closeBtn) {
        window.setTimeout(function () {
          closeBtn.focus();
        }, 60);
      }
    }

    function closeDrawer() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      if (!qvModal || qvModal.classList.contains('hidden')) {
        document.body.style.overflow = '';
      }
      window.setTimeout(function () {
        if (!backdrop.classList.contains('is-open')) {
          backdrop.classList.add('hidden');
        }
      }, 280);
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
      lastTrigger = null;
    }

    function renderDrawer() {
      const bagIds = Object.keys(bag).filter(function (id) {
        return CATALOG[id] && bag[id] > 0;
      });
      let totalQty = 0;
      bagIds.forEach(function (id) {
        totalQty += bag[id];
      });

      if (countBadge) {
        countBadge.textContent = totalQty + (totalQty === 1 ? ' item' : ' items');
      }

      listEl.innerHTML = '';
      if (!bagIds.length) {
        const empty = document.createElement('div');
        empty.className = 'drawer-empty-state';
        empty.innerHTML =
          '<span class="material-symbols-outlined icon-xl" aria-hidden="true">shopping_bag</span>' +
          '<p class="t-body-sm">Your carry bag is currently empty. Add any silhouette from the collection or your saved wishlist.</p>';
        listEl.appendChild(empty);
      } else {
        bagIds.forEach(function (id) {
          const item = CATALOG[id];
          const qty = bag[id];
          const color = selectedColors[id] || item.defaultColor;

          const row = document.createElement('article');
          row.className = 'drawer-item-row';

          const thumb = document.createElement('div');
          thumb.className = 'drawer-item-thumb';
          const img = document.createElement('img');
          img.src = item.img;
          img.alt = item.name;
          thumb.appendChild(img);

          const info = document.createElement('div');
          info.className = 'drawer-item-info';

          const top = document.createElement('div');
          top.className = 'drawer-item-top';
          const nameEl = document.createElement('div');
          nameEl.className = 'drawer-item-name';
          nameEl.textContent = item.name;
          top.appendChild(nameEl);

          const metaEl = document.createElement('div');
          metaEl.className = 'drawer-item-meta';
          metaEl.textContent = color + ' · ' + item.capacity;

          const actions = document.createElement('div');
          actions.className = 'drawer-item-actions';

          const qtyCtrl = document.createElement('div');
          qtyCtrl.className = 'drawer-qty-controls';

          const decBtn = document.createElement('button');
          decBtn.type = 'button';
          decBtn.className = 'drawer-qty-btn';
          decBtn.setAttribute('aria-label', 'Decrease quantity of ' + item.name);
          decBtn.textContent = '−';
          decBtn.addEventListener('click', function () {
            if (bag[id] <= 1) {
              delete bag[id];
            } else {
              bag[id] -= 1;
            }
            saveState();
            renderBag();
          });

          const qtyVal = document.createElement('span');
          qtyVal.className = 'drawer-qty-val';
          qtyVal.textContent = String(qty);

          const incBtn = document.createElement('button');
          incBtn.type = 'button';
          incBtn.className = 'drawer-qty-btn';
          incBtn.setAttribute('aria-label', 'Increase quantity of ' + item.name);
          incBtn.textContent = '+';
          incBtn.addEventListener('click', function () {
            bag[id] = Math.min(10, (bag[id] || 0) + 1);
            saveState();
            renderBag();
            triggerBagBump();
          });

          qtyCtrl.appendChild(decBtn);
          qtyCtrl.appendChild(qtyVal);
          qtyCtrl.appendChild(incBtn);

          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'drawer-remove-btn';
          removeBtn.textContent = 'Remove';
          removeBtn.addEventListener('click', function () {
            delete bag[id];
            saveState();
            renderBag();
          });

          actions.appendChild(qtyCtrl);
          actions.appendChild(removeBtn);

          info.appendChild(top);
          info.appendChild(metaEl);
          info.appendChild(actions);

          row.appendChild(thumb);
          row.appendChild(info);
          listEl.appendChild(row);
        });
      }

      if (wishlistSection && wishlistList) {
        const savedIds = Object.keys(wishlist).filter(function (id) {
          return Boolean(wishlist[id]) && Boolean(CATALOG[id]);
        });
        wishlistList.innerHTML = '';
        wishlistSection.classList.toggle('hidden', savedIds.length === 0);

        savedIds.forEach(function (id) {
          const item = CATALOG[id];
          const color = selectedColors[id] || item.defaultColor;

          const card = document.createElement('div');
          card.className = 'drawer-wishlist-item';

          const wImg = document.createElement('img');
          wImg.src = item.img;
          wImg.alt = item.name;

          const copy = document.createElement('div');
          copy.className = 'drawer-wishlist-copy';
          const title = document.createElement('strong');
          title.textContent = item.name;
          const sub = document.createElement('span');
          sub.className = 't-body-sm text-muted';
          sub.textContent = color + ' · ' + item.capacity;
          copy.appendChild(title);
          copy.appendChild(sub);

          const addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'btn btn-tonal btn-sm';
          addBtn.textContent = 'Add';
          addBtn.addEventListener('click', function () {
            bag[id] = Math.min(10, (bag[id] || 0) + 1);
            saveState();
            renderBag();
            triggerBagBump();
          });

          card.appendChild(wImg);
          card.appendChild(copy);
          card.appendChild(addBtn);
          wishlistList.appendChild(card);
        });
      }
    }

    onRenderBagDrawer = renderDrawer;
    openBagDrawerFn = openDrawer;

    document.querySelectorAll('[data-open-bag-drawer]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openDrawer(btn);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    if (waBtn) {
      waBtn.addEventListener('click', function () {
        const bagIds = Object.keys(bag).filter(function (id) {
          return CATALOG[id] && bag[id] > 0;
        });

        if (!bagIds.length) {
          if (waFeedback) {
            waFeedback.textContent = 'Add at least one bag before sending an inquiry.';
            waFeedback.classList.remove('hidden');
          }
          return;
        }

        const lines = bagIds.map(function (id) {
          const item = CATALOG[id];
          const color = selectedColors[id] || item.defaultColor;
          return '• ' + bag[id] + '× ' + item.name + ' (' + color + ') — SKU: ' + item.sku;
        });

        const message =
          'Hello Suyash Bags! I would like to inquire about ordering:\n\n' +
          lines.join('\n') +
          '\n\nPlease share availability and dispatch details.';

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(message).catch(function () {});
        }

        if (waFeedback) {
          waFeedback.textContent = 'Order inquiry summary prepared — opening WhatsApp…';
          waFeedback.classList.remove('hidden');
        }

        const waUrl = 'https://wa.me/?text=' + encodeURIComponent(message);
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    renderDrawer();
  }

  // Initialize state on load
  document.body.classList.add('is-shop-view');
  initThemeToggle();
  initTextPressure();
  initTextCursor();
  initTrueFocus();
  initScrollExpand();
  initModelViewer();
  initVideoExperience();
  initPixelCards();
  initCapacitySimulator();
  initBagDrawer();
  initAiChatbot();
  if (promoApplied && promoInput && promoFeedback) {
    promoInput.value = 'SUYASH15';
    promoFeedback.textContent = 'SUYASH15 applied — 15% off your bag.';
    promoFeedback.classList.remove('hidden');
    promoFeedback.classList.add('text-success');
  }
  Object.keys(CATALOG).forEach(function (id) {
    syncColorUI(id);
    syncWishlistUI(id);
  });
  syncShippingCards();
  applyFilter(activeFilter, false);
  renderBag();
  initScrollReveal();
  initCardTilt();
  initScrollHeader();
})();
