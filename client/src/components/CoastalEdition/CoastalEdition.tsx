import { Link } from "react-router";

type Hotspot = { top: string; left: string; href: string; label: string };

type EditionImage = {
  src: string;
  alt: string;
  hotspots: Hotspot[];
};

const images: EditionImage[] = [
  {
    src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    alt: "White cotton tee",
    hotspots: [{ top: "52%", left: "42%", href: "/product/cotton-tee", label: "Cotton Tee" }],
  },
  {
    src: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
    alt: "Relaxed denim",
    hotspots: [{ top: "60%", left: "48%", href: "/product/relaxed-denim", label: "Relaxed Denim" }],
  },
];

const CoastalEdition = () => {
  return (
    <section className="mx-auto max-w-375 px-4 py-14 md:px-12 md:py-20">
      {/* Header */}
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-medium text-neutral-900 md:text-4xl">
          The Coastal Edition
        </h2>
        <p className="mt-5 text-sm text-neutral-500">
          Our new cozy collection is made with environmentally friendly
          materials and simple to care for so you can stay cozy wherever.
        </p>
        <Link
          to="/shop/new-in"
          className="mt-8 inline-block border border-neutral-900 px-8 py-3 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white"
        >
          Shop Now
        </Link>
      </div>

      {/* Images with hotspots */}
      <div className="mt-14 grid grid-cols-1 gap-1 md:grid-cols-2">
        {images.map((image) => (
          <div key={image.src} className="relative aspect-3/4 overflow-hidden bg-neutral-100 md:aspect-auto md:h-[560px]">
            <img
              src={image.src}
              alt={image.alt}
              className="h-full w-full object-cover"
            />

            {image.hotspots.map((spot) => (
              <Link
                key={spot.label}
                to={spot.href}
                aria-label={spot.label}
                style={{ top: spot.top, left: spot.left }}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
              >
                <span className="absolute inset-0 -m-1 animate-ping rounded-full bg-white/70" />
                <span className="relative flex h-4 w-4 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-black/5 transition-transform group-hover:scale-110">
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-900" />
                </span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoastalEdition;
