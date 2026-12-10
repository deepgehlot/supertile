/**
 * ============================================================================
 * SUPER TILES — REUSABLE ENQUIRY FORM, PRODUCT MODAL & EMAIL HTML BUILDER
 * ============================================================================
 * Mail Integration Options (Never put raw SMTP passwords in public frontend JS):
 *
 * 1) EmailJS CDN (Recommended for Static HTML Websites):
 *    - Include: <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js"></script>
 *    - Configure Gmail App Password safely inside EmailJS Dashboard -> Email Services.
 *    - Set EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID below.
 *
 * 2) Node.js + Nodemailer Backend API (Using OWNER_EMAIL, SENDER_EMAIL, SENDER_PASSWORD in .env):
 *    - POST payload + `htmlEmail` to `/api/send-enquiry` and send via `nodemailer.createTransport`.
 * ============================================================================
 */

window.SUPER_ENQUIRY_CONFIG = {
  ownerEmail: "aniljangid6199@gmail.com",
  // Fill these when connecting EmailJS CDN, or set backendEndpoint for Node/Nodemailer:
  emailJsPublicKey: "",
  emailJsServiceId: "",
  emailJsTemplateId: "",
  backendEndpoint: "" // e.g. "/api/send-enquiry"
};

/**
 * Generates a responsive, Super Tiles theme-based HTML email string.
 */
