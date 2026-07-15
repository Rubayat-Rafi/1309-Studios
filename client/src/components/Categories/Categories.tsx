import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

type Category = {
  name: string;
  items: number;
  href: string;
  image: string;
};

const categories: Category[] = [
  {
    name: "Outerwear",
    items: 12,
    href: "/clothing/outerwear",
    image:
      "https://1309studios.com/cdn/shop/files/128_c85718ed-99d1-4df0-b824-4e2b11aa0da5_720x.jpg?v=1781239101",
  },
  {
    name: "Dresses",
    items: 19,
    href: "/clothing/dresses",
    image:
      "https://1309studios.com/cdn/shop/files/354_720x.jpg?v=1781275168",
  },
  {
    name: "Kaftans",
    items: 8,
    href: "/clothing/kaftans",
    image:
      "https://1309studios.com/cdn/shop/files/422_720x.jpg?v=1781243600",
  },
  {
    name: "Tops",
    items: 16,
    href: "/clothing/tops",
    image:
      "https://1309studios.com/cdn/shop/files/386_720x.jpg?v=1781243522",
  },
  {
    name: "Bags",
    items: 32,
    href: "/accessories/bags",
    image:
      "https://1309studios.com/cdn/shop/files/334_b8c3ffb8-372e-4078-9d96-afeef9b05ee4_720x.png?v=1737728063",
  },
  {
    name: "Jewelry",
    items: 24,
    href: "/accessories/jewelry",
    image:
      "https://1309studios.com/cdn/shop/files/Untitled_design_18_720x.png?v=1768089805",
  },

  {
    name: "Merch",
    items: 11,
    href: "/accessories/merch",
    image:
      "https://1309studios.com/cdn/shop/files/Untitled_design_6_0b53f37d-886f-4b7c-8363-524fa2ff3a3a_720x.png?v=1768089755",
  },
];

const Categories = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const update = () => {
    const el = trackRef.current;
    if (!el) return;
    const total = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    setPages(total);
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-375 px-4 py-14 md:px-12 md:py-20">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 md:mb-10">
        <h2 className="text-2xl font-medium text-neutral-900 md:text-3xl">
          Shop by Categories
        </h2>

        <div className="flex items-center gap-2 rounded-full border border-neutral-200 px-2 py-1.5">
          <button
            onClick={() => scrollByPage(-1)}
            disabled={page === 0}
            aria-label="Previous"
            className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <span className="min-w-12 text-center text-sm text-neutral-600">
            {page + 1}/{pages}
          </span>
          <button
            onClick={() => scrollByPage(1)}
            disabled={page >= pages - 1}
            aria-label="Next"
            className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-700 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Track */}
      <div
        ref={trackRef}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => (
          <Link
            key={category.name}
            to={category.href}
            className="group relative aspect-3/4 w-[80%] shrink-0 snap-start overflow-hidden bg-neutral-100 sm:w-[45%] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)]"
          >
            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Legibility gradient */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-white via-white/70 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 md:p-6">
              <div>
                <h3 className="text-xl font-medium text-neutral-900">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm text-neutral-600">
                  {category.items} items
                </p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-900 shadow-md transition-colors group-hover:bg-neutral-900 group-hover:text-white">
                <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
