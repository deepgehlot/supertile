/**
 * ============================================================================
 * SUPER TILES — FAQS PAGE UI CONTROLLER (faqs.html)
 * ============================================================================
 */
(function () {
  const data = window.FAQS_DATA;
  const catWrap = document.getElementById('faqCategoryList');
  const listWrap = document.getElementById('faqAccordionList');
  const activeTitleEl = document.getElementById('faqActiveCatTitle');
  const countEl = document.getElementById('faqCount');
  const searchInput = document.getElementById('faqSearchInput');

  if (!data || !catWrap || !listWrap) return;

  let activeCategory = 'all';
  let searchQuery = '';

  function renderCategories() {
    catWrap.innerHTML = data.categories.map((cat) => {
      const count = cat.id === 'all'
        ? data.items.length
        : data.items.filter((i) => i.categoryId === cat.id).length;
      const isActive = cat.id === activeCategory;
      return `
        <button type="button" data-cat="${cat.id}"
          class="faq-cat-btn w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
            isActive
              ? 'bg-[#00A8E8] text-white border-[#00A8E8] shadow-md'
              : 'bg-white text-[#0c1a14] border-neutral-200 hover:border-[#00A8E8]'
          }">
          <div>
            <div class="font-display text-sm font-semibold">${cat.name}</div>
            <div class="text-[11px] ${isActive ? 'text-white/85' : 'text-black/50'} mt-0.5">${cat.desc}</div>
          </div>
          <span class="font-mono text-xs px-2.5 py-0.5 rounded-full ${
            isActive ? 'bg-white/20 text-white' : 'bg-neutral-100 text-black/60'
          }">${count}</span>
        </button>
      `;
    }).join('');

    catWrap.querySelectorAll('.faq-cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (activeCategory === btn.dataset.cat) return;
        activeCategory = btn.dataset.cat;
        renderCategories();
        if (window.gsap) {
          gsap.to(listWrap, {
            opacity: 0, y: 8, duration: 0.16, ease: 'power2.in',
            onComplete: () => {
              renderFaqs();
              gsap.fromTo(listWrap, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out' });
            }
          });
        } else {
          renderFaqs();
        }
      });
    });
  }

  function renderFaqs() {
    const catObj = data.categories.find((c) => c.id === activeCategory) || data.categories[0];
    if (activeTitleEl) activeTitleEl.textContent = catObj.name;

    const qLower = searchQuery.trim().toLowerCase();
    const filtered = data.items.filter((item) => {
      const catMatch = activeCategory === 'all' || item.categoryId === activeCategory;
      const textMatch = !qLower || item.q.toLowerCase().includes(qLower) || item.a.toLowerCase().includes(qLower);
      return catMatch && textMatch;
    });

    if (countEl) countEl.textContent = `${filtered.length} Question${filtered.length === 1 ? '' : 's'}`;

    if (!filtered.length) {
      listWrap.innerHTML = `<div class="p-10 rounded-2xl bg-white border border-neutral-200 text-center text-black/55 font-mono text-sm">No matching questions found.</div>`;
      return;
    }

    listWrap.innerHTML = filtered.map((item, idx) => {
      const catName = (data.categories.find((c) => c.id === item.categoryId) || {}).name || '';
      return `
        <div class="faq-card rounded-2xl bg-white border border-neutral-200 overflow-hidden shadow-sm hover:border-[#00A8E8]/60 transition-all">
          <button type="button" class="faq-trigger w-full px-6 py-5 text-left flex items-start justify-between gap-4 group">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-widest text-[#00A8E8] font-semibold">${catName}</span>
              <h3 class="font-display text-base sm:text-lg font-semibold text-[#0c1a14] group-hover:text-[#00A8E8] transition-colors mt-0.5">${item.q}</h3>
            </div>
            <span class="faq-icon text-2xl font-mono text-[#00A8E8] shrink-0 leading-none pt-1 transition-transform duration-300">+</span>
          </button>
          <div class="faq-body ${idx === 0 ? '' : 'hidden'} px-6 pb-6 pt-3 border-t border-neutral-100 text-sm text-black/75 leading-relaxed">
            ${item.a}
          </div>
        </div>
      `;
    }).join('');

    // Set initial + rotation for first open item
    const firstIcon = listWrap.querySelector('.faq-card .faq-icon');
    if (firstIcon) firstIcon.style.transform = 'rotate(45deg)';

    listWrap.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.faq-card');
        const body = card.querySelector('.faq-body');
        const icon = card.querySelector('.faq-icon');
        const isOpen = !body.classList.contains('hidden');

        listWrap.querySelectorAll('.faq-body').forEach((b) => b.classList.add('hidden'));
        listWrap.querySelectorAll('.faq-icon').forEach((ic) => ic.style.transform = '');

        if (!isOpen) {
          body.classList.remove('hidden');
          icon.style.transform = 'rotate(45deg)';
        }
      });
    });

    if (window.gsap) {
      gsap.fromTo('.faq-card', { y: 16, scale: 0.99, opacity: 0 }, {
        y: 0, scale: 1, opacity: 1, duration: 0.55, stagger: 0.045, ease: 'expo.out', clearProps: 'transform'
      });
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderFaqs();
    });
  }

  renderCategories();
  renderFaqs();
})();
