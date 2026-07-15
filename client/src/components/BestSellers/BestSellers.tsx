import { useState } from "react";
import { Link } from "react-router";
import { ChevronDown } from "lucide-react";
import ProductCard from "../ProductCard/ProductCard";
import {
  bestSellers,
  newArrivals,
  onSale,
  type Product,
} from "../../data/products";

const collections: Record<string, Product[]> = {
  "best sellers": bestSellers,
  "new arrivals": newArrivals,
  "on sale": onSale,
};

const collectionNames = Object.keys(collections);

const BestSellers = () => {
  const [active, setActive] = useState(collectionNames[0]);
  const [open, setOpen] = useState(false);

  return (
    <section className="mx-auto max-w-375 px-4 py-14 md:px-12 md:py-20">
      {/* Header */}
      <div className="mb-12 flex items-center justify-center gap-3 text-xl font-medium text-neutral-900 md:text-2xl">
        <span>You are in</span>
        <div className="relative">
          <button
            onClick={() => setOpen((v) => !v)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            className="flex items-center gap-2 border-b border-neutral-900 pb-1 font-normal"
          >
            {active}
            <ChevronDown
              className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`}
              strokeWidth={1.5}
            />
          </button>

          {open && (
            <ul className="absolute left-0 top-full z-20 mt-2 min-w-full rounded-md border border-neutral-100 bg-white py-2 text-base shadow-xl">
              {collectionNames.map((name) => (
                <li key={name}>
                  <button
                    onClick={() => {
                      setActive(name);
                      setOpen(false);
                    }}
                    className={`block w-full px-5 py-2 text-left capitalize transition-colors hover:bg-neutral-50 ${
                      name === active ? "text-neutral-900" : "text-neutral-500"
                    }`}
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {collections[active].slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* View all */}
      <div className="mt-12 flex justify-center">
        <Link
          to="/shop"
          className="inline-block border border-neutral-900 px-10 py-3 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
};

export default BestSellers;
