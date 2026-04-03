import React from "react";
import type { PSDItem } from "../types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  items: PSDItem[];
  onAddToCart: (item: PSDItem) => void;
  title?: string;
  emptyMessage?: string;
}

export default function ProductGrid({
  items,
  onAddToCart,
  title,
  emptyMessage,
}: ProductGridProps) {
  return (
    <section>
      {title && (
        <div className="flex items-center gap-3 mb-5">
          <h2 className="font-display font-bold text-xl text-foreground">
            {title}
          </h2>
          <span
            className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
            style={{
              background: "oklch(0.52 0.23 290 / 0.1)",
              color: "oklch(0.46 0.22 290)",
            }}
          >
            {items.length}
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: "oklch(0.90 0.01 260)" }}
          />
        </div>
      )}

      {items.length === 0 ? (
        <div
          data-ocid="products.empty_state"
          className="flex flex-col items-center justify-center py-16 rounded-2xl"
          style={{ background: "oklch(0.97 0.006 252)" }}
        >
          <div className="text-5xl mb-4">🔍</div>
          <p
            className="font-semibold text-base"
            style={{ color: "oklch(0.55 0.03 260)" }}
          >
            {emptyMessage || "No PSD files found"}
          </p>
          <p className="text-sm mt-1" style={{ color: "oklch(0.65 0.02 260)" }}>
            Try a different search or category
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((item, idx) => (
            <ProductCard
              key={item.id}
              item={item}
              onAddToCart={onAddToCart}
              index={idx + 1}
            />
          ))}
        </div>
      )}
    </section>
  );
}
