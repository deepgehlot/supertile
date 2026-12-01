gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 80) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

function toggleMobileMenu(forceState) {
  const menu = document.getElementById('mobileMenu');
  const btn = document.getElementById('mobileMenuBtn');
  if (!menu || !btn) return;
  const isHidden = menu.classList.contains('hidden');
  const shouldOpen = typeof forceState === 'boolean' ? forceState : isHidden;

  menu.classList.toggle('hidden', !shouldOpen);
  btn.setAttribute('aria-expanded', String(shouldOpen));

  const lines = btn.querySelectorAll('.ham-line');
  if (shouldOpen) {
    lines[0].style.transform = 'translateY(8px) rotate(45deg)';
    lines[1].style.opacity = '0';
    lines[2].style.transform = 'translateY(-8px) rotate(-45deg)';
  } else {
    lines[0].style.transform = '';
    lines[1].style.opacity = '1';
    lines[2].style.transform = '';
  }
}

/* =========================================================
   [COMMENTED OUT] OLD 206-FRAME TRUCK HERO JS (Kept as requested)
   =========================================================
const heroCanvasOld = document.getElementById('heroCanvas');
const hCtxOld = heroCanvasOld.getContext('2d');
const heroStateOld = { progress: 0 };
const frameIndicesOld = [];
for (let i = 0; i < 410; i += 2) frameIndicesOld.push(i);
frameIndicesOld.push(409);

const heroImagesOld = new Array(frameIndicesOld.length);
let lastDrawnIdxOld = -1;
...
frameIndicesOld.forEach((frameNum, i) => {
  const img = new Image();
  img.src = `assets/frames/hero_anim_desktop_60_${frameNum}.webp`;
  if (i === 0) img.onload = () => drawHeroFrame(heroStateOld.progress, true);
  heroImagesOld[i] = img;
});
========================================================= */

// 1. NEW 240-FRAME FACTORY HERO SCROLL CANVAS (assets/factory-frames/)
const heroCanvas = document.getElementById('heroCanvas');
const hCtx = heroCanvas.getContext('2d');
const heroState = { progress: 0 };
const totalFactoryFrames = 240;
const heroImages = new Array(totalFactoryFrames);
let lastDrawnIdx = -1;

function resizeCanvas(canvas, ctx) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = canvas.clientHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawCoverImage(ctx, img, cw, ch) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
}

function drawHeroFrame(p, force = false) {
  const idx = Math.min(totalFactoryFrames - 1, Math.max(0, Math.floor(p * (totalFactoryFrames - 1))));
  if (idx === lastDrawnIdx && !force) return;
  let img = heroImages[idx];
  if (!img || !img.complete || img.naturalWidth === 0) {
    for (let offset = 1; offset < totalFactoryFrames; offset++) {
      if (idx - offset >= 0 && heroImages[idx - offset]?.complete && heroImages[idx - offset]?.naturalWidth > 0) { img = heroImages[idx - offset]; break; }
      if (idx + offset < totalFactoryFrames && heroImages[idx + offset]?.complete && heroImages[idx + offset]?.naturalWidth > 0) { img = heroImages[idx + offset]; break; }
    }
  }
  if (img && img.complete && img.naturalWidth > 0) {
    lastDrawnIdx = idx;
    drawCoverImage(hCtx, img, heroCanvas.clientWidth, heroCanvas.clientHeight);
  }
}

resizeCanvas(heroCanvas, hCtx);
for (let i = 0; i < totalFactoryFrames; i++) {
  const img = new Image();
  img.src = `assets/factory-frames/factory_frame_${i}.jpg`;
  if (i === 0) img.onload = () => drawHeroFrame(heroState.progress, true);
  heroImages[i] = img;
}

