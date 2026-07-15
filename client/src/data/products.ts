export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  comparePrice?: number;
  isNew?: boolean;
  soldOut?: boolean;
  bestSeller?: boolean;
  image: string;
  hoverImage: string;
  images: string[];
  colors: string[];
  sizes: string[];
  description: string;
  category: string;
  group: "clothing" | "accessories";
  href: string;
};

// A photo can be a full URL (used as-is) or a bare Unsplash photo id
// (wrapped with sizing params). This lets us mix real CDN images and
// Unsplash placeholders in the same catalog.
const img = (photo: string, w = 800) =>
  /^https?:\/\//.test(photo)
    ? photo
    : `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${w}&q=80`;

/** Build a product, deriving repeated fields so every entry stays consistent.
    `photos` needs at least one entry; the hover image falls back to the first. */
const make = (
  p: Omit<Product, "image" | "hoverImage" | "images" | "href"> & {
    photos: [string, ...string[]];
  },
): Product => ({
  ...p,
  image: img(p.photos[0]),
  hoverImage: img(p.photos[1] ?? p.photos[0]),
  images: p.photos.map((id) => img(id, 900)),
  href: `/product/${p.slug}`,
});

export const products: Product[] = [

  /* ---------------- Outerwear ---------------- */
  make({
    id: "cosima-blue",
    slug: "cosima-blue",
    name: "Cosima Blue",
    price: 68,
    isNew: true,
    category: "Outerwear",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/140_c3b6f9a6-9da1-4a65-abb9-12d8fa70c1e7_720x.jpg?v=1781239181",
      "https://1309studios.com/cdn/shop/files/141_6d29302a-c80d-4306-9806-61f295666461_720x.jpg?v=1781239181",
      "https://1309studios.com/cdn/shop/files/142_4607046e-1e9f-462e-b0eb-64d6916f5269_720x.jpg?v=1781239181",
    ],
    colors: ["#111111", "#d9d9d9"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Bold and contemporary, this abaya is crafted from premium linen, featuring striking multicoloured stripe detailing that adds movement and character to the silhouette. Subtle lace accents enhance the overall finish with a refined touch.",
  }),
  make({
    id: "colette-lilac",
    slug: "colette-lilac",
    name: "Colette Lilac",
    price: 95,
    comparePrice: 120,
    category: "Outerwear",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/35_05123b56-308f-41c6-b79c-2ebfb518783a_720x.jpg?v=1781218805",
      "https://1309studios.com/cdn/shop/files/36_65a5b689-3d7e-46f4-8067-c3b3dd757641_720x.jpg?v=1781218805",
      "https://1309studios.com/cdn/shop/files/37_e1c05926-7eb1-4a5a-933b-8e9f4a6f9564_720x.jpg?v=1781218805",
    ],
    colors: ["#8a5a34", "#111111"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Crafted from premium cotton blend fabric, this dress features a structured bodice with subtle panel detailing and a softly flared midi skirt. The clean lines and graceful silhouette create a timeless expression of modern elegance.",
  }),

    /* ---------------- Dresses ---------------- */
  make({
    id: "camille-dress",
    slug: "camille-dress",
    name: "Camille Dress",
    price: 42,
    isNew: true,
    category: "Dresses",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/391_720x.jpg?v=1781275147",
      "https://1309studios.com/cdn/shop/files/392_720x.jpg?v=1781275148",
      "https://1309studios.com/cdn/shop/files/393_720x.jpg?v=1781275147",
    ],
    colors: ["#e8d3ac", "#111111"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Crafted from premium cotton blend fabric, this dress features a structured bodice with subtle panel detailing and a softly flared midi skirt. The clean lines and graceful silhouette create a timeless expression of modern elegance.",
  }),
  make({
    id: "lysette",
    slug: "lysette",
    name: "Lysette",
    price: 38,
    comparePrice: 52,
    category: "Dresses",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/341_720x.jpg?v=1781243164",
      "https://1309studios.com/cdn/shop/files/342_720x.jpg?v=1781243164",
      "https://1309studios.com/cdn/shop/files/343_720x.jpg?v=1781243164",
    ],
    colors: ["#111111", "#c9a7c9"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "A bias-cut satin slip that skims the body, finished with adjustable straps and a subtle sheen.",
  }),

    /* ---------------- Kaftans ---------------- */
  make({
    id: "zephyr-kaftan",
    slug: "zephyr-kaftan",
    name: "Zephyr Kaftan",
    price: 48,
    isNew: true,
    bestSeller: true,
    category: "Kaftans",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/45_9ca8fa37-592a-4060-b8f4-e8eef2df0452_720x.png?v=1758013322",
      "https://1309studios.com/cdn/shop/files/46_f4fd60d3-55c5-4ace-be86-f7d6dd203e2b_720x.png?v=1758013322",
      "https://1309studios.com/cdn/shop/files/48_589e2f8b-8f0d-4609-bee3-d5fc0e669888_720x.png?v=1758013322",
    ],
    colors: ["#f2ece0", "#d9d9d9"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "A cozy dress crafted from luxurious polytwill, featuring a striking black-and-white abstract print with fluid, undulating lines that evoke the organic, intertwined beauty of nature’s forms. The design is enhanced with cut-outs on each side, adding a unique and intriguing detail. Ruched shoulder seams, adorned with charming accents, elevate this piece for any occasion. Beaded cords add a touch of intricate elegance, while adjustable-length sleeves offer a customizable fit. ",
  }),
  make({
    id: "vexa-kaftan",
    bestSeller: true,
    slug: "vexa-kaftan",
    name: "Vexa - Kaftan",
    price: 56,
    category: "Kaftans",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/425_720x.jpg?v=1781243600",
      "https://1309studios.com/cdn/shop/files/423_720x.jpg?v=1781243600",
      "https://1309studios.com/cdn/shop/files/424_720x.jpg?v=1781243600",
    ],
    colors: ["#e8d3ac", "#111111"],
    sizes: ["S", "M", "L", "XL"],
    description:
      "Hand-embroidered detailing along the neckline and cuffs, on a relaxed kaftan silhouette.",
  }),


  /* ---------------- Tops ---------------- */
  make({
    id: "ada-top-black",
    slug: "ada-top-black",
    name: "Ada Top Black",
    price: 6,
    bestSeller: true,
    category: "Tops",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/386_720x.jpg?v=1781243522",
      "https://1309studios.com/cdn/shop/files/387_720x.jpg?v=1781243522",
      "https://1309studios.com/cdn/shop/files/384_9bb090ce-b353-431a-9913-733718d5f8e3_720x.jpg?v=1781243522",
    ],
    colors: ["#ffffff", "#111111", "#e8d3ac"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Crafted from premium black linen, this sleeveless vest features a sleek, tailored silhouette with clean lines and refined detailing. The minimalist design offers a modern interpretation of classic sophistication. Pair it with the matching wide-leg trousers for a complete ensemble.",
  }),
  make({
    id: "cher-top",
    slug: "cher-top",
    name: "Cher- Top",
    price: 9.9,
    comparePrice: 14,
    isNew: true,
    category: "Tops",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/42_b3c4df3f-4a78-4e6b-80b0-2f80558d9c8a_720x.png?v=1764060280",
      "https://1309studios.com/cdn/shop/files/fvc_ef_720x.png?v=1764060220",
      "https://1309studios.com/cdn/shop/files/47_f15665ad-114d-4d91-8171-b5e4d7765de0_720x.png?v=1764060280",
    ],
    colors: ["#ffffff", "#111111"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "A graceful blend of texture and flow, this sleeveless top is crafted from delicate, soft lace that gently skims the body. The draped cowl neck extends into a soft hood, adding an airy, romantic touch for a look that’s both refined and modern.",
  }),
  make({
    id: "scarlette-blazer",
    bestSeller: true,
    slug: "scarlette-blazer",
    name: "Scarlette Blazer",
    price: 15.9,
    category: "Tops",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/395_720x.jpg?v=1781275120",
      "https://1309studios.com/cdn/shop/files/399_720x.jpg?v=1781275120",
      "https://1309studios.com/cdn/shop/files/394_9eea49e2-4099-4291-9a11-8e725c9d5e87_720x.jpg?v=1781275120",
    ],
    colors: ["#e8d3ac"],
    sizes: ["S", "M", "L"],
    description:
      "Crafted from premium soft crepe, this double-breasted blazer features a softly draped shawl collar and refined tailoring for a sophisticated, sculpted silhouette. Pair it with the matching capri pants for a complete ensemble.",
  }),

  /* ---------------- Bottoms ---------------- */
  make({
    id: "ada-pants-black",
    slug: "ada-pants-black",
    name: "Ada Pants Black",
    price: 20,
    isNew: true,
    bestSeller: true,
    category: "Bottoms",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/388_720x.jpg?v=1781243485",
      "https://1309studios.com/cdn/shop/files/384_720x.jpg?v=1781243485",
      "https://1309studios.com/cdn/shop/files/390_720x.jpg?v=1781243503",
    ],
    colors: ["#111111", "#ffffff", "#d9d9d9"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Crafted from premium black linen, these wide-leg trousers are designed with a fluid drape and an effortlessly elegant silhouette. Their understated refinement and impeccable finish make them a versatile wardrobe staple. Pair them with the matching vest for a complete ensemble.",
  }),
  make({
    id: "camila-beige",
    bestSeller: true,
    slug: "camila-beige",
    name: "Camila- Beige",
    price: 44,
    category: "Bottoms",
    group: "clothing",
    photos: [
      "https://1309studios.com/cdn/shop/files/wecfv_720x.png?v=1764064999",
      "https://1309studios.com/cdn/shop/files/34_83b70794-3257-48d5-a544-161d96cb0dbe_720x.png?v=1764064999",
      "https://1309studios.com/cdn/shop/files/36_f6a7fa15-ecac-4c04-9071-719235b4e3c5_720x.png?v=1764064999",
    ],
    colors: ["#111111", "#e8d3ac"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "Crafted from a soft, fluid silk, the Camila Pant in beige offers a sophisticated, wide-leg cut that gently grazes the floor. Featuring delicate lace appliqué detailing on the hem, these pants are perfect for adding an elegant touch to any outfit. The flowy fit and luxurious fabric create an effortlessly chic look.",
  }),

  /* ---------------- Bags ---------------- */
  make({
    id: "the-koibag-brown",
    slug: "the-koibag-brown",
    name: "The Koi Bag - Brown",
    price: 23,
    soldOut: true,
    category: "Bags",
    group: "accessories",
    photos: [
      "https://1309studios.com/cdn/shop/files/334_b8c3ffb8-372e-4078-9d96-afeef9b05ee4_720x.png?v=1737728063",
      "https://1309studios.com/cdn/shop/files/335_aca79dc1-6ecf-41ab-86cf-60b3f55adf3e_720x.png?v=1737728062",
    ],
    colors: ["#6ba3d6"],
    sizes: ["One Size"],
    description:
      "A relaxed denim shoulder bag finished with raw fringing along the seam. Lined interior with a slip pocket and magnetic closure.",
  }),
  make({
    id: "the-koibag-black",
    slug: "the-koibag-black",
    name: "The Koi Bag - Black",
    price: 22,
    bestSeller: true,
    category: "Bags",
    group: "accessories",
    photos: [
      "https://1309studios.com/cdn/shop/files/332_571643a0-6a78-4f6e-962a-8e767d0754ec_720x.png?v=1737728014",
      "https://1309studios.com/cdn/shop/files/333_b05cf19d-d297-4232-ac23-5d267c0b211c_720x.png?v=1737728015",
    ],
    colors: ["#c9a7c9", "#a7c9d6"],
    sizes: ["One Size"],
    description:
      "An everyday quilted shopper with padded panels and twin top handles. Roomy enough for daily essentials and a laptop.",
  }),
  // make({
  //   id: "bag-straw-shopper",
  //   slug: "straw-shopper-bag",
  //   name: "Straw Shopper Bag",
  //   price: 12,
  //   bestSeller: true,
  //   category: "Bags",
  //   group: "accessories",
  //   photos: [
  //     "photo-1584917865442-de89df76afd3",
  //     "photo-1548036328-c9fa89d128fa",
  //     "photo-1566150905458-1bf1fc113f0d",
  //   ],
  //   colors: ["#8a5a34", "#f2ece0"],
  //   sizes: ["One Size"],
  //   description:
  //     "Hand-woven straw tote with a leather trim pocket and knotted handles. The warm-weather carry-all.",
  // }),
  // make({
  //   id: "bag-leather-shoulder",
  //   bestSeller: true,
  //   slug: "leather-shoulder-bag",
  //   name: "Leather Shoulder Bag",
  //   price: 34,
  //   isNew: true,
  //   category: "Bags",
  //   group: "accessories",
  //   photos: [
  //     "photo-1548036328-c9fa89d128fa",
  //     "photo-1594223274512-ad4803739b7c",
  //     "photo-1590874103328-eac38a683ce7",
  //   ],
  //   colors: ["#8a5a34", "#111111"],
  //   sizes: ["One Size"],
  //   description:
  //     "Smooth leather shoulder bag with a curved base and polished hardware. Fully lined with an interior zip pocket.",
  // }),

  /* ---------------- Jewelry ---------------- */
  make({
    id: "livia-choker",
    bestSeller: true,
    slug: "livia-choker",
    name: "Livia Choker",
    price: 12.5,
    isNew: true,
    category: "Jewelry",
    group: "accessories",
    photos: [
      "https://1309studios.com/cdn/shop/files/Untitled_design_18_720x.png?v=1768089805",
      "https://1309studios.com/cdn/shop/files/344_10c499b3-6187-4f0f-82e6-e9164beac79b_720x.png?v=1757779556",
    ],
    colors: ["#d4af37"],
    sizes: ["One Size"],
    description:
      "Lightweight gold-plated hoops with a brushed finish. Sit close to the ear and pair with everything.",
  }),
  make({
    id: "jew-layered-necklace",
    slug: "layered-chain-necklace",
    name: "Layered Chain Necklace",
    price: 18,
    bestSeller: true,
    category: "Jewelry",
    group: "accessories",
    photos: [
      "photo-1535632066927-ab7c9ab60908",
      "photo-1515562141207-7a88fb7ce338",
      "photo-1511499767150-a48a237f0083",
    ],
    colors: ["#d4af37", "#c9c9c9"],
    sizes: ["One Size"],
    description:
      "Two fine chains on a single clasp, set at staggered lengths for an effortless layered look.",
  }),

  /* ---------------- Hair Accessories ---------------- */
  make({
    id: "hair-silk-scrunchies",
    bestSeller: true,
    slug: "silk-scrunchie-set",
    name: "Silk Scrunchie Set",
    price: 9.9,
    category: "Hair Accessories",
    group: "accessories",
    photos: [
      "photo-1522338242992-e1a54906a8da",
      "photo-1511499767150-a48a237f0083",
      "photo-1535632066927-ab7c9ab60908",
    ],
    colors: ["#e8d3ac", "#111111", "#c9a7c9"],
    sizes: ["One Size"],
    description:
      "A set of three mulberry silk scrunchies that hold without creasing or snagging your hair.",
  }),

  /* ---------------- Merch ---------------- */
  make({
    id: "set-knit-two-piece",
    slug: "knit-two-piece-set",
    name: "Knit Two-Piece Set",
    price: 34,
    isNew: true,
    category: "Merch",
    group: "accessories",
    photos: [
      "photo-1483985988355-763728e1935b",
      "photo-1434389677669-e08b4cac3105",
      "photo-1487412720507-e7ab37603c6f",
    ],
    colors: ["#e8d3ac", "#111111", "#d9d9d9"],
    sizes: ["S", "M", "L"],
    description:
      "A matching ribbed knit top and trouser set, designed to be worn together or split back into your wardrobe.",
  }),
  make({
    id: "set-linen-co-ord",
    slug: "linen-co-ord-set",
    name: "Linen Co-Ord Set",
    price: 52,
    comparePrice: 65,
    category: "Merch",
    group: "accessories",
    photos: [
      "photo-1434389677669-e08b4cac3105",
      "photo-1483985988355-763728e1935b",
      "photo-1515372039744-b8f02a3ae446",
    ],
    colors: ["#f2ece0", "#e8d3ac"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "A breathable linen shirt and short co-ord, cut loose for warm days and easy packing.",
  }),
];

/* ------------------------------------------------------------------ */
/* Lookups                                                             */
/* ------------------------------------------------------------------ */

const slugify = (value: string) => value.toLowerCase().replace(/\s+/g, "-");

export const getProductById = (id: string) => products.find((p) => p.id === id);

export const getProductBySlug = (slug?: string) =>
  products.find((p) => p.slug === slug);

/** Products to suggest alongside `slug` — same category first, current excluded. */
export const getRelatedProducts = (slug?: string, limit = 4) => {
  const current = getProductBySlug(slug);
  return products
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aMatch = a.category === current?.category ? 0 : 1;
      const bMatch = b.category === current?.category ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, limit);
};

/** Case-insensitive match on name and category. */
export const searchProducts = (query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q),
  );
};

/** Which products a collection route should show, e.g. "/clothing/dresses". */
export const getProductsForPath = (pathname: string) => {
  const segments = pathname.split("/").filter(Boolean);
  const [first, second] = segments;

  // /shop/new-in
  if (second === "new-in") return products.filter((p) => p.isNew);

  // /clothing/dresses, /accessories/bags, /shop/clothing, ...
  if (second) {
    const byCategory = products.filter((p) => slugify(p.category) === second);
    if (byCategory.length) return byCategory;

    const byGroup = products.filter((p) => p.group === second);
    if (byGroup.length) return byGroup;

    return []; // a real category with nothing in it yet (e.g. Jumpsuit, Merch)
  }

  // /clothing or /accessories
  if (first === "clothing" || first === "accessories") {
    return products.filter((p) => p.group === first);
  }

  // /shop
  return products;
};

export const bestSellers = products.filter((p) => p.bestSeller);
export const newArrivals = products.filter((p) => p.isNew);
export const onSale = products.filter((p) => p.comparePrice);
