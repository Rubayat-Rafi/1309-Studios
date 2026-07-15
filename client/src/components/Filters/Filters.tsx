import { useState } from "react";
import { ChevronUp } from "lucide-react";

export type FilterState = {
  availability: string[];
  colors: string[];
  maxPrice: number;
};

type ColorOption = { name: string; value: string; count: number };

const availabilityOptions = [
  { label: "In stock", count: 31, value: "in" },
  { label: "Out of stock", count: 1, value: "out" },
];

const colorOptions: ColorOption[] = [
  { name: "Beige", value: "#e8d3ac", count: 1 },
  { name: "Black", value: "#111111", count: 2 },
  { name: "Blue", value: "#6ba3d6", count: 2 },
  { name: "Brown", value: "#8a5a34", count: 3 },
  { name: "Cream", value: "#f2ece0", count: 2 },
  { name: "Grey", value: "#c9c9c9", count: 1 },
];

const PRICE_MAX = 350;

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-neutral-200 py-6">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left"
      >
        <span className="text-base font-semibold text-neutral-900">{title}</span>
        <ChevronUp
          className={`h-4 w-4 text-neutral-500 transition-transform ${
            open ? "" : "rotate-180"
          }`}
          strokeWidth={1.5}
        />
      </button>
      {open && <div className="mt-5">{children}</div>}
    </div>
  );
};

const Filters = ({
  state,
  onChange,
}: {
  state: FilterState;
  onChange: (next: FilterState) => void;
}) => {
  const toggle = (key: "availability" | "colors", value: string) => {
    const list = state[key];
    const next = list.includes(value)
      ? list.filter((v) => v !== value)
      : [...list, value];
    onChange({ ...state, [key]: next });
  };

  return (
    <aside className="w-full">
      <h2 className="text-xl font-medium text-neutral-900">Filters</h2>

      <Section title="Availability">
        <div className="space-y-3">
          {availabilityOptions.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer items-center gap-3 text-sm text-neutral-600"
            >
              <input
                type="checkbox"
                checked={state.availability.includes(opt.value)}
                onChange={() => toggle("availability", opt.value)}
                className="h-4 w-4 accent-neutral-900"
              />
              <span>
                {opt.label} ({opt.count})
              </span>
            </label>
          ))}
        </div>
      </Section>

      <Section title="Price">
        <input
          type="range"
          min={0}
          max={PRICE_MAX}
          value={state.maxPrice}
          onChange={(e) =>
            onChange({ ...state, maxPrice: Number(e.target.value) })
          }
          className="w-full accent-neutral-900"
        />
        <div className="mt-4 flex items-center gap-3">
          <div className="flex flex-1 items-center gap-1 bg-neutral-100 px-3 py-2 text-sm text-neutral-500">
            <span>$</span>
            <span>0</span>
          </div>
          <span className="text-sm text-neutral-400">To</span>
          <div className="flex flex-1 items-center gap-1 bg-neutral-100 px-3 py-2 text-sm text-neutral-700">
            <span>$</span>
            <span>{state.maxPrice}</span>
          </div>
        </div>
      </Section>

      <Section title="Color">
        <div className="space-y-3">
          {colorOptions.map((color) => {
            const selected = state.colors.includes(color.value);
            return (
              <button
                key={color.name}
                onClick={() => toggle("colors", color.value)}
                className="flex w-full items-center gap-3 text-left text-sm text-neutral-600"
              >
                <span
                  style={{ backgroundColor: color.value }}
                  className={`h-6 w-6 rounded-full border ${
                    selected
                      ? "ring-2 ring-neutral-900 ring-offset-1"
                      : "border-neutral-300"
                  }`}
                />
                <span className={selected ? "text-neutral-900" : ""}>
                  {color.name} ({color.count})
                </span>
              </button>
            );
          })}
        </div>
      </Section>
    </aside>
  );
};

export default Filters;
