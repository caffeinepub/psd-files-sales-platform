import type { CartItem, PSDItem, SalesRecord } from "./types";

export const STORAGE_KEYS = {
  ITEMS: "psd_items",
  CART: "psd_cart",
  SALES: "psd_sales",
} as const;

export const SEED_ITEMS: PSDItem[] = [
  // Food
  {
    id: "f1",
    name: "Restaurant Menu Template",
    category: "food",
    price: 299,
    imageUrl: "https://picsum.photos/seed/food1/400/300",
    fileLink: "#",
    featured: true,
    isNew: false,
    rating: 5,
  },
  {
    id: "f2",
    name: "Cafe Flyer Design",
    category: "food",
    price: 199,
    imageUrl: "https://picsum.photos/seed/food2/400/300",
    fileLink: "#",
    featured: false,
    isNew: true,
    rating: 4,
  },
  {
    id: "f3",
    name: "Food Delivery Poster",
    category: "food",
    price: 249,
    imageUrl: "https://picsum.photos/seed/food3/400/300",
    fileLink: "#",
    featured: true,
    isNew: false,
    rating: 4,
  },
  // Function
  {
    id: "fn1",
    name: "Corporate Event Banner",
    category: "function",
    price: 349,
    imageUrl: "https://picsum.photos/seed/func1/400/300",
    fileLink: "#",
    featured: true,
    isNew: true,
    rating: 5,
  },
  {
    id: "fn2",
    name: "Birthday Invitation Card",
    category: "function",
    price: 149,
    imageUrl: "https://picsum.photos/seed/func2/400/300",
    fileLink: "#",
    featured: false,
    isNew: false,
    rating: 4,
  },
  {
    id: "fn3",
    name: "Annual Day Programme",
    category: "function",
    price: 279,
    imageUrl: "https://picsum.photos/seed/func3/400/300",
    fileLink: "#",
    featured: false,
    isNew: true,
    rating: 5,
  },
  // Grocery
  {
    id: "g1",
    name: "Supermarket Sale Banner",
    category: "grocery",
    price: 199,
    imageUrl: "https://picsum.photos/seed/groc1/400/300",
    fileLink: "#",
    featured: false,
    isNew: false,
    rating: 4,
  },
  {
    id: "g2",
    name: "Organic Store Flyer",
    category: "grocery",
    price: 229,
    imageUrl: "https://picsum.photos/seed/groc2/400/300",
    fileLink: "#",
    featured: true,
    isNew: true,
    rating: 5,
  },
  {
    id: "g3",
    name: "Weekly Offers Template",
    category: "grocery",
    price: 179,
    imageUrl: "https://picsum.photos/seed/groc3/400/300",
    fileLink: "#",
    featured: false,
    isNew: false,
    rating: 4,
  },
  // Background
  {
    id: "b1",
    name: "Abstract Gradient Pack",
    category: "background",
    price: 399,
    imageUrl: "https://picsum.photos/seed/bg1/400/300",
    fileLink: "#",
    featured: true,
    isNew: false,
    rating: 5,
  },
  {
    id: "b2",
    name: "Watercolor Texture Set",
    category: "background",
    price: 349,
    imageUrl: "https://picsum.photos/seed/bg2/400/300",
    fileLink: "#",
    featured: false,
    isNew: true,
    rating: 4,
  },
  {
    id: "b3",
    name: "Dark Luxury Backgrounds",
    category: "background",
    price: 449,
    imageUrl: "https://picsum.photos/seed/bg3/400/300",
    fileLink: "#",
    featured: true,
    isNew: true,
    rating: 5,
  },
  // Bridal
  {
    id: "br1",
    name: "Wedding Invitation Suite",
    category: "bridal",
    price: 599,
    imageUrl: "https://picsum.photos/seed/brid1/400/300",
    fileLink: "#",
    featured: true,
    isNew: false,
    rating: 5,
  },
  {
    id: "br2",
    name: "Engagement Ceremony Card",
    category: "bridal",
    price: 449,
    imageUrl: "https://picsum.photos/seed/brid2/400/300",
    fileLink: "#",
    featured: false,
    isNew: true,
    rating: 4,
  },
  {
    id: "br3",
    name: "Floral Bridal Backdrop",
    category: "bridal",
    price: 499,
    imageUrl: "https://picsum.photos/seed/brid3/400/300",
    fileLink: "#",
    featured: true,
    isNew: false,
    rating: 5,
  },
  // Other
  {
    id: "o1",
    name: "Business Card Bundle",
    category: "other",
    price: 249,
    imageUrl: "https://picsum.photos/seed/oth1/400/300",
    fileLink: "#",
    featured: false,
    isNew: true,
    rating: 4,
  },
  {
    id: "o2",
    name: "Social Media Kit",
    category: "other",
    price: 379,
    imageUrl: "https://picsum.photos/seed/oth2/400/300",
    fileLink: "#",
    featured: true,
    isNew: false,
    rating: 5,
  },
  {
    id: "o3",
    name: "Promotional Leaflet Pack",
    category: "other",
    price: 199,
    imageUrl: "https://picsum.photos/seed/oth3/400/300",
    fileLink: "#",
    featured: false,
    isNew: true,
    rating: 4,
  },
];

export function loadItems(): PSDItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ITEMS);
    if (!raw) return [];
    return JSON.parse(raw) as PSDItem[];
  } catch {
    return [];
  }
}

export function saveItems(items: PSDItem[]): void {
  localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]): void {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}

export function loadSales(): SalesRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SALES);
    if (!raw) return [];
    return JSON.parse(raw) as SalesRecord[];
  } catch {
    return [];
  }
}

export function saveSales(sales: SalesRecord[]): void {
  localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
}

export function initializeData(): PSDItem[] {
  const existing = loadItems();
  if (existing.length === 0) {
    saveItems(SEED_ITEMS);
    return SEED_ITEMS;
  }
  return existing;
}

export function generateId(): string {
  return `item_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