window.buildEnquiryEmailHTML = function (data) {
  const esc = (str) => String(str || "—")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const rows = [
    ["Request Type", data.requestType],
    ...(data.productName ? [["Product Name", data.productName]] : []),
    ["Customer Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Headquarter", data.headquarter],
    ["Business Location", data.businessLocation],
    ["Quantity", `${esc(data.qty)} ${esc(data.qtyUnit)}`],
    ["Delivery Location", data.deliveryLocation],
    ["Remarks", data.remarks || "No additional remarks"]
  ];

  const rowsHtml = rows.map(([label, val], idx) => `
    <tr style="background:${idx % 2 === 0 ? "#ffffff" : "#f8fafc"};">
      <td style="padding:12px 16px;font-family:'Poppins',Arial,sans-serif;font-size:12px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:0.06em;border-bottom:1px solid #e2e8f0;width:38%;vertical-align:top;">
        ${esc(label)}
      </td>
      <td style="padding:12px 16px;font-family:'Poppins',Arial,sans-serif;font-size:14px;font-weight:500;color:#0c1a14;border-bottom:1px solid #e2e8f0;vertical-align:top;">
        ${esc(val)}
      </td>
    </tr>
  `).join("");

  return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /></head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Poppins',Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f5f9;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 12px 35px rgba(15,23,34,0.08);">
          <!-- Dark Brand Header -->
          <tr>
            <td style="background-color:#09090b;padding:28px 28px 24px;border-bottom:3px solid #00A8E8;">
              <table width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="font-size:24px;font-weight:700;letter-spacing:3px;color:#ffffff;line-height:1;">SUPER</div>
                    <div style="font-size:9px;font-weight:600;letter-spacing:1.4px;color:rgba(255,255,255,0.72);margin-top:4px;">PAVERS &amp; PRECAST INFRASTRUCTURE</div>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;background-color:#00A8E8;color:#ffffff;font-size:10px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;padding:6px 12px;border-radius:999px;">New Enquiry</span>
                  </td>
                </tr>
              </table>
              <h1 style="margin:20px 0 6px;font-size:22px;font-weight:600;color:#ffffff;line-height:1.3;">
                ${data.productName ? `Product Enquiry: ${esc(data.productName)}` : "New Project &amp; Business Enquiry"}
              </h1>
              <p style="margin:0;font-size:13px;color:rgba(255,255,255,0.7);">
                Submitted via Super Tiles Website &bull; ${new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
              </p>
            </td>
          </tr>

          <!-- Enquiry Details Table -->
          <tr>
            <td style="padding:24px 24px 12px;">
              <table width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;border-collapse:collapse;">
                ${rowsHtml}
              </table>
            </td>
          </tr>

          <!-- Quick Action Bar -->
          <tr>
            <td style="padding:12px 24px 28px;text-align:center;">
              <a href="tel:${esc(data.phone)}" style="display:inline-block;background-color:#00A8E8;color:#ffffff;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;padding:12px 22px;border-radius:8px;margin:4px;">
                Call Customer
              </a>
              <a href="mailto:${esc(data.email)}" style="display:inline-block;background-color:#0F1722;color:#ffffff;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;padding:12px 22px;border-radius:8px;margin:4px;">
                Reply by Email
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color:#050507;padding:18px 24px;text-align:center;color:rgba(255,255,255,0.6);font-size:11px;line-height:1.6;">
              <strong style="color:#ffffff;">Super Tiles &amp; Marble Pvt. Ltd.</strong><br/>
              904, Marathon Icon, Lower Parel (W), Mumbai - 400013 &bull; +91 91089 97242
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

/**
 * Collects standardized enquiry fields from any matching form.
 */
window.collectEnquiryFormData = function (form) {
  const get = (name) => {
    const el = form.querySelector(`[name="${name}"]`);
    return el ? el.value.trim() : "";
  };
  return {
    requestType: get("requestType") || "I want price quote",
    productName: get("productName"),
    name: get("name"),
    phone: get("phone"),
    email: get("email"),
    headquarter: get("headquarter"),
    businessLocation: get("businessLocation"),
    qty: get("qty"),
    qtyUnit: get("qtyUnit") || "Sq. Ft.",
    deliveryLocation: get("deliveryLocation"),
    remarks: get("remarks")
  };
};

/**
 * Unified form submit handler (Contact Page + Product Modal).
 */
window.handleEnquirySubmit = async function (event, successBoxId) {
  event.preventDefault();
  const form = event.target;
  const data = window.collectEnquiryFormData(form);
  const htmlEmail = window.buildEnquiryEmailHTML(data);
  const cfg = window.SUPER_ENQUIRY_CONFIG;

  const btn = form.querySelector('button[type="submit"]');
  const origText = btn ? btn.textContent : "";
  if (btn) {
    btn.disabled = true;
    btn.textContent = "SENDING ENQUIRY...";
  }

  try {
    // 1. If EmailJS CDN is configured
    if (window.emailjs && cfg.emailJsPublicKey && cfg.emailJsServiceId && cfg.emailJsTemplateId) {
      window.emailjs.init(cfg.emailJsPublicKey);
      await window.emailjs.send(cfg.emailJsServiceId, cfg.emailJsTemplateId, {
        to_email: cfg.ownerEmail,
        ...data,
        html_message: htmlEmail
      });
    }
    // 2. Or if a Node/Nodemailer backend endpoint is configured
    else if (cfg.backendEndpoint) {
      await fetch(cfg.backendEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: cfg.ownerEmail, data, html: htmlEmail })
      });
    }
    // 3. Local preview / ready state (stores last formatted email in window for inspection)
    window.__LAST_ENQUIRY_DATA = data;
    window.__LAST_ENQUIRY_HTML = htmlEmail;

    const box = document.getElementById(successBoxId);
    if (box) box.classList.remove("hidden");
    form.reset();
    if (data.productName) {
      const prodInput = form.querySelector('[name="productName"]');
      if (prodInput) prodInput.value = data.productName;
    }
  } catch (err) {
    console.error("Enquiry send error:", err);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = origText;
    }
  }
};

/**
 * Injects & opens the Product Enquiry Popup Modal on product-detail.html.
 */
