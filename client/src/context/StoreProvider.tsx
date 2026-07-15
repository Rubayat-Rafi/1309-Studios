import { useCallback, useEffect, useMemo, useState } from "react";
import {
  StoreContext,
  type CartItem,
  type Order,
  type ShippingDetails,
} from "./storeContext";
import { getProductById } from "../data/products";

const CART_KEY = "1309studios.cart";
const WISHLIST_KEY = "1309studios.wishlist";
const ORDERS_KEY = "1309studios.orders";

const SHIPPING_THRESHOLD = 130;
const SHIPPING_FEE = 8;

/** e.g. "1309-8F3K2Q" */
const generateOrderId = () => {
  const code = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `1309-${code}`;
};

const load = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(() => load<CartItem[]>(CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    load<string[]>(WISHLIST_KEY, []),
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    load<Order[]>(ORDERS_KEY, []),
  );
  const [cartOpen, setCartOpen] = useState(false);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = useCallback(
    (productId: string, color: string, size: string, qty = 1) => {
      const key = `${productId}|${color}|${size}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, qty: i.qty + qty } : i,
          );
        }
        return [...prev, { key, productId, color, size, qty }];
      });
      setCartOpen(true); // slide the drawer open as confirmation
    },
    [],
  );

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i)),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty, 0),
    [cart],
  );

  const cartTotal = useMemo(
    () =>
      cart.reduce((sum, i) => {
        const product = getProductById(i.productId);
        return sum + (product ? product.price * i.qty : 0);
      }, 0),
    [cart],
  );

  /** Snapshot the cart into an order, then empty the cart. */
  const placeOrder = useCallback(
    (details: ShippingDetails): Order => {
      const lines = cart.flatMap((item) => {
        const product = getProductById(item.productId);
        if (!product) return [];
        return [
          {
            productId: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            color: item.color,
            size: item.size,
            qty: item.qty,
          },
        ];
      });

      const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
      const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;

      const order: Order = {
        id: generateOrderId(),
        createdAt: new Date().toISOString(),
        lines,
        subtotal,
        shipping,
        total: subtotal + shipping,
        details,
        step: 0,
      };

      setOrders((prev) => [order, ...prev]);
      setCart([]);
      return order;
    },
    [cart],
  );

  const getOrder = useCallback(
    (id: string) =>
      orders.find((o) => o.id.toLowerCase() === id.trim().toLowerCase()),
    [orders],
  );

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      orders,
      placeOrder,
      getOrder,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isInWishlist,
      cartCount,
      cartTotal,
      cartOpen,
      openCart,
      closeCart,
    }),
    [
      cart,
      wishlist,
      orders,
      placeOrder,
      getOrder,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isInWishlist,
      cartCount,
      cartTotal,
      cartOpen,
      openCart,
      closeCart,
    ],
  );

  return <StoreContext value={value}>{children}</StoreContext>;
};

export default StoreProvider;
