import React from "react";
import type { SalesRecord } from "../types";

interface SalesDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  sales: SalesRecord[];
}

export default function SalesDashboard({
  isOpen,
  onClose,
  sales,
}: SalesDashboardProps) {
  const now = new Date();
  const thisMonth = sales.filter((s) => {
    const d = new Date(s.date);
    return (
      d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
    );
  });

  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);
  const monthRevenue = thisMonth.reduce((sum, s) => sum + s.total, 0);

  const topItems: Record<
    string,
    { name: string; qty: number; revenue: number }
  > = {};
  for (const sale of sales) {
    for (const item of sale.items) {
      if (!topItems[item.itemId]) {
        topItems[item.itemId] = { name: item.name, qty: 0, revenue: 0 };
      }
      topItems[item.itemId].qty += item.quantity;
      topItems[item.itemId].revenue += item.price * item.quantity;
    }
  }
  const topItemsList = Object.values(topItems)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  if (!isOpen) return null;

  return (
    <>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: backdrop close */}
      <div
        className="fixed inset-0 bg-black/50 no-print"
        onClick={onClose}
        style={{ backdropFilter: "blur(4px)", zIndex: 70 }}
      />
      <div
        className="fixed inset-0 flex items-center justify-center p-4 no-print"
        style={{ zIndex: 71 }}
      >
        <div
          data-ocid="sales.modal"
          className="w-full max-w-2xl bg-card rounded-2xl overflow-hidden shadow-modal"
          style={{
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-4"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.13 0.06 290), oklch(0.18 0.08 285))",
            }}
          >
            <div>
              <h2 className="font-display font-bold text-xl text-white">
                Sales Dashboard
              </h2>
              <p
                className="text-xs mt-0.5"
                style={{ color: "oklch(0.75 0.05 270)" }}
              >
                Monthly performance overview
              </p>
            </div>
            <button
              type="button"
              data-ocid="sales.close_button"
              onClick={onClose}
              className="p-2 rounded-lg transition-colors"
              style={{ color: "white", background: "oklch(1 0 0 / 0.1)" }}
              aria-label="Close sales dashboard"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="overflow-y-auto flex-1 p-6 space-y-6">
            {/* Stat cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                {
                  label: "Total Orders",
                  value: String(sales.length),
                  icon: "📦",
                  color: "oklch(0.52 0.23 290)",
                  bg: "oklch(0.52 0.23 290 / 0.1)",
                },
                {
                  label: "Total Revenue",
                  value: `₹${totalRevenue.toLocaleString("en-IN")}`,
                  icon: "💰",
                  color: "oklch(0.58 0.22 160)",
                  bg: "oklch(0.58 0.22 160 / 0.1)",
                },
                {
                  label: "This Month",
                  value: `₹${monthRevenue.toLocaleString("en-IN")}`,
                  icon: "📅",
                  color: "oklch(0.70 0.18 60)",
                  bg: "oklch(0.70 0.18 60 / 0.1)",
                },
                {
                  label: "Monthly Orders",
                  value: String(thisMonth.length),
                  icon: "🛒",
                  color: "oklch(0.60 0.20 240)",
                  bg: "oklch(0.60 0.20 240 / 0.1)",
                },
                {
                  label: "Avg Order Value",
                  value:
                    sales.length > 0
                      ? `₹${Math.round(totalRevenue / sales.length).toLocaleString("en-IN")}`
                      : "₹0",
                  icon: "📈",
                  color: "oklch(0.65 0.20 20)",
                  bg: "oklch(0.65 0.20 20 / 0.1)",
                },
                {
                  label: "Items Sold",
                  value: String(
                    Object.values(topItems).reduce((s, t) => s + t.qty, 0),
                  ),
                  icon: "🗂️",
                  color: "oklch(0.62 0.18 310)",
                  bg: "oklch(0.62 0.18 310 / 0.1)",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  data-ocid="sales.stat.card"
                  className="p-4 rounded-xl"
                  style={{
                    background: stat.bg,
                    border: `1.5px solid ${stat.color}30`,
                  }}
                >
                  <div className="text-2xl mb-2">{stat.icon}</div>
                  <div
                    className="font-bold text-xl"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-medium mt-0.5"
                    style={{ color: "oklch(0.55 0.03 260)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Top items */}
            {topItemsList.length > 0 && (
              <div>
                <h3 className="font-display font-bold text-base text-foreground mb-3">
                  Top Selling Items
                </h3>
                <div className="space-y-2">
                  {topItemsList.map((item, idx) => (
                    <div
                      key={item.name}
                      data-ocid={`sales.top_item.${idx + 1}`}
                      className="flex items-center justify-between p-3 rounded-xl"
                      style={{ background: "oklch(0.97 0.006 252)" }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                          style={{ background: "oklch(0.52 0.23 290)" }}
                        >
                          {idx + 1}
                        </span>
                        <span className="font-medium text-sm text-foreground">
                          {item.name}
                        </span>
                      </div>
                      <div className="text-right">
                        <div
                          className="font-bold text-sm"
                          style={{ color: "oklch(0.46 0.22 290)" }}
                        >
                          ₹{item.revenue.toLocaleString("en-IN")}
                        </div>
                        <div
                          className="text-xs"
                          style={{ color: "oklch(0.55 0.03 260)" }}
                        >
                          {item.qty} sold
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent orders */}
            {sales.length > 0 && (
              <div>
                <h3 className="font-display font-bold text-base text-foreground mb-3">
                  Recent Orders
                </h3>
                <div className="space-y-2">
                  {[...sales]
                    .reverse()
                    .slice(0, 5)
                    .map((sale, idx) => (
                      <div
                        key={sale.id}
                        data-ocid={`sales.order.${idx + 1}`}
                        className="flex items-center justify-between p-3 rounded-xl"
                        style={{ border: "1px solid oklch(0.90 0.01 260)" }}
                      >
                        <div>
                          <p className="font-medium text-sm text-foreground">
                            {sale.items.length}{" "}
                            {sale.items.length === 1 ? "item" : "items"}
                          </p>
                          <p
                            className="text-xs"
                            style={{ color: "oklch(0.55 0.03 260)" }}
                          >
                            {new Date(sale.date).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                        <span
                          className="font-bold text-sm"
                          style={{ color: "oklch(0.46 0.22 290)" }}
                        >
                          ₹{sale.total.toLocaleString("en-IN")}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {sales.length === 0 && (
              <div
                data-ocid="sales.empty_state"
                className="flex flex-col items-center justify-center py-12 gap-3"
              >
                <div className="text-5xl">📊</div>
                <p
                  className="font-semibold"
                  style={{ color: "oklch(0.55 0.03 260)" }}
                >
                  No sales yet
                </p>
                <p
                  className="text-sm"
                  style={{ color: "oklch(0.65 0.02 260)" }}
                >
                  Complete your first order to see reports
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
