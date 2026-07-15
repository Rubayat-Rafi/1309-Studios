import { Link } from "react-router";
import { Heart } from "lucide-react";
import { useStore } from "../../context/storeContext";
import { getProductById } from "../../data/products";
import ProductCard from "../../components/ProductCard/ProductCard";
import { useSeo } from "../../hooks/useSeo";

const Wishlist = () => {
  useSeo({ title: "Wishlist" });
  const { wishlist } = useStore();

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p) => p !== undefined);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-375 px-6 py-24 text-center md:px-12">
        <h1 className="text-3xl font-medium text-neutral-900">Wishlist</h1>

        <div className="mt-16 flex flex-col items-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
            <Heart className="h-9 w-9" strokeWidth={1.25} />
          </span>
          <p className="mt-6 text-neutral-600">Your wishlist is empty.</p>
          <p className="mt-2 max-w-sm text-sm text-neutral-500">
            Save your favourite pieces here so you can find them again later.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block border border-neutral-900 px-8 py-3 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-375 px-4 py-12 md:px-12 md:py-16">
      <h1 className="text-3xl font-medium text-neutral-900">Wishlist</h1>
      <p className="mt-3 text-sm text-neutral-500">
        {items.length} item{items.length > 1 ? "s" : ""} saved
      </p>

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
