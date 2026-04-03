import React from "react";
import type { CartItem, PSDItem } from "../types";

interface BillingModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  allItems: PSDItem[];
  onPayNow: () => void;
}

export default function BillingModal({
  isOpen,
  onClose,
  cartItems,
  allItems,
  onPayNow,
}: BillingModalProps) {
  const getItem = (id: string) => allItems.find((i) => i.id === id);

  const lineItems = cartItems
    .map((ci) => {
      const item = getItem(ci.itemId);
      if (!item) return null;
      return {
        ...item,
        quantity: ci.quantity,
        lineTotal: item.price * ci.quantity,
      };
    })
    .filter(Boolean) as (PSDItem & { quantity: number; lineTotal: number })[];

  const total = lineItems.reduce((s, li) => s + li.lineTotal, 0);

  if (!isOpen) return null;

  return (
    <>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: backdrop close */}
      <div
        className="fixed inset-0 z-60 bg-black/50 no-print"
        onClick={onClose}
        style={{ backdropFilter: "blur(4px)", zIndex: 60 }}
      />
      <div
        data-ocid="billing.modal"
        className="fixed inset-0 z-60 flex items-center justify-center p-4 no-print"
        style={{ zIndex: 61 }}
      >
        <div
          className="w-full max-w-lg bg-card rounded-2xl overflow-hidden shadow-modal"
          style={{
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Print header (only visible when printing) */}
          <div className="print-only p-6">
            <h1 style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
              PixelMarket — Invoice
            </h1>
            <p>Date: {new Date().toLocaleDateString("en-IN")}</p>
          </div>

          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b"
            style={{ borderColor: "oklch(0.90 0.01 260)" }}
          >
            <div>
              <h2 className="font-display font-bold text-xl text-foreground">
                Order Summary
              </h2>
              <p
                className="text-xs mt-0.5"
                style={{ color: "oklch(0.55 0.03 260)" }}
              >
                {lineItems.length} {lineItems.length === 1 ? "item" : "items"}
              </p>
            </div>
            <button
              type="button"
              data-ocid="billing.close_button"
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Close billing"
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

          {/* Items list */}
          <div className="overflow-y-auto flex-1 p-6">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "2px solid oklch(0.90 0.01 260)" }}>
                  <th className="text-left pb-3 font-semibold text-foreground">
                    Item
                  </th>
                  <th className="text-center pb-3 font-semibold text-foreground w-12">
                    Qty
                  </th>
                  <th className="text-right pb-3 font-semibold text-foreground w-24">
                    Price
                  </th>
                  <th className="text-right pb-3 font-semibold text-foreground w-24">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {lineItems.map((li, idx) => (
                  <tr
                    key={li.id}
                    data-ocid={`billing.item.${idx + 1}`}
                    style={{ borderBottom: "1px solid oklch(0.93 0.01 260)" }}
                  >
                    <td className="py-3">
                      <div className="font-medium text-foreground">
                        {li.name}
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: "oklch(0.55 0.03 260)" }}
                      >
                        PSD / RGB
                      </div>
                    </td>
                    <td
                      className="py-3 text-center"
                      style={{ color: "oklch(0.55 0.03 260)" }}
                    >
                      {li.quantity}
                    </td>
                    <td
                      className="py-3 text-right"
                      style={{ color: "oklch(0.55 0.03 260)" }}
                    >
                      ₹{li.price.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3 text-right font-semibold text-foreground">
                      ₹{li.lineTotal.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Total */}
            <div
              className="flex items-center justify-between mt-4 pt-4"
              style={{ borderTop: "2px solid oklch(0.46 0.22 290 / 0.2)" }}
            >
              <span className="font-bold text-lg text-foreground">
                Total Amount
              </span>
              <span
                className="font-bold text-2xl"
                style={{ color: "oklch(0.46 0.22 290)" }}
              >
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div
            className="flex gap-3 p-6 border-t"
            style={{ borderColor: "oklch(0.90 0.01 260)" }}
          >
            <button
              type="button"
              data-ocid="billing.print.button"
              onClick={() => window.print()}
              className="flex-1 py-3 rounded-xl font-semibold text-sm transition-colors"
              style={{
                border: "1.5px solid oklch(0.46 0.22 290)",
                color: "oklch(0.46 0.22 290)",
              }}
            >
              🖨️ Print Bill
            </button>
            <button
              type="button"
              data-ocid="billing.pay_now.button"
              onClick={onPayNow}
              className="flex-1 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:brightness-110 active:scale-95"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
              }}
            >
              Pay Now ₹{total.toLocaleString("en-IN")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
