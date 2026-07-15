import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Lock, ShoppingBag } from "lucide-react";
import { useStore } from "../../context/storeContext";
import { getProductById } from "../../data/products";
import type { ShippingDetails } from "../../context/storeContext";
import { useSeo } from "../../hooks/useSeo";

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const SHIPPING_THRESHOLD = 130;
const SHIPPING_FEE = 8;

const emptyDetails: ShippingDetails = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  postcode: "",
  country: "United States",
  phone: "",
};

const Field = ({
  label,
  value,
  onChange,
  type = "text",
  required = true,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  className?: string;
}) => (
  <label className={`block ${className}`}>
    <span className="text-xs text-neutral-500">{label}</span>
    <input
      type={type}
      value={value}
      required={required}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1.5 w-full border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-neutral-900"
    />
  </label>
);

const Checkout = () => {
  const { cart, cartTotal, placeOrder } = useStore();
  const navigate = useNavigate();
  useSeo({ title: "Checkout" });

  const [details, setDetails] = useState<ShippingDetails>(emptyDetails);
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof ShippingDetails) => (v: string) =>
    setDetails((d) => ({ ...d, [key]: v }));

  const shipping =
    cartTotal >= SHIPPING_THRESHOLD || cartTotal === 0 ? 0 : SHIPPING_FEE;
  const total = cartTotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const order = placeOrder(details);
    navigate(`/track-order?order=${order.id}`);
  };

  /* Empty cart — nothing to check out */
  if (cart.length === 0 && !submitting) {
    return (
      <div className="mx-auto max-w-375 px-6 py-24 text-center md:px-12">
        <h1 className="text-3xl font-medium text-neutral-900">Checkout</h1>
        <div className="mt-16 flex flex-col items-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
            <ShoppingBag className="h-9 w-9" strokeWidth={1.25} />
          </span>
          <p className="mt-6 text-neutral-600">
            You have nothing to check out yet.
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
      <h1 className="text-3xl font-medium text-neutral-900">Checkout</h1>

      <form
        onSubmit={handleSubmit}
        className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3"
      >
        {/* Left: details */}
        <div className="space-y-10 lg:col-span-2">
          {/* Contact */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900">Contact</h2>
            <div className="mt-5">
              <Field
                label="Email"
                type="email"
                value={details.email}
                onChange={set("email")}
              />
            </div>
          </section>

          {/* Shipping */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900">
              Shipping Address
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="First name"
                value={details.firstName}
                onChange={set("firstName")}
              />
              <Field
                label="Last name"
                value={details.lastName}
                onChange={set("lastName")}
              />
              <Field
                label="Address"
                value={details.address}
                onChange={set("address")}
                className="sm:col-span-2"
              />
              <Field label="City" value={details.city} onChange={set("city")} />
              <Field
                label="Postcode"
                value={details.postcode}
                onChange={set("postcode")}
              />
              <Field
                label="Country"
                value={details.country}
                onChange={set("country")}
              />
              <Field
                label="Phone"
                type="tel"
                value={details.phone}
                onChange={set("phone")}
              />
            </div>
          </section>

          {/* Payment */}
          <section>
            <h2 className="text-lg font-medium text-neutral-900">Payment</h2>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-neutral-500">
              <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
              This is a demo store — no real payment is taken.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Card number"
                value=""
                onChange={() => {}}
                required={false}
                className="sm:col-span-2"
              />
              <Field
                label="Expiry (MM/YY)"
                value=""
                onChange={() => {}}
                required={false}
              />
              <Field
                label="CVC"
                value=""
                onChange={() => {}}
                required={false}
              />
            </div>
          </section>
        </div>

        {/* Right: summary */}
        <div className="h-fit bg-neutral-50 p-6 md:p-8">
          <h2 className="text-lg font-medium text-neutral-900">Order Summary</h2>

          <ul className="mt-6 space-y-4">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <li key={item.key} className="flex gap-4">
                  <div className="relative shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-20 w-16 bg-neutral-100 object-cover"
                    />
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] font-semibold text-white">
                      {item.qty}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-neutral-900">{product.name}</p>
                    <p className="mt-1 text-xs text-neutral-500">{item.size}</p>
                  </div>
                  <span className="text-sm text-neutral-900">
                    {formatPrice(product.price * item.qty)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span className="text-neutral-900">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Shipping</span>
              <span className="text-neutral-900">
                {shipping === 0 ? "Free" : formatPrice(shipping)}
              </span>
            </div>
          </div>

          <div className="mt-6 flex justify-between border-t border-neutral-200 pt-6 text-base">
            <span className="font-semibold text-neutral-900">Total</span>
            <span className="font-semibold text-neutral-900">
              {formatPrice(total)}
            </span>
          </div>

          <button
            type="submit"
            className="mt-8 w-full bg-neutral-900 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
          >
            Place Order
          </button>

          <Link
            to="/cart"
            className="mt-4 block text-center text-sm text-neutral-500 hover:text-neutral-900"
          >
            Back to cart
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
