import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { countries, orders, products, type OrderItem } from "@/db/schema";
import { deliveryFee, etaFor, mapCountry, toLocal } from "@/lib/catalog";

export const dynamic = "force-dynamic";

type IncomingItem = { slug: string; size: string; color: string; qty: number };

function bad(message: string) {
  return Response.json({ ok: false, error: message }, { status: 400 });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return bad("تعذّر قراءة الطلب.");
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const countryCode = String(body.countryCode ?? "").trim().toUpperCase();
  const city = String(body.city ?? "").trim();
  const address = String(body.address ?? "").trim();
  const notes = String(body.notes ?? "").trim();
  const payment = String(body.payment ?? "cod");
  const rawItems = Array.isArray(body.items) ? (body.items as IncomingItem[]) : [];

  if (name.length < 3) return bad("الرجاء كتابة الاسم كاملاً.");
  if (!/^[0-9+\-\s()]{7,}$/.test(phone)) return bad("رقم الهاتف غير صحيح.");
  if (!countryCode) return bad("الرجاء اختيار الدولة.");
  if (city.length < 2) return bad("الرجاء كتابة المدينة.");
  if (address.length < 5) return bad("الرجاء كتابة العنوان بالتفصيل.");
  if (rawItems.length === 0) return bad("السلة فارغة.");

  const cleanItems = rawItems
    .map((i) => ({
      slug: String(i.slug ?? ""),
      size: String(i.size ?? ""),
      color: String(i.color ?? ""),
      qty: Math.max(1, Math.min(20, Math.floor(Number(i.qty) || 1))),
    }))
    .filter((i) => i.slug && i.size);

  if (cleanItems.length === 0) return bad("السلة فارغة.");

  const [countryRow] = await db.select().from(countries).where(eq(countries.code, countryCode));
  if (!countryRow) return bad("هذه الدولة غير متاحة حالياً.");
  const country = mapCountry(countryRow);

  const rows = await db
    .select()
    .from(products)
    .where(inArray(products.slug, cleanItems.map((i) => i.slug)));

  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  const items: OrderItem[] = [];
  for (const line of cleanItems) {
    const product = bySlug.get(line.slug);
    if (!product) continue;
    items.push({
      slug: product.slug,
      nameAr: product.nameAr,
      size: line.size,
      color: line.color,
      qty: line.qty,
      priceUsd: Number(product.priceUsd),
    });
  }
  if (items.length === 0) return bad("تعذّر العثور على المنتجات المطلوبة.");

  const subtotalUsd = items.reduce((sum, i) => sum + i.priceUsd * i.qty, 0);
  const deliveryUsd = deliveryFee(subtotalUsd, country);
  const totalUsd = subtotalUsd + deliveryUsd;
  const totalLocal = toLocal(totalUsd, country);

  const code = `WT-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

  await db.insert(orders).values({
    code,
    name,
    phone,
    countryCode: country.code,
    countryNameAr: country.nameAr,
    city,
    address,
    notes: notes || null,
    payment: payment === "transfer" ? "تحويل مصرفي" : "الدفع عند الاستلام",
    items,
    subtotalUsd: subtotalUsd.toFixed(2),
    deliveryUsd: deliveryUsd.toFixed(2),
    totalUsd: totalUsd.toFixed(2),
    totalLocal: totalLocal.toFixed(2),
    currencyAr: country.currencyAr,
    status: "جديد",
  });

  return Response.json({
    ok: true,
    code,
    countryNameAr: country.nameAr,
    deliveryDays: country.deliveryDays,
    eta: etaFor(country),
    currencyAr: country.currencyAr,
    totalUsd,
    totalLocal,
  });
}
