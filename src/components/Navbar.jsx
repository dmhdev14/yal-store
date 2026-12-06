import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X, Zap } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Katalog Diamond", href: "#katalog" },
  { label: "Cara Order", href: "#cara-order" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const waUrl = buildWhatsAppUrl();

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#28344D]/80 bg-[#0B1020]/80 backdrop-blur-md">
        <nav
          aria-label="Navigasi utama"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          <a
            href="#home"
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-gradient-to-br from-[#8B5CF6]/25 to-[#38BDF8]/15 shadow-[0_0_18px_rgba(139,92,246,0.28)] transition-transform duration-200 group-hover:scale-105">
              <Zap className="h-5 w-5 text-[#F5C451]" strokeWidth={2.4} />
            </span>
            <span className="font-['Space_Grotesk'] text-lg font-bold tracking-wider text-white sm:text-xl">
              {siteConfig.brandName}
            </span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-[#A7B0C0] transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#28344D] bg-[#111A30] text-white transition-colors hover:border-[#8B5CF6]/60 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Left-side Translucent Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Soft Translucent Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#050814]/40 backdrop-blur-[2px]"
            />

            {/* Translucent Left Drawer Panel */}
            <motion.aside
              aria-label="Menu navigasi mobile"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 flex w-[275px] max-w-[82vw] flex-col justify-between border-r border-white/10 bg-[#0B1020]/60 p-5 shadow-[8px_0_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <a
                    href="#home"
                    onClick={handleLinkClick}
                    className="flex items-center gap-2.5"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-gradient-to-br from-[#8B5CF6]/25 to-[#38BDF8]/15">
                      <Zap className="h-4 w-4 text-[#F5C451]" strokeWidth={2.4} />
                    </span>
                    <span className="font-['Space_Grotesk'] text-base font-bold tracking-wider text-white">
                      {siteConfig.brandName}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Tutup menu"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#A7B0C0] transition-colors hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Drawer Links */}
                <ul className="mt-4 flex flex-col gap-1.5">
                  {navLinks.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={handleLinkClick}
                        className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Drawer Bottom CTA */}
              <div className="border-t border-white/10 pt-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] px-4 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Hubungi Admin WA</span>
                </a>
                <p className="mt-2.5 text-center text-[11px] text-[#A7B0C0]/80">
                  Jam Buka: {siteConfig.operationalHours}
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
