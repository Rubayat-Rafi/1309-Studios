import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Check, Package, Search } from "lucide-react";
import { useStore, ORDER_STEPS, type Order } from "../../context/storeContext";
import { useSeo } from "../../hooks/useSeo";

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const Timeline = ({ step }: { step: number }) => (
  <ol className="mt-8">
    {ORDER_STEPS.map((label, i) => {
      const done = i <= step;
      const isLast = i === ORDER_STEPS.length - 1;
      return (
        <li key={label} className="flex gap-4">
          {/* Marker + connector */}
          <div className="flex flex-col items-center">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                done
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-300 bg-white text-neutral-300"
              }`}
            >
              {done ? (
                <Check className="h-4 w-4" strokeWidth={2} />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              )}
            </span>
            {!isLast && (
              <span
                className={`w-px flex-1 ${
                  i < step ? "bg-neutral-900" : "bg-neutral-200"
                }`}
              />
            )}
          </div>

          {/* Label */}
          <div className={isLast ? "pb-0" : "pb-8"}>
            <p
              className={`text-sm ${
                done ? "text-neutral-900" : "text-neutral-400"
              }`}
            >
              {label}
            </p>
            {i === step && (
              <p className="mt-1 text-xs text-neutral-500">Current status</p>
            )}
          </div>
        </li>
      );
    })}
  </ol>
);

const OrderView = ({ order }: { order: Order }) => (
  <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3">
    {/* Status */}
    <div className="lg:col-span-2">
      <div className="border border-neutral-200 p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs text-neutral-500">Order number</p>
            <p className="mt-1 text-lg font-medium text-neutral-900">
              {order.id}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-neutral-500">Placed on</p>
            <p className="mt-1 text-sm text-neutral-900">
              {formatDate(order.createdAt)}
            </p>
          </div>
        </div>

        <Timeline step={order.step} />
      </div>

      {/* Shipping to */}
      <div className="mt-8 border border-neutral-200 p-6 md:p-8">
        <h2 className="text-lg font-medium text-neutral-900">Shipping to</h2>
        <div className="mt-4 text-sm leading-relaxed text-neutral-600">
          <p className="text-neutral-900">
            {order.details.firstName} {order.details.lastName}
          </p>
          <p>{order.details.address}</p>
          <p>
            {order.details.city} {order.details.postcode}
          </p>
          <p>{order.details.country}</p>
          <p className="mt-2">{order.details.email}</p>
        </div>
      </div>
    </div>

    {/* Items */}
    <div className="h-fit bg-neutral-50 p-6 md:p-8">
      <h2 className="text-lg font-medium text-neutral-900">Order Summary</h2>

      <ul className="mt-6 space-y-4">
        {order.lines.map((line) => (
          <li
            key={`${line.productId}-${line.color}-${line.size}`}
            className="flex gap-4"
          >
            <div className="relative shrink-0">
              <img
                src={line.image}
                alt={line.name}
                className="h-20 w-16 bg-neutral-100 object-cover"
              />
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] font-semibold text-white">
                {line.qty}
              </span>
            </div>
            <div className="flex-1">
              <p className="text-sm text-neutral-900">{line.name}</p>
              <p className="mt-1 text-xs text-neutral-500">{line.size}</p>
            </div>
            <span className="text-sm text-neutral-900">
              {formatPrice(line.price * line.qty)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-3 border-t border-neutral-200 pt-6 text-sm">
        <div className="flex justify-between text-neutral-600">
          <span>Subtotal</span>
          <span className="text-neutral-900">{formatPrice(order.subtotal)}</span>
        </div>
        <div className="flex justify-between text-neutral-600">
          <span>Shipping</span>
          <span className="text-neutral-900">
            {order.shipping === 0 ? "Free" : formatPrice(order.shipping)}
          </span>
        </div>
      </div>

      <div className="mt-6 flex justify-between border-t border-neutral-200 pt-6 text-base">
        <span className="font-semibold text-neutral-900">Total</span>
        <span className="font-semibold text-neutral-900">
          {formatPrice(order.total)}
        </span>
      </div>

      <Link
        to="/shop"
        className="mt-8 block w-full border border-neutral-900 py-3 text-center text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
      >
        Continue Shopping
      </Link>
    </div>
  </div>
);

const TrackOrder = () => {
  const [params, setParams] = useSearchParams();
  const { getOrder } = useStore();
  useSeo({ title: "Track Order" });

  const orderId = params.get("order") ?? "";
  const [query, setQuery] = useState(orderId);

  const order = orderId ? getOrder(orderId) : undefined;
  const justPlaced = params.get("order") && order;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setParams(query.trim() ? { order: query.trim() } : {});
  };

  return (
    <div className="mx-auto max-w-375 px-4 py-12 md:px-12 md:py-16">
      {justPlaced ? (
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900 text-white">
            <Check className="h-7 w-7" strokeWidth={2} />
          </span>
          <h1 className="mt-6 text-3xl font-medium text-neutral-900">
            Thank you for your order
          </h1>
          <p className="mt-3 text-sm text-neutral-500">
            We&rsquo;ve emailed a confirmation to {order.details.email}. Your
            order number is <span className="text-neutral-900">{order.id}</span>.
          </p>
        </div>
      ) : (
        <div className="text-center">
          <h1 className="text-3xl font-medium text-neutral-900">Track Order</h1>
          <p className="mt-3 text-sm text-neutral-500">
            Enter your order number to see where your parcel is.
          </p>
        </div>
      )}

      {/* Lookup */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-10 flex max-w-md items-center gap-3"
      >
        <div className="flex flex-1 items-center gap-3 border border-neutral-300 px-4 focus-within:border-neutral-900">
          <Search className="h-4 w-4 text-neutral-400" strokeWidth={1.5} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. 1309-8F3K2Q"
            className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-neutral-400"
          />
        </div>
        <button
          type="submit"
          className="bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Track
        </button>
      </form>

      {/* Result */}
      {order ? (
        <OrderView order={order} />
      ) : orderId ? (
        <div className="mt-16 flex flex-col items-center text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
            <Package className="h-9 w-9" strokeWidth={1.25} />
          </span>
          <p className="mt-6 text-neutral-600">
            No order found for &ldquo;{orderId}&rdquo;.
          </p>
          <p className="mt-2 max-w-sm text-sm text-neutral-500">
            Double-check the order number from your confirmation email.
          </p>
        </div>
      ) : null}
    </div>
  );
};

export default TrackOrder;
