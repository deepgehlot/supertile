/**
 * ============================================================================
 * SUPER TILES — OUR CLIENTS DATA & RENDERER (25 Real Clients)
 * ============================================================================
 * How to add a new client:
 * 1. Add `{ name: "Client Name", logo: "assets/clients/file.png", abbr: "CN" }`
 *    to the `CLIENTS_LIST` array below.
 * ============================================================================
 */
window.CLIENTS_LIST = [
  { name: "Shriram", logo: "assets/clients/shriram.png", abbr: "SR" },
  { name: "SNN Raj", logo: "assets/clients/snn-raj.png", abbr: "SNN" },
  { name: "SNN Estate", logo: "assets/clients/snn-estate.png", abbr: "SE" },
  { name: "Ankura", logo: "assets/clients/ankura.png", abbr: "AK" },
  { name: "Sumadhura Group", logo: "assets/clients/sumadhura.png", abbr: "SG" },
  { name: "Brigade Group", logo: "assets/clients/brigade.png", abbr: "BG" },
  { name: "Sattva Group", logo: "", abbr: "SG" },
  { name: "Puravankara", logo: "", abbr: "PK" },
  { name: "Karle Infra Pvt. Ltd.", logo: "assets/clients/karle.png", abbr: "KI" },
  { name: "Prestige Group", logo: "assets/clients/prestige.png", abbr: "PG" },
  { name: "DSR", logo: "assets/clients/dsr.png", abbr: "DSR" },
  { name: "Casagrand", logo: "", abbr: "CG" },
  { name: "NCC Urban Infrastructure Limited", logo: "assets/clients/ncc-urban.png", abbr: "NCC" },
  { name: "Rohan Builders", logo: "assets/clients/rohan.png", abbr: "RB" },
  { name: "Assetz House", logo: "assets/clients/assetz.png", abbr: "AH" },
  { name: "Tattvam Ventures", logo: "", abbr: "TV" },
  { name: "Embassy Group", logo: "assets/clients/embassy.png", abbr: "EG" },
  { name: "Akshayakalpa", logo: "assets/clients/akshayakalpa.png", abbr: "AK" },
  { name: "B. L. Kashyap and Sons Ltd.", logo: "assets/clients/bl-kashyap.png", abbr: "BLK" },
  { name: "Kalpataru", logo: "", abbr: "KP" },
  { name: "NVT", logo: "", abbr: "NVT" },
  { name: "Hosachiguru", logo: "assets/clients/hosachiguru.png", abbr: "HC" },
  { name: "Urbanrise", logo: "assets/clients/urbanrise.png", abbr: "UR" },
  { name: "Mana Projects Pvt Ltd", logo: "assets/clients/mana.png", abbr: "MP" },
  { name: "AMT Ventures", logo: "", abbr: "AMT" }
];

(function () {
  const grid = document.getElementById('brandsGrid');
  if (!grid || !window.CLIENTS_LIST) return;

  grid.innerHTML = window.CLIENTS_LIST.map((c) => `
    <div class="brand-cell group relative h-28 sm:h-32 border-r border-b border-neutral-200/90 flex flex-col items-center justify-center p-3 text-center transition-all duration-300 hover:bg-[#00A8E8]/[0.03] hover:shadow-[inset_0_0_24px_rgba(0,168,232,0.08)]">
      <div class="flex flex-col items-center justify-center transition-transform duration-300 group-hover:scale-105">
        ${c.logo ? `
          <img src="${c.logo}" alt="${c.name} Logo" loading="lazy"
               onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
               class="w-9 h-9 object-contain mb-2 rounded-lg" />
          <div style="display:none;" class="w-9 h-9 rounded-lg bg-[#0F1722] text-[#00A8E8] font-display font-bold text-xs items-center justify-center mb-2">${c.abbr}</div>
        ` : `
          <div class="w-9 h-9 rounded-lg bg-[#0F1722] text-[#00A8E8] font-display font-bold text-xs flex items-center justify-center mb-2">${c.abbr}</div>
        `}
        <span class="font-display text-[11px] sm:text-xs font-semibold text-[#0c1a14] leading-tight line-clamp-2">${c.name}</span>
      </div>
      <span class="pointer-events-none absolute -bottom-2 -right-1 text-[11px] text-neutral-300">+</span>
    </div>
  `).join('');
})();
