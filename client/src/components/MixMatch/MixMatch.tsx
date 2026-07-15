import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";

type Look = {
  image: string;
  caption: string;
  href: string;
  isLink?: boolean;
};

const looks: Look[] = [
  {
    image:
      "https://1309studios.com/cdn/shop/files/380_720x.jpg?v=1781243566",
    caption: "Jess Blue - Dresses",
    href: "/product/mix-1",
  },
  {
    image:
      "https://1309studios.com/cdn/shop/files/331_720x.jpg?v=1781243100",
    caption: "Colette White - Outerwear",
    href: "/product/mix-2",
  },
  {
    image:
      "https://1309studios.com/cdn/shop/files/45_09d033ec-ee51-4fd4-9dd1-ad1442e06b83_720x.png?v=1764060280",
    caption: "Cher - Tops ",
    href: "/product/mix-3",
    isLink: true,
  },
];

const MixMatch = () => {
  return (
    <section className="mx-auto max-w-375 px-4 py-14 md:px-12 md:py-20">
      <h2 className="mb-12 text-center text-xl font-medium text-neutral-900 md:text-2xl">
        Check out mix &amp; match
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {looks.map((look, index) => (
          <div key={index} className="group">
            <div className="relative aspect-3/4 overflow-hidden bg-neutral-100">
              <Link to={look.href} className="block h-full w-full">
                <img
                  src={look.image}
                  alt={look.caption}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <button
                aria-label="Add to cart"
                className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-white text-neutral-800 shadow-md transition-colors hover:bg-neutral-900 hover:text-white"
              >
                <ShoppingCart className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <p
              className={`mt-4 text-center text-sm ${
                look.isLink
                  ? "text-accent hover:underline"
                  : "text-neutral-600"
              }`}
            >
              {look.isLink ? (
                <Link to={look.href}>{look.caption}</Link>
              ) : (
                look.caption
              )}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MixMatch;
