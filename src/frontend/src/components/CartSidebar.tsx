import React from "react";
import type { CartItem, PSDItem } from "../types";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  allItems: PSDItem[];
  onUpdateQty: (itemId: string, qty: number) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  allItems,
  onUpdateQty,
  onClearCart,
  onCheckout,
}: CartSidebarProps) {
  const getItem = (id: string) => allItems.find((i) => i.id === id);

  const subtotal = cartItems.reduce((sum, ci) => {
    const item = getItem(ci.itemId);
    return sum + (item ? item.price * ci.quantity : 0);
  }, 0);

  const totalQty = cartItems.reduce((s, ci) => s + ci.quantity, 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: backdrop close */}
      <div
        className="fixed inset-0 z-50 bg-black/40 no-print"
        onClick={onClose}
        style={{ backdropFilter: "blur(2px)" }}
      />

      {/* Panel */}
      <aside
        data-ocid="cart.panel"
        className="fixed top-0 right-0 h-full z-50 flex flex-col no-print"
        style={{
          width: "min(420px, 100vw)",
          background: "oklch(1 0 0)",
          boxShadow: "-8px 0 40px oklch(0 0 0 / 0.15)",
          animation: "slideInRight 0.3s ease-out",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: "oklch(0.90 0.01 260)" }}
        >
          <div>
            <h2 className="font-display font-bold text-lg text-foreground">
              Shopping Cart
            </h2>
            <p className="text-xs" style={{ color: "oklch(0.55 0.03 260)" }}>
              {totalQty} {totalQty === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            type="button"
            data-ocid="cart.close_button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Close cart"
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

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div
              data-ocid="cart.empty_state"
              className="flex flex-col items-center justify-center h-full gap-3"
            >
              <div className="text-6xl">🛒</div>
              <p
                className="font-semibold text-center"
                style={{ color: "oklch(0.55 0.03 260)" }}
              >
                Your cart is empty
              </p>
              <p
                className="text-sm text-center"
                style={{ color: "oklch(0.65 0.02 260)" }}
              >
                Browse our collection and add PSD files
              </p>
            </div>
          ) : (
            cartItems.map((ci, idx) => {
              const item = getItem(ci.itemId);
              if (!item) return null;
              return (
                <div
                  key={ci.itemId}
                  data-ocid={`cart.item.${idx + 1}`}
                  className="flex gap-3 p-3 rounded-xl"
                  style={{ background: "oklch(0.97 0.006 252)" }}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-16 h-12 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">
                      {item.name}
                    </p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "oklch(0.55 0.03 260)" }}
                    >
                      PSD / RGB
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      {/* Qty stepper */}
                      <div
                        className="flex items-center gap-1 rounded-lg overflow-hidden"
                        style={{ border: "1px solid oklch(0.90 0.01 260)" }}
                      >
                        <button
                          type="button"
                          data-ocid={`cart.qty_decrease.${idx + 1}`}
                          onClick={() =>
                            onUpdateQty(ci.itemId, ci.quantity - 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-sm font-bold transition-colors hover:bg-secondary"
                          style={{ color: "oklch(0.46 0.22 290)" }}
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">
                          {ci.quantity}
                        </span>
                        <button
                          type="button"
                          data-ocid={`cart.qty_increase.${idx + 1}`}
                          onClick={() =>
                            onUpdateQty(ci.itemId, ci.quantity + 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-sm font-bold transition-colors hover:bg-secondary"
                          style={{ color: "oklch(0.46 0.22 290)" }}
                        >
                          +
                        </button>
                      </div>
                      <span
                        className="font-bold text-sm"
                        style={{ color: "oklch(0.35 0.18 290)" }}
                      >
                        ₹{(item.price * ci.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div
            className="p-5 space-y-3 border-t"
            style={{ borderColor: "oklch(0.90 0.01 260)" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground">Subtotal</span>
              <span
                className="font-bold text-xl"
                style={{ color: "oklch(0.35 0.18 290)" }}
              >
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <button
              type="button"
              data-ocid="cart.checkout.button"
              onClick={onCheckout}
              className="w-full py-3 rounded-xl font-semibold text-white transition-all hover:brightness-110 active:scale-95"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
              }}
            >
              Checkout / View Bill
            </button>
            <button
              type="button"
              data-ocid="cart.clear_cart.button"
              onClick={onClearCart}
              className="w-full py-2.5 rounded-xl font-medium text-sm transition-colors hover:bg-destructive/10"
              style={{
                border: "1px solid oklch(0.577 0.245 27 / 0.3)",
                color: "oklch(0.577 0.245 27)",
              }}
            >
              Clear Cart
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
