import { sql } from "drizzle-orm";
import { getDb } from "@/db";
import { products, testimonials } from "@/db/schema";
import { PRODUCT_SEED, TESTIMONIAL_SEED } from "@/lib/data";

let seedPromise: Promise<void> | null = null;

/**
 * Idempotent seed: inserts the demo catalog once per server process,
 * only when the tables are empty. Safe to call on every request.
 */
export function ensureSeed(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      const db = getDb();
      const [{ count: productCount }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(products);
      if (productCount === 0) {
        await db.insert(products).values(PRODUCT_SEED).onConflictDoNothing();
      }
      const [{ count: testimonialCount }] = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(testimonials);
      if (testimonialCount === 0) {
        await db.insert(testimonials).values(TESTIMONIAL_SEED).onConflictDoNothing();
      }
    })().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  return seedPromise;
}
