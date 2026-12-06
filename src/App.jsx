import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import PromoBanner from "./components/PromoBanner";
import ProductCatalog from "./components/ProductCatalog";
import QuickOrderModal from "./components/QuickOrderModal";
import HowToOrder from "./components/HowToOrder";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleSelectSpecialBundle = () => {
    setActiveCategory("bundle");
  };

  return (
    <div className="min-h-screen bg-[#0B1020] text-white">
      {showLoader && <LoadingScreen onComplete={() => setShowLoader(false)} />}
      <Navbar />

      <main className="pt-16">
        <Hero onSelectCategory={setActiveCategory} />
        <TrustSection />

        {/* Mobile: Katalog lebih dulu agar pembeli langsung lihat harga; Desktop: Promo Banner -> Katalog */}
        <div className="flex flex-col">
          <div className="order-2 lg:order-1">
            <PromoBanner onSelectSpecialBundle={handleSelectSpecialBundle} />
          </div>
          <div className="order-1 lg:order-2">
            <ProductCatalog
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onSelectProduct={setSelectedProduct}
            />
          </div>
        </div>

        <HowToOrder />
        <FAQ />
      </main>

      <Footer />
      <WhatsAppButton />

      <QuickOrderModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
