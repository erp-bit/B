import type { ProductInsert, TestimonialInsert } from "@/db/schema";

export type ProductDTO = {
  id: number;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  rating: number;
  reviews: number;
  image: string;
  accent: string;
  badge: string | null;
  inStock: boolean;
};

export type TestimonialDTO = {
  id: number;
  name: string;
  role: string;
  organization: string | null;
  quote: string;
  avatar: string;
  rating: number;
};

export const PRODUCT_SEED: ProductInsert[] = [
  {
    slug: "vitara-d3-k2-drops",
    name: "Vitara D3+K2 Drops",
    category: "Vitamins",
    tagline: "Sunshine in a bottle — 2,000 IU vegan D3 with K2 for bones, immunity and mood.",
    description:
      "A precision-dosed liquid formula with coconut-oil carriers for maximum absorption. Third-party tested, no artificial colors.",
    price: "24.00",
    compareAtPrice: "32.00",
    rating: 4.9,
    reviews: 2314,
    image: "/images/products/p1.jpg",
    accent: "from-teal-50 via-cyan-50 to-indigo-50",
    badge: "Bestseller",
    inStock: true,
  },
  {
    slug: "immunoc-effervescent",
    name: "ImmunoC+ Effervescent",
    category: "Cold & Flu",
    tagline: "High-dose vitamin C + zinc that fizzes into a crisp orange drink in seconds.",
    description:
      "1,000 mg vitamin C with zinc, elderberry and electrolytes. Gentle on the stomach, big on defense.",
    price: "18.50",
    compareAtPrice: null,
    rating: 4.8,
    reviews: 1876,
    image: "/images/products/p2.jpg",
    accent: "from-amber-50 via-orange-50 to-rose-50",
    badge: "New",
    inStock: true,
  },
  {
    slug: "nightrest-melatonin-gummies",
    name: "NightRest Melatonin Gummies",
    category: "Sleep",
    tagline: "2 mg melatonin + L-theanine. Fall asleep faster, wake up clear — never groggy.",
    description:
      "Clinically studied dose, no next-day fog. Naturally flavored, vegan pectin base, 60 gummies per bottle.",
    price: "21.00",
    compareAtPrice: "26.00",
    rating: 4.7,
    reviews: 3102,
    image: "/images/products/p3.jpg",
    accent: "from-violet-50 via-indigo-50 to-sky-50",
    badge: "Popular",
    inStock: true,
  },
  {
    slug: "reliefmax-ibuprofen-200",
    name: "ReliefMax Ibuprofen 200mg",
    category: "Pain Relief",
    tagline: "Fast-acting pain relief that's gentle on the stomach. 48 easy-swallow caplets.",
    description:
      "Rapid-release formula targets headaches, muscle and joint pain in as little as 20 minutes.",
    price: "12.99",
    compareAtPrice: null,
    rating: 4.8,
    reviews: 4521,
    image: "/images/products/p4.jpg",
    accent: "from-rose-50 via-pink-50 to-orange-50",
    badge: null,
    inStock: true,
  },
  {
    slug: "omegapure-fish-oil",
    name: "OmegaPure Fish Oil 1000mg",
    category: "Heart Health",
    tagline: "Ultra-pure omega-3, molecularly distilled and third-party tested. Zero fishy aftertaste.",
    description:
      "1,000 mg EPA/DHA per softgel from sustainably caught North Atlantic fish, with vitamin E freshness protection.",
    price: "29.00",
    compareAtPrice: "39.00",
    rating: 4.9,
    reviews: 1987,
    image: "/images/products/p5.jpg",
    accent: "from-sky-50 via-cyan-50 to-teal-50",
    badge: "Save 26%",
    inStock: true,
  },
  {
    slug: "probiotic-50b-cfu",
    name: "ProBiotic 50B CFU",
    category: "Gut Health",
    tagline: "50 billion CFU across 12 clinically studied strains in delayed-release capsules.",
    description:
      "Shelf-stable, refrigerated-on-arrival probiotic with prebiotic fiber. Gluten-free, soy-free, vegan.",
    price: "34.00",
    compareAtPrice: null,
    rating: 4.8,
    reviews: 2764,
    image: "/images/products/p6.jpg",
    accent: "from-emerald-50 via-teal-50 to-cyan-50",
    badge: "Clinically studied",
    inStock: true,
  },
  {
    slug: "allerclear-cetirizine",
    name: "AllerClear Cetirizine 10mg",
    category: "Allergy",
    tagline: "24-hour, non-drowsy allergy relief. One tiny tablet, all-day calm.",
    description:
      "Second-generation antihistamine for hay fever, pet dander and dust. 90 tablets — a full season covered.",
    price: "15.49",
    compareAtPrice: null,
    rating: 4.7,
    reviews: 3318,
    image: "/images/products/p7.jpg",
    accent: "from-fuchsia-50 via-purple-50 to-indigo-50",
    badge: null,
    inStock: true,
  },
  {
    slug: "cardioshield-coq10",
    name: "CardioShield CoQ10 Ubiquinol",
    category: "Heart Health",
    tagline: "100 mg ubiquinol CoQ10 for heart energy, healthy blood pressure and statin support.",
    description:
      "The active form of CoQ10 with superior bioavailability, suspended in organic olive oil. 60 softgels.",
    price: "27.50",
    compareAtPrice: null,
    rating: 4.8,
    reviews: 942,
    image: "/images/products/p8.jpg",
    accent: "from-blue-50 via-indigo-50 to-violet-50",
    badge: "New",
    inStock: true,
  },
];

