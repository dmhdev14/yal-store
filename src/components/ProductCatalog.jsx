import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { productCategories, products } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductCatalog({
  activeCategory,
  onCategoryChange,
  onSelectProduct,
}) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCat =
        activeCategory === "all" || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        String(item.diamonds).includes(q) ||
        (item.bonusInfo && item.bonusInfo.toLowerCase().includes(q)) ||
        (item.badge && item.badge.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="katalog" className="bg-[#0B1020] py-8 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#38BDF8] sm:text-xs">
              Katalog Vilog MLBB • Invoice Google Play
            </p>
            <h2 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              DIAMOND &amp; SPECIAL BUNDLE
            </h2>
            <p className="mt-1.5 max-w-xl text-xs text-[#A7B0C0] sm:mt-2 sm:text-base">
              Pilih nominal diamond atau Special Bundle sistem Vilog (Via Login)
              100% legal sesuai kebutuhanmu.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A7B0C0]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nominal (misal 275, bundle, wdp)..."
              aria-label="Cari paket diamond atau bundle"
              className="w-full rounded-xl border border-[#28344D] bg-[#111A30] py-2.5 pl-10 pr-9 text-xs text-white placeholder-[#A7B0C0]/70 transition-colors focus:border-[#8B5CF6] focus:outline-none sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#A7B0C0] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills: single-row horizontal scroll on mobile */}
        <div
          role="tablist"
          aria-label="Filter kategori produk"
          className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1 sm:mt-7 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {productCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onCategoryChange(cat.id)}
                className={`shrink-0 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:px-4 sm:text-sm ${
                  isActive
                    ? "border-[#8B5CF6] bg-[#8B5CF6]/20 text-white shadow-[0_0_16px_rgba(139,92,246,0.25)]"
                    : "border-[#28344D] bg-[#111A30] text-[#A7B0C0] hover:border-[#8B5CF6]/45 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#28344D] bg-[#111A30] px-6 py-10 text-center">
            <p className="font-['Space_Grotesk'] text-base font-semibold text-white">
              Paket tidak ditemukan
            </p>
            <p className="mt-1 text-sm text-[#A7B0C0]">
              Coba kata kunci lain atau tampilkan semua kategori produk.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                onCategoryChange("all");
              }}
              className="mt-4 rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-4 py-2 text-xs font-semibold text-white hover:bg-[#8B5CF6]/25"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