ScrollTrigger.create({
  trigger: '#hero',
  start: 'top top',
  end: 'bottom bottom',
  scrub: true,
  onUpdate: (self) => {
    const p = self.progress;
    heroState.progress = p;
    drawHeroFrame(p);
    document.getElementById('heroProgressPct').textContent = `${String(Math.round(p * 100)).padStart(2, '0')}%`;
    document.getElementById('heroProgressBar').style.width = `${p * 100}%`;
    document.getElementById('scrollExplore').style.opacity = p > 0.04 ? '0' : '1';

    const setStep = (id, active) => {
      const el = document.getElementById(id);
      el.style.opacity = active ? '1' : '0';
      el.style.transform = active ? 'translateY(0)' : 'translateY(24px)';
    };
    setStep('heroStep1', p >= 0.22 && p < 0.48);
    setStep('heroStep2', p >= 0.48 && p < 0.74);
    setStep('heroStep3', p >= 0.74);
  }
});

// 2. SPACES OWL CAROUSEL SLIDER (Infinite Loop + Autoplay + Tab Sync)
let $spacesOwl = null;
function setActiveSpaceTab(idx) {
  const tabs = document.querySelectorAll('.space-tab');
  tabs.forEach((b, i) => {
    if (i === idx) {
      b.className = 'space-tab px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider bg-[#00A8E8] text-white font-semibold transition-all';
    } else {
      b.className = 'space-tab px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white/75 transition-all';
    }
  });
}

function selectSpace(idx) {
  setActiveSpaceTab(idx);
  if ($spacesOwl) {
    $spacesOwl.trigger('to.owl.carousel', [idx, 500, true]);
  }
}

$(document).ready(function () {
  $spacesOwl = $('#spacesCarousel').owlCarousel({
    items: 1,
    loop: true,
    margin: 24,
    autoplay: true,
    autoplayTimeout: 3500,
    autoplayHoverPause: true,
    smartSpeed: 700,
    nav: false,
    dots: true
  });

  $spacesOwl.on('changed.owl.carousel', function (e) {
    if (!e.namespace || !e.item) return;
    const count = e.item.count;
    const clones = e.relatedTarget._clones.length / 2;
    let idx = (e.item.index - clones) % count;
    if (idx < 0) idx += count;
    setActiveSpaceTab(idx);
  });
});

// 3. MANUFACTURING MACHINE SWITCHER (Real Videos - 4 Lines)
const machVideos = [
  { src: 'assets/videos/Super External Tiles.mp4', badge: 'HERMETIC_PRESS_LINE // LIVE FOOTAGE', color: '#8DC63F' },
  { src: 'assets/videos/MASA.mp4', badge: 'WET_PRESS_&_CAST_LINE // LIVE FOOTAGE', color: '#00A8E8' },
  { src: 'assets/videos/MASA.mp4', badge: 'MASA_AUTOMATED_PLANT // LIVE FOOTAGE', color: '#8DC63F' },
  { src: 'assets/videos/Super External Tiles.mp4', badge: 'WIL_EL_MIL_FINISHING // LIVE FOOTAGE', color: '#00A8E8' }
];
function switchMachine(idx) {
  document.querySelectorAll('.mach-tab').forEach((t, i) => {
    if (i === idx) {
      t.classList.add('border-2', 'border-[#00A8E8]', 'bg-[#16161d]');
      t.classList.remove('border', 'border-white/10', 'bg-[#111116]');
    } else {
      t.classList.remove('border-2', 'border-[#00A8E8]', 'border-[#8DC63F]', 'bg-[#16161d]');
      t.classList.add('border', 'border-white/10', 'bg-[#111116]');
    }
  });
  const vid = document.getElementById('factoryVideo');
  vid.src = machVideos[idx].src;
  vid.play().catch(() => {});
  const badge = document.getElementById('factoryBadge');
  badge.textContent = machVideos[idx].badge;
  badge.style.color = machVideos[idx].color;
}

