import {
  boolean,
  integer,
  numeric,
  pgTable,
  real,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 160 }).notNull(),
  category: varchar("category", { length: 60 }).notNull(),
  tagline: varchar("tagline", { length: 240 }).notNull(),
  description: text("description").notNull().default(""),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  compareAtPrice: numeric("compare_at_price", { precision: 10, scale: 2 }),
  rating: real("rating").notNull().default(4.8),
  reviews: integer("reviews").notNull().default(0),
  image: varchar("image", { length: 300 }).notNull().default(""),
  accent: varchar("accent", { length: 120 }).notNull().default("from-teal-50 to-cyan-50"),
  badge: varchar("badge", { length: 40 }),
  inStock: boolean("in_stock").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  role: varchar("role", { length: 160 }).notNull(),
  organization: varchar("organization", { length: 160 }),
  quote: text("quote").notNull(),
  avatar: varchar("avatar", { length: 300 }).notNull().default(""),
  rating: real("rating").notNull().default(5),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Product = typeof products.$inferSelect;
export type ProductInsert = typeof products.$inferInsert;
export type Testimonial = typeof testimonials.$inferSelect;
export type TestimonialInsert = typeof testimonials.$inferInsert;
