import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";

const BeforeAfter = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClientX(e.clientX);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [setFromClientX]);

  return (
    <section className="mx-auto grid max-w-375 grid-cols-1 items-center gap-12 px-4 py-14 md:px-12 md:py-20 lg:grid-cols-2">
      {/* Comparison slider */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          dragging.current = true;
          setFromClientX(e.clientX);
        }}
        className="relative aspect-[4/5] w-full select-none overflow-hidden bg-neutral-100 touch-none"
      >
        {/* After (revealed on the right) */}
        <img
          src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=80"
          alt="After"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* Before (clipped to the left portion) */}
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80"
          alt="Before"
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Labels */}
        <span className="absolute left-4 top-4 rounded bg-white px-3 py-1 text-sm font-medium text-neutral-900 shadow">
          Before
        </span>
        <span className="absolute bottom-4 right-4 rounded bg-white px-3 py-1 text-sm font-medium text-neutral-900 shadow">
          After
        </span>

        {/* Divider + handle */}
        <div
          className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center gap-0.5 rounded-full bg-white shadow-lg">
            <span className="h-4 w-0.5 rounded-full bg-neutral-400" />
            <span className="h-4 w-0.5 rounded-full bg-neutral-400" />
            <span className="h-4 w-0.5 rounded-full bg-neutral-400" />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="text-center">
        <p className="text-sm font-medium text-neutral-800">Mix &amp; Match</p>
        <h2 className="mt-4 text-3xl font-medium leading-tight text-neutral-900 md:text-4xl">
          Layer up with pieces designed
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sm text-neutral-500">
          Here is your chance to upgrade your wardrobe with a variation of styles
          and fits that are both.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block border border-neutral-900 px-8 py-3 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white"
        >
          Shop Mix &amp; Match
        </Link>
      </div>
    </section>
  );
};

export default BeforeAfter;
