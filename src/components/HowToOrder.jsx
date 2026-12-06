import { siteConfig } from "../config/siteConfig";

const steps = [
  {
    number: "01",
    title: "Pilih Diamond / Bundle",
    description:
      "Pilih nominal diamond atau Special Bundle (Epic, Elite Combo, Twilight Pass, WDP) di katalog.",
  },
  {
    number: "02",
    title: "Pilih Login & Metode Bayar",
    description:
      "Pilih platform login (MT / FB / TT / Gmail), status order, dan metode pembayaran di modal order.",
  },
  {
    number: "03",
    title: "Kirim Order di WhatsApp",
    description:
      "Kirim format order ke admin & serahkan akses login. Order pertama play 1–4 match; next order tanpa play.",
  },
  {
    number: "04",
    title: "Terima Diamond & Invoice",
    description:
      "Proses 100% legal dengan bukti Invoice Google Play dikirim ke WhatsApp. Data akun 100% aman.",
  },
];

export default function HowToOrder() {
  return (
    <section
      id="cara-order"
      className="border-t border-[#28344D]/70 bg-[#111A30] py-10 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#38BDF8] sm:text-xs">
            Panduan &amp; Ketentuan Vilog
          </p>
          <h2 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            CARA ORDER VILOG
          </h2>
          <p className="mt-1.5 text-xs text-[#A7B0C0] sm:mt-2 sm:text-base">
            Alur pemesanan Vilog 100% legal dengan Invoice Google Play di{" "}
            {siteConfig.brandName}.
          </p>
        </div>

        {/* Mobile: compact horizontal rows; Desktop: 4-col cards */}
        <div className="relative mt-6 grid grid-cols-1 gap-2.5 sm:mt-9 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex items-start gap-3.5 rounded-2xl border border-[#28344D] bg-[#17223B]/80 p-3.5 sm:block sm:p-5"
            >
              <div className="flex shrink-0 items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-gradient-to-br from-[#8B5CF6]/25 to-[#38BDF8]/15 font-['Space_Grotesk'] text-xs font-bold text-[#F5C451] sm:h-10 sm:w-10 sm:text-sm">
                  {step.number}
                </span>
                {index < steps.length - 1 && (
                  <span className="hidden text-xs font-medium tracking-widest text-[#28344D] lg:inline">
                    •••&gt;
                  </span>
                )}
              </div>

              <div className="min-w-0 sm:mt-4">
                <h3 className="font-['Space_Grotesk'] text-sm font-semibold text-white sm:text-base">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#A7B0C0] sm:mt-2 sm:text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Vilog Important Notes Strip */}
        <div className="mt-5 rounded-2xl border border-[#28344D] bg-[#0B1020]/70 px-4 py-3.5 text-xs leading-relaxed text-[#A7B0C0] sm:px-5">
          <strong className="text-white">Catatan Vilog:</strong> Play 1–4 match
          hanya untuk order pertama (menang/kalah hanya bonus). Next order tidak
          perlu play, kecuali jika terkena limit pembelian maka dilakukan play
          ulang.
        </div>
      </div>
    </section>
  );
}
