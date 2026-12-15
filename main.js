/* لفة سكر — main.js
   WhatsApp integration via central config: src/config/business.js
   ⚠️ Demo number — replace businessConfig.whatsappNumber before commercial launch. */
import { PRODUCTS, GALLERY } from "./products.js";
import { businessConfig, whatsappMessages, waUrl, waOpen } from "./src/config/business.js";

/* ---------- helpers ---------- */
const $ = (sel) => document.querySelector(sel);

function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 4000);
}

const waEnabled = businessConfig.whatsappEnabled && !!businessConfig.whatsappNumber;
const DEMO_NUMBER = businessConfig.whatsappNumber === "201000000000";

/* Show demo notice unless number replaced */
if (DEMO_NUMBER) {
  $("#setupNote").hidden = false;
}

/* ---------- menu ---------- */
const menuGrid = $("#menuGrid");
menuGrid.innerHTML = PRODUCTS.map((p) => `
  <article class="product-card">
    <img src="${p.img}" alt="${p.alt}" width="800" height="600" loading="lazy">
    <div class="product-body">
      <span class="demo-tag">سعر وصورة تجريبية للعرض</span>
      <h3>${p.name}</h3>
      <p class="desc">${p.desc}</p>
      <div class="product-foot">
        <span class="price">${p.price} ج.م</span>
        <button class="order-btn" data-product="${p.name}" ${waEnabled ? "" : "disabled"}>
          اطلب الآن
        </button>
      </div>
    </div>
  </article>
`).join("");

/* ---------- gallery ---------- */
$("#galleryGrid").innerHTML = GALLERY.map((g) => `
  <img src="${g.src}" alt="${g.alt}" width="640" height="640" loading="lazy">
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

/* ---------- WhatsApp actions ---------- */
$("#waOrderBtn").addEventListener("click", () => {
  waOpen(whatsappMessages.general);
});

menuGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".order-btn");
  if (!btn || btn.disabled) return;
  waOpen(whatsappMessages.product(btn.dataset.product));
});

/* floating button */
const waFloat = $("#waFloat");
if (waEnabled) {
  waFloat.href = waUrl(whatsappMessages.general);
  waFloat.hidden = false;
}

/* footer social */
const socials = document.querySelectorAll("[data-social]");
for (const a of socials) {
  const key = a.dataset.social;
  if (key === "whatsapp" && waEnabled) {
    a.href = waUrl(whatsappMessages.general);
    a.removeAttribute("hidden");
  }
}

/* ---------- mobile menu ---------- */
const menuBtn = $("#menuBtn");
const mobileMenu = $("#mobileMenu");
menuBtn.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
});
mobileMenu.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    mobileMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

/* ---------- skip link ---------- */
const skip = document.querySelector(".skip-link");
skip.removeAttribute("hidden");
skip.style.cssText = "position:absolute;inset-inline-start:-9999px;top:0;z-index:999;background:var(--primary);color:#fff;padding:8px 16px;border-radius:0 0 8px 8px;";
skip.addEventListener("focus", () => (skip.style.insetInlineStart = "0"));
skip.addEventListener("blur", () => (skip.style.insetInlineStart = "-9999px"));

/* ---------- year ---------- */
$("#year").textContent = new Date().getFullYear();
