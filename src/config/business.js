/* =====================================================
   لفة سكر — LAFFET SOKKAR
   Central business configuration.

   ⚠️ DEMO NUMBER: 201000000000 is a demonstration value,
   NOT a verified business contact. Replace whatsapp.number
   with the real number (no plus, no spaces) before any
   real commercial orders are accepted.
   ===================================================== */
export const businessConfig = {
  name: "لفة سكر",
  nameEn: "LAFFET SOKKAR",
  whatsappNumber: "201000000000", // ⚠️ DEMO — replace before launch
  currency: "EGP",
  whatsappEnabled: true,          // set false to disable all order buttons
};

export const whatsappMessages = {
  general: "أهلاً لفة سكر ❤️، حابب أشوف المنيو وأطلب أوردر.",
  product: (productName) =>
    `أهلاً لفة سكر ❤️، عايز أطلب ${productName}. ممكن تفاصيل الطلب؟`,
};

/* Build official WhatsApp URL: https://wa.me/<number>?text=<encoded> */
export function waUrl(message) {
  return `https://wa.me/${businessConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* Open WhatsApp in a new tab (works Android / iPhone / desktop). */
export function waOpen(message) {
  window.open(waUrl(message), "_blank", "noopener");
}
