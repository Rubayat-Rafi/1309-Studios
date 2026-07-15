import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

const FeaturedCollection = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      {/* Left: lifestyle image */}
      <div className="relative min-h-105 bg-neutral-100 lg:min-h-160">
        <img
          src="https://1309studios.com/cdn/shop/files/334_b8c3ffb8-372e-4078-9d96-afeef9b05ee4_720x.png?v=1737728063"
          alt="The Koi Bag - Brown"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      {/* Right: content panel */}
      <div className="flex flex-col bg-neutral-50 px-5 py-12 md:px-12 lg:py-20">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-sm font-medium text-neutral-800">New collection</p>
          <h2 className="mt-4 max-w-md text-3xl font-medium leading-tight text-neutral-900 md:text-4xl">
            The Koi Bag - Brown
          </h2>

          <img
            src="https://1309studios.com/cdn/shop/files/335_aca79dc1-6ecf-41ab-86cf-60b3f55adf3e_720x.png?v=1737728062"
            alt="The Koi Bag - Brown"
            className="mt-12 w-full max-w-md object-contain"
          />
        </div>

        {/* Bottom link */}
        <Link
          to="/shop/new-in"
          className="group mt-12 flex items-center justify-between border-t border-neutral-300 pt-8 text-lg text-neutral-900"
        >
          <span className="transition-colors group-hover:text-neutral-500">
            Shop New Collection
          </span>
          <ArrowRight
            className="h-6 w-6 transition-transform group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedCollection;
