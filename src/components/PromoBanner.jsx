import { ArrowDownRight, Flame } from "lucide-react";

export default function PromoBanner({ onSelectSpecialBundle }) {
  return (
    <section className="bg-[#0B1020] pb-10 pt-2 sm:pb-12 sm:pt-4 lg:pb-0 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#28344D] bg-gradient-to-br from-[#111A30] via-[#17223B] to-[#0B1020]">
          {/* Ambient glow behind promo artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-0 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#8B5CF6]/15 blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Left Content */}
            <div className="relative z-20 p-5 sm:p-8 lg:col-span-6 lg:py-12 lg:pl-12 lg:pr-4">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#F5C451]/35 bg-[#F5C451]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F5C451] sm:text-[11px]">
                <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>Special Bundle &amp; Twilight Pass</span>
              </div>

              <h2 className="mt-3 font-['Space_Grotesk'] text-xl font-bold leading-tight text-white sm:mt-4 sm:text-3xl lg:text-[34px]">
                MAU LEBIH HEMAT? PILIH SPECIAL BUNDLE!
              </h2>

              <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#A7B0C0] sm:mt-3 sm:text-base">
                Tersedia Epic Bundle, Elite Bundle (Combo), Twilight Pass, hingga
                1x WDP + 165 Diamond—semuanya 100% legal dengan bukti Invoice
                Google Play.
              </p>

              <div className="mt-4 sm:mt-6">
                <a
                  href="#katalog"
                  onClick={onSelectSpecialBundle}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:px-5 sm:py-3 sm:text-sm"
                >
                  <span>Cek Special Bundle</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right Artwork (Image Asset 2) */}
            <div className="relative lg:col-span-6 lg:h-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#111A30] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#17223B] lg:via-[#17223B]/30 lg:to-transparent"
              />
              <img
                src="/images/promo-character.webp"
                alt="Promo Special Bundle Mobile Legends Yal Store"
                loading="lazy"
                width={1280}
                height={720}
                className="promo-art-mask mx-auto h-40 w-full object-contain object-center px-3 pb-3 sm:h-56 lg:h-[340px] lg:object-right lg:p-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
