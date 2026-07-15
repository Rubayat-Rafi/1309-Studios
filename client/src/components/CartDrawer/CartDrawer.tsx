import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useStore } from "../../context/storeContext";
import { getProductById } from "../../data/products";

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const CartDrawer = () => {
  const {
    cart,
    cartOpen,
    closeCart,
    updateQty,
    removeFromCart,
    cartCount,
    cartTotal,
  } = useStore();
  const { pathname } = useLocation();

  // Close on Escape + lock background scroll while open
  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cartOpen, closeCart]);

  // Close whenever the route changes
  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeCart}
        aria-hidden
        className={`fixed inset-0 z-[90] bg-black/40 transition-opacity duration-300 ${
          cartOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`fixed right-0 top-0 z-[95] flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-5">
          <h2 className="text-base font-medium text-neutral-900">
            Shopping Cart {cartCount > 0 && `(${cartCount})`}
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {cart.length === 0 ? (
          /* Empty state */
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
              <ShoppingBag className="h-7 w-7" strokeWidth={1.25} />
            </span>
            <p className="mt-5 text-neutral-600">Your cart is empty.</p>
            <Link
              to="/shop"
              onClick={closeCart}
              className="mt-6 inline-block bg-neutral-900 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6">
              <ul className="divide-y divide-neutral-100">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;

                  return (
                    <li key={item.key} className="flex gap-4 py-5">
                      <Link to={product.href} onClick={closeCart} className="shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-28 w-20 bg-neutral-100 object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <Link
                            to={product.href}
                            onClick={closeCart}
                            className="text-sm text-neutral-900 hover:text-neutral-500"
                          >
                            {product.name}
                          </Link>
                          <button
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${product.name}`}
                            className="text-neutral-400 transition-colors hover:text-neutral-900"
                          >
                            <X className="h-4 w-4" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-1.5 flex items-center gap-3 text-xs text-neutral-500">
                          {item.color && (
                            <span
                              style={{ backgroundColor: item.color }}
                              className="h-3.5 w-3.5 rounded-full border border-neutral-300"
                            />
                          )}
                          <span>{item.size}</span>
                        </div>

                        <div className="mt-auto flex items-end justify-between pt-3">
                          <div className="flex items-center border border-neutral-300">
                            <button
                              onClick={() => updateQty(item.key, item.qty - 1)}
                              aria-label="Decrease quantity"
                              className="px-2 py-1.5 text-neutral-600 transition-colors hover:text-neutral-900"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                            <span className="w-8 text-center text-sm">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.key, item.qty + 1)}
                              aria-label="Increase quantity"
                              className="px-2 py-1.5 text-neutral-600 transition-colors hover:text-neutral-900"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>

                          <span className="text-sm font-medium text-neutral-900">
                            {formatPrice(product.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Footer */}
            <div className="border-t border-neutral-200 px-6 py-5">
              <div className="flex items-center justify-between text-base">
                <span className="font-semibold text-neutral-900">Subtotal</span>
                <span className="font-semibold text-neutral-900">
                  {formatPrice(cartTotal)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-neutral-500">
                Shipping and taxes calculated at checkout.
              </p>

              <Link
                to="/checkout"
                onClick={closeCart}
                className="mt-5 block w-full bg-neutral-900 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-neutral-700"
              >
                Checkout
              </Link>

              <Link
                to="/cart"
                onClick={closeCart}
                className="mt-3 block w-full border border-neutral-900 py-3 text-center text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
              >
                View Cart
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
