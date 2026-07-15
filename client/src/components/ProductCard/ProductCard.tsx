import { useState } from "react";
import { Link } from "react-router";
import { Heart, Eye } from "lucide-react";
import type { Product } from "../../data/products";
import { useStore } from "../../context/storeContext";
import QuickView from "../QuickView/QuickView";

export type { Product };

const formatPrice = (value: number) =>
  `$${value.toFixed(2)}`;

const ProductCard = ({ product }: { product: Product }) => {
  const onSale = product.comparePrice && product.comparePrice > product.price;
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const handleAddToCart = () => {
    addToCart(
      product.id,
      product.colors[0] ?? "",
      product.sizes?.[0] ?? "One Size",
    );
  };

  return (
    <div className="group">
      {/* Image */}
      <div className="relative aspect-3/4 overflow-hidden bg-neutral-100">
        <Link to={product.href} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0"
          />
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </Link>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              New
            </span>
          )}
          {onSale && !product.soldOut && (
            <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              Sale
            </span>
          )}
        </div>

        {/* Sold out overlay */}
        {product.soldOut && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="grid h-16 w-16 place-content-center rounded-full bg-white/90 text-center text-[11px] font-semibold uppercase leading-tight tracking-wide text-neutral-900 shadow">
              Sold Out
            </span>
          </div>
        )}

        {/* Action buttons */}
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wishlisted}
            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-colors ${
              wishlisted
                ? "bg-neutral-900 text-white"
                : "bg-white text-neutral-800 hover:bg-neutral-900 hover:text-white"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`}
              strokeWidth={1.5}
            />
          </button>
          <button
            onClick={() => setQuickViewOpen(true)}
            aria-label="Quick view"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-800 shadow-md transition-colors hover:bg-neutral-900 hover:text-white"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Add to cart */}
        {!product.soldOut && (
          <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <button
              onClick={handleAddToCart}
              className="w-full bg-white py-3 text-sm font-medium text-neutral-900 shadow-md transition-colors hover:bg-neutral-900 hover:text-white"
            >
              Add to Cart
            </button>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="mt-4">
        <Link
          to={product.href}
          className="text-sm text-neutral-800 transition-colors hover:text-neutral-500"
        >
          {product.name}
        </Link>

        <div className="mt-1.5 flex items-center gap-2 text-sm">
          {onSale ? (
            <>
              <span className="font-medium text-sale">
                {formatPrice(product.price)}
              </span>
              <span className="text-neutral-400 line-through">
                {formatPrice(product.comparePrice!)}
              </span>
            </>
          ) : (
            <span className="text-neutral-800">{formatPrice(product.price)}</span>
          )}
        </div>

        {/* Color swatches */}
        <div className="mt-3 flex items-center gap-2">
          {product.colors.map((color) => (
            <button
              key={color}
              aria-label={`Color ${color}`}
              style={{ backgroundColor: color }}
              className="h-5 w-5 rounded-full border border-neutral-300 ring-offset-1 transition hover:ring-1 hover:ring-neutral-900"
            />
          ))}
        </div>
      </div>

      <QuickView
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </div>
  );
};

export default ProductCard;
