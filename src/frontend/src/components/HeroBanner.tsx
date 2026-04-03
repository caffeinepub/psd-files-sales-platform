import React from "react";

interface HeroBannerProps {
  onShopNow: () => void;
}

export default function HeroBanner({ onShopNow }: HeroBannerProps) {
  return (
    <section
      className="relative rounded-2xl overflow-hidden mx-4 sm:mx-6 mt-6 mb-8"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.42 0.19 255) 0%, oklch(0.36 0.22 295) 50%, oklch(0.30 0.20 315) 100%)",
        minHeight: "280px",
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20 -translate-y-1/2 translate-x-1/3"
        style={{ background: "oklch(0.75 0.15 270)" }}
      />
      <div
        className="absolute bottom-0 right-16 w-48 h-48 rounded-full opacity-15 translate-y-1/3"
        style={{ background: "oklch(0.80 0.12 290)" }}
      />
      <div
        className="absolute top-8 right-24 w-28 h-28 rounded-full opacity-25"
        style={{ background: "oklch(0.65 0.20 280)" }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-between h-full p-8 sm:p-10">
        <div className="max-w-lg">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{
              background: "oklch(1 0 0 / 0.15)",
              color: "oklch(0.90 0.08 270)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            18+ Premium Templates Available
          </div>
          <h1
            className="font-display font-bold text-white mb-3 leading-tight"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)" }}
          >
            Premium PSD
            <br />
            <span style={{ color: "oklch(0.85 0.12 270)" }}>Files Store</span>
          </h1>
          <p className="text-white/75 text-sm sm:text-base mb-6 max-w-sm">
            High-quality PSD templates for food, events, grocery, bridal & more.
            Download instantly.
          </p>
          <button
            type="button"
            data-ocid="hero.shop_now.button"
            onClick={onShopNow}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:scale-105 active:scale-95"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.58 0.24 285), oklch(0.48 0.25 300))",
              color: "white",
              boxShadow: "0 4px 20px oklch(0.46 0.22 290 / 0.5)",
            }}
          >
            Shop Now
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Right decorative panel */}
        <div className="hidden md:flex flex-col gap-3 flex-shrink-0">
          {[
            { label: "Food PSD", color: "oklch(0.75 0.15 60)" },
            { label: "Bridal Kit", color: "oklch(0.75 0.15 350)" },
            { label: "Backgrounds", color: "oklch(0.75 0.15 200)" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
              style={{ background: "oklch(1 0 0 / 0.12)" }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                style={{ background: item.color }}
              >
                📄
              </div>
              <div>
                <div className="text-white font-semibold text-xs">
                  {item.label}
                </div>
                <div className="text-white/60 text-xs">PSD / RGB</div>
              </div>
              <svg
                className="w-4 h-4 text-white/40 ml-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
