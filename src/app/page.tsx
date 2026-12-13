import { asc } from "drizzle-orm";
import { db } from "@/db";
import { countries, products } from "@/db/schema";
import { ensureSeed } from "@/db/seed";
import { mapCountry, mapProduct } from "@/lib/catalog";
import StoreFront from "@/components/StoreFront";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await ensureSeed();

  const countryRows = await db.select().from(countries).orderBy(asc(countries.code));
  const productRows = await db.select().from(products).orderBy(asc(products.sort));

  return (
    <StoreFront
      countries={countryRows.map((row) => mapCountry(row))}
      products={productRows.map((row) => mapProduct(row))}
    />
  );
}
