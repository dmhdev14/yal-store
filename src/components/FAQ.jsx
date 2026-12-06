import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "../config/siteConfig";
import { faqItems } from "../data/faq";

export default function FAQ() {
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-[#28344D]/70 bg-[#0B1020] py-10 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#38BDF8] sm:text-xs">
            Pertanyaan Umum
          </p>
          <h2 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            FREQUENTLY ASKED QUESTIONS
          </h2>
          <p className="mt-1.5 text-xs text-[#A7B0C0] sm:mt-2 sm:text-base">
            Informasi penting seputar pemesanan diamond dan layanan{" "}
            {siteConfig.brandName}.
          </p>
        </div>

        <div className="mt-6 space-y-2.5 sm:mt-9 sm:space-y-3">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? "border-[#8B5CF6]/60 bg-[#17223B]"
                    : "border-[#28344D] bg-[#111A30] hover:border-[#8B5CF6]/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:gap-4 sm:px-5 sm:py-4"
                >
                  <span className="font-['Space_Grotesk'] text-xs font-semibold leading-snug text-white sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#A7B0C0] transition-transform duration-200 sm:h-5 sm:w-5 ${
                      isOpen ? "rotate-180 text-[#8B5CF6]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#28344D]/70 px-4 pb-3.5 pt-2.5 text-xs leading-relaxed text-[#A7B0C0] sm:px-5 sm:pb-4 sm:pt-3 sm:text-sm">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
