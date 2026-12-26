/* =====================================================
   لفة سكر — LAFFET SOKKAR
   Central business configuration.
   ===================================================== */
export const businessConfig = {
  name: "لفة سكر",
  nameEn: "LAFFET SOKKAR",
  whatsappNumber: "201025146285", /* used only inside wa.me links; never printed on the page */
  currency: "EGP",
  whatsappEnabled: true,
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
  window.open(waUrl(message), "_blank", "noopener,noreferrer");
}