export const TESTIMONIAL_SEED: TestimonialInsert[] = [
  {
    name: "Dr. Daniel Reyes",
    role: "Director of Pharmacy",
    organization: "Meridian Health",
    quote:
      "Vitara cut our procurement cycle from two weeks to 48 hours. Their cold-chain tracking gives our nurses total peace of mind — every pallet, every time.",
    avatar: "/images/avatars/a1.jpg",
    rating: 5,
  },
  {
    name: "Lena Hoffmann",
    role: "Head of Nursing",
    organization: "St. Anna Klinik",
    quote:
      "The auto-refill program means our patients never miss a dose. It's the first supplier that truly feels like a partner instead of a vendor.",
    avatar: "/images/avatars/a2.jpg",
    rating: 5,
  },
  {
    name: "Marcus Feld",
    role: "Procurement Lead",
    organization: "Helios Hospital Group",
    quote:
      "We consolidated 14 suppliers into one dashboard. Stockouts dropped 92% in the first quarter — the numbers really do speak for themselves.",
    avatar: "/images/avatars/a3.jpg",
    rating: 5,
  },
  {
    name: "Sofia Marek",
    role: "Patient & caregiver",
    organization: null,
    quote:
      "I order my mother's heart medication in two taps and it arrives the next morning, temperature-logged and pharmacist-checked. This is how care should feel.",
    avatar: "/images/avatars/a4.jpg",
    rating: 5,
  },
];

export const FALLBACK_PRODUCTS: ProductDTO[] = PRODUCT_SEED.map((p, i) => ({
  id: i + 1,
  slug: p.slug ?? `product-${i + 1}`,
  name: p.name ?? "Vitara product",
  category: p.category ?? "General",
  tagline: p.tagline ?? "",
  description: p.description ?? "",
  price: Number(p.price ?? 0),
  compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : null,
  rating: p.rating ?? 4.8,
  reviews: p.reviews ?? 0,
  image: p.image ?? "",
  accent: p.accent ?? "from-teal-50 to-cyan-50",
  badge: p.badge ?? null,
  inStock: p.inStock ?? true,
}));

export const FALLBACK_TESTIMONIALS: TestimonialDTO[] = TESTIMONIAL_SEED.map((t, i) => ({
  id: i + 1,
  name: t.name ?? "Happy customer",
  role: t.role ?? "",
  organization: t.organization ?? null,
  quote: t.quote ?? "",
  avatar: t.avatar ?? "",
  rating: t.rating ?? 5,
}));
