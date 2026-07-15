import { useState } from "react";
import { Link, useParams } from "react-router";
import { Heart, Minus, Plus, Truck, RotateCcw } from "lucide-react";
import ProductCard from "../../components/ProductCard/ProductCard";
import { getProductBySlug, getRelatedProducts } from "../../data/products";
import { useStore } from "../../context/storeContext";
import { useSeo } from "../../hooks/useSeo";
import NotFound from "../NotFound/NotFound";

const formatPrice = (value: number) => `$${value.toFixed(2)}`;

const ProductDetail = () => {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const related = getRelatedProducts(slug);

  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useSeo({
    title: product?.name,
    description: product
      ? `${product.description.slice(0, 155)}`
      : undefined,
  });

  if (!product) return <NotFound />;

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(
      product.id,
      product.colors[color] ?? "",
      (product.sizes ?? ["One Size"])[size],
      qty,
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const gallery = product.images ?? [product.image, product.hoverImage];
  const sizes = product.sizes ?? ["One Size"];
  const onSale = product.comparePrice && product.comparePrice > product.price;

  return (
    <div className="mx-auto max-w-375 px-4 py-8 md:px-12 md:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-neutral-500">
        <Link to="/" className="hover:text-neutral-900">
          Home
        </Link>
        <span className="text-neutral-300">/</span>
        <Link to="/shop" className="hover:text-neutral-900">
          Shop
        </Link>
        <span className="text-neutral-300">/</span>
        <span className="text-neutral-900">{product.name}</span>
      </nav>

      {/* Main */}
      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Gallery */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          {/* Thumbnails */}
          <div className="flex gap-4 sm:flex-col">
            {gallery.map((src, i) => (
              <button
                key={src}
                onClick={() => setActiveImage(i)}
                className={`aspect-3/4 w-20 shrink-0 overflow-hidden bg-neutral-100 transition-opacity ${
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

          {/* Main image */}
          <div className="relative aspect-3/4 flex-1 overflow-hidden bg-neutral-100">
            <img
              src={gallery[activeImage]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.isNew && (
              <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                New
              </span>
            )}
            {product.soldOut && (
              <span className="absolute right-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-neutral-900 shadow">
                Sold Out
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl font-medium text-neutral-900 md:text-3xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3 text-lg">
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

          <p className="mt-6 text-sm leading-relaxed text-neutral-600">
            {product.description}
          </p>

          {/* Colors */}
          <div className="mt-8">
            <p className="text-sm font-medium text-neutral-900">Color</p>
            <div className="mt-3 flex items-center gap-3">
              {product.colors.map((c, i) => (
                <button
                  key={c}
                  onClick={() => setColor(i)}
                  aria-label={`Color ${c}`}
                  style={{ backgroundColor: c }}
                  className={`h-7 w-7 rounded-full border border-neutral-300 ${
                    i === color ? "ring-2 ring-neutral-900 ring-offset-2" : ""
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Sizes */}
          <div className="mt-8">
            <p className="text-sm font-medium text-neutral-900">Size</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {sizes.map((s, i) => (
                <button
                  key={s}
                  onClick={() => setSize(i)}
                  className={`border px-5 py-2.5 text-sm transition-colors ${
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
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-center border border-neutral-300">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="px-3 py-3 text-neutral-600 transition-colors hover:text-neutral-900"
              >
                <Minus className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="px-3 py-3 text-neutral-600 transition-colors hover:text-neutral-900"
              >
                <Plus className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.soldOut}
              className="min-w-[140px] flex-1 bg-neutral-900 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:cursor-not-allowed disabled:bg-neutral-300"
            >
              {product.soldOut
                ? "Sold Out"
                : added
                  ? "Added to Cart ✓"
                  : "Add to Cart"}
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wishlisted}
              className={`flex h-[50px] w-[50px] items-center justify-center border transition-colors ${
                wishlisted
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-300 text-neutral-700 hover:border-neutral-900 hover:text-neutral-900"
              }`}
            >
              <Heart
                className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`}
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* Perks */}
          <div className="mt-10 space-y-4 border-t border-neutral-200 pt-8">
            <div className="flex items-center gap-3 text-sm text-neutral-600">
              <Truck className="h-5 w-5 text-neutral-400" strokeWidth={1.5} />
              <span>Free shipping on orders over £130</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-neutral-600">
              <RotateCcw className="h-5 w-5 text-neutral-400" strokeWidth={1.5} />
              <span>Free returns within 30 days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested products */}
      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-10 text-center text-xl font-medium text-neutral-900 md:text-2xl">
            You may also like
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;
