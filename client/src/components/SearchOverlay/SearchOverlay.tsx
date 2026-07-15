import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { Search, X } from "lucide-react";
import { searchProducts } from "../../data/products";

const SearchOverlay = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const [query, setQuery] = useState("");
  const results = useMemo(() => searchProducts(query), [query]);

  // Clear the query on the way out, so it reopens empty
  const close = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  // Close on Escape, and lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={close}
        aria-hidden
      />

      {/* Panel */}
      <div className="relative mx-auto max-h-[80vh] w-full overflow-y-auto bg-white px-6 py-8 md:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-4 border-b border-neutral-300 pb-4">
            <Search className="h-5 w-5 text-neutral-400" strokeWidth={1.5} />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for products..."
              className="flex-1 bg-transparent text-lg outline-none placeholder:text-neutral-400"
            />
            <button
              onClick={close}
              aria-label="Close search"
              className="text-neutral-500 transition-colors hover:text-neutral-900"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Results */}
          <div className="mt-6">
            {!query.trim() ? (
              <p className="py-8 text-center text-sm text-neutral-500">
                Start typing to search the collection.
              </p>
            ) : results.length === 0 ? (
              <p className="py-8 text-center text-sm text-neutral-500">
                No products found for &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <>
                <p className="mb-4 text-xs uppercase tracking-wide text-neutral-500">
                  {results.length} result{results.length > 1 ? "s" : ""}
                </p>
                <ul className="divide-y divide-neutral-100">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        to={p.href}
                        onClick={close}
                        className="flex items-center gap-4 py-4 transition-colors hover:bg-neutral-50"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-20 w-16 shrink-0 object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm text-neutral-900">{p.name}</p>
                          {p.category && (
                            <p className="mt-1 text-xs text-neutral-500">
                              {p.category}
                            </p>
                          )}
                        </div>
                        <span className="text-sm text-neutral-900">
                          ${p.price.toFixed(2)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
