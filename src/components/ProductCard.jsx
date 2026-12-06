import { Gem, Package, ShoppingBag } from "lucide-react";
import { formatPrice } from "../data/products";

const badgeStyles = {
  "BEST SELLER": "border-[#F5C451]/45 bg-[#F5C451]/15 text-[#F5C451]",
  POPULAR: "border-[#8B5CF6]/45 bg-[#8B5CF6]/20 text-[#C4B5FD]",
  COMBO: "border-[#F5C451]/45 bg-[#F5C451]/10 text-[#FDE68A]",
  HEMAT: "border-[#22C55E]/45 bg-[#22C55E]/15 text-[#4ADE80]",
};

export default function ProductCard({ product, onSelect }) {
  const isBundle = product.category === "bundle";
  const isHighlighted = product.badge === "BEST SELLER" || isBundle;
  const Icon = isBundle ? Package : Gem;

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-2xl border p-3 transition-all duration-200 hover:-translate-y-1 sm:p-5 ${
        isHighlighted
          ? "border-[#8B5CF6]/60 bg-gradient-to-b from-[#1A2644] to-[#131C33] shadow-[0_8px_30px_rgba(139,92,246,0.14)] hover:border-[#F5C451]/60"
          : "border-[#28344D] bg-[#17223B]/90 hover:border-[#8B5CF6]/55 hover:shadow-[0_10px_28px_rgba(11,16,32,0.65)]"
      }`}
    >
      <div>
        {/* Top Row: Icon + Badge */}
        <div className="flex items-start justify-between gap-1.5">
          <div
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border sm:h-11 sm:w-11 ${
              isBundle
                ? "border-[#F5C451]/35 bg-[#F5C451]/10 text-[#F5C451] shadow-[0_0_16px_rgba(245,196,81,0.18)]"
                : "border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.18)]"
            }`}
          >
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>

          {product.badge && (
            <span
              className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-wide sm:px-2.5 sm:text-[11px] ${
                badgeStyles[product.badge] ||
                "border-[#28344D] bg-[#111A30] text-[#A7B0C0]"
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Product Name & Info */}
        <h3 className="mt-2.5 font-['Space_Grotesk'] text-[13px] font-bold leading-snug text-white sm:mt-3.5 sm:text-base">
          {product.name}
        </h3>
        <p className="mt-0.5 text-[11px] leading-snug text-[#A7B0C0] sm:mt-1 sm:text-xs">
          {product.bonusInfo || `${product.diamonds} Diamonds`}
        </p>
      </div>

      {/* Price & Action */}
      <div className="mt-3 border-t border-[#28344D]/80 pt-2.5 sm:mt-4 sm:pt-3.5">
        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
          <p className="font-['Space_Grotesk'] text-[15px] font-bold text-white tabular-nums sm:text-xl">
            {formatPrice(product.price)}
          </p>
          {product.originalPrice && (
            <span className="text-[10px] text-[#A7B0C0]/75 line-through tabular-nums sm:text-xs">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] px-2.5 py-2 text-xs font-semibold text-white shadow-[0_4px_16px_rgba(139,92,246,0.28)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] sm:mt-3 sm:px-3 sm:py-2.5 sm:text-sm"
        >
          <ShoppingBag className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          <span className="whitespace-nowrap">Pesan Sekarang</span>
        </button>
      </div>
    </article>
  );
}
