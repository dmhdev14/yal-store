import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { formatPrice } from "../data/products";
import { buildOrderMessage, buildOrderWhatsAppUrl } from "../utils/whatsapp";

const orderTypes = [
  "Order Pertama (Play 1–4 Match)",
  "Next Order (Tanpa Play)",
];

export default function QuickOrderModal({ product, onClose }) {
  const [loginMethod, setLoginMethod] = useState(
    siteConfig.loginMethods[0] || "Moonton"
  );
  const [orderType, setOrderType] = useState(orderTypes[0]);
  const [paymentMethod, setPaymentMethod] = useState(
    siteConfig.paymentMethods[0] || "QRIS"
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!product) return;
    setCopied(false);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = buildOrderWhatsAppUrl({
      product,
      loginMethod,
      orderType,
      paymentMethod,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyFormat = async () => {
    if (!product) return;
    const text = buildOrderMessage({
      product,
      loginMethod,
      orderType,
      paymentMethod,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-order-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050814]/80 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border border-[#28344D] bg-[#111A30] p-5 shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                  Order Vilog (100% Legal)
                </p>
                <h3
                  id="quick-order-title"
                  className="mt-1 font-['Space_Grotesk'] text-xl font-bold text-white"
                >
                  Detail Pemesanan
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal pemesanan"
                className="rounded-xl border border-[#28344D] bg-[#17223B] p-2 text-[#A7B0C0] transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Selected Product Summary */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-[#8B5CF6]/40 bg-[#17223B] p-4">
              <div>
                <p className="font-['Space_Grotesk'] text-base font-bold text-white">
                  {product.name}
                </p>
                <p className="mt-0.5 text-xs text-[#A7B0C0]">
                  {product.bonusInfo || `${product.diamonds} Diamonds`}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#A7B0C0]">Harga</p>
                <p className="font-['Space_Grotesk'] text-lg font-bold text-[#F5C451] tabular-nums">
                  {formatPrice(product.price)}
                </p>
              </div>
            </div>

            {product.badge === "COMBO" && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#F5C451]/35 bg-[#F5C451]/10 px-3.5 py-2.5 text-xs text-[#FDE68A]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C451]" />
                <span>
                  <strong>Info Combo:</strong> Elite Bundle harus digabung
                  dengan pembelian paket diamond atau bundle lainnya.
                </span>
              </div>
            )}

            <form onSubmit={handleWhatsAppSubmit} className="mt-4 space-y-4">
              {/* Login Platform */}
              <div>
                <p className="mb-2 text-xs font-semibold text-white">
                  Login Akun Via
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {siteConfig.loginMethods.map((method) => {
                    const active = loginMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setLoginMethod(method)}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition-all ${
                          active
                            ? "border-[#8B5CF6] bg-[#8B5CF6]/20 text-white shadow-[0_0_12px_rgba(139,92,246,0.22)]"
                            : "border-[#28344D] bg-[#0B1020] text-[#A7B0C0] hover:border-[#8B5CF6]/45 hover:text-white"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Order Status (First Order vs Next Order) */}
              <div>
                <p className="mb-2 text-xs font-semibold text-white">
                  Status Pemesanan
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {orderTypes.map((type) => {
                    const active = orderType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setOrderType(type)}
                        className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                          active
                            ? "border-[#38BDF8] bg-[#38BDF8]/15 text-white"
                            : "border-[#28344D] bg-[#0B1020] text-[#A7B0C0] hover:border-[#38BDF8]/45 hover:text-white"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment Method Chips */}
              <div>
                <p className="mb-2 text-xs font-semibold text-white">
                  Pilih Metode Pembayaran
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {siteConfig.paymentMethods.map((method) => {
                    const active = paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-medium transition-all ${
                          active
                            ? "border-[#8B5CF6] bg-[#8B5CF6]/20 text-white shadow-[0_0_12px_rgba(139,92,246,0.22)]"
                            : "border-[#28344D] bg-[#0B1020] text-[#A7B0C0] hover:border-[#8B5CF6]/45 hover:text-white"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Vilog Security & Match Note */}
              <div className="rounded-xl border border-[#28344D] bg-[#0B1020]/75 p-3 text-[11px] leading-relaxed text-[#A7B0C0]">
                <p className="flex items-start gap-1.5">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22C55E]" />
                  <span>
                    Demi keamanan, <strong className="text-white">jangan isi password di website</strong>. Data login hanya dikirim langsung via chat WhatsApp admin saat diproses, disertai bukti{" "}
                    <strong className="text-white">Invoice Google Play</strong>.
                  </span>
                </p>
              </div>

              {/* Actions */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Lanjut Pesan via WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyFormat}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#28344D] bg-[#17223B] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#38BDF8]/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#22C55E]" />
                      <span className="text-[#22C55E]">Format Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#A7B0C0]" />
                      <span>Salin Format Order</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
