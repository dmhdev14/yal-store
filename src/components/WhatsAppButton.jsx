import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export default function WhatsAppButton() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const waUrl = buildWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-4 right-3.5 z-30 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6 sm:gap-2.5">
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#28344D] bg-[#111A30]/95 text-[#A7B0C0] shadow-lg backdrop-blur-md transition-all hover:border-[#8B5CF6] hover:text-white sm:h-10 sm:w-10"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi admin melalui WhatsApp"
        className="group flex h-11 w-11 items-center justify-center gap-2 rounded-full border border-[#22C55E]/40 bg-[#16A34A] text-xs font-semibold text-white shadow-[0_8px_28px_rgba(22,163,74,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#15803D] sm:h-auto sm:w-auto sm:px-4 sm:py-3 sm:text-sm"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Chat Admin WA</span>
      </a>
    </div>
  );
}
