import { Clock, MessageCircle, Zap } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Katalog", href: "#katalog" },
  { label: "Cara Order", href: "#cara-order" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  const waUrl = buildWhatsAppUrl();
  const hasInstagram = Boolean(siteConfig.socialMedia?.instagram);
  const hasTiktok = Boolean(siteConfig.socialMedia?.tiktok);

  return (
    <footer className="border-t border-[#28344D] bg-[#070B16] pb-24 pt-10 sm:pb-12 sm:pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-gradient-to-br from-[#8B5CF6]/25 to-[#38BDF8]/15 sm:h-9 sm:w-9">
                <Zap className="h-4 w-4 text-[#F5C451] sm:h-5 sm:w-5" strokeWidth={2.4} />
              </span>
              <span className="font-['Space_Grotesk'] text-lg font-bold tracking-wider text-white sm:text-xl">
                {siteConfig.brandName}
              </span>
            </a>
            <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#A7B0C0] sm:mt-3 sm:text-sm">
              Partner top up Vilog Mobile Legends 100% legal dengan bukti
              Invoice Google Play via WhatsApp.
            </p>
          </div>

          {/* Navigation: horizontal wrap on mobile, stacked on desktop */}
          <div className="md:col-span-3">
            <h3 className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-white sm:text-sm">
              Navigasi
            </h3>
            <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 md:mt-3 md:flex-col md:gap-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-[#A7B0C0] transition-colors hover:text-white sm:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-wider text-white sm:text-sm">
              Kontak &amp; Operasional
            </h3>
            <div className="mt-2.5 space-y-2 text-xs text-[#A7B0C0] sm:mt-3 sm:space-y-2.5 sm:text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>Setiap hari: {siteConfig.operationalHours}</span>
              </div>
              <div>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#22C55E] transition-colors hover:text-[#4ADE80]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat Admin WhatsApp</span>
                </a>
              </div>
              {(hasInstagram || hasTiktok) && (
                <div className="flex flex-wrap gap-3 pt-1">
                  {hasInstagram && (
                    <a
                      href={siteConfig.socialMedia.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#A7B0C0] hover:text-white sm:text-sm"
                    >
                      Instagram
                    </a>
                  )}
                  {hasTiktok && (
                    <a
                      href={siteConfig.socialMedia.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#A7B0C0] hover:text-white sm:text-sm"
                    >
                      TikTok
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Disclaimer */}
        <div className="mt-8 border-t border-[#28344D]/80 pt-5 text-[11px] leading-relaxed text-[#A7B0C0] sm:mt-10 sm:pt-6 sm:text-xs">
          <p>© 2026 {siteConfig.brandName}. All Rights Reserved.</p>
          <p className="mt-1.5 text-[#A7B0C0]/80">
            {siteConfig.brandName} merupakan toko independen. Mobile Legends:
            Bang Bang dan seluruh aset merek terkait merupakan hak milik
            pemegang hak masing-masing.
          </p>
        </div>
      </div>
    </footer>
  );
}
