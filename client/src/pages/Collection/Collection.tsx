import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../../components/ProductCard/ProductCard";
import Filters, { type FilterState } from "../../components/Filters/Filters";
import { getProductsForPath } from "../../data/products";
import { useSeo } from "../../hooks/useSeo";

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price, low to high", value: "price-asc" },
  { label: "Price, high to low", value: "price-desc" },
  { label: "Alphabetically, A-Z", value: "az" },
];

const columnOptions = [2, 3, 4, 5];

const prettify = (slug: string) =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

const ColumnIcon = ({ count, active }: { count: number; active: boolean }) => (
  <span className="flex h-4 items-center gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <span
        key={i}
        className={`h-4 w-0.5 rounded-full ${active ? "bg-white" : "bg-neutral-500"}`}
      />
    ))}
  </span>
);

const Collection = () => {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  const title =
    segments.length <= 1 ? "Shop All" : prettify(segments[segments.length - 1]);

  useSeo({
    title,
    description: `Shop the ${title} collection at 1309 Studios — luxury abayas, kaftans and modest fashion in Doha, Qatar.`,
  });

  const [filters, setFilters] = useState<FilterState>({
    availability: [],
    colors: [],
    maxPrice: 350,
  });
  const [sort, setSort] = useState("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const [columns, setColumns] = useState(4);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Products belonging to this route, before the sidebar filters run
  const inCollection = useMemo(
    () => getProductsForPath(location.pathname),
    [location.pathname],
  );

  const visible = useMemo(() => {
    let list = inCollection.filter((p) => {
      if (p.price > filters.maxPrice) return false;
      if (filters.availability.length) {
        const inStock = !p.soldOut;
        const wantsIn = filters.availability.includes("in");
        const wantsOut = filters.availability.includes("out");
        if (wantsIn && !wantsOut && !inStock) return false;
        if (wantsOut && !wantsIn && inStock) return false;
      }
      if (filters.colors.length) {
        if (!p.colors.some((c) => filters.colors.includes(c))) return false;
      }
      return true;
    });

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [inCollection, filters, sort]);

  const gridCols: Record<number, string> = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
    5: "sm:grid-cols-3 lg:grid-cols-5",
  };

  return (
    <div>
      {/* Page header */}
      <div className="mx-auto max-w-375 px-6 pt-10 text-center md:px-12">
        <nav className="flex items-center justify-center gap-2 text-xs text-neutral-500">
          <Link to="/" className="hover:text-neutral-900">
            Home
          </Link>
          {segments.map((seg, i) => {
            const path = "/" + segments.slice(0, i + 1).join("/");
            const isLast = i === segments.length - 1;
            return (
              <span key={path} className="flex items-center gap-2">
                <span className="text-neutral-300">/</span>
                {isLast ? (
                  <span className="text-neutral-900">{prettify(seg)}</span>
                ) : (
                  <Link to={path} className="hover:text-neutral-900">
                    {prettify(seg)}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>
        <h1 className="mt-4 text-3xl font-medium text-neutral-900 md:text-4xl">
          {title}
        </h1>
      </div>

      {/* Banner */}
      <div className="mx-auto max-w-375 px-4 pt-6 md:px-12 md:pt-8">
        <div className="aspect-video w-full overflow-hidden bg-neutral-100 sm:aspect-3/1">
          <img
            src="/banner3.webp"
            alt={title}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto flex max-w-375 flex-col gap-10 px-4 py-10 md:px-12 md:py-12 lg:flex-row">
        {/* Sidebar — inline on desktop, slide-over on mobile */}
        <div className="hidden w-full shrink-0 lg:block lg:w-64">
          <Filters state={filters} onChange={setFilters} />
        </div>

        {/* Mobile filters slide-over */}
        <div
          onClick={() => setFiltersOpen(false)}
          aria-hidden
          className={`fixed inset-0 z-90 bg-black/40 transition-opacity duration-300 lg:hidden ${
            filtersOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />
        <aside
          aria-label="Filters"
          className={`fixed left-0 top-0 z-95 h-full w-full max-w-xs overflow-y-auto bg-white p-6 shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
            filtersOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-2 flex justify-end">
            <button
              onClick={() => setFiltersOpen(false)}
              aria-label="Close filters"
              className="text-neutral-500 transition-colors hover:text-neutral-900"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <Filters state={filters} onChange={setFilters} />
          <button
            onClick={() => setFiltersOpen(false)}
            className="mt-6 w-full bg-neutral-900 py-3 text-sm font-medium text-white"
          >
            Show {visible.length} result{visible.length === 1 ? "" : "s"}
          </button>
        </aside>

        {/* Main */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-8 flex items-center justify-between gap-4">
            {/* Mobile: open filters */}
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 border border-neutral-300 px-4 py-2 text-sm text-neutral-700 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={1.5} />
              Filters
            </button>

            <div className="relative">
              <button
                onClick={() => setSortOpen((v) => !v)}
                onBlur={() => setTimeout(() => setSortOpen(false), 150)}
                className="flex items-center gap-2 text-sm text-neutral-700"
              >
                {sortOptions.find((o) => o.value === sort)?.label}
                <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
              </button>
              {sortOpen && (
                <ul className="absolute left-0 top-full z-20 mt-2 min-w-50 rounded-md border border-neutral-100 bg-white py-2 shadow-xl">
                  {sortOptions.map((o) => (
                    <li key={o.value}>
                      <button
                        onClick={() => {
                          setSort(o.value);
                          setSortOpen(false);
                        }}
                        className={`block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-neutral-50 ${
                          o.value === sort ? "text-neutral-900" : "text-neutral-500"
                        }`}
                      >
                        {o.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Column switcher */}
            <div className="hidden items-center gap-1.5 md:flex">
              {columnOptions.map((c) => (
                <button
                  key={c}
                  onClick={() => setColumns(c)}
                  aria-label={`${c} columns`}
                  className={`flex h-8 w-8 items-center justify-center rounded transition-colors ${
                    columns === c ? "bg-neutral-900" : "bg-neutral-100 hover:bg-neutral-200"
                  }`}
                >
                  <ColumnIcon count={c} active={columns === c} />
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {visible.length ? (
            <div className={`grid grid-cols-2 gap-x-6 gap-y-10 ${gridCols[columns]}`}>
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <p className="py-20 text-center text-sm text-neutral-500">
              No products match your filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collection;
