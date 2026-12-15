/* لفة سكر — main.js (demo prototype) */
import { PRODUCTS, GALLERY } from "./products.js";

const CONFIG_URL = "./config.json";

/* ---------- helpers ---------- */
const $ = (sel) => document.querySelector(sel);

function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 4000);
}

/* ---------- load config ---------- */
let config = null;
try {
  config = await (await fetch(CONFIG_URL)).json();
} catch {
  showToast("تعذر تحميل ملف الإعداد config.json");
}

const waEnabled = !!(config?.whatsapp?.international_number);
const waBase = waEnabled
  ? `https://wa.me/${config.whatsapp.international_number}?text=${encodeURIComponent(config.whatsapp_message || "")}`
  : null;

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

/* ---------- contact info from config ---------- */
if (config?.location) {
  $("#locValue").textContent = config.location.area || $("#locValue").textContent;
  $("#hoursValue").textContent = config.location.hours || $("#hoursValue").textContent;
  $("#deliveryValue").textContent = config.location.delivery || $("#deliveryValue").textContent;
}

/* ---------- WhatsApp actions ---------- */
function waOpen(msg) {
  if (!waEnabled) {
    showToast("الطلب غير مفعّل حاليًا — الرقم الحقيقي لسه مش متضاف في config.json");
    return;
  }
  window.open(`${waBase}${encodeURIComponent(msg)}`, "_blank", "noopener");
}

$("#waOrderBtn").addEventListener("click", () => waOpen(""));
menuGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".order-btn");
  if (!btn || btn.disabled) return;
  waOpen(`أهلاً لفة سكر ❤️، حابب أطلب: ${btn.dataset.product}`);
});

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

/* ---------- footer social links ---------- */
if (config?.social) {
  for (const a of document.querySelectorAll("[data-social]")) {
    const key = a.dataset.social;
    if (key === "whatsapp") {
      if (waEnabled) { a.href = waBase; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("hidden"); }
      continue;
    }
    const url = config.social[`${key}_url`];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; a.removeAttribute("hidden"); }
  }
}

/* ---------- skip link ---------- */
const skip = document.querySelector(".skip-link");
skip.removeAttribute("hidden");
skip.style.cssText = "position:absolute;inset-inline-start:-9999px;top:0;z-index:999;background:var(--primary);color:#fff;padding:8px 16px;border-radius:0 0 8px 8px;";
skip.addEventListener("focus", () => (skip.style.insetInlineStart = "0"));
skip.addEventListener("blur", () => (skip.style.insetInlineStart = "-9999px"));

/* ---------- year ---------- */
$("#year").textContent = new Date().getFullYear();

/* ---------- hide reviews section if configured ---------- */
if (config?.reviews?.show_section === false) {
  /* section stays visible with honest empty state — no change needed */
}
