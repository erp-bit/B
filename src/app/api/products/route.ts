import { asc } from "drizzle-orm";
import { getDb } from "@/db";
import { products } from "@/db/schema";
import { ensureSeed } from "@/lib/seed";
import { FALLBACK_PRODUCTS } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    await ensureSeed();
    const rows = await db.select().from(products).orderBy(asc(products.id));
    const items =
      rows.length > 0
        ? rows.map((p) => ({
            ...p,
            price: Number(p.price),
            compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : null,
          }))
        : FALLBACK_PRODUCTS;
    return Response.json({ ok: true, count: items.length, products: items });
  } catch {
    return Response.json(
      { ok: true, count: FALLBACK_PRODUCTS.length, products: FALLBACK_PRODUCTS, fallback: true },
      { status: 200 },
    );
  }
}
