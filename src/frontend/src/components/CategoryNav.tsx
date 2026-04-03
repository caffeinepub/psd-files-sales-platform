import React from "react";
import type { Category } from "../types";

type CategoryTab = "all" | Category;

interface CategoryNavProps {
  active: CategoryTab;
  onSelect: (cat: CategoryTab) => void;
}

const CATEGORIES: { id: CategoryTab; label: string; icon: string }[] = [
  { id: "all", label: "All", icon: "🏠" },
  { id: "food", label: "Food", icon: "🍽️" },
  { id: "function", label: "Function", icon: "🎉" },
  { id: "grocery", label: "Grocery", icon: "🛒" },
  { id: "background", label: "Background", icon: "🖼️" },
  { id: "bridal", label: "Bridal", icon: "💍" },
  { id: "other", label: "Others", icon: "📁" },
];

export default function CategoryNav({ active, onSelect }: CategoryNavProps) {
  return (
    <nav
      className="no-print sticky top-16 z-30 border-b border-white/10 shadow-sm"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.16 0.07 290), oklch(0.21 0.09 285))",
      }}
    >
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              data-ocid={`nav.${cat.id}.tab`}
              onClick={() => onSelect(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-3.5 text-sm font-medium whitespace-nowrap transition-all relative flex-shrink-0 ${
                active === cat.id
                  ? "text-white"
                  : "text-white/60 hover:text-white/90"
              }`}
            >
              <span className="text-base leading-none">{cat.icon}</span>
              <span>{cat.label}</span>
              {active === cat.id && (
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                  style={{ background: "oklch(0.55 0.24 290)" }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
