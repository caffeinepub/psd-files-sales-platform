import React from "react";
import type { PSDItem } from "../types";

interface ProductCardProps {
  item: PSDItem;
  onAddToCart: (item: PSDItem) => void;
  index: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          className="w-3.5 h-3.5"
          fill={s <= rating ? "oklch(0.78 0.17 70)" : "oklch(0.90 0.01 260)"}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductCard({
  item,
  onAddToCart,
  index,
}: ProductCardProps) {
  const [imgLoaded, setImgLoaded] = React.useState(false);

  return (
    <article
      data-ocid={`products.item.${index}`}
      className="product-card bg-card rounded-2xl overflow-hidden shadow-card flex flex-col"
    >
      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{ paddingTop: "56.25%" }}
      >
        {!imgLoaded && (
          <div
            className="absolute inset-0 animate-pulse"
            style={{ background: "oklch(0.93 0.02 270)" }}
          />
        )}
        <img
          src={item.imageUrl}
          alt={item.name}
          onLoad={() => setImgLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1.5">
          {item.featured && (
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
              style={{ background: "oklch(0.55 0.24 290)" }}
            >
              ⭐ Featured
            </span>
          )}
          {item.isNew && (
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-bold text-white"
              style={{ background: "oklch(0.58 0.22 160)" }}
            >
              New
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2">
          {item.name}
        </h3>
        <div className="flex items-center justify-between">
          <span
            className="text-xs font-medium"
            style={{ color: "oklch(0.55 0.03 260)" }}
          >
            PSD / RGB
          </span>
          <StarRating rating={item.rating} />
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span
            className="font-bold text-lg"
            style={{ color: "oklch(0.35 0.18 290)" }}
          >
            ₹{item.price.toLocaleString("en-IN")}
          </span>
        </div>
        <button
          type="button"
          data-ocid={`products.add_to_cart.${index}`}
          onClick={() => onAddToCart(item)}
          className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110 active:scale-95"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
          }}
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
