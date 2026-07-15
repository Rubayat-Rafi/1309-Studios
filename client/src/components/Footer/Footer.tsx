import { Link } from "react-router";
import { Truck, Globe, Package, CreditCard } from "lucide-react";

/* ---- Inline brand icons (lucide-react dropped brand glyphs) ---- */
type IconProps = { className?: string };

const Pinterest = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.64 7.86 6.36 9.32-.09-.79-.17-2 .03-2.86.18-.78 1.18-4.98 1.18-4.98s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.35-.24 1 .5 1.82 1.49 1.82 1.78 0 3.15-1.88 3.15-4.6 0-2.4-1.73-4.09-4.19-4.09-2.86 0-4.54 2.14-4.54 4.36 0 .86.33 1.79.75 2.29.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.05.19-.15.23-.35.14-1.3-.61-2.11-2.5-2.11-4.03 0-3.28 2.38-6.29 6.87-6.29 3.61 0 6.41 2.57 6.41 6.01 0 3.58-2.26 6.47-5.4 6.47-1.05 0-2.04-.55-2.38-1.2l-.65 2.47c-.23.9-.86 2.03-1.29 2.72.97.3 2 .46 3.07.46 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
  </svg>
);

const FacebookBrand = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
  </svg>
);

const InstagramBrand = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 3.68a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
  </svg>
);

const XBrand = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.9 2h3.3l-7.2 8.2L23.5 22h-6.6l-5.2-6.8L5.8 22H2.5l7.7-8.8L2 2h6.8l4.7 6.2L18.9 2zm-1.16 18h1.83L7.35 3.9H5.4L17.74 20z" />
  </svg>
);

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    text: "Free Shipping for orders over £130",
  },
  {
    icon: Globe,
    title: "Money Guarantee",
    text: "Within 30 days for an exchange.",
  },
  {
    icon: Package,
    title: "Online Support",
    text: "24 hours a day, 7 days a week",
  },
  {
    icon: CreditCard,
    title: "Flexible Payment",
    text: "Pay with Multiple Credit Cards",
  },
];

const quickLinks = [
  { label: "My account", href: "/account" },
  { label: "Cart", href: "/cart" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Track Order", href: "/track-order" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Refund & Exchange", href: "/refund-policy" },
  { label: "Track Order", href: "/track-order" },
  { label: "Terms & Condition", href: "/terms" },
];

const socials = [
  { icon: Pinterest, href: "https://pinterest.com", label: "Pinterest" },
  { icon: FacebookBrand, href: "https://facebook.com", label: "Facebook" },
  { icon: InstagramBrand, href: "https://instagram.com", label: "Instagram" },
  { icon: XBrand, href: "https://x.com", label: "X" },
];

const payments = [
  "AMEX",
  "Apple Pay",
  "Diners",
  "Discover",
  "GPay",
  "Mastercard",
  "Shop Pay",
  "Visa",
];

const Footer = () => {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      {/* Feature strip */}
      <div className="mx-auto grid max-w-375 grid-cols-1 gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 md:px-12">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-800">
              <Icon className="h-6 w-6" strokeWidth={1.25} />
            </span>
            <div>
              <h4 className="font-medium text-neutral-900">{title}</h4>
              <p className="mt-1 text-sm text-neutral-500">{text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main footer */}
      <div className="bg-neutral-100">
        <div className="mx-auto grid max-w-375 grid-cols-1 gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 md:px-12">
          {/* Newsletter */}
          <div className="lg:pr-8">
            <h3 className="text-2xl font-medium text-neutral-900">
              Let&rsquo;s get in touch
            </h3>
            <p className="mt-4 text-sm text-neutral-500">
              Sign up for our newsletter and receive 10% off your first order
            </p>
            <form
              className="mt-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition-colors focus:border-neutral-900"
              />
              <button
                type="submit"
                className="mt-4 bg-neutral-900 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
              >
                Subscribe now
              </button>
            </form>
          </div>

          {/* Quick link */}
          <div>
            <h4 className="font-medium text-neutral-900">Quick link</h4>
            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium text-neutral-900">Company</h4>
            <ul className="mt-6 space-y-4">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-neutral-500 transition-colors hover:text-neutral-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our store */}
          <div>
            <h4 className="font-medium text-neutral-900">Our store</h4>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 text-neutral-700 transition-colors hover:bg-neutral-900 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mx-auto max-w-375 px-6 pb-12 md:px-12">
          <div className="flex flex-col gap-8 border-t border-neutral-200 pt-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Left */}
            <div>
              <p className="text-sm text-neutral-500">&copy; 1309Studios 2026</p>
            </div>

            {/* Right */}
            <div className="flex flex-col items-start gap-6 lg:items-end">
              <div className="flex flex-wrap gap-2">
                {payments.map((p) => (
                  <span
                    key={p}
                    className="flex h-7 min-w-10.5 items-center justify-center rounded border border-neutral-200 bg-white px-2 text-[10px] font-semibold uppercase tracking-wide text-neutral-600"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 text-sm text-neutral-500">
                <Link to="/privacy" className="hover:text-neutral-900">
                  Privacy Policy
                </Link>
                <span className="text-neutral-300">|</span>
                <Link to="/terms" className="hover:text-neutral-900">
                  Terms of Service
                </Link>
                <span className="text-neutral-300">|</span>
                <Link to="/appointments" className="hover:text-neutral-900">
                  Appointments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
