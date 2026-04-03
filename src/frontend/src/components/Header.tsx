import React from "react";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onCartOpen: () => void;
  onAdminOpen: () => void;
  onSalesDashboard: () => void;
  isAdmin: boolean;
  onAdminLogout: () => void;
}

export default function Header({
  searchQuery,
  onSearchChange,
  cartCount,
  onCartOpen,
  onAdminOpen,
  onSalesDashboard,
  isAdmin,
  onAdminLogout,
}: HeaderProps) {
  return (
    <header
      className="no-print sticky top-0 z-40 shadow-header"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.13 0.06 290), oklch(0.18 0.08 285))",
      }}
    >
      {/* Top Row */}
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 flex items-center gap-4 h-16">
        {/* Logo */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-bold text-lg"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.55 0.24 290), oklch(0.45 0.22 300))",
            }}
          >
            <span className="text-white">P</span>
          </div>
          <span className="text-white font-display font-bold text-xl tracking-tight hidden sm:block">
            PixelMarket
          </span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-auto">
          <div className="relative">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4"
              style={{ color: "oklch(0.55 0.03 260)" }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              data-ocid="header.search_input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search PSD files..."
              className="w-full pl-10 pr-4 py-2 rounded-full text-sm outline-none transition-all"
              style={{
                background: "oklch(1 0 0 / 0.10)",
                color: "white",
                border: "1px solid oklch(1 0 0 / 0.15)",
              }}
            />
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          {/* Sales Report - only visible when admin is logged in */}
          {isAdmin && (
            <button
              type="button"
              data-ocid="header.sales_report.button"
              onClick={onSalesDashboard}
              className="p-2 rounded-lg transition-colors text-white/70 hover:text-white hover:bg-white/10"
              aria-label="Sales Report"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M9 17V9m4 8v-5m4 5v-2" />
              </svg>
            </button>
          )}

          {/* Admin Gear */}
          <button
            type="button"
            data-ocid="header.admin.button"
            onClick={onAdminOpen}
            className="p-2 rounded-lg transition-colors text-white/70 hover:text-white hover:bg-white/10"
            aria-label="Admin Panel"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
              aria-hidden="true"
            >
              <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
            </svg>
          </button>

          {/* Cart */}
          <button
            type="button"
            data-ocid="header.cart.button"
            onClick={onCartOpen}
            className="relative p-2 rounded-lg transition-colors text-white/70 hover:text-white hover:bg-white/10"
            aria-label="Shopping Cart"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.75}
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && (
              <span
                data-ocid="header.cart.badge"
                className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 min-w-[1.125rem] rounded-full text-[10px] font-bold flex items-center justify-center text-white"
                style={{ background: "oklch(0.55 0.24 290)" }}
              >
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>

          {/* Admin Logout - only visible when admin is logged in */}
          {isAdmin && (
            <button
              type="button"
              data-ocid="header.admin_logout.button"
              onClick={onAdminLogout}
              className="p-2 rounded-lg transition-colors text-white/70 hover:text-white hover:bg-white/10"
              aria-label="Admin Logout"
              title="Admin Logout"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
