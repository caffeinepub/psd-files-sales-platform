import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import AdminPanel from "./components/AdminPanel";
import BillingModal from "./components/BillingModal";
import CartSidebar from "./components/CartSidebar";
import CategoryNav from "./components/CategoryNav";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import PaymentModal from "./components/PaymentModal";
import ProductGrid from "./components/ProductGrid";
import SalesDashboard from "./components/SalesDashboard";
import Toast from "./components/Toast";
import {
  initializeData,
  loadCart,
  loadSales,
  saveCart,
  saveItems,
  saveSales,
} from "./data";
import type {
  CartItem,
  Category,
  PSDItem,
  SalesRecord,
  ToastMessage,
} from "./types";

type CategoryTab = "all" | Category;

export default function App() {
  // Admin is authenticated separately (only for admin panel access)
  const [isAdmin, setIsAdmin] = useState(
    () => sessionStorage.getItem("chackmate_admin") === "true",
  );

  const [items, setItems] = useState<PSDItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [sales, setSales] = useState<SalesRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryTab>("all");
  const [cartOpen, setCartOpen] = useState(false);
  const [billingOpen, setBillingOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [salesOpen, setSalesOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const mainRef = useRef<HTMLElement>(null);

  // Initialize data from localStorage on mount
  useEffect(() => {
    const loadedItems = initializeData();
    setItems(loadedItems);
    setCart(loadCart());
    setSales(loadSales());
  }, []);

  // Persist items to localStorage
  const handleSaveItems = useCallback((newItems: PSDItem[]) => {
    setItems(newItems);
    saveItems(newItems);
  }, []);

  // Persist cart to localStorage
  const handleSaveCart = useCallback((newCart: CartItem[]) => {
    setCart(newCart);
    saveCart(newCart);
  }, []);

  // Filtered items for display
  const filteredItems = useMemo(() => {
    let result = items;
    if (activeCategory !== "all") {
      result = result.filter((i) => i.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q),
      );
    }
    return result;
  }, [items, activeCategory, searchQuery]);

  const featuredItems = useMemo(() => items.filter((i) => i.featured), [items]);
  const newItems = useMemo(() => items.filter((i) => i.isNew), [items]);

  const cartCount = useMemo(
    () => cart.reduce((s, ci) => s + ci.quantity, 0),
    [cart],
  );

  const cartTotal = useMemo(() => {
    return cart.reduce((sum, ci) => {
      const item = items.find((i) => i.id === ci.itemId);
      return sum + (item ? item.price * ci.quantity : 0);
    }, 0);
  }, [cart, items]);

  const addToast = useCallback(
    (message: string, type: ToastMessage["type"] = "success") => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
    },
    [],
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  function handleAddToCart(item: PSDItem) {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.itemId === item.id);
      let newCart: CartItem[];
      if (existing) {
        newCart = prev.map((ci) =>
          ci.itemId === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci,
        );
      } else {
        newCart = [...prev, { itemId: item.id, quantity: 1 }];
      }
      saveCart(newCart);
      return newCart;
    });
    addToast(`${item.name} added to cart`, "success");
  }

  function handleUpdateQty(itemId: string, qty: number) {
    if (qty <= 0) {
      const newCart = cart.filter((ci) => ci.itemId !== itemId);
      handleSaveCart(newCart);
    } else {
      const newCart = cart.map((ci) =>
        ci.itemId === itemId ? { ...ci, quantity: qty } : ci,
      );
      handleSaveCart(newCart);
    }
  }

  function handleClearCart() {
    handleSaveCart([]);
  }

  function handleCheckout() {
    setCartOpen(false);
    setBillingOpen(true);
  }

  function handlePayNow() {
    setBillingOpen(false);
    setPaymentOpen(true);
  }

  function handleConfirmPayment() {
    // Record sale
    const saleItems = cart
      .map((ci) => {
        const item = items.find((i) => i.id === ci.itemId);
        if (!item) return null;
        return {
          itemId: ci.itemId,
          name: item.name,
          price: item.price,
          quantity: ci.quantity,
        };
      })
      .filter(Boolean) as {
      itemId: string;
      name: string;
      price: number;
      quantity: number;
    }[];

    const newSale: SalesRecord = {
      id: `sale_${Date.now()}`,
      items: saleItems,
      total: cartTotal,
      date: new Date().toISOString(),
    };

    const updatedSales = [...sales, newSale];
    setSales(updatedSales);
    saveSales(updatedSales);

    // Clear cart after recording
    setTimeout(() => {
      handleSaveCart([]);
    }, 500);

    addToast("Payment confirmed! Files ready to download.", "success");
  }

  function handleShopNow() {
    mainRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  function handleAdminLogin() {
    sessionStorage.setItem("chackmate_admin", "true");
    setIsAdmin(true);
  }

  function handleAdminLogout() {
    sessionStorage.removeItem("chackmate_admin");
    setIsAdmin(false);
    setAdminOpen(false);
  }

  const showFiltered = searchQuery.trim() !== "" || activeCategory !== "all";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onAdminOpen={() => setAdminOpen(true)}
        onSalesDashboard={() => setSalesOpen(true)}
        isAdmin={isAdmin}
        onAdminLogout={handleAdminLogout}
      />

      <CategoryNav active={activeCategory} onSelect={setActiveCategory} />

      <main
        ref={mainRef}
        className="flex-1 max-w-screen-xl mx-auto w-full px-4 sm:px-6 pb-12"
      >
        {/* Hero Banner */}
        <div className="-mx-4 sm:-mx-6">
          <HeroBanner onShopNow={handleShopNow} />
        </div>

        {/* Conditional display: search/filter mode vs full browse */}
        {showFiltered ? (
          <section className="mt-8">
            <ProductGrid
              items={filteredItems}
              onAddToCart={handleAddToCart}
              title={
                searchQuery
                  ? `Results for "${searchQuery}"`
                  : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Collection`
              }
              emptyMessage="No PSD files match your search"
            />
          </section>
        ) : (
          <>
            {/* Featured PSDs */}
            {featuredItems.length > 0 && (
              <section className="mt-8">
                <ProductGrid
                  items={featuredItems}
                  onAddToCart={handleAddToCart}
                  title="⭐ Featured PSDs"
                />
              </section>
            )}

            {/* New Arrivals */}
            {newItems.length > 0 && (
              <section className="mt-10">
                <ProductGrid
                  items={newItems}
                  onAddToCart={handleAddToCart}
                  title="🆕 New Arrivals"
                />
              </section>
            )}

            {/* All Products */}
            <section className="mt-10">
              <ProductGrid
                items={items}
                onAddToCart={handleAddToCart}
                title="All PSD Files"
              />
            </section>
          </>
        )}
      </main>

      {/* Footer */}
      <footer
        className="no-print mt-auto py-5"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.13 0.06 290), oklch(0.18 0.08 285))",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center font-display font-bold text-sm"
              style={{ background: "oklch(0.52 0.23 290)" }}
            >
              <span className="text-white">P</span>
            </div>
            <span className="text-white font-semibold text-sm">
              PixelMarket
            </span>
          </div>
          <p className="text-xs" style={{ color: "oklch(0.65 0.04 270)" }}>
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
              style={{ color: "oklch(0.72 0.10 280)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        allItems={items}
        onUpdateQty={handleUpdateQty}
        onClearCart={handleClearCart}
        onCheckout={handleCheckout}
      />

      {/* Billing Modal */}
      <BillingModal
        isOpen={billingOpen}
        onClose={() => setBillingOpen(false)}
        cartItems={cart}
        allItems={items}
        onPayNow={handlePayNow}
      />

      {/* Payment Modal */}
      <PaymentModal
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        cartItems={cart}
        allItems={items}
        total={cartTotal}
        onConfirmPayment={handleConfirmPayment}
      />

      {/* Admin Panel */}
      <AdminPanel
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        items={items}
        onSave={handleSaveItems}
        onToast={addToast}
        isAdmin={isAdmin}
        onAdminLogin={handleAdminLogin}
      />

      {/* Sales Dashboard */}
      <SalesDashboard
        isOpen={salesOpen}
        onClose={() => setSalesOpen(false)}
        sales={sales}
      />

      {/* Toast Notifications */}
      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
