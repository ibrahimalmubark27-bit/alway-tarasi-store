import { boolean, integer, jsonb, numeric, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const countries = pgTable("countries", {
  code: text("code").primaryKey(),
  nameAr: text("name_ar").notNull(),
  currencyAr: text("currency_ar").notNull(),
  currencyCode: text("currency_code").notNull(),
  /** local currency units per 1 USD */
  rate: numeric("rate", { precision: 14, scale: 4 }).notNull(),
  /** rounding step for displayed local prices */
  roundTo: numeric("round_to", { precision: 12, scale: 4 }).notNull(),
  deliveryUsd: numeric("delivery_usd", { precision: 8, scale: 2 }).notNull(),
  freeOverUsd: numeric("free_over_usd", { precision: 8, scale: 2 }).notNull(),
  deliveryDays: text("delivery_days").notNull(),
  deliveryMaxDays: integer("delivery_max_days").notNull(),
  cities: jsonb("cities").$type<string[]>().notNull(),
  cod: boolean("cod").notNull().default(true),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  nameAr: text("name_ar").notNull(),
  subtitleAr: text("subtitle_ar").notNull(),
  category: text("category").notNull(),
  fabric: text("fabric").notNull(),
  ages: text("ages").notNull(),
  sizes: jsonb("sizes").$type<string[]>().notNull(),
  colors: jsonb("colors").$type<{ name: string; hex: string }[]>().notNull(),
  priceUsd: numeric("price_usd", { precision: 8, scale: 2 }).notNull(),
  oldPriceUsd: numeric("old_price_usd", { precision: 8, scale: 2 }),
  image: text("image").notNull(),
  badge: text("badge"),
  description: text("description").notNull(),
  care: text("care").notNull(),
  stock: integer("stock").notNull().default(20),
  featured: boolean("featured").notNull().default(false),
  sort: integer("sort").notNull().default(0),
});

export type OrderItem = {
  slug: string;
  nameAr: string;
  size: string;
  color: string;
  qty: number;
  priceUsd: number;
};

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  countryCode: text("country_code").notNull(),
  countryNameAr: text("country_name_ar").notNull(),
  city: text("city").notNull(),
  address: text("address").notNull(),
  notes: text("notes"),
  payment: text("payment").notNull(),
  items: jsonb("items").$type<OrderItem[]>().notNull(),
  subtotalUsd: numeric("subtotal_usd", { precision: 10, scale: 2 }).notNull(),
  deliveryUsd: numeric("delivery_usd", { precision: 10, scale: 2 }).notNull(),
  totalUsd: numeric("total_usd", { precision: 10, scale: 2 }).notNull(),
  totalLocal: numeric("total_local", { precision: 16, scale: 2 }).notNull(),
  currencyAr: text("currency_ar").notNull(),
  status: text("status").notNull().default("جديد"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
