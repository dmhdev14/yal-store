import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "../config/siteConfig";

const loadingTips = [
  "Menyiapkan katalog Vilog MLBB...",
  "Memuat Diamond & Special Bundle...",
  "100% Legal dengan Invoice Google Play!",
];

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const duration = prefersReduced ? 350 : 1450;
    const startTime = performance.now();
    let rafId;
    let closeTimer;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const tick = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth easeOutCubic progress curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = prevOverflow;
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(closeTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleSkip = () => {
    setProgress(100);
    setVisible(false);
    document.body.style.overflow = "";
  };

  const tipIndex = progress < 40 ? 0 : progress < 85 ? 1 : 2;

  return (
    <AnimatePresence onExitComplete={() => onCompleteRef.current?.()}>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Memuat halaman ${siteConfig.brandName}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#060A16] px-6 text-center"
        >
          {/* Ambient Arena Radial Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28),rgba(56,189,248,0.12)_48%,transparent_72%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5C451]/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/50 to-transparent"
          />

          {/* Center Emblem + Brand */}
          <div className="relative z-10 flex w-full max-w-sm flex-col items-center">
            {/* MLBB-style Celestial Diamond Emblem */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              {/* Outer rotating ring */}
              <motion.svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="18 10 6 10"
                />
                <defs>
                  <linearGradient id="ringGrad" x1="0" y1="0" x2="100" y2="100">
                    <stop offset="0%" stopColor="#F5C451" />
                    <stop offset="50%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#38BDF8" />
                  </linearGradient>
                </defs>
              </motion.svg>

              {/* Inner counter-rotating diamond frame */}
              <motion.div
                animate={{ scale: [0.96, 1.04, 0.96] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="flex h-14 w-14 rotate-45 items-center justify-center rounded-xl border border-[#F5C451]/70 bg-gradient-to-br from-[#17223B] to-[#0B1020] shadow-[0_0_28px_rgba(245,196,81,0.3)]"
              >
                <svg
                  viewBox="0 0 32 32"
                  className="-rotate-45 h-7 w-7"
                  fill="none"
                >
                  <path
                    d="M16 3L27 12L16 29L5 12L16 3Z"
                    fill="url(#gemFill)"
                    stroke="#FDE68A"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5 12H27M16 3L11.5 12L16 29L20.5 12L16 3Z"
                    stroke="#FFFFFF"
                    strokeOpacity="0.4"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient id="gemFill" x1="5" y1="3" x2="27" y2="29">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="55%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#F5C451" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>
            </div>

            {/* Eyebrow & Brand */}
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F5C451]">
              Arena Land of Dawn
            </p>
            <h2 className="mt-1.5 font-['Space_Grotesk'] text-3xl font-bold tracking-[0.12em] text-white sm:text-4xl">
              {siteConfig.brandName}
            </h2>

            {/* MOBA-Style Match Loading Progress Bar */}
            <div className="mt-7 w-full">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-[#A7B0C0]">{loadingTips[tipIndex]}</span>
                <span className="font-['Space_Grotesk'] font-bold text-[#F5C451] tabular-nums">
                  {progress}%
                </span>
              </div>

              <div className="relative h-2.5 w-full overflow-hidden rounded-full border border-[#28344D] bg-[#111A30] p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#38BDF8] to-[#F5C451] shadow-[0_0_12px_rgba(56,189,248,0.55)] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="mt-6 text-xs font-medium text-[#A7B0C0]/75 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Lewati
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