// 4. FAQs (White Section — Category Tabs + Hairline Accordion)
const faqData = {
  products: [
    { q: 'What is the difference between Wet Cast and Vibro-Compacted (Masa) Pavers?', a: 'Wet Cast pavers offer a smooth, glossy architectural finish ideal for fuel stations and residential driveways, while Masa Vibro-Compacted pavers deliver ultra-high M40–M50 density for heavy-duty industrial yards. See <a href="#manufacturing" class="text-[#00A8E8] underline">Made by Super Tiles</a>.' },
    { q: 'What concrete grades and thicknesses are available?', a: 'We manufacture pavers from 50mm to 100mm thickness across M30, M35, M40, and M50 compressive strength grades.' },
    { q: 'Which products are best for high-traffic driveways and industrial yards?', a: 'Zig-Zag Heavy Duty Pavers (80mm–100mm) and Combi Pavers are engineered for heavy axle loads and turning resistance.' },
    { q: 'Do you offer anti-skid tiles for public walkways and railway platforms?', a: 'Yes, our shot-blasted Paving Tiles and heavy-duty Flag Stones are specifically used on BMC roads and Indian Railways platforms.' }
  ],
  innovations: [
    { q: 'How do SU-COOL tiles reduce indoor heat?', a: 'SU-COOL tiles use high Solar Reflective Index (SRI) pigments that reflect solar radiation instead of absorbing it, lowering terrace slab temperatures and AC energy costs. See <a href="#innovations" class="text-[#00A8E8] underline">Product Innovations</a>.' },
    { q: 'How do Permeable Pavers help with rainwater harvesting?', a: 'Permeable pavers feature engineered drainage joints that allow stormwater to percolate directly into the sub-base, preventing waterlogging.' },
    { q: 'Where are Terrazzo Paving Slabs and Concrete Cobbles used?', a: 'They are widely specified by architects for luxury commercial podiums, malls, hotels, and landscaped plazas.' }
  ],
  installation: [
    { q: 'How should the sub-base be prepared before laying interlocking pavers?', a: 'Compact a 150–250mm WMM sub-base, add a 30–40mm clean river sand bedding layer, fix edge kerb stones, and compact with a plate vibrator. See <a href="#guides" class="text-[#00A8E8] underline">Installation Guides</a>.' },
    { q: 'What slope is recommended for SU-COOL terrace tiles?', a: 'A minimum slope of 1:100 toward rainwater outlets with 3–5mm expansion joints is recommended.' },
    { q: 'What is the minimum roof pitch for Concrete Roofing Tiles?', a: 'A minimum 22° roof pitch with treated battens and breathable underlay membrane is recommended.' }
  ],
  delivery: [
    { q: 'Where are Super Tiles manufacturing plants located?', a: 'We operate 6 permanent manufacturing plants including Mumbai (Palghar/Achhad), Bengaluru, Palakkad (Kerala), and Delhi NCR, plus regional hubs in Goa and Cochin.' },
    { q: 'Can you set up a mobile plant at our project site?', a: 'Yes, for large infrastructure and highway projects we deploy mobile manufacturing units directly at the customer site.' },
    { q: 'How do I request physical samples and a quote?', a: 'Fill out the <a href="#quote" class="text-[#00A8E8] underline">Project Enquiry form</a> below and our regional team will respond the same day.' }
  ]
};

function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('#faqList .faq-item').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

function renderFaqs(cat) {
  document.getElementById('faqList').innerHTML = faqData[cat].map((item, i) => `
    <div class="faq-item ${i === 0 ? 'open' : ''}">
      <button onclick="toggleFaq(this)" class="w-full flex items-center justify-between py-6 text-left font-display text-base sm:text-lg font-normal text-[#0c1a14] hover:text-[#00A8E8] transition-colors">
        <span>${item.q}</span>
        <span class="faq-icon text-2xl font-light text-black/45 transition-transform duration-300 ml-4">+</span>
      </button>
      <div class="faq-answer text-sm text-black/65 leading-relaxed"><div class="pb-6">${item.a}</div></div>
    </div>
  `).join('');
}

function filterFaq(cat, btn) {
  document.querySelectorAll('.faq-cat').forEach(b => {
    b.className = 'faq-cat px-4 py-2.5 rounded-md font-mono text-[11px] uppercase tracking-wider border border-neutral-300 bg-transparent text-black/60 hover:border-black/40 transition-all';
  });
  btn.className = 'faq-cat px-4 py-2.5 rounded-md font-mono text-[11px] uppercase tracking-wider border border-[#00A8E8] bg-[#00A8E8]/10 text-[#00A8E8] font-semibold transition-all';
  renderFaqs(cat);
}
renderFaqs('products');

function selectProductInterest(name) {
  const sel = document.getElementById('quoteProduct');
  for (let opt of sel.options) {
    if (opt.value === name) { opt.selected = true; break; }
  }
}

