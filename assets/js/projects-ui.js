/**
 * ============================================================================
 * SUPER TILES — PROJECTS GALLERY & DETAILS UI CONTROLLER
 * ============================================================================
 */
(function () {
  const data = window.PROJECTS_DATA;
  if (!data) return;

  // --------------------------------------------------------------------------
  // 1. PROJECTS GALLERY PAGE (projects.html)
  // --------------------------------------------------------------------------
  const galleryGrid = document.getElementById('projectsGalleryGrid');
  const filterBar = document.getElementById('projectFilters');
  const countEl = document.getElementById('projectCount');

  if (galleryGrid && filterBar) {
    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get('category') || 'all';
    if (!data.categories.some((c) => c.id === activeCat)) activeCat = 'all';

    function renderFilters() {
      filterBar.innerHTML = data.categories.map((cat) => {
        const isActive = cat.id === activeCat;
        return `<button type="button" data-cat="${cat.id}"
          class="proj-pill px-4 py-2 rounded-full border font-mono text-xs uppercase tracking-wider transition-all ${
            isActive
              ? 'bg-[#00A8E8] text-white border-[#00A8E8] font-semibold shadow-sm'
              : 'bg-[#f8fafc] text-[#0c1a14]/75 border-neutral-200 hover:border-[#00A8E8] hover:text-[#00A8E8]'
          }">
          ${cat.name}
        </button>`;
      }).join('');

      filterBar.querySelectorAll('.proj-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (activeCat === btn.dataset.cat) return;
          activeCat = btn.dataset.cat;
          renderFilters();
          if (window.gsap) {
            gsap.to(galleryGrid, {
              opacity: 0, y: 10, duration: 0.18, ease: 'power2.in',
              onComplete: () => {
                renderProjects();
                gsap.fromTo(galleryGrid, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' });
              }
            });
          } else {
            renderProjects();
          }
        });
      });
    }

    function renderProjects() {
      const list = activeCat === 'all'
        ? data.projects
        : data.projects.filter((p) => p.categoryId === activeCat);

      if (countEl) countEl.textContent = `${list.length} Project${list.length === 1 ? '' : 's'}`;

      // Image-first editorial bento grid: 1st and 4th items span 2 cols on desktop for visual rhythm
      galleryGrid.innerHTML = list.map((p, idx) => {
        const isFeatured = (idx % 5 === 0) && list.length >= 3;
        return `
          <a href="project-detail.html?id=${encodeURIComponent(p.id)}"
             class="proj-item group relative rounded-2xl overflow-hidden bg-[#09090b] border border-neutral-200 shadow-sm hover:shadow-2xl transition-all duration-500 ${
               isFeatured ? 'md:col-span-2 h-80 sm:h-[420px]' : 'h-80 sm:h-[420px]'
             }">
            <img src="${p.image}" alt="${p.title}" loading="lazy"
                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/30 to-transparent"></div>

            <!-- Top Location Pill -->
            <div class="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span class="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-[10px] uppercase tracking-wider text-[#00A8E8]">
                ${p.location}
              </span>
              <span class="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md font-mono text-[10px] uppercase tracking-wider text-white">
                ${p.type}
              </span>
            </div>

            <!-- Bottom Title + View CTA -->
            <div class="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
              <div>
                <div class="font-mono text-[11px] text-[#8DC63F] uppercase tracking-wider mb-1">${p.grade}</div>
                <h3 class="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-[#00A8E8] transition-colors">
                  ${p.title}
                </h3>
                <p class="text-xs text-white/70 mt-1 line-clamp-1">${p.productsUsed.map((u) => u.name).join(' • ')}</p>
              </div>
              <span class="shrink-0 w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 group-hover:bg-[#00A8E8] group-hover:border-[#00A8E8] text-white flex items-center justify-center transition-all">
                →
              </span>
            </div>
          </a>
        `;
      }).join('');

      if (window.gsap) {
        gsap.fromTo('.proj-item', { y: 22, scale: 0.985, opacity: 0 }, {
          y: 0, scale: 1, opacity: 1, duration: 0.68, stagger: 0.055, ease: 'expo.out', clearProps: 'transform'
        });
      }
    }

    renderFilters();
    renderProjects();
  }

  // --------------------------------------------------------------------------
  // 2. PROJECT DETAILS PAGE (project-detail.html)
  // --------------------------------------------------------------------------
  const mainImgEl = document.getElementById('projMainImg');
  if (mainImgEl) {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'super-tiles-experience-garden';
    const project = data.projects.find((p) => p.id === id) || data.projects[0];

    document.title = `${project.title} | Super Tiles Projects`;

    const setEl = (elId, text) => {
      const el = document.getElementById(elId);
      if (el) el.textContent = text;
    };

    setEl('projCrumbTitle', project.title);
    setEl('projHeroTitle', project.title);
    setEl('projHeroMeta', `${project.location}  •  ${project.type}`);
    setEl('projLocation', project.location);
    setEl('projType', project.type);
    setEl('projArea', project.area);
    setEl('projGrade', project.grade);
    setEl('projSummary', project.summary);

    // Gallery
    const gallery = (project.gallery && project.gallery.length) ? project.gallery : [project.image];
    mainImgEl.src = gallery[0];
    mainImgEl.alt = project.title;

    const thumbsEl = document.getElementById('projThumbs');
    if (thumbsEl) {
      thumbsEl.innerHTML = gallery.map((src, i) => `
        <button type="button" data-src="${src}"
          class="proj-thumb rounded-xl overflow-hidden border-2 ${i === 0 ? 'border-[#00A8E8]' : 'border-neutral-200 hover:border-[#00A8E8]/60'} h-20 sm:h-24 transition-all">
          <img src="${src}" alt="${project.title} photo ${i + 1}" class="w-full h-full object-cover" />
        </button>
      `).join('');

      thumbsEl.querySelectorAll('.proj-thumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          mainImgEl.src = btn.dataset.src;
          if (window.gsap) {
            gsap.fromTo(mainImgEl, { opacity: 0.45, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' });
          }
          thumbsEl.querySelectorAll('.proj-thumb').forEach((b) => {
            b.classList.remove('border-[#00A8E8]');
            b.classList.add('border-neutral-200');
          });
          btn.classList.add('border-[#00A8E8]');
          btn.classList.remove('border-neutral-200');
        });
      });
    }

    // Highlights
    const highEl = document.getElementById('projHighlights');
    if (highEl && project.highlights) {
      highEl.innerHTML = project.highlights.map((h) => `
        <li class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-[#00A8E8] mt-2 shrink-0"></span>
          <span>${h}</span>
        </li>
      `).join('');
    }

    // Products Used (clickable links to product-detail.html!)
    const usedEl = document.getElementById('projProductsUsed');
    if (usedEl && project.productsUsed) {
      usedEl.innerHTML = project.productsUsed.map((u) => `
        <a href="product-detail.html?id=${encodeURIComponent(u.productId)}"
           class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f8fafc] border border-neutral-200 hover:border-[#00A8E8] hover:text-[#00A8E8] text-xs font-mono font-semibold transition-all">
          <span>${u.name}</span><span>→</span>
        </a>
      `).join('');
    }

    // Related Projects
    const relEl = document.getElementById('relatedProjects');
    if (relEl) {
      const related = data.projects.filter((p) => p.id !== project.id).slice(0, 3);
      relEl.innerHTML = related.map((r) => `
        <a href="project-detail.html?id=${encodeURIComponent(r.id)}"
           class="group rounded-2xl bg-white border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#00A8E8] transition-all duration-300">
          <div class="h-48 overflow-hidden">
            <img src="${r.image}" alt="${r.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div class="p-5">
            <div class="font-mono text-[10px] uppercase tracking-wider text-[#00A8E8]">${r.location}</div>
            <div class="font-display text-lg font-semibold text-[#0c1a14] mt-1 group-hover:text-[#00A8E8] transition-colors">${r.title}</div>
          </div>
        </a>
      `).join('');
    }
  }
})();
