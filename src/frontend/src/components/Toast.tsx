import React, { useEffect, useState } from "react";
import type { ToastMessage } from "../types";

interface ToastProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

function ToastItem({
  toast,
  onRemove,
}: { toast: ToastMessage; onRemove: (id: string) => void }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 2700);
    const removeTimer = setTimeout(() => onRemove(toast.id), 3000);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, [toast.id, onRemove]);

  const colorMap = {
    success: { bg: "oklch(0.58 0.22 160)", text: "white" },
    error: { bg: "oklch(0.577 0.245 27)", text: "white" },
    info: { bg: "oklch(0.52 0.23 290)", text: "white" },
  };
  const colors = colorMap[toast.type];

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: toast dismiss on click
    <div
      data-ocid="toast"
      className={exiting ? "toast-exit" : "toast-enter"}
      style={{
        background: colors.bg,
        color: colors.text,
        padding: "12px 16px",
        borderRadius: "12px",
        boxShadow: "0 8px 24px oklch(0 0 0 / 0.2)",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        minWidth: "260px",
        maxWidth: "360px",
        fontSize: "0.875rem",
        fontWeight: 600,
        cursor: "pointer",
        userSelect: "none",
      }}
      onClick={() => onRemove(toast.id)}
    >
      {toast.type === "success" && "✓"}
      {toast.type === "error" && "✕"}
      {toast.type === "info" && "ℹ"}
      <span>{toast.message}</span>
    </div>
  );
}

export default function Toast({ toasts, onRemove }: ToastProps) {
  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 no-print"
      style={{ pointerEvents: toasts.length ? "auto" : "none" }}
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}
