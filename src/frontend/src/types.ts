export type Category =
  | "food"
  | "function"
  | "grocery"
  | "background"
  | "bridal"
  | "other";

export interface PSDItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  imageUrl: string;
  fileLink: string;
  featured: boolean;
  isNew: boolean;
  rating: number;
}

export interface CartItem {
  itemId: string;
  quantity: number;
}

export interface SalesRecord {
  id: string;
  items: { itemId: string; name: string; price: number; quantity: number }[];
  total: number;
  date: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}
