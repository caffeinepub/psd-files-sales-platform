import type React from "react";
import { useRef, useState } from "react";
import { generateId } from "../data";
import type { Category, PSDItem, ToastMessage } from "../types";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  items: PSDItem[];
  onSave: (items: PSDItem[]) => void;
  onToast: (message: string, type?: ToastMessage["type"]) => void;
  isAdmin: boolean;
  onAdminLogin: () => void;
}

const CATEGORY_OPTIONS: { value: Category; label: string }[] = [
  { value: "food", label: "Food" },
  { value: "function", label: "Function" },
  { value: "grocery", label: "Grocery" },
  { value: "background", label: "Background" },
  { value: "bridal", label: "Bridal" },
  { value: "other", label: "Other" },
];

const EMPTY_FORM = {
  name: "",
  category: "food" as Category,
  price: "",
  imageUrl: "",
  fileLink: "",
  featured: false,
  isNew: false,
};

export default function AdminPanel({
  isOpen,
  onClose,
  items,
  onSave,
  onToast,
  isAdmin,
  onAdminLogin,
}: AdminPanelProps) {
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [editId, setEditId] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [tab, setTab] = useState<"list" | "form" | "settings">("list");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [adminPasswordError, setAdminPasswordError] = useState("");
  const [adminPasswordShaking, setAdminPasswordShaking] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleEdit(item: PSDItem) {
    setForm({
      name: item.name,
      category: item.category,
      price: String(item.price),
      imageUrl: item.imageUrl,
      fileLink: item.fileLink,
      featured: item.featured,
      isNew: item.isNew,
    });
    setEditId(item.id);
    setUploadError(null);
    setTab("form");
  }

  function handleDelete(id: string) {
    if (deleteConfirm === id) {
      onSave(items.filter((i) => i.id !== id));
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const price = Number.parseFloat(form.price);
    if (!form.name || !form.price || Number.isNaN(price)) return;

    if (editId) {
      onSave(
        items.map((i) =>
          i.id === editId ? { ...i, ...form, price, rating: i.rating } : i,
        ),
      );
    } else {
      const newItem: PSDItem = {
        id: generateId(),
        name: form.name,
        category: form.category,
        price,
        imageUrl:
          form.imageUrl || `https://picsum.photos/seed/${Date.now()}/400/300`,
        fileLink: form.fileLink || "#",
        featured: form.featured,
        isNew: form.isNew,
        rating: 4,
      };
      onSave([...items, newItem]);
    }
    setForm({ ...EMPTY_FORM });
    setEditId(null);
    setUploadError(null);
    setTab("list");
  }

  function handleNewItem() {
    setForm({ ...EMPTY_FORM });
    setEditId(null);
    setUploadError(null);
    setTab("form");
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setUploadError(
        "Image is large (>2 MB). It will be stored in localStorage which may hit storage limits.",
      );
    } else {
      setUploadError(null);
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result === "string") {
        setForm((p) => ({ ...p, imageUrl: result }));
      }
    };
    reader.readAsDataURL(file);

    // Reset so same file can be re-selected
    e.target.value = "";
  }

  function handleSavePassword() {
    if (!newPassword.trim()) {
      onToast("Password cannot be empty.", "error");
      return;
    }
    if (newPassword.trim().length < 4) {
      onToast("Password must be at least 4 characters.", "error");
      return;
    }
    localStorage.setItem("chackmate_password", newPassword.trim());
    setNewPassword("");
    onToast("Password updated successfully! ✅", "success");
  }

  function handleAdminPasswordSubmit(e: React.FormEvent) {
    e.preventDefault();
    const stored = localStorage.getItem("chackmate_password") || "admin123";
    if (adminPassword === stored) {
      setAdminPasswordError("");
      setAdminPassword("");
      onAdminLogin();
    } else {
      setAdminPasswordError("Incorrect password. Please try again.");
      setAdminPasswordShaking(true);
      setTimeout(() => setAdminPasswordShaking(false), 500);
      setAdminPassword("");
    }
  }

  if (!isOpen) return null;

  // If not admin, show password prompt
  if (!isAdmin) {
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
            data-ocid="admin.login.modal"
            className="w-full max-w-sm rounded-2xl overflow-hidden"
            style={{
              background: "oklch(0.14 0.05 285 / 0.97)",
              border: "1px solid oklch(0.52 0.23 290 / 0.35)",
              boxShadow: "0 32px 80px -16px oklch(0.10 0.06 290 / 0.8)",
              animation: adminPasswordShaking ? "shake 0.5s ease" : undefined,
            }}
          >
            <div
              className="h-1 w-full"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.52 0.23 290), oklch(0.65 0.20 310), oklch(0.52 0.23 290))",
              }}
            />
            <div className="px-8 py-8 flex flex-col items-center">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.52 0.23 290 / 0.25), oklch(0.44 0.24 300 / 0.25))",
                  border: "1px solid oklch(0.52 0.23 290 / 0.40)",
                }}
              >
                <svg
                  className="w-7 h-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  style={{ color: "oklch(0.72 0.18 290)" }}
                  aria-hidden="true"
                >
                  <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                </svg>
              </div>
              <h2 className="font-display font-bold text-2xl text-white mb-1">
                Admin Access
              </h2>
              <p
                className="text-sm mb-6"
                style={{ color: "oklch(0.65 0.10 290)" }}
              >
                Enter your password to manage products
              </p>
              <form
                onSubmit={handleAdminPasswordSubmit}
                className="w-full space-y-4"
              >
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    setAdminPasswordError("");
                  }}
                  placeholder="Admin password"
                  className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                  style={{
                    background: "oklch(0.10 0.04 285 / 0.80)",
                    border: adminPasswordError
                      ? "1.5px solid oklch(0.577 0.245 27 / 0.80)"
                      : "1.5px solid oklch(0.52 0.23 290 / 0.35)",
                    caretColor: "oklch(0.72 0.18 290)",
                  }}
                />
                {adminPasswordError && (
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.78 0.14 27)" }}
                  >
                    {adminPasswordError}
                  </p>
                )}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                    style={{
                      background: "oklch(1 0 0 / 0.08)",
                      color: "oklch(0.75 0.05 270)",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
                      boxShadow: "0 4px 20px -4px oklch(0.52 0.23 290 / 0.50)",
                    }}
                  >
                    Unlock
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <style>{`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            15%       { transform: translateX(-8px); }
            30%       { transform: translateX(8px); }
            45%       { transform: translateX(-6px); }
            60%       { transform: translateX(6px); }
            75%       { transform: translateX(-3px); }
            90%       { transform: translateX(3px); }
          }
        `}</style>
      </>
    );
  }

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
          data-ocid="admin.modal"
          className="w-full max-w-3xl bg-card rounded-2xl overflow-hidden shadow-modal"
          style={{
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b"
            style={{
              borderColor: "oklch(0.90 0.01 260)",
              background:
                "linear-gradient(135deg, oklch(0.13 0.06 290), oklch(0.18 0.08 285))",
            }}
          >
            <div>
              <h2 className="font-display font-bold text-xl text-white">
                Admin Panel
              </h2>
              <p
                className="text-xs mt-0.5"
                style={{ color: "oklch(0.75 0.05 270)" }}
              >
                Manage PSD items
              </p>
            </div>
            <button
              type="button"
              data-ocid="admin.close_button"
              onClick={onClose}
              className="p-2 rounded-lg transition-colors"
              style={{ color: "white", background: "oklch(1 0 0 / 0.1)" }}
              aria-label="Close admin panel"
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

          {/* Tabs */}
          <div
            className="flex border-b"
            style={{ borderColor: "oklch(0.90 0.01 260)" }}
          >
            <button
              type="button"
              data-ocid="admin.list.tab"
              onClick={() => setTab("list")}
              className={`px-6 py-3 text-sm font-semibold transition-colors ${
                tab === "list"
                  ? "border-b-2 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{
                borderBottomColor:
                  tab === "list" ? "oklch(0.46 0.22 290)" : "transparent",
                color: tab === "list" ? "oklch(0.46 0.22 290)" : undefined,
              }}
            >
              All Items ({items.length})
            </button>
            <button
              type="button"
              data-ocid="admin.add_new.tab"
              onClick={handleNewItem}
              className={`px-6 py-3 text-sm font-semibold transition-colors ${
                tab === "form"
                  ? "border-b-2 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{
                borderBottomColor:
                  tab === "form" ? "oklch(0.46 0.22 290)" : "transparent",
                color: tab === "form" ? "oklch(0.46 0.22 290)" : undefined,
              }}
            >
              {editId ? "✏️ Edit Item" : "+ Add New Item"}
            </button>
            <button
              type="button"
              data-ocid="admin.settings.tab"
              onClick={() => setTab("settings")}
              className={`px-6 py-3 text-sm font-semibold transition-colors ${
                tab === "settings"
                  ? "border-b-2 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{
                borderBottomColor:
                  tab === "settings" ? "oklch(0.46 0.22 290)" : "transparent",
                color: tab === "settings" ? "oklch(0.46 0.22 290)" : undefined,
              }}
            >
              🔒 Security
            </button>
          </div>

          <div className="overflow-y-auto flex-1 p-6">
            {tab === "list" ? (
              <div className="space-y-3">
                {items.map((item, idx) => (
                  <div
                    key={item.id}
                    data-ocid={`admin.item.${idx + 1}`}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{
                      border: "1px solid oklch(0.90 0.01 260)",
                      background: "oklch(0.97 0.006 252)",
                    }}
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
                      <div className="flex items-center gap-2 mt-0.5">
                        <span
                          className="text-xs px-2 py-0.5 rounded-full capitalize"
                          style={{
                            background: "oklch(0.52 0.23 290 / 0.1)",
                            color: "oklch(0.46 0.22 290)",
                          }}
                        >
                          {item.category}
                        </span>
                        <span
                          className="font-bold text-sm"
                          style={{ color: "oklch(0.46 0.22 290)" }}
                        >
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                        {item.featured && (
                          <span className="text-xs text-yellow-600">
                            ⭐ Featured
                          </span>
                        )}
                        {item.isNew && (
                          <span className="text-xs text-green-600">🆕 New</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        type="button"
                        data-ocid={`admin.edit_button.${idx + 1}`}
                        onClick={() => handleEdit(item)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                        style={{
                          border: "1px solid oklch(0.46 0.22 290)",
                          color: "oklch(0.46 0.22 290)",
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        data-ocid={`admin.delete_button.${idx + 1}`}
                        onClick={() => handleDelete(item.id)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                        style={{
                          border: `1px solid ${
                            deleteConfirm === item.id
                              ? "oklch(0.577 0.245 27)"
                              : "oklch(0.90 0.01 260)"
                          }`,
                          color:
                            deleteConfirm === item.id
                              ? "oklch(0.577 0.245 27)"
                              : "oklch(0.55 0.03 260)",
                          background:
                            deleteConfirm === item.id
                              ? "oklch(0.577 0.245 27 / 0.1)"
                              : undefined,
                        }}
                      >
                        {deleteConfirm === item.id
                          ? "Confirm Delete"
                          : "Delete"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : tab === "settings" ? (
              /* Security / Password Change */
              <div className="max-w-md mx-auto">
                <div
                  className="rounded-2xl p-6"
                  style={{
                    border: "1.5px solid oklch(0.52 0.23 290 / 0.25)",
                    background: "oklch(0.97 0.006 252)",
                  }}
                >
                  {/* Section header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.52 0.23 290 / 0.15), oklch(0.44 0.24 300 / 0.15))",
                        border: "1px solid oklch(0.52 0.23 290 / 0.30)",
                      }}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.75}
                        style={{ color: "oklch(0.52 0.23 290)" }}
                        aria-hidden="true"
                      >
                        <rect
                          x="3"
                          y="11"
                          width="18"
                          height="11"
                          rx="2"
                          ry="2"
                        />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-base">
                        Change Site Password
                      </h3>
                      <p
                        className="text-xs mt-0.5"
                        style={{ color: "oklch(0.55 0.03 260)" }}
                      >
                        Update the password required to access the site
                      </p>
                    </div>
                  </div>

                  {/* Current password info */}
                  <div
                    className="rounded-xl px-4 py-3 mb-4 text-xs flex items-center gap-2"
                    style={{
                      background: "oklch(0.52 0.23 290 / 0.07)",
                      border: "1px solid oklch(0.52 0.23 290 / 0.20)",
                      color: "oklch(0.46 0.22 290)",
                    }}
                  >
                    <svg
                      className="w-3.5 h-3.5 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    Default password is{" "}
                    <strong className="mx-1">admin123</strong>. Change it to
                    something secure.
                  </div>

                  {/* New password input */}
                  <label
                    htmlFor="admin-new-password"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    New Password
                  </label>
                  <div className="relative mb-4">
                    <input
                      id="admin-new-password"
                      data-ocid="admin.new_password.input"
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSavePassword();
                      }}
                      placeholder="Enter new password (min 4 chars)"
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl text-sm text-foreground outline-none transition-all"
                      style={{
                        border: "1.5px solid oklch(0.90 0.01 260)",
                        background: "oklch(1 0 0)",
                      }}
                    />
                    <button
                      type="button"
                      data-ocid="admin.show_password.toggle"
                      onClick={() => setShowNewPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded transition-colors"
                      style={{ color: "oklch(0.62 0.03 260)" }}
                      aria-label={showNewPassword ? "Hide" : "Show"}
                    >
                      {showNewPassword ? (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                          <line x1="1" y1="1" x2="23" y2="23" />
                        </svg>
                      ) : (
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    data-ocid="admin.save_password.button"
                    onClick={handleSavePassword}
                    className="w-full py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:brightness-110 active:scale-[0.98]"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
                    }}
                  >
                    Save Password
                  </button>
                </div>
              </div>
            ) : (
              <form
                data-ocid="admin.item_form"
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admin-name"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Item Name *
                    </label>
                    <input
                      id="admin-name"
                      data-ocid="admin.name.input"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="e.g. Restaurant Menu Template"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none transition-all"
                      style={{
                        border: "1.5px solid oklch(0.90 0.01 260)",
                        background: "oklch(0.97 0.006 252)",
                      }}
                    />
                  </div>

                  {/* Category */}
                  <div>
                    <label
                      htmlFor="admin-category"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Category *
                    </label>
                    <select
                      id="admin-category"
                      data-ocid="admin.category.select"
                      value={form.category}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          category: e.target.value as Category,
                        }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none transition-all"
                      style={{
                        border: "1.5px solid oklch(0.90 0.01 260)",
                        background: "oklch(0.97 0.006 252)",
                      }}
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price */}
                  <div>
                    <label
                      htmlFor="admin-price"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Price (₹) *
                    </label>
                    <input
                      id="admin-price"
                      data-ocid="admin.price.input"
                      type="number"
                      required
                      min="0"
                      step="1"
                      value={form.price}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, price: e.target.value }))
                      }
                      placeholder="e.g. 299"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none transition-all"
                      style={{
                        border: "1.5px solid oklch(0.90 0.01 260)",
                        background: "oklch(0.97 0.006 252)",
                      }}
                    />
                  </div>

                  {/* Photo Upload + URL */}
                  <div className="sm:col-span-2">
                    {/* Label points at the URL input as its primary associated control */}
                    <label
                      htmlFor="admin-image-url"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Product Image
                    </label>

                    {/* Upload area */}
                    <div
                      className="rounded-xl p-4 flex flex-col gap-3"
                      style={{
                        border: "1.5px solid oklch(0.90 0.01 260)",
                        background: "oklch(0.97 0.006 252)",
                      }}
                    >
                      {/* Top row: upload button + thumbnail */}
                      <div className="flex items-center gap-3 flex-wrap">
                        {/* Hidden file input */}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          aria-label="Upload product photo"
                          onChange={handleFileChange}
                        />

                        <button
                          type="button"
                          data-ocid="admin.upload_button"
                          onClick={() => fileInputRef.current?.click()}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:brightness-110 active:scale-95"
                          style={{
                            background:
                              "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
                            color: "white",
                          }}
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                            />
                          </svg>
                          Upload Photo
                        </button>

                        {/* Thumbnail preview */}
                        {form.imageUrl && (
                          <div className="relative flex-shrink-0">
                            <img
                              src={form.imageUrl}
                              alt="Preview"
                              className="rounded-lg object-cover"
                              style={{
                                width: 80,
                                height: 60,
                                border: "2px solid oklch(0.52 0.23 290 / 0.4)",
                              }}
                            />
                            <button
                              type="button"
                              data-ocid="admin.image_clear.button"
                              onClick={() =>
                                setForm((p) => ({ ...p, imageUrl: "" }))
                              }
                              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold transition-all hover:scale-110"
                              style={{
                                background: "oklch(0.577 0.245 27)",
                                lineHeight: 1,
                              }}
                              aria-label="Remove image"
                            >
                              ×
                            </button>
                          </div>
                        )}

                        {!form.imageUrl && (
                          <span
                            className="text-xs"
                            style={{ color: "oklch(0.62 0.03 260)" }}
                          >
                            No image selected
                          </span>
                        )}
                      </div>

                      {/* Upload error / warning */}
                      {uploadError && (
                        <p
                          data-ocid="admin.upload.error_state"
                          className="text-xs rounded-lg px-3 py-2"
                          style={{
                            background: "oklch(0.577 0.245 27 / 0.08)",
                            color: "oklch(0.50 0.20 27)",
                            border: "1px solid oklch(0.577 0.245 27 / 0.25)",
                          }}
                        >
                          ⚠️ {uploadError}
                        </p>
                      )}

                      {/* Divider */}
                      <div className="flex items-center gap-2">
                        <div
                          className="flex-1 h-px"
                          style={{ background: "oklch(0.90 0.01 260)" }}
                        />
                        <span
                          className="text-xs font-medium"
                          style={{ color: "oklch(0.62 0.03 260)" }}
                        >
                          or paste URL
                        </span>
                        <div
                          className="flex-1 h-px"
                          style={{ background: "oklch(0.90 0.01 260)" }}
                        />
                      </div>

                      {/* URL fallback input */}
                      <input
                        id="admin-image-url"
                        data-ocid="admin.image_url.input"
                        type="url"
                        value={
                          form.imageUrl.startsWith("data:") ? "" : form.imageUrl
                        }
                        onChange={(e) => {
                          setUploadError(null);
                          setForm((p) => ({
                            ...p,
                            imageUrl: e.target.value,
                          }));
                        }}
                        placeholder="https://example.com/image.jpg"
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none transition-all"
                        style={{
                          border: "1.5px solid oklch(0.90 0.01 260)",
                          background: "oklch(1 0 0)",
                        }}
                      />
                    </div>
                  </div>

                  {/* File Link */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admin-file-link"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Download File Link
                    </label>
                    <input
                      id="admin-file-link"
                      data-ocid="admin.file_link.input"
                      type="text"
                      value={form.fileLink}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, fileLink: e.target.value }))
                      }
                      placeholder="https://example.com/file.psd or #"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm text-foreground outline-none transition-all"
                      style={{
                        border: "1.5px solid oklch(0.90 0.01 260)",
                        background: "oklch(0.97 0.006 252)",
                      }}
                    />
                  </div>

                  {/* Checkboxes */}
                  <div className="flex items-center gap-5">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        data-ocid="admin.featured.checkbox"
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            featured: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 rounded"
                        style={{ accentColor: "oklch(0.46 0.22 290)" }}
                      />
                      <span className="text-sm font-medium text-foreground">
                        Featured
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        data-ocid="admin.is_new.checkbox"
                        type="checkbox"
                        checked={form.isNew}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, isNew: e.target.checked }))
                        }
                        className="w-4 h-4 rounded"
                        style={{ accentColor: "oklch(0.46 0.22 290)" }}
                      />
                      <span className="text-sm font-medium text-foreground">
                        New Arrival
                      </span>
                    </label>
                  </div>
                </div>

                {/* Submit */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    data-ocid="admin.cancel.button"
                    onClick={() => {
                      setTab("list");
                      setEditId(null);
                      setUploadError(null);
                      setForm({ ...EMPTY_FORM });
                    }}
                    className="flex-1 py-3 rounded-xl font-semibold text-sm transition-colors"
                    style={{
                      border: "1.5px solid oklch(0.90 0.01 260)",
                      color: "oklch(0.55 0.03 260)",
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    data-ocid="admin.save.button"
                    className="flex-1 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:brightness-110"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.52 0.23 290), oklch(0.44 0.24 300))",
                    }}
                  >
                    {editId ? "Save Changes" : "Add Item"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
