import { useEffect, useState } from "react";
import { Link } from "react-router";
import { X, Minus, Plus, Heart } from "lucide-react";
import type { Product } from "../../data/products";
import { useStore } from "../../context/storeContext";

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const QuickView = ({
  product,
  open,
  onClose,
}: {
  product: Product;
  open: boolean;
  onClose: () => void;
}) => {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);

  // Close on Escape + lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const gallery = product.images ?? [product.image, product.hoverImage];
  const sizes = product.sizes ?? ["One Size"];
  const onSale = product.comparePrice && product.comparePrice > product.price;
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product.id, product.colors[color] ?? "", sizes[size], qty);
    onClose(); // hand off to the cart drawer, which opens on add
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden
        className="absolute inset-0 bg-black/50"
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-label={`Quick view: ${product.name}`}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-y-auto bg-white shadow-2xl md:flex-row"
      >
        <button
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-600 shadow transition-colors hover:text-neutral-900"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {/* Gallery */}
        <div className="flex gap-3 bg-neutral-100 p-4 md:w-1/2 md:flex-col-reverse md:justify-end">
          <div className="flex gap-3 md:flex-row">
            {gallery.map((src, i) => (
              <button
                key={src}
                onClick={() => setActiveImage(i)}
                className={`aspect-3/4 w-16 shrink-0 overflow-hidden bg-white transition-opacity ${
                  i === activeImage
                    ? "ring-1 ring-neutral-900"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt={`${product.name} ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="aspect-3/4 flex-1 overflow-hidden bg-white">
            <img
              src={gallery[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex-1 p-6 md:w-1/2 md:p-8">
          <h2 className="pr-10 text-xl font-medium text-neutral-900">
            {product.name}
          </h2>

          <div className="mt-3 flex items-center gap-3">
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
              <span className="text-neutral-900">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          {product.description && (
            <p className="mt-5 text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>
          )}

          {/* Colors */}
          <div className="mt-6">
            <p className="text-sm font-medium text-neutral-900">Color</p>
            <div className="mt-2.5 flex items-center gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setColor(i)}
                  aria-label={`Color ${c}`}
                  style={{ backgroundColor: c }}
                  className={`h-6 w-6 rounded-full border border-neutral-300 ${
                    i === color ? "ring-2 ring-neutral-900 ring-offset-2" : ""
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-6">
            <p className="text-sm font-medium text-neutral-900">Size</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {sizes.map((s, i) => (
                <button
                  key={s}
                  onClick={() => setSize(i)}
                  className={`border px-4 py-2 text-sm transition-colors ${
                    i === size
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300 text-neutral-700 hover:border-neutral-900"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-neutral-300">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="px-2.5 py-2.5 text-neutral-600 transition-colors hover:text-neutral-900"
              >
                <Minus className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="w-9 text-center text-sm">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="px-2.5 py-2.5 text-neutral-600 transition-colors hover:text-neutral-900"
              >
                <Plus className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.soldOut}
              className="min-w-[140px] flex-1 bg-neutral-900 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300"
            >
              {product.soldOut ? "Sold Out" : "Add to Cart"}
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wishlisted}
              className={`flex h-[46px] w-[46px] items-center justify-center border transition-colors ${
                wishlisted
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-300 text-neutral-700 hover:border-neutral-900"
              }`}
            >
              <Heart
                className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`}
                strokeWidth={1.5}
              />
            </button>
          </div>

          <Link
            to={product.href}
            onClick={onClose}
            className="mt-6 inline-block text-sm text-neutral-500 underline underline-offset-4 transition-colors hover:text-neutral-900"
          >
            View full details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
