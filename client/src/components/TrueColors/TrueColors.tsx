import { Link } from "react-router";

type Circle = {
  name: string;
  count: number;
  href: string;
  image: string;
};

const circles: Circle[] = [
  {
    name: "Tops",
    count: 11,
    href: "/clothing/tops",
    image:
      "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Shirts",
    count: 11,
    href: "/clothing/tops",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Sunglasses",
    count: 6,
    href: "/accessories",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Shorts",
    count: 8,
    href: "/clothing/bottoms",
    image:
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Leather Bags",
    count: 8,
    href: "/accessories/bags",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Sandals",
    count: 4,
    href: "/accessories",
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=400&q=80",
  },
];

const TrueColors = () => {
  return (
    <section className="mx-auto max-w-375 px-4 py-14 md:px-12 md:py-20">
      {/* Header */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
          1309Studios Store
        </p>
        <h2 className="mt-4 text-2xl font-medium leading-snug text-neutral-900 md:text-3xl">
          Living out every single day and be brave to show off your own true
          colors
        </h2>
        <p className="mt-5 text-sm text-neutral-500">
          Our new cozy collection is made with environmentally friendly
          materials and simple to care for so you can stay cozy wherever.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block border-b border-neutral-900 pb-1 text-sm font-medium text-neutral-900 transition-colors hover:text-neutral-500"
        >
          Shop Collection
        </Link>
      </div>

      {/* Circles */}
      <div className="mt-16 grid grid-cols-3 gap-8 sm:grid-cols-4 lg:grid-cols-6">
        {circles.map((circle) => (
          <Link key={circle.name} to={circle.href} className="group flex flex-col items-center">
            <div className="aspect-square w-full max-w-37.5 overflow-hidden rounded-full bg-neutral-100">
              <img
                src={circle.image}
                alt={circle.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 text-sm text-neutral-800">
              {circle.name}
              <sup className="ml-1 text-xs text-neutral-400">{circle.count}</sup>
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default TrueColors;
