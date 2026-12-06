import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Gem, Package } from "lucide-react";
import { siteConfig } from "../config/siteConfig";

export default function Hero({ onSelectCategory }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B1020] pb-8 pt-6 sm:pb-14 sm:pt-12 lg:flex lg:min-h-[600px] lg:items-center lg:py-16"
    >
      {/* Subtle Masked Arena Grid */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0"
      />

      {/* Balanced Dual-Tone Atmospheric Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-8 h-[360px] w-[360px] rounded-full bg-[#8B5CF6]/16 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-[#38BDF8]/12 blur-[140px]"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Copy, Price Anchors & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="order-1 lg:col-span-6"
        >
          {/* Status Eyebrow Pill */}
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#8B5CF6]/40 bg-[#131C33]/90 px-3.5 py-1.5 text-[10px] font-semibold tracking-wider text-[#E2E8F0] shadow-[0_0_20px_rgba(139,92,246,0.15)] backdrop-blur-sm sm:text-xs">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            <span className="truncate">
              VILOG MLBB • 100% LEGAL INVOICE GOOGLE PLAY
            </span>
          </div>

          <h1 className="mt-4 font-['Space_Grotesk'] text-[28px] font-bold leading-[1.12] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[54px]">
            TOP UP VILOG MLBB{" "}
            <span className="bg-gradient-to-r from-[#F5C451] via-[#FDE68A] to-[#38BDF8] bg-clip-text text-transparent">
              LEBIH HEMAT &amp; LEGAL.
            </span>
          </h1>

          <p className="mt-3.5 max-w-xl text-[13px] leading-relaxed text-[#A7B0C0] sm:mt-4 sm:text-base lg:text-[17px]">
            Layanan top up Mobile Legends via login (MT / FB / TT / Gmail)
            bersama{" "}
            <span className="font-semibold text-white">
              {siteConfig.brandName}
            </span>
            . 100% legal dengan bukti Invoice Google Play resmi.
          </p>

          {/* Compact Interactive Price Anchors */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:max-w-md sm:gap-3">
            <a
              href="#katalog"
              onClick={() => onSelectCategory?.("bundle")}
              className="group flex items-center gap-2.5 rounded-2xl border border-[#28344D] bg-[#111A30]/85 px-3.5 py-2.5 transition-all duration-200 hover:border-[#F5C451]/50 hover:bg-[#17223B]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#F5C451]/30 bg-[#F5C451]/10 text-[#F5C451]">
                <Package className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-medium text-[#A7B0C0] sm:text-[11px]">
                  Special Bundle
                </p>
                <p className="font-['Space_Grotesk'] text-xs font-bold text-white tabular-nums sm:text-sm">
                  Mulai Rp13.000
                </p>
              </div>
            </a>

            <a
              href="#katalog"
              onClick={() => onSelectCategory?.("hemat")}
              className="group flex items-center gap-2.5 rounded-2xl border border-[#28344D] bg-[#111A30]/85 px-3.5 py-2.5 transition-all duration-200 hover:border-[#38BDF8]/50 hover:bg-[#17223B]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                <Gem className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-medium text-[#A7B0C0] sm:text-[11px]">
                  275 – 6000 DM
                </p>
                <p className="font-['Space_Grotesk'] text-xs font-bold text-white tabular-nums sm:text-sm">
                  Mulai Rp63.000
                </p>
              </div>
            </a>
          </div>

          {/* Balanced CTA Pair */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:items-center sm:gap-3.5">
            <a
              href="#katalog"
              onClick={() => onSelectCategory?.("all")}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6366F1] px-4 py-3 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_28px_rgba(139,92,246,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:px-6 sm:py-3.5 sm:text-base"
            >
              <span>Lihat Katalog</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#cara-order"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#28344D] bg-[#111A30]/80 px-4 py-3 text-xs font-semibold text-[#E2E8F0] backdrop-blur-sm transition-all duration-200 hover:border-[#38BDF8]/55 hover:bg-[#17223B] hover:text-white sm:px-6 sm:py-3.5 sm:text-base"
            >
              <BookOpen className="h-4 w-4 text-[#38BDF8]" />
              <span>Cara Order</span>
            </a>
          </div>
        </motion.div>

        {/* Right Character Arena Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="relative order-2 flex items-center justify-center lg:col-span-6"
        >
          <div className="relative flex w-full max-w-[600px] items-center justify-center">
            {/* Dual-Tone Arena Spotlight Behind Character (Gold for Sword + Ice Blue for Spear) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[18%] top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-[#F5C451]/18 blur-[95px] sm:h-72 sm:w-72"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[12%] top-[44%] h-56 w-56 -translate-y-1/2 rounded-full bg-[#38BDF8]/18 blur-[100px] sm:h-72 sm:w-72"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/22 blur-[90px] sm:h-80 sm:w-80"
            />

            {/* Subtle Celestial Pedestal Rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[210px] w-[210px] rounded-full border border-[#F5C451]/15 sm:h-[310px] sm:w-[310px] lg:h-[360px] lg:w-[360px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-dashed border-[#38BDF8]/15 sm:h-[365px] sm:w-[365px] lg:h-[420px] lg:w-[420px]"
            />

            {/* Full-Body Transparent Character Artwork */}
            <img
              src="/images/hero-character.webp"
              alt={`Hero Mobile Legends — Ilustrasi Utama ${siteConfig.brandName}`}
              width={1280}
              height={722}
              className="relative z-10 mx-auto max-h-[260px] w-full object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)] sm:max-h-[360px] lg:max-h-[460px]"
            />

            {/* Subtle Horizon Ground Glow Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-1/2 z-10 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#F5C451]/40 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
