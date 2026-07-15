import { Link } from "react-router";

const LegalLayout = ({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-neutral-500">
        <Link to="/" className="hover:text-neutral-900">
          Home
        </Link>
        <span className="text-neutral-300">/</span>
        <span className="text-neutral-900">{title}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-medium text-neutral-900 md:text-4xl">
        {title}
      </h1>

      {intro && (
        <p className="mt-4 text-sm leading-relaxed text-neutral-600">{intro}</p>
      )}

      <div className="mt-10 space-y-8">{children}</div>
    </div>
  );
};

/* Reusable pieces for building policy content */

export const LegalSection = ({
  heading,
  children,
}: {
  heading?: string;
  children: React.ReactNode;
}) => (
  <section>
    {heading && (
      <h2 className="text-lg font-medium text-neutral-900 md:text-xl">
        {heading}
      </h2>
    )}
    <div className="mt-3 space-y-3 text-sm leading-relaxed text-neutral-600">
      {children}
    </div>
  </section>
);

export const LegalList = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-neutral-600">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3">
        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default LegalLayout;
