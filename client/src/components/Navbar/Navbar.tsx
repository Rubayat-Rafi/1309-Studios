import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
    Search,
    User,
    Heart,
    ShoppingBag,
    ChevronDown,
    Menu,
    X,
} from "lucide-react";
import SearchOverlay from "../SearchOverlay/SearchOverlay";
import { useStore } from "../../context/storeContext";

const InstagramIcon = ({ className }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
    <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

type NavItem = {
    label: string;
    href: string;
    children?: { label: string; href: string }[];
};

const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    {
        label: "Shop",
        href: "/shop",
        children: [
            { label: "New In", href: "/shop/new-in" },
            { label: "Clothing", href: "/shop/clothing" },
            { label: "Accessories", href: "/shop/accessories" },
        ],
    },
    {
        label: "Clothing",
        href: "/clothing",
        children: [
            { label: "Outerwear", href: "/clothing/outerwear" },
            { label: "Dresses", href: "/clothing/dresses" },
            { label: "Jumpsuit", href: "/clothing/jumpsuit" },
            { label: "Kaftans", href: "/clothing/kaftans" },
            { label: "Bottoms", href: "/clothing/bottoms" },
            { label: "Tops", href: "/clothing/tops" },
            { label: "Sets", href: "/clothing/sets" },
        ],
    },
    {
        label: "Accessories",
        href: "/accessories",
        children: [
            { label: "Bags", href: "/accessories/bags" },
            { label: "Jewelry", href: "/accessories/jewelry" },
            { label: "Merch", href: "/accessories/merch" },
            { label: "Hair Accessories", href: "/accessories/hair-accessories" },
        ],
    },
];

/* ---------------- Mobile menu ---------------- */

