import { CreditCard, FileCheck2, Gamepad2, ShieldCheck } from "lucide-react";
import { siteConfig } from "../config/siteConfig";

export default function TrustSection() {
  return (
    <section
      aria-label="Informasi layanan Vilog dan pembayaran"
      className="border-y border-[#28344D]/70 bg-[#111A30] py-4 sm:py-5"
    >
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3.5 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-4 lg:px-8">
        {/* Core Guarantees */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11px] sm:justify-start sm:gap-x-6 sm:text-sm">
          <div className="flex items-center gap-1.5 text-[#A7B0C0]">
            <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-[#F5C451] sm:h-4 sm:w-4" />
            <span>
              <strong className="font-semibold text-white">
                Invoice Google Play
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[#A7B0C0]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#22C55E] sm:h-4 sm:w-4" />
            <span>
              Login{" "}
              <strong className="font-semibold text-white">
                MT / FB / TT / Gmail
              </strong>
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-[#A7B0C0]">
            <Gamepad2 className="h-3.5 w-3.5 shrink-0 text-[#38BDF8] sm:h-4 sm:w-4" />
            <span>
              Play{" "}
              <strong className="font-semibold text-white">1–4 Match</strong>{" "}
              <span className="hidden sm:inline">(Next Order Tanpa Play)</span>
            </span>
          </div>
        </div>

        {/* Accepted Payments: 3-column symmetrical grid on mobile */}
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#A7B0C0] sm:mr-1 sm:text-xs">
            <CreditCard className="h-3.5 w-3.5 text-[#8B5CF6]" />
            Metode Pembayaran:
          </span>
          <div className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
            {siteConfig.paymentMethods.map((method) => (
              <span
                key={method}
                className="truncate rounded-lg border border-[#28344D] bg-[#17223B] px-2 py-1 text-center text-[11px] font-medium text-white sm:px-2.5 sm:text-xs"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
