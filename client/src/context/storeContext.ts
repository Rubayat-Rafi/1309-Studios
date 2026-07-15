import { createContext, useContext } from "react";

export type CartItem = {
  key: string; // productId + color + size
  productId: string;
  color: string;
  size: string;
  qty: number;
};

export type OrderLine = {
  productId: string;
  name: string;
  image: string;
  price: number;
  color: string;
  size: string;
  qty: number;
};

export type ShippingDetails = {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
  phone: string;
};

export const ORDER_STEPS = [
  "Order Placed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
] as const;

export type Order = {
  id: string;
  createdAt: string;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  details: ShippingDetails;
  /** Index into ORDER_STEPS */
  step: number;
};

export type StoreValue = {
  cart: CartItem[];
  wishlist: string[]; // product ids
  orders: Order[];

  addToCart: (productId: string, color: string, size: string, qty?: number) => void;
  removeFromCart: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  cartCount: number;
  cartTotal: number;

  /* Cart drawer */
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  /* Orders */
  placeOrder: (details: ShippingDetails) => Order;
  getOrder: (id: string) => Order | undefined;
};

export const StoreContext = createContext<StoreValue | null>(null);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
};