const MobileMenu = ({
    open,
    onClose,
}: {
    open: boolean;
    onClose: () => void;
}) => {
    const [expanded, setExpanded] = useState<string | null>(null);

    useEffect(() => {
        if (!open) return;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <>
            {/* Backdrop */}
            <div
                onClick={onClose}
                aria-hidden
                className={`fixed inset-0 z-90 bg-black/40 transition-opacity duration-300 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"
                    }`}
            />

            {/* Panel */}
            <aside
                aria-label="Menu"
                className={`fixed left-0 top-0 z-95 flex h-full w-full max-w-xs flex-col bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
                    <span className="text-lg font-medium tracking-tight">Menu</span>
                    <button
                        onClick={onClose}
                        aria-label="Close menu"
                        className="text-neutral-500 transition-colors hover:text-neutral-900"
                    >
                        <X className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-5 py-4">
                    <ul className="space-y-1">
                        {navItems.map((item) => (
                            <li key={item.label} className="border-b border-neutral-100">
                                <div className="flex items-center justify-between">
                                    <Link
                                        to={item.href}
                                        onClick={onClose}
                                        className="flex-1 py-3.5 text-sm font-medium text-neutral-900"
                                    >
                                        {item.label}
                                    </Link>
                                    {item.children && (
                                        <button
                                            onClick={() =>
                                                setExpanded((v) =>
                                                    v === item.label ? null : item.label,
                                                )
                                            }
                                            aria-label={`Toggle ${item.label}`}
                                            aria-expanded={expanded === item.label}
                                            className="p-2 text-neutral-500"
                                        >
                                            <ChevronDown
                                                className={`h-4 w-4 transition-transform ${expanded === item.label ? "rotate-180" : ""
                                                    }`}
                                                strokeWidth={1.5}
                                            />
                                        </button>
                                    )}
                                </div>

                                {item.children && expanded === item.label && (
                                    <ul className="pb-3 pl-3">
                                        {item.children.map((child) => (
                                            <li key={child.label}>
                                                <Link
                                                    to={child.href}
                                                    onClick={onClose}
                                                    className="block py-2.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
                                                >
                                                    {child.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>

                    {/* Secondary links */}
                    <ul className="mt-6 space-y-3 text-sm text-neutral-600">
                        <li>
                            <Link to="/account" onClick={onClose} className="hover:text-neutral-900">
                                My Account
                            </Link>
                        </li>
                        <li>
                            <Link to="/track-order" onClick={onClose} className="hover:text-neutral-900">
                                Track Order
                            </Link>
                        </li>
                        <li>
                            <Link to="/discover" onClick={onClose} className="hover:text-neutral-900">
                                Discover More
                            </Link>
                        </li>
                    </ul>

                    {/* Socials */}
                    <div className="mt-8 flex items-center gap-5 border-t border-neutral-100 pt-6 text-sm text-neutral-600">
                        <a href="https://instagram.com" className="flex items-center gap-2">
                            <InstagramIcon className="h-4 w-4" />
                            <span>100k</span>
                        </a>
                        <a href="https://facebook.com" className="flex items-center gap-2">
                            <FacebookIcon className="h-4 w-4" />
                            <span>300k</span>
                        </a>
                    </div>
                </nav>
            </aside>
        </>
    );
};

/* ---------------- Navbar ---------------- */

const Navbar = () => {
    const [searchOpen, setSearchOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { wishlist, cartCount } = useStore();

    return (
        <header className="w-full border-b border-neutral-200 bg-white">
            {/* Top utility bar */}
            <div className="border-b border-neutral-200">
                <div className="mx-auto flex max-w-375 items-center justify-between px-4 py-2.5 text-sm text-neutral-700 md:px-6">
                    {/* Left: social — visible on all sizes */}
                    <div className="flex items-center gap-3 text-xs sm:gap-6 sm:text-sm">
                        <a
                            href="https://instagram.com"
                            className="flex items-center gap-2 transition-colors hover:text-black"
                        >
                            <InstagramIcon className="h-4 w-4" />
                            <span>100k Followers</span>
                        </a>
                        <a
                            href="https://facebook.com"
                            className="flex items-center gap-2 transition-colors hover:text-black"
                        >
                            <FacebookIcon className="h-4 w-4" />
                            <span>300k Followers</span>
                        </a>
                    </div>

                    {/* Center: announcement — hidden on mobile */}
                    <div className="hidden flex-1 flex-wrap items-center justify-center gap-x-2 text-center text-sm md:flex">
                        <span>Open Doors To A World Of Fashion</span>
                        <span className="hidden text-neutral-300 sm:inline">|</span>
                        <Link
                            to="/discover"
                            className="font-medium underline underline-offset-2 hover:text-black"
                        >
                            Discover More
                        </Link>
                    </div>

                    {/* Right: locale */}
                    <div className="hidden items-center gap-6 lg:flex">
                        <button className="flex items-center gap-1.5 transition-colors hover:text-black">
                            <span>🇺🇸</span>
                            <span>United States (USD $)</span>
                            <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                        <button className="flex items-center gap-1.5 transition-colors hover:text-black">
                            <span>English</span>
                            <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Main navbar */}
            <nav className="mx-auto flex max-w-375 items-center justify-between gap-4 px-4 py-4 md:px-6 lg:grid lg:grid-cols-3 lg:py-5">
                {/* Left: hamburger + search (mobile only) */}
                <div className="flex items-center gap-3 lg:hidden">
                    <button
                        onClick={() => setMenuOpen(true)}
                        aria-label="Open menu"
                        className="text-neutral-900 transition-colors hover:text-neutral-500"
                    >
                        <Menu className="h-6 w-6" strokeWidth={1.5} />
                    </button>
                    <button
                        onClick={() => setSearchOpen(true)}
                        aria-label="Search"
                        className="text-neutral-900 transition-colors hover:text-neutral-500"
                    >
                        <Search className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                </div>

                <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
                    {navItems.map((item) => (
                        <li key={item.label} className="group relative">
                            <Link
                                to={item.href}
                                className="flex items-center gap-1 text-[15px] font-medium text-neutral-900 transition-colors hover:text-neutral-500"
                            >
                                {item.label}
                                {item.children && (
                                    <ChevronDown
                                        className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180"
                                        strokeWidth={1.5}
                                    />
                                )}
                            </Link>

                            {item.children && (
                                <div className="invisible absolute left-0 top-full z-50 min-w-55 translate-y-2 pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                                    <ul className="rounded-md border border-neutral-100 bg-white py-3 shadow-xl">
                                        {item.children.map((child) => (
                                            <li key={child.label}>
                                                <Link
                                                    to={child.href}
                                                    className="block px-5 py-2 text-sm text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-black"
                                                >
                                                    {child.label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Center: logo */}
                <div className="flex justify-center">
                    <Link
                        to="/"
                        className="whitespace-nowrap text-xl font-medium tracking-tight text-neutral-900 md:text-2xl"
                    >
                        1309Studios
                    </Link>
                </div>

                {/* Right: actions */}
                <div className="flex items-center justify-end gap-4 md:gap-5 lg:gap-6">
                    <button
                        onClick={() => setSearchOpen(true)}
                        aria-label="Search"
                        className="hidden text-neutral-900 transition-colors hover:text-neutral-500 lg:block"
                    >
                        <Search className="h-5 w-5 md:h-5.5 md:w-5.5" strokeWidth={1.5} />
                    </button>
                    <Link
                        to="/account"
                        aria-label="Account"
                        className="hidden text-neutral-900 transition-colors hover:text-neutral-500 sm:block"
                    >
                        <User className="h-5 w-5 md:h-5.5 md:w-5.5" strokeWidth={1.5} />
                    </Link>
                    <Link
                        to="/wishlist"
                        aria-label="Wishlist"
                        className="relative text-neutral-900 transition-colors hover:text-neutral-500"
                    >
                        <Heart className="h-5 w-5 md:h-5.5 md:w-5.5" strokeWidth={1.5} />
                        {wishlist.length > 0 && (
                            <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] font-semibold text-white">
                                {wishlist.length}
                            </span>
                        )}
                    </Link>
                    <Link
                        to="/cart"
                        aria-label="Cart"
                        className="relative text-neutral-900 transition-colors hover:text-neutral-500"
                    >
                        <ShoppingBag className="h-5 w-5 md:h-5.5 md:w-5.5" strokeWidth={1.5} />
                        {cartCount > 0 && (
                            <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-neutral-900 px-1 text-[10px] font-semibold text-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>
            </nav>

            <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
        </header>
    );
};

export default Navbar;
