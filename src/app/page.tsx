import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import { products, testimonials } from "@/db/schema";
import { ensureSeed } from "@/lib/seed";
import {
  FALLBACK_PRODUCTS,
  FALLBACK_TESTIMONIALS,
  type ProductDTO,
  type TestimonialDTO,
} from "@/lib/data";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import SocialProof from "@/components/social-proof";
import Features from "@/components/features";
import Products from "@/components/products";
import Benefits from "@/components/benefits";
import Testimonials from "@/components/testimonials";
import Pricing from "@/components/pricing";
import Faq from "@/components/faq";
import Cta from "@/components/cta";
import Footer from "@/components/footer";

export const dynamic = "force-dynamic";

async function getCatalog(): Promise<{ products: ProductDTO[]; testimonials: TestimonialDTO[] }> {
  try {
    const db = getDb();
    await ensureSeed();
    const [productRows, testimonialRows] = await Promise.all([
      db.select().from(products).orderBy(asc(products.id)),
      db.select().from(testimonials).orderBy(asc(testimonials.id)),
    ]);
    if (productRows.length > 0 && testimonialRows.length > 0) {
      return {
        products: productRows.map(
          (p): ProductDTO => ({
            id: p.id,
            slug: p.slug,
            name: p.name,
            category: p.category,
            tagline: p.tagline,
            description: p.description,
            price: Number(p.price),
            compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : null,
            rating: p.rating,
            reviews: p.reviews,
            image: p.image,
            accent: p.accent,
            badge: p.badge,
            inStock: p.inStock,
          }),
        ),
        testimonials: testimonialRows.map(
          (t): TestimonialDTO => ({
            id: t.id,
            name: t.name,
            role: t.role,
            organization: t.organization,
            quote: t.quote,
            avatar: t.avatar,
            rating: t.rating,
          }),
        ),
      };
    }
  } catch (error) {
    console.error("Vitara catalog: falling back to static data.", error);
  }
  return { products: FALLBACK_PRODUCTS, testimonials: FALLBACK_TESTIMONIALS };
}

export default async function HomePage() {
  const { products: items, testimonials: quotes } = await getCatalog();

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <SocialProof />
        <Features />
        <Products items={items} />
        <Benefits />
        <Testimonials items={quotes} />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
