import React, { useState } from "react";
import type { CartItem, PSDItem } from "../types";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  allItems: PSDItem[];
  total: number;
  onConfirmPayment: () => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  cartItems,
  allItems,
  total,
  onConfirmPayment,
}: PaymentModalProps) {
  const [paid, setPaid] = useState(false);

  const getItem = (id: string) => allItems.find((i) => i.id === id);

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=store@upi%26pn=PixelMarket%26am=${total}`;

  function handleConfirm() {
    setPaid(true);
    onConfirmPayment();
  }

  function handleClose() {
    setPaid(false);
    onClose();
  }

  if (!isOpen) return null;

  return (
    <>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: backdrop close */}
      <div
        className="fixed inset-0 bg-black/50 no-print"
        onClick={handleClose}
        style={{ backdropFilter: "blur(4px)", zIndex: 62 }}
      />
      <div
        className="fixed inset-0 flex items-center justify-center p-4 no-print"
        style={{ zIndex: 63 }}
      >
        <div
          data-ocid="payment.modal"
          className="w-full max-w-md bg-card rounded-2xl overflow-hidden shadow-modal"
          style={{ maxHeight: "90vh", overflowY: "auto" }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b"
            style={{ borderColor: "oklch(0.90 0.01 260)" }}
          >
            <h2 className="font-display font-bold text-xl text-foreground">
              {paid ? "✅ Payment Confirmed" : "Complete Payment"}
            </h2>
            <button
              type="button"
              data-ocid="payment.close_button"
              onClick={handleClose}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Close payment"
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

          <div className="p-6">
            {!paid ? (
              <div className="flex flex-col items-center gap-5">
                {/* QR Code */}
                <div
                  className="p-3 rounded-2xl"
                  style={{ border: "2px solid oklch(0.90 0.01 260)" }}
                >
                  <img
                    src={qrUrl}
                    alt="UPI QR Code"
                    className="w-48 h-48 rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://picsum.photos/seed/qr/200/200";
                    }}
                  />
                </div>

                <div className="text-center">
                  <p
                    className="font-bold text-2xl"
                    style={{ color: "oklch(0.46 0.22 290)" }}
                  >
                    ₹{total.toLocaleString("en-IN")}
                  </p>
                  <p
                    className="text-sm mt-1"
                    style={{ color: "oklch(0.55 0.03 260)" }}
                  >
                    Scan with GPay, PhonePe, or any UPI app
                  </p>
                  <div
                    className="flex items-center gap-2 justify-center mt-2 px-4 py-2 rounded-lg text-sm"
                    style={{
                      background: "oklch(0.97 0.006 252)",
                      color: "oklch(0.55 0.03 260)",
                    }}
                  >
                    <span>UPI ID:</span>
                    <code className="font-mono font-semibold text-foreground">
                      store@upi
                    </code>
                  </div>
                </div>

                <button
                  type="button"
                  data-ocid="payment.confirm.button"
                  onClick={handleConfirm}
                  className="w-full py-3 rounded-xl font-semibold text-white transition-all hover:brightness-110 active:scale-95"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
                  }}
                >
                  I’ve Paid — Confirm Payment
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {/* Success banner */}
                <div
                  className="flex items-center gap-3 p-4 rounded-xl"
                  style={{
                    background: "oklch(0.58 0.22 160 / 0.1)",
                    border: "1.5px solid oklch(0.58 0.22 160 / 0.3)",
                  }}
                >
                  <div className="text-3xl">🎉</div>
                  <div>
                    <p
                      className="font-bold text-base"
                      style={{ color: "oklch(0.45 0.20 160)" }}
                    >
                      Payment Successful!
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "oklch(0.55 0.15 160)" }}
                    >
                      Your files are ready to download
                    </p>
                  </div>
                </div>

                {/* Download list */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm text-foreground mb-2">
                    Your Downloads
                  </h3>
                  {cartItems.map((ci, idx) => {
                    const item = getItem(ci.itemId);
                    if (!item) return null;
                    return (
                      <div
                        key={ci.itemId}
                        data-ocid={`payment.download.${idx + 1}`}
                        className="flex items-center justify-between p-3 rounded-xl"
                        style={{ background: "oklch(0.97 0.006 252)" }}
                      >
                        <div>
                          <p className="font-medium text-sm text-foreground">
                            {item.name}
                          </p>
                          <p
                            className="text-xs"
                            style={{ color: "oklch(0.55 0.03 260)" }}
                          >
                            PSD / RGB
                          </p>
                        </div>
                        <button
                          type="button"
                          data-ocid={`payment.download_button.${idx + 1}`}
                          onClick={() => window.open(item.fileLink, "_blank")}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:brightness-110"
                          style={{ background: "oklch(0.58 0.22 160)" }}
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                          </svg>
                          Download
                        </button>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  data-ocid="payment.close_after_success.button"
                  onClick={handleClose}
                  className="w-full py-3 rounded-xl font-semibold text-white transition-all hover:brightness-110 mt-2"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
                  }}
                >
                  Back to Store
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
