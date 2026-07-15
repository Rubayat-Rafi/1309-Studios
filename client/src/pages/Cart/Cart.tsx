import { Link } from "react-router";
import { ShoppingBag, Minus, Plus, X } from "lucide-react";
import { useStore } from "../../context/storeContext";
import { getProductById } from "../../data/products";
import { useSeo } from "../../hooks/useSeo";

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const Cart = () => {
  const { cart, updateQty, removeFromCart, clearCart, cartTotal } = useStore();
  useSeo({ title: "Your Cart" });

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-375 px-6 py-24 text-center md:px-12">
        <h1 className="text-3xl font-medium text-neutral-900">Your Cart</h1>

        <div className="mt-16 flex flex-col items-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
            <ShoppingBag className="h-9 w-9" strokeWidth={1.25} />
          </span>
          <p className="mt-6 text-neutral-600">Your cart is currently empty.</p>
          <p className="mt-2 max-w-sm text-sm text-neutral-500">
            Looks like you haven&rsquo;t added anything yet. Explore the
            collection to get started.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block bg-neutral-900 px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-375 px-4 py-12 md:px-12 md:py-16">
      <h1 className="text-3xl font-medium text-neutral-900">Your Cart</h1>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2">
          <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;

              return (
                <li key={item.key} className="flex gap-5 py-6">
                  <Link to={product.href} className="shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-32 w-24 bg-neutral-100 object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={product.href}
                          className="text-sm text-neutral-900 hover:text-neutral-500"
                        >
                          {product.name}
                        </Link>
                        <div className="mt-2 flex items-center gap-3 text-xs text-neutral-500">
                          {item.color && (
                            <span className="flex items-center gap-1.5">
                              Color
                              <span
                                style={{ backgroundColor: item.color }}
                                className="h-3.5 w-3.5 rounded-full border border-neutral-300"
                              />
                            </span>
                          )}
                          <span>Size: {item.size}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${product.name}`}
                        className="text-neutral-400 transition-colors hover:text-neutral-900"
                      >
                        <X className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between pt-4">
                      {/* Quantity */}
                      <div className="flex items-center border border-neutral-300">
                        <button
                          onClick={() => updateQty(item.key, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-2 text-neutral-600 transition-colors hover:text-neutral-900"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                        <span className="w-9 text-center text-sm">{item.qty}</span>
                        <button
                          onClick={() => updateQty(item.key, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-2 text-neutral-600 transition-colors hover:text-neutral-900"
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

          <button
            onClick={clearCart}
            className="mt-6 text-sm text-neutral-500 underline underline-offset-4 hover:text-neutral-900"
          >
            Clear cart
          </button>
        </div>

        {/* Summary */}
        <div className="h-fit bg-neutral-50 p-6 md:p-8">
          <h2 className="text-lg font-medium text-neutral-900">
            Order Summary
          </h2>

          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span className="text-neutral-900">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Shipping</span>
              <span className="text-neutral-900">
                {cartTotal >= 130 ? "Free" : "Calculated at checkout"}
              </span>
            </div>
          </div>

          <div className="mt-6 flex justify-between border-t border-neutral-200 pt-6 text-base">
            <span className="font-semibold text-neutral-900">Total</span>
            <span className="font-semibold text-neutral-900">
              {formatPrice(cartTotal)}
            </span>
          </div>

          <Link
            to="/checkout"
            className="mt-8 block w-full bg-neutral-900 py-3.5 text-center text-sm font-medium text-white transition-colors hover:bg-neutral-700"
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/shop"
            className="mt-4 block text-center text-sm text-neutral-500 hover:text-neutral-900"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
