import { siteConfig } from "../config/siteConfig";
import { formatPrice } from "../data/products";

const sanitizePhoneNumber = (raw) => {
  const normalized = String(raw || "").replace(/[xX]/g, "0");
  const digits = normalized.replace(/[^\d]/g, "");
  return digits.length >= 8 ? digits : "6280000000000";
};

export const buildOrderMessage = ({
  product,
  loginMethod = "Moonton",
  orderType = "Order Pertama (Play 1-4 Match)",
  paymentMethod = "",
}) => {
  const method = paymentMethod.trim() || "Konfirmasi via Admin";

  return [
    `Halo ${siteConfig.brandName}, saya ingin order Vilog Mobile Legends (100% Legal Google Play):`,
    "",
    `• Produk: ${product.name}`,
    `• Detail: ${product.bonusInfo || "Vilog Legal"}`,
    `• Harga: ${formatPrice(product.price)}`,
    `• Login Via: ${loginMethod}`,
    `• Status Order: ${orderType}`,
    `• Metode Pembayaran: ${method}`,
    "",
    "Mohon info pembayaran & antreannya untuk saya kirimkan akses login dengan aman. Terima kasih!",
  ].join("\n");
};

export const buildWhatsAppUrl = (message = siteConfig.whatsappMessage) => {
  const phone = sanitizePhoneNumber(siteConfig.whatsappNumber);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
};

export const buildOrderWhatsAppUrl = (orderDetails) => {
  return buildWhatsAppUrl(buildOrderMessage(orderDetails));
};
