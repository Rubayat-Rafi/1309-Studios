import { useEffect, useState } from "react";
import { Link } from "react-router";

type Slide = {
  eyebrow: string;
  title: string;
  cta: string;
  href: string;
  image: string;
  caption: string;
  captionHref: string;
};

const slides: Slide[] = [
  {
    eyebrow: "New Arrivals",
    title: "Ultimate Winter Warmer",
    cta: "Shop Now",
    href: "/shop/new-in",
    image: "/banner1.webp",
    caption: "The ReCotton Tee",
    captionHref: "/shop/new-in",
  },
  {
    eyebrow: "Signature Edit",
    title: "Timeless Abaya Collection",
    cta: "Explore",
    href: "/clothing/dresses",
    image: "/banner2.webp",
    caption: "The Draped Kaftan",
    captionHref: "/clothing/kaftans",
  },
  {
    eyebrow: "Just Landed",
    title: "Effortless Everyday Sets",
    cta: "Shop Now",
    href: "/clothing/sets",
    image:
      "banner3.webp",
    caption: "The Linen Two-Piece",
    captionHref: "/clothing/sets",
  },
];

const Hero = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[72vh] min-h-110 w-full overflow-hidden bg-neutral-100 md:h-[calc(100vh-140px)] md:min-h-140">
      {slides.map((slide, index) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === active ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
        >
          {/* Background image */}
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Fade for legibility — only under the text, image stays clear elsewhere.
              Mobile: bottom-up fade. Desktop: left-to-right fade. */}
          {/* <div className="absolute inset-0 bg-linear-to-t from-neutral-100 via-neutral-100/20 to-transparent md:bg-linear-to-r md:from-neutral-100 md:via-neutral-100/10 md:to-transparent" /> */}

          {/* Content */}
          {/* <div className="relative mx-auto flex h-full max-w-375 items-center px-5 md:px-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wide text-neutral-800 md:text-sm">
                {slide.eyebrow}
              </p>
              <h1 className="mt-3 text-3xl font-medium leading-[1.15] text-neutral-900 sm:text-4xl md:mt-4 md:text-5xl">
                {slide.title}
              </h1>
              <Link
                to={slide.href}
                className="mt-6 inline-block border border-neutral-900 px-6 py-2.5 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:bg-neutral-900 hover:text-white md:mt-8 md:px-8 md:py-3"
              >
                {slide.cta}
              </Link>
            </div>
          </div> */}

          {/* Bottom-right caption — hidden on the smallest screens to avoid crowding */}
          <div className="absolute bottom-5 right-5 hidden items-center gap-2 text-sm text-neutral-700 sm:flex md:right-12">
            {/* <span>{slide.caption}</span>
            <span className="text-neutral-400">|</span> */}
            <Link
              to={slide.captionHref}
              className="font-medium underline underline-offset-2 hover:text-black"
            >
              Shop Now
            </Link>
          </div>
        </div>
      ))}

      {/* Pagination dots */}
      <div className="absolute right-6 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-4 md:right-10">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            onClick={() => setActive(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${index === active ? "border-neutral-900" : "border-transparent"
              }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full transition-colors ${index === active ? "bg-neutral-900" : "bg-neutral-500"
                }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