window.openProductEnquiryModal = function (product) {
  let modal = document.getElementById("productEnquiryModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "productEnquiryModal";
    modal.setAttribute("data-lenis-prevent", "");
    modal.className = "fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto overscroll-contain";
    modal.innerHTML = `
      <div class="relative w-full max-w-2xl rounded-2xl bg-gradient-to-b from-[#0F1722] to-[#090d14] text-white border border-white/15 shadow-2xl p-6 sm:p-8 my-8">
        <button type="button" id="closeEnquiryModalBtn" aria-label="Close modal"
          class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-[#00A8E8] text-white flex items-center justify-center transition-colors text-lg">
          &times;
        </button>

        <div class="flex items-center gap-4 pb-5 mb-5 border-b border-white/10">
          <img id="modalProdImg" src="" alt="Product" class="w-16 h-16 rounded-xl object-cover border border-white/15 bg-white shrink-0" />
          <div>
            <span id="modalProdCat" class="font-mono text-[10px] uppercase tracking-[0.22em] text-[#00A8E8]">PRODUCT ENQUIRY</span>
            <h3 id="modalProdTitle" class="font-display text-xl sm:text-2xl font-semibold text-white">Product Name</h3>
          </div>
        </div>

        <form onsubmit="handleEnquirySubmit(event, 'modalEnquirySuccess')" class="space-y-4">
          <div class="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Selected Product *</label>
              <input type="text" name="productName" id="modalProdInput" readonly
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030]/70 border border-[#00A8E8]/40 text-sm text-[#00A8E8] font-semibold focus:outline-none" />
            </div>
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Your Request *</label>
              <select name="requestType"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00A8E8]">
                <option value="I want price quote">I want price quote</option>
                <option value="Business Enquiry">Business Enquiry</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div class="grid sm:grid-cols-3 gap-3.5">
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Name *</label>
              <input type="text" name="name" required placeholder="Full Name"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#00A8E8]" />
            </div>
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Phone *</label>
              <input type="tel" name="phone" required placeholder="+91 98XXX XXXXX"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#00A8E8]" />
            </div>
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Email *</label>
              <input type="email" name="email" required placeholder="name@company.com"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#00A8E8]" />
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Headquarter *</label>
              <input type="text" name="headquarter" required placeholder="Headquarter City"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#00A8E8]" />
            </div>
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Business Location *</label>
              <input type="text" name="businessLocation" required placeholder="Business / Office Location"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#00A8E8]" />
            </div>
          </div>

          <div class="grid sm:grid-cols-3 gap-3.5">
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Quantity *</label>
              <input type="number" min="1" name="qty" required placeholder="e.g. 5000"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#00A8E8] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
            </div>
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Qty Type *</label>
              <select name="qtyUnit"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00A8E8]">
                <option value="Sq. Ft.">Sq. Ft.</option>
                <option value="Sq. Meter">Sq. Meter</option>
                <option value="Pieces">Pieces</option>
              </select>
            </div>
            <div>
              <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Delivery Location *</label>
              <input type="text" name="deliveryLocation" required placeholder="Site / Delivery City"
                class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#00A8E8]" />
            </div>
          </div>

          <div>
            <label class="block font-mono text-[10px] uppercase text-white/60 mb-1">Remarks</label>
            <textarea name="remarks" rows="2" placeholder="Thickness, colour shade, or delivery timeline..."
              class="w-full px-3.5 py-2.5 rounded-lg bg-[#162030] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#00A8E8]"></textarea>
          </div>

          <button type="submit"
            class="w-full bg-[#00A8E8] hover:bg-[#1eb8f5] text-white font-mono font-semibold text-xs uppercase tracking-[0.2em] py-3.5 rounded-lg transition-all shadow-lg hover:shadow-[#00A8E8]/30">
            SUBMIT ENQUIRY →
          </button>
        </form>

        <div id="modalEnquirySuccess"
          class="hidden mt-3 p-3 rounded-lg bg-[#8DC63F]/15 border border-[#8DC63F]/40 text-[#8DC63F] font-mono text-xs text-center">
          Thank you! Your product enquiry has been recorded. Our sales desk will contact you shortly.
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      if (window.lenis && typeof window.lenis.start === "function") window.lenis.start();
    };
    document.getElementById("closeEnquiryModalBtn").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (product) {
    document.getElementById("modalProdImg").src = product.image || "";
    document.getElementById("modalProdCat").textContent = `${product.categoryName || "PRODUCT"} ENQUIRY`;
    document.getElementById("modalProdTitle").textContent = product.name || "Product";
    document.getElementById("modalProdInput").value = product.name || "";
  }
  const box = document.getElementById("modalEnquirySuccess");
  if (box) box.classList.add("hidden");

  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  if (window.lenis && typeof window.lenis.stop === "function") window.lenis.stop();
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  if (window.gsap) {
    gsap.fromTo(modal.firstElementChild, { y: 24, scale: 0.97, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: "power3.out" });
  }
};
