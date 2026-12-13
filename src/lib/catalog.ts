export type Country = {
  code: string;
  nameAr: string;
  currencyAr: string;
  currencyCode: string;
  rate: number;
  roundTo: number;
  deliveryUsd: number;
  freeOverUsd: number;
  deliveryDays: string;
  deliveryMaxDays: number;
  cities: string[];
  cod: boolean;
};

export type ProductColor = { name: string; hex: string };

export type Product = {
  id: number;
  slug: string;
  nameAr: string;
  subtitleAr: string;
  category: string;
  fabric: string;
  ages: string;
  sizes: string[];
  colors: ProductColor[];
  priceUsd: number;
  oldPriceUsd: number | null;
  image: string;
  badge: string | null;
  description: string;
  care: string;
  stock: number;
  featured: boolean;
  sort: number;
};

/** Raw rows as they come back from Drizzle (numeric columns are strings). */
export type DbCountry = Omit<Country, "rate" | "roundTo" | "deliveryUsd" | "freeOverUsd"> & {
  rate: string;
  roundTo: string;
  deliveryUsd: string;
  freeOverUsd: string;
};

export type DbProduct = Omit<Product, "priceUsd" | "oldPriceUsd"> & {
  priceUsd: string;
  oldPriceUsd: string | null;
};

export function mapCountry(row: DbCountry): Country {
  return {
    ...row,
    rate: Number(row.rate),
    roundTo: Number(row.roundTo),
    deliveryUsd: Number(row.deliveryUsd),
    freeOverUsd: Number(row.freeOverUsd),
  };
}

export function mapProduct(row: DbProduct): Product {
  return {
    ...row,
    priceUsd: Number(row.priceUsd),
    oldPriceUsd: row.oldPriceUsd === null ? null : Number(row.oldPriceUsd),
  };
}

export const CATEGORIES = ["الكل", "فساتين", "أطقم", "بيجامات", "تريكو", "مواليد", "أزياء تاريخية", "أمراء وأميرات", "أزياء آسيوية", "أزياء أوروبية", "أزياء الأمريكتين"] as const;

export const MONTHS_AR = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

export function formatUsd(value: number): string {
  return `$${value.toLocaleString("en-US", { minimumFractionDigits: value % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;
}

/** Convert a USD amount into a country's local currency, rounded to a sensible step. */
export function toLocal(usd: number, country: Country): number {
  const raw = usd * country.rate;
  const step = country.roundTo > 0 ? country.roundTo : 1;
  return Math.round(raw / step) * step;
}

export function formatLocal(usd: number, country: Country): string {
  const value = toLocal(usd, country);
  const digits = country.roundTo < 1 ? 2 : 0;
  return `${value.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })} ${country.currencyAr}`;
}

export function deliveryFee(subtotalUsd: number, country: Country): number {
  return subtotalUsd >= country.freeOverUsd ? 0 : country.deliveryUsd;
}

export function formatDateAr(date: Date): string {
  return `${date.getDate()} ${MONTHS_AR[date.getMonth()]} ${date.getFullYear()}`;
}

export function etaFor(country: Country): string {
  const end = new Date();
  end.setDate(end.getDate() + country.deliveryMaxDays);
  return formatDateAr(end);
}

export function etaRange(country: Country): string {
  const start = new Date();
  start.setDate(start.getDate() + 2);
  const end = new Date();
  end.setDate(end.getDate() + country.deliveryMaxDays);
  return `${formatDateAr(start)} — ${formatDateAr(end)}`;
}
