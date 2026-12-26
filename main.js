/* لفة سكر — main.js
   WhatsApp integration via central config: src/config/business.js */
import { PRODUCTS, GALLERY } from "./products.js";
import { businessConfig, whatsappMessages, waUrl } from "./src/config/business.js";

/* ---------- helpers ---------- */
const $ = (sel) => document.querySelector(sel);

/* Escape every value that reaches innerHTML, so a stray < or " in the data
   can never become markup. Data is static today; this keeps it that way. */
const esc = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const waEnabled = businessConfig.whatsappEnabled && !!businessConfig.whatsappNumber;
const generalWaHref = waEnabled ? waUrl(whatsappMessages.general) : "#contact";

/* ---------- WhatsApp CTAs ---------- */
function bindWhatsAppLink(el, message) {
  if (!el) return;
  if (waEnabled) {
    el.href = waUrl(message);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  } else {
    el.href = "#contact";
    el.removeAttribute("target");
    el.removeAttribute("rel");
  }
}

bindWhatsAppLink($("#navOrderBtn"), whatsappMessages.general);
bindWhatsAppLink($("#heroOrderBtn"), whatsappMessages.general);
bindWhatsAppLink($("#waOrderBtn"), whatsappMessages.general);

const waFloat = $("#waFloat");
if (waFloat) {
  if (waEnabled) {
    bindWhatsAppLink(waFloat, whatsappMessages.general);
    waFloat.hidden = false;
  } else {
    waFloat.hidden = true;
  }
}

/* ---------- menu ---------- */
const menuGrid = $("#menuGrid");
menuGrid.innerHTML = PRODUCTS.map((p) => {
  const orderHref = waEnabled ? waUrl(whatsappMessages.product(p.name)) : "#contact";
  const ctaAttr = waEnabled
    ? `href="${orderHref}" target="_blank" rel="noopener noreferrer"`
    : `href="#contact" aria-disabled="true"`;
  return `
  <article class="product-card">
    <div class="product-media">
      <img
        src="${esc(p.img)}"
        srcset="${esc(p.img480)} 480w, ${esc(p.img)} 800w"
        sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 1024px) 45vw, 350px"
        alt="${esc(p.alt)}"
        width="800"
        height="600"
        loading="lazy"
        decoding="async">
    </div>
    <div class="product-body">
      <h3>${esc(p.name)}</h3>
      <p class="desc">${esc(p.desc)}</p>
      <div class="product-foot">
        <span class="price">${esc(p.price)} ج.م</span>
        <a class="order-btn" ${ctaAttr} data-product="${esc(p.name)}" aria-label="اطلب ${esc(p.name)} عبر واتساب">
          اطلب الآن
        </a>
      </div>
    </div>
  </article>
`;
}).join("");

/* ---------- gallery ---------- */
$("#galleryGrid").innerHTML = GALLERY.map((g) => `
  <figure class="gallery-item">
    <img src="${esc(g.src)}" alt="${esc(g.alt)}" width="640" height="640" loading="lazy" decoding="async">
  </figure>
`).join("");

/* ---------- contact info ---------- */
const CONTACT = {
  area: "شربين - الدقهلية، مصر",
  delivery: "توصيل داخل شربين والمناطق المجاورة",
  hours: "يوميًا من 2:00 عصرًا حتى 11:00 مساءً",
};
$("#locValue").textContent = CONTACT.area;
$("#hoursValue").textContent = CONTACT.hours;
$("#deliveryValue").textContent = CONTACT.delivery;

const waPhoneEl = $("#waPhoneValue");
if (waPhoneEl) {
  bindWhatsAppLink(waPhoneEl, whatsappMessages.general);
}

/* footer social */
const socials = document.querySelectorAll("[data-social]");
for (const a of socials) {
  const key = a.dataset.social;
  if (key === "whatsapp" && waEnabled) {
    a.href = generalWaHref;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.removeAttribute("hidden");
  }
}

/* ---------- mobile menu ---------- */
const menuBtn = $("#menuBtn");
const mobileMenu = $("#mobileMenu");

function setMenuState(open) {
  mobileMenu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
}

function closeMenu(returnFocus) {
  if (!mobileMenu.classList.contains("open")) return;
  setMenuState(false);
  if (returnFocus) menuBtn.focus();
}

menuBtn.addEventListener("click", () => {
  setMenuState(!mobileMenu.classList.contains("open"));
});

/* close after choosing a destination */
mobileMenu.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu(false);
});

/* Escape closes the menu and returns focus to its button */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu(true);
});

/* a click/tap outside the menu closes it */
document.addEventListener("click", (e) => {
  if (!mobileMenu.classList.contains("open")) return;
  if (menuBtn.contains(e.target) || mobileMenu.contains(e.target)) return;
  closeMenu(false);
});

/* ---------- skip link ---------- */
const skip = document.querySelector(".skip-link");
skip.removeAttribute("hidden");
skip.style.cssText = "position:absolute;inset-inline-start:-9999px;top:0;z-index:999;background:var(--primary);color:#fff;padding:8px 16px;border-radius:0 0 8px 8px;";
skip.addEventListener("focus", () => (skip.style.insetInlineStart = "0"));
skip.addEventListener("blur", () => (skip.style.insetInlineStart = "-9999px"));

/* ---------- year ---------- */
$("#year").textContent = new Date().getFullYear();
