import { Link } from "react-router";
import { useSeo } from "../../hooks/useSeo";

const Discover = () => {
  useSeo({
    title: "Our Story",
    description:
      "Discover 1309 Studios — a Doha-based fashion house built on timeless silhouettes, quiet luxury and responsibly sourced materials.",
  });
  return (
    <div>
      {/* Hero */}
      <div className="relative h-[60vh] min-h-[420px] w-full overflow-hidden bg-neutral-100">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80"
          alt="Discover 1309Studios"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <p className="text-sm font-medium tracking-wide">Our Story</p>
          <h1 className="mt-4 text-3xl font-medium md:text-4xl">
            Open Doors To A World Of Fashion
          </h1>
        </div>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="text-2xl font-medium text-neutral-900">
          Designed with intention
        </h2>
        <p className="mt-6 leading-relaxed text-neutral-600">
          1309Studios is a modern wardrobe built on timeless silhouettes and
          responsibly sourced materials. Every piece is designed to layer,
          move and last &mdash; so you can build a wardrobe that feels
          effortless season after season.
        </p>
        <p className="mt-4 leading-relaxed text-neutral-600">
          From flowing kaftans to structured outerwear, our collections
          celebrate craftsmanship and quiet luxury without compromise.
        </p>
        <Link
          to="/shop"
          className="mt-10 inline-block border border-neutral-900 px-8 py-3 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
        >
          Explore the Collection
        </Link>
      </div>
    </div>
  );
};

export default Discover;