function handleQuoteSubmit(e) {
  e.preventDefault();
  document.getElementById('quoteSuccess').classList.remove('hidden');
}

gsap.utils.toArray('.reveal-up').forEach((el) => {
  gsap.fromTo(el,
    { y: 30, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.75, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    }
  );
});

// Reliable IntersectionObserver + GSAP stagger for "Our Clients" grid
const brandsGrid = document.getElementById('brandsGrid');
const brandCells = gsap.utils.toArray('.brand-cell');
if (brandsGrid && brandCells.length) {
  gsap.set(brandCells, { opacity: 0, y: 24, scale: 0.94 });
  let brandsAnimated = false;
  const runBrandsAnim = () => {
    if (brandsAnimated) return;
    brandsAnimated = true;
    gsap.to(brandCells, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.55,
      stagger: { amount: 0.85, from: 'start' },
      ease: 'power3.out',
      clearProps: 'transform'
    });
  };
  const obs = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) {
      runBrandsAnim();
      obs.disconnect();
    }
  }, { threshold: 0.05 });
  obs.observe(brandsGrid);
}

window.addEventListener('load', () => ScrollTrigger.refresh());

// 5. PINNED SPLIT VIDEO: 3-STEP LIGHTNING PARAGRAPH SWEEP + MOVING NOTCH
const splitEl = document.getElementById('splitRevealText');
const splitHeading = document.getElementById('splitHeading');
const splitStepNum = document.getElementById('splitStepNum');
const notchEl = document.getElementById('videoMovingNotch');

const splitSteps = [
  {
    num: '01',
    title: 'Engineered for Every Heavy Load',
    body: 'Wet-cast glossy pavers and M50 interlocking blocks eliminate rutting across fuel forecourts, railway platforms, and industrial yards.'
  },
  {
    num: '02',
    title: 'Build the Surface You Need',
    body: 'Start with the exact paver, kerb stone, or SU-COOL terrace tile your site needs—then scale effortlessly across driveways and plazas.'
  },
  {
    num: '03',
    title: 'Scale Across Your Network',
    body: 'Six automated plants in Mumbai, Bengaluru, Palakkad, and Delhi deliver 100+ outdoor varieties faster and at lower logistics cost.'
  }
];

let currentSplitIdx = -1;
let charSpans = [];
function setSplitStep(idx) {
  if (idx === currentSplitIdx || !splitEl) return;
  currentSplitIdx = idx;
  const step = splitSteps[idx];

  splitStepNum.textContent = step.num;
  splitHeading.textContent = step.title;

  // Wrap words in nowrap spans and each character in .sc so words don't break mid-line
  const words = step.body.split(/\s+/);
  splitEl.innerHTML = words.map(word => {
    const chars = [...word].map(ch => `<span class="sc" style="color:#d4d4d8;">${ch}</span>`).join('');
    return `<span class="inline-block whitespace-nowrap mr-[0.28em]">${chars}</span>`;
  }).join('');
  charSpans = splitEl.querySelectorAll('.sc');
}

if (splitEl && notchEl) {
  setSplitStep(0);
  ScrollTrigger.create({
    trigger: '#engineered',
    start: 'top top',
    end: 'bottom bottom',
    scrub: true,
    onUpdate: (self) => {
      const p = self.progress;
      notchEl.style.top = `${6 + p * 68}%`;

      const idx = p < 0.333 ? 0 : p < 0.666 ? 1 : 2;
      setSplitStep(idx);

      const sliceStart = idx * 0.333;
      const localP = Math.min(1, Math.max(0, (p - sliceStart) / 0.29));
      const litCount = Math.floor(localP * charSpans.length);

      charSpans.forEach((span, i) => {
        if (i < litCount) {
          span.style.color = '#0c1a14';
        } else if (i === litCount && litCount < charSpans.length && localP > 0) {
          span.style.color = '#00A8E8';
        } else {
          span.style.color = '#d4d4d8';
        }
      });
    }
  });
}

window.addEventListener('resize', () => {
  resizeCanvas(heroCanvas, hCtx);
  drawHeroFrame(heroState.progress, true);
});

