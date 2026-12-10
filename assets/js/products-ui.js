/**
 * ============================================================================
 * SUPER TILES — PRODUCTS & PRODUCT DETAILS UI CONTROLLER
 * ============================================================================
 */
(function () {
  const data = window.PRODUCTS_DATA;
  if (!data) return;

  // --------------------------------------------------------------------------
  // 1. PRODUCTS CATALOG PAGE (products.html)
  // --------------------------------------------------------------------------
  const gridEl = document.getElementById('productsGrid');
  const filterWrap = document.getElementById('categoryFilters');
  const heroTitleEl = document.getElementById('catalogHeroTitle');
  const heroCrumbEl = document.getElementById('catalogCrumb');
  const heroTaglineEl = document.getElementById('catalogTagline');
  const countEl = document.getElementById('productCount');

  if (gridEl && filterWrap) {
    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get('category') || 'all';
    if (!data.categories.some((c) => c.id === activeCat)) activeCat = 'all';

    function renderFilters() {
      filterWrap.innerHTML = data.categories.map((cat) => {
        const isActive = cat.id === activeCat;
        const cls = isActive
          ? 'bg-[#00A8E8] text-white border-[#00A8E8] font-semibold shadow-sm'
          : 'bg-[#f8fafc] text-[#0c1a14]/75 border-neutral-200 hover:border-[#00A8E8] hover:text-[#00A8E8]';
        return `<button type="button" data-cat="${cat.id}"
          class="cat-pill px-4 py-2 rounded-full border font-mono text-xs uppercase tracking-wider transition-all ${cls}">
          ${cat.name}
        </button>`;
      }).join('');

      filterWrap.querySelectorAll('.cat-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (activeCat === btn.dataset.cat) return;
          activeCat = btn.dataset.cat;
          const url = new URL(window.location.href);
          if (activeCat === 'all') url.searchParams.delete('category');
          else url.searchParams.set('category', activeCat);
          window.history.replaceState({}, '', url.toString());
          renderFilters();
          if (window.gsap) {
            gsap.to(gridEl, {
              opacity: 0, y: 10, duration: 0.18, ease: 'power2.in',
              onComplete: () => {
                renderProducts();
                gsap.fromTo(gridEl, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' });
              }
            });
          } else {
            renderProducts();
          }
        });
      });
    }

    function renderProducts() {
      const catObj = data.categories.find((c) => c.id === activeCat) || data.categories[0];
      if (heroTitleEl) heroTitleEl.innerHTML = activeCat === 'all' ? 'All <span class="text-[#00A8E8]">Products</span>' : `${catObj.name}`;
      if (heroCrumbEl) heroCrumbEl.textContent = activeCat === 'all' ? 'All Categories' : catObj.name;
      if (heroTaglineEl) heroTaglineEl.textContent = catObj.tagline;

      const list = activeCat === 'all'
        ? data.products
        : data.products.filter((p) => p.categoryId === activeCat);

      if (countEl) countEl.textContent = `${list.length} Product${list.length === 1 ? '' : 's'}`;

      if (!list.length) {
        gridEl.innerHTML = `<div class="col-span-full py-16 text-center text-black/55 font-mono text-sm">No products found in this category yet.</div>`;
        return;
      }

      gridEl.innerHTML = list.map((p) => `
        <div class="prod-card group rounded-2xl bg-white border border-neutral-200 hover:border-[#00A8E8] p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl">
          <div>
            <div class="h-48 rounded-xl bg-[#f8fafc] overflow-hidden mb-5">
              <img src="${p.image}" alt="${p.name}" loading="lazy"
                   class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <span class="font-mono text-[10px] uppercase tracking-widest text-[#00A8E8] font-semibold">${p.categoryName}</span>
            <h3 class="font-display text-lg font-semibold text-[#0c1a14] mt-1">${p.name}</h3>
            <p class="text-xs text-black/60 mt-1.5 leading-relaxed line-clamp-2">${p.shortDesc}</p>
          </div>
          <div class="mt-5 flex gap-2">
            <a href="product-detail.html?id=${encodeURIComponent(p.id)}"
               class="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-neutral-200 hover:border-[#00A8E8] hover:bg-[#00A8E8] text-xs font-medium text-[#0c1a14] hover:text-white transition-all">
              <span>Details</span><span>→</span>
            </a>
            <button type="button" data-enq-id="${p.id}"
               class="card-enq-btn flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-lg bg-[#00A8E8] hover:bg-[#1eb8f5] text-xs font-mono font-semibold uppercase tracking-wider text-white transition-all">
              Enquire
            </button>
          </div>
        </div>
      `).join('');

      gridEl.querySelectorAll('.card-enq-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const prod = data.products.find((item) => item.id === btn.dataset.enqId);
          if (prod && typeof window.openProductEnquiryModal === 'function') {
            window.openProductEnquiryModal(prod);
          }
        });
      });

      if (window.gsap) {
        gsap.fromTo('.prod-card', { y: 22, scale: 0.98, opacity: 0 }, {
          y: 0, scale: 1, opacity: 1, duration: 0.65, stagger: 0.045, ease: 'expo.out', clearProps: 'transform'
        });
      }
    }

    renderFilters();
    renderProducts();
  }

  // --------------------------------------------------------------------------
  // 2. PRODUCT DETAILS PAGE (product-detail.html)
  // --------------------------------------------------------------------------
  const detailMainEl = document.getElementById('detailMainImg');
  if (detailMainEl) {
    const params = new URLSearchParams(window.location.search);
    const prodId = params.get('id') || 'combi-paver';
    const product = data.products.find((p) => p.id === prodId) || data.products[0];

    document.title = `${product.name} | Super Tiles & Marble Pvt. Ltd.`;

    // Hero & Breadcrumb
    const crumbCat = document.getElementById('detailCrumbCat');
    const crumbName = document.getElementById('detailCrumbName');
    const heroTitle = document.getElementById('detailHeroTitle');
    const prodBadge = document.getElementById('detailBadge');
    const prodTitle = document.getElementById('detailTitle');
    const prodShort = document.getElementById('detailShortDesc');

    if (crumbCat) {
      crumbCat.textContent = product.categoryName;
      crumbCat.href = `products.html?category=${encodeURIComponent(product.categoryId)}`;
    }
    if (crumbName) crumbName.textContent = product.name;
    if (heroTitle) heroTitle.textContent = product.name;
    if (prodBadge) prodBadge.textContent = product.badge || product.categoryName;
    if (prodTitle) prodTitle.textContent = product.name;
    if (prodShort) prodShort.textContent = product.shortDesc;

    const enqBtn = document.getElementById('openEnquiryBtn');
    if (enqBtn && typeof window.openProductEnquiryModal === 'function') {
      enqBtn.addEventListener('click', () => window.openProductEnquiryModal(product));
    }

    // Gallery
    const gallery = (product.gallery && product.gallery.length) ? product.gallery : [product.image];
    detailMainEl.src = gallery[0];
    detailMainEl.alt = product.name;

    const thumbsEl = document.getElementById('detailThumbs');
    if (thumbsEl) {
      thumbsEl.innerHTML = gallery.map((src, i) => `
        <button type="button" data-src="${src}"
          class="thumb-btn rounded-xl overflow-hidden border-2 ${i === 0 ? 'border-[#00A8E8]' : 'border-neutral-200 hover:border-[#00A8E8]/60'} bg-white h-16 sm:h-20 transition-all">
          <img src="${src}" alt="${product.name} view ${i + 1}" class="w-full h-full object-cover" />
        </button>
      `).join('');

      thumbsEl.querySelectorAll('.thumb-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          detailMainEl.src = btn.dataset.src;
          if (window.gsap) {
            gsap.fromTo(detailMainEl, { opacity: 0.45, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' });
          }
          thumbsEl.querySelectorAll('.thumb-btn').forEach((b) => {
            b.classList.remove('border-[#00A8E8]');
            b.classList.add('border-neutral-200');
          });
          btn.classList.add('border-[#00A8E8]');
          btn.classList.remove('border-neutral-200');
        });
      });
    }

    // Features & Dimensions Tabs
    const tabContentEl = document.getElementById('infoTabContent');
    const tabBtns = document.querySelectorAll('.info-tab-btn');

    function renderInfoTab(tabKey) {
      tabBtns.forEach((b) => {
        const active = b.dataset.tab === tabKey;
        b.className = active
          ? 'info-tab-btn px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold bg-[#00A8E8] text-white rounded-lg transition-all'
          : 'info-tab-btn px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold bg-neutral-100 text-black/65 hover:text-[#0c1a14] rounded-lg transition-all';
      });

      if (tabKey === 'features') {
        tabContentEl.innerHTML = `
          <ul class="space-y-3 text-sm text-black/75 leading-relaxed">
            ${(product.features || []).map((f) => `
              <li class="flex items-start gap-2.5">
                <span class="w-1.5 h-1.5 rounded-full bg-[#00A8E8] mt-2 shrink-0"></span>
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>`;
      } else {
        tabContentEl.innerHTML = `
          <div class="divide-y divide-neutral-100 text-sm">
            ${(product.dimensions || []).map((d) => `
              <div class="py-2.5 flex items-center justify-between gap-4">
                <span class="text-black/55 font-mono text-xs uppercase">${d.label}</span>
                <span class="font-semibold text-[#0c1a14] text-right">${d.value}</span>
              </div>
            `).join('')}
          </div>`;
      }
    }

    tabBtns.forEach((b) => b.addEventListener('click', () => renderInfoTab(b.dataset.tab)));
    renderInfoTab('features');

    // Variants Grid (Real Variant Images + Name & Size)
    const variantsEl = document.getElementById('detailVariants');
    if (variantsEl && product.variants) {
      variantsEl.innerHTML = product.variants.map((v) => `
        <div class="rounded-2xl bg-white border border-neutral-200 p-4 sm:p-5 text-center shadow-sm hover:border-[#00A8E8] hover:shadow-md transition-all flex flex-col justify-between">
          ${v.image ? `
            <div class="h-40 sm:h-44 rounded-xl bg-white flex items-center justify-center overflow-hidden mb-3">
              <img src="${v.image}" alt="${v.name}" loading="lazy" class="max-h-full w-auto object-contain" />
            </div>
          ` : `
            <div class="grid grid-cols-2 gap-1.5 w-24 h-24 mx-auto mb-4 p-2 rounded-xl bg-neutral-100 border border-neutral-200">
              <div class="rounded-md" style="background:${(v.colors && v.colors[0]) || '#71717a'};"></div>
              <div class="rounded-md" style="background:${(v.colors && (v.colors[1] || v.colors[0])) || '#52525b'};"></div>
              <div class="rounded-md" style="background:${(v.colors && (v.colors[1] || v.colors[0])) || '#52525b'};"></div>
              <div class="rounded-md" style="background:${(v.colors && v.colors[0]) || '#71717a'};"></div>
            </div>
          `}
          <div>
            <div class="font-display text-sm font-semibold text-[#0c1a14]">${v.name}</div>
            ${v.size ? `<div class="font-mono text-xs text-[#00A8E8] mt-1">${v.size}</div>` : ''}
          </div>
        </div>
      `).join('');
    }

    // Chamfer / Edge Types (Real Profile Images)
    const typesEl = document.getElementById('detailTypes');
    if (typesEl && product.types) {
      typesEl.innerHTML = product.types.map((t) => `
        <div class="rounded-2xl bg-white border border-neutral-200 p-5 sm:p-6 flex items-center gap-5 shadow-sm hover:border-[#00A8E8] transition-all">
          ${t.image ? `
            <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-white border border-neutral-100 flex items-center justify-center overflow-hidden shrink-0">
              <img src="${t.image}" alt="${t.name}" loading="lazy" class="max-h-full w-auto object-contain" />
            </div>
          ` : `
            <div class="w-12 h-12 rounded-xl bg-[#0F1722] text-[#00A8E8] flex items-center justify-center shrink-0">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 8l4-4h8l4 4v8l-4 4H8l-4-4V8z" />
              </svg>
            </div>
          `}
          <div>
            <h3 class="font-display text-base sm:text-lg font-semibold text-[#0c1a14]">${t.name}</h3>
            ${t.desc ? `<p class="text-xs sm:text-sm text-black/65 mt-1 leading-relaxed">${t.desc}</p>` : ''}
          </div>
        </div>
      `).join('');
    }

    // Dimension Diagram Images
    const dimImgsEl = document.getElementById('detailDimensionImgs');
    if (dimImgsEl) {
      if (product.dimensionImages && product.dimensionImages.length) {
        dimImgsEl.classList.remove('hidden');
        dimImgsEl.innerHTML = product.dimensionImages.map((d) => `
          <div class="rounded-2xl bg-white border border-neutral-200 p-4 shadow-sm flex flex-col items-center justify-center">
            <img src="${d.image}" alt="${d.label || product.name}" loading="lazy" class="max-h-72 w-auto object-contain" />
            ${d.label ? `<div class="font-mono text-xs text-black/65 mt-3 text-center">${d.label}</div>` : ''}
          </div>
        `).join('');
      } else {
        dimImgsEl.classList.add('hidden');
        dimImgsEl.innerHTML = '';
      }
    }

    // Available Sizes
    const sizesEl = document.getElementById('detailSizes');
    if (sizesEl && product.availableSizes) {
      sizesEl.innerHTML = product.availableSizes.map((s) => `
        <div class="px-4 py-3 rounded-xl bg-white border border-neutral-200 font-mono text-xs sm:text-sm font-medium text-[#0c1a14] flex items-center gap-2 shadow-sm">
          <span class="w-2 h-2 rounded-full bg-[#8DC63F]"></span>
          <span>${s}</span>
        </div>
      `).join('');
    }

    // Product FAQs Accordion (Single-open behavior)
    const faqEl = document.getElementById('detailFaqs');
    if (faqEl && product.faqs) {
      faqEl.innerHTML = product.faqs.map((item, idx) => `
        <div class="faq-item rounded-2xl bg-white border border-neutral-200 overflow-hidden transition-all">
          <button type="button" class="faq-trigger w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-display text-sm sm:text-base font-semibold text-[#0c1a14] hover:text-[#00A8E8] transition-colors">
            <span>${item.q}</span>
            <span class="faq-icon text-xl font-mono text-[#00A8E8] shrink-0 transition-transform duration-300">+</span>
          </button>
          <div class="faq-body hidden px-6 pb-5 text-xs sm:text-sm text-black/70 leading-relaxed border-t border-neutral-100 pt-3">
            ${item.a}
          </div>
        </div>
      `).join('');

      faqEl.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const parent = btn.closest('.faq-item');
          const body = parent.querySelector('.faq-body');
          const icon = parent.querySelector('.faq-icon');
          const isOpen = !body.classList.contains('hidden');

          faqEl.querySelectorAll('.faq-body').forEach((b) => b.classList.add('hidden'));
          faqEl.querySelectorAll('.faq-icon').forEach((ic) => ic.style.transform = '');

          if (!isOpen) {
            body.classList.remove('hidden');
            icon.style.transform = 'rotate(45deg)';
          }
        });
      });
    }

    // Related Products
    const relatedEl = document.getElementById('relatedProducts');
    if (relatedEl) {
      const related = data.products.filter((p) => p.id !== product.id).slice(0, 3);
      relatedEl.innerHTML = related.map((r) => `
        <a href="product-detail.html?id=${encodeURIComponent(r.id)}"
           class="group rounded-2xl bg-white border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#00A8E8] transition-all duration-300">
          <div class="h-48 overflow-hidden bg-neutral-100">
            <img src="${r.image}" alt="${r.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div class="p-5">
            <div class="font-mono text-[10px] uppercase tracking-wider text-[#00A8E8]">${r.categoryName}</div>
            <div class="font-display text-lg font-semibold text-[#0c1a14] mt-1 group-hover:text-[#00A8E8] transition-colors">${r.name}</div>
          </div>
        </a>
      `).join('');
    }
  }
})();
