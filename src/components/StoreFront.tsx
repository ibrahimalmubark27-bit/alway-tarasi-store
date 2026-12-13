"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SocialRow, SOCIALS } from "@/components/SocialIcons";
import type { Country, Product } from "@/lib/catalog";
import {
  CATEGORIES,
  deliveryFee,
  etaFor,
  etaRange,
  formatLocal,
} from "@/lib/catalog";

type CartLine = { slug: string; size: string; color: string; qty: number };

type OrderResult = {
  ok: boolean;
  code: string;
  countryNameAr: string;
  deliveryDays: string;
  eta: string;
  currencyAr: string;
  totalUsd: number;
  totalLocal: number;
};

const SIZE_ROWS = [
  { size: "3", age: "3 سنوات", height: "92 – 98", chest: "54", waist: "51" },
  { size: "4", age: "4 سنوات", height: "98 – 104", chest: "56", waist: "52" },
  { size: "5", age: "5 سنوات", height: "104 – 110", chest: "58", waist: "53" },
  { size: "6", age: "6 سنوات", height: "110 – 116", chest: "60", waist: "54" },
  { size: "7", age: "7 سنوات", height: "116 – 122", chest: "62", waist: "55" },
  { size: "8", age: "8 سنوات", height: "122 – 128", chest: "64", waist: "57" },
  { size: "10", age: "10 سنوات", height: "134 – 140", chest: "70", waist: "60" },
  { size: "12", age: "12 سنة", height: "146 – 152", chest: "76", waist: "63" },
];


/* ------------------------------ size helper ------------------------------ */

const heightMax = (row: (typeof SIZE_ROWS)[number]) => Number(row.height.split("–").pop()?.trim() ?? 0);

/** Pick the smallest size the child fits, from what this product comes in. */
function suggestSize(sizes: string[], heightCm: number | null, ageYears: number | null): string | null {
  const rows = SIZE_ROWS.filter((r) => sizes.includes(r.size));
  if (!rows.length) return null;
  if (heightCm) {
    const fit = rows.find((r) => heightCm <= heightMax(r));
    return (fit ?? rows[rows.length - 1]).size;
  }
  if (ageYears) {
    const fit = rows.find((r) => Number(r.size) >= ageYears);
    return (fit ?? rows[rows.length - 1]).size;
  }
  return null;
}

function SizeHelper({
  sizes,
  selected,
  onPick,
}: {
  sizes: string[];
  selected: string;
  onPick: (size: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const row = SIZE_ROWS.find((r) => r.size === selected);
  const h = Number(height) || null;
  const a = Number(age) || null;
  const pick = suggestSize(sizes, h, a);
  const pickRow = SIZE_ROWS.find((r) => r.size === pick);
  const tooBig = h !== null && pickRow !== undefined && h > heightMax(pickRow);

  return (
    <div className="mt-3">
      {row && (
        <p className="text-[12.5px] leading-relaxed text-ink-soft">
          مقاس <span className="num font-semibold text-ink">{row.size}</span> يناسب عمر {row.age} · طول{" "}
          <span className="num">{row.height}</span> سم · صدر <span className="num">{row.chest}</span> سم
        </p>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="mt-2 inline-flex items-center gap-1.5 text-[12.5px] text-cedar underline underline-offset-4"
      >
        {open ? "إخفاء المساعد" : "محتار في المقاس؟ ساعدني أختار"}
      </button>

      {open && (
        <div className="mt-3 border border-rule bg-paper-deep/50 p-4">
          <p className="text-[12.5px] leading-relaxed text-ink-soft">
            اكتب طول طفلك (الأدق) أو عمره، ونقترح لك المقاس المناسب من مقاسات هذا الزي.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-[11.5px] text-stone">الطول (سم)</span>
              <input
                inputMode="numeric"
                value={height}
                onChange={(e) => setHeight(e.target.value.replace(/[^\d]/g, "").slice(0, 3))}
                placeholder="مثلاً 115"
                className="num mt-1 w-full border border-rule bg-paper px-3 py-2 text-[14px] outline-none focus:border-ink"
              />
            </label>
            <label className="block">
              <span className="text-[11.5px] text-stone">العمر (سنوات)</span>
              <input
                inputMode="numeric"
                value={age}
                onChange={(e) => setAge(e.target.value.replace(/[^\d]/g, "").slice(0, 2))}
                placeholder="مثلاً 6"
                className="num mt-1 w-full border border-rule bg-paper px-3 py-2 text-[14px] outline-none focus:border-ink"
              />
            </label>
          </div>

          {pick && (h || a) ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-3">
              <p className="text-[13px] leading-relaxed">
                المقاس المقترح: <span className="num bg-marigold px-2 py-0.5 font-semibold">{pick}</span>
                {!h && <span className="block text-[11.5px] text-stone">للدقة أكثر اكتب الطول.</span>}
                {tooBig && (
                  <span className="block text-[11.5px] text-pomegranate">
                    طفلك أطول من أكبر مقاس متوفر لهذا الزي — تواصل معنا على الواتساب.
                  </span>
                )}
              </p>
              {pick !== selected && (
                <button type="button" onClick={() => onPick(pick)} className="btn-primary px-4 py-2 text-[12.5px]">
                  اختر هذا المقاس
                </button>
              )}
              {pick === selected && <span className="text-[12px] text-cedar">✓ هذا هو المقاس المختار</span>}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- mark --------------------------------- */

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} role="img" aria-label="من أرض الأرز">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M3 45V21.5C3 10.2 12.2 1.5 24 1.5S45 10.2 45 21.5V45H3Zm9.5-4.5h23V21.8c0-7.1-4.9-11.6-11.5-11.6s-11.5 4.5-11.5 11.6v18.7Z"
      />
      <path
        d="M8.5 22c0-9 6.3-15.2 15.5-15.2S39.5 13 39.5 22"
        fill="none"
        stroke="var(--color-marigold)"
        strokeWidth="1.6"
        strokeDasharray="3 3.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="30.5" r="3.6" fill="var(--color-marigold)" />
      <path d="M24 34.6v6.2" stroke="var(--color-marigold)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/* --------------------------------- helpers -------------------------------- */

function Rule({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="eyebrow whitespace-nowrap text-pomegranate">{label}</span>
      <span className="h-px flex-1 bg-rule" />
    </div>
  );
}

function PriceTag({
  product,
  country,
  size = "md",
}: {
  product: Product;
  country: Country;
  size?: "sm" | "md";
}) {
  return (
    <div className="flex flex-col items-start gap-1">
      <span
        className={`stamp inline-block rotate-[-2deg] font-semibold ${
          size === "md" ? "px-3 py-1.5 text-[15px]" : "px-2.5 py-1 text-[13px]"
        }`}
      >
        <span className="num">{formatLocal(product.priceUsd, country)}</span>
      </span>
      {product.oldPriceUsd !== null && (
        <s className="num text-[11px] text-stone">{formatLocal(product.oldPriceUsd, country)}</s>
      )}
    </div>
  );
}

function Ticket({ country, tone = "light" }: { country: Country; tone?: "light" | "dark" }) {
  return (
    <motion.div
      key={country.code}
      initial={{ opacity: 0, rotate: -6, scale: 0.94 }}
      animate={{ opacity: 1, rotate: -2, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`stamp px-5 py-4 ${tone === "dark" ? "shadow-[4px_4px_0_0_var(--color-ink)]" : ""}`}
    >
      <p className="eyebrow text-[10px] text-pomegranate-dark">توصيل إلى</p>
      <p className="mt-1 font-display text-[22px] leading-none text-ink">{country.nameAr}</p>
      <p className="mt-2 text-[12px] leading-relaxed text-ink/80">
        {country.deliveryDays} · <span className="num">ETA {etaFor(country)}</span>
      </p>
    </motion.div>
  );
}

/* --------------------------------- section -------------------------------- */

/* ================================== app ================================== */

const CULTURE_TILES = [
  { category: "أزياء تاريخية", title: "الفراعنة والرومان", text: "مصر القديمة وروما", cover: "pharaoh-cleopatra-black" },
  { category: "أمراء وأميرات", title: "أمراء وأميرات", text: "قصور وحكايات", cover: "princess-velvet-red" },
  { category: "أزياء آسيوية", title: "آسيا", text: "الصين واليابان", cover: "kimono-japanese" },
  { category: "أزياء أوروبية", title: "أوروبا", text: "إسبانيا وألمانيا واسكتلندا", cover: "flamenco-spain" },
  { category: "أزياء الأمريكتين", title: "الأمريكتان", text: "المكسيك وكوبا والبرازيل", cover: "carnival-brazil" },
  { category: "تشكيلة العنابي", title: "تشكيلة العنابي", text: "لليوم الوطني والمناسبات", cover: "velvet-princess-gold" },
] as const;

const COSTUME_CATEGORIES: string[] = CULTURE_TILES.map((t) => t.category);

export default function StoreFront({
  countries,
  products,
}: {
  countries: Country[];
  products: Product[];
}) {
  const reduce = useReducedMotion();
  const [countryCode, setCountryCode] = useState<string>(
    countries.find((c) => c.code === "QA")?.code ?? countries[0]?.code ?? "QA",
  );
  const [category, setCategory] = useState<string>("الكل");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [selSize, setSelSize] = useState<string>("");
  const [selColor, setSelColor] = useState<string>("");
  const [qty, setQty] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [stage, setStage] = useState<"cart" | "checkout" | "done">("cart");
  const [result, setResult] = useState<OrderResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    address: "",
    notes: "",
    payment: "cod",
  });

  const country = useMemo(
    () => countries.find((c) => c.code === countryCode) ?? countries[0],
    [countries, countryCode],
  );

  /* restore saved state */
  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem("wt-cart");
      const savedCountry = window.localStorage.getItem("wt-country");
      if (savedCart) setCart(JSON.parse(savedCart) as CartLine[]);
      if (savedCountry && countries.some((c) => c.code === savedCountry)) setCountryCode(savedCountry);
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("wt-cart", JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem("wt-country", countryCode);
    } catch {
      /* ignore */
    }
  }, [countryCode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenSlug(null);
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = cartOpen || openSlug ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, openSlug]);

  const lines = useMemo(
    () =>
      cart
        .map((line) => ({ line, product: products.find((p) => p.slug === line.slug) }))
        .filter((x): x is { line: CartLine; product: Product } => Boolean(x.product)),
    [cart, products],
  );

  const subtotal = lines.reduce((sum, x) => sum + x.product.priceUsd * x.line.qty, 0);
  const shipping = lines.length ? deliveryFee(subtotal, country) : 0;
  const total = subtotal + shipping;
  const count = cart.reduce((sum, l) => sum + l.qty, 0);

  const filtered = category === "الكل" ? products : products.filter((p) => p.category === category);

  const costumes = useMemo(
    () => products.filter((p) => COSTUME_CATEGORIES.includes(p.category)),
    [products],
  );

  const openProduct = useCallback((p: Product) => {
    setOpenSlug(p.slug);
    setSelSize(p.sizes[Math.floor(p.sizes.length / 2)]);
    setSelColor(p.colors[0]?.name ?? "");
    setQty(1);
    setError(null);
  }, []);

  const addLine = useCallback((product: Product, size: string, color: string, quantity: number) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (l) => l.slug === product.slug && l.size === size && l.color === color,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: Math.min(20, next[idx].qty + quantity) };
        return next;
      }
      return [...prev, { slug: product.slug, size, color, qty: quantity }];
    });
    setOpenSlug(null);
    setStage("cart");
    setCartOpen(true);
  }, []);

  const updateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((l, i) => (i === index ? { ...l, qty: Math.min(20, l.qty + delta) } : l))
        .filter((l) => l.qty > 0),
    );
  };

  const removeLine = (index: number) => setCart((prev) => prev.filter((_, i) => i !== index));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          countryCode: country.code,
          items: lines.map((x) => ({
            slug: x.line.slug,
            size: x.line.size,
            color: x.line.color,
            qty: x.line.qty,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "تعذّر إتمام الطلب، الرجاء المحاولة مرة أخرى.");
        return;
      }
      setResult(data as OrderResult);
      setStage("done");
      setCart([]);
    } catch {
      setError("تعذّر الاتصال بالخادم، الرجاء المحاولة مرة أخرى.");
    } finally {
      setSubmitting(false);
    }
  };

  const active = products.find((p) => p.slug === openSlug) ?? null;
  const anim = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
        };

  return (
    <div className="relative z-10 min-h-screen">
      {/* ------------------------------ header ------------------------------ */}
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-[6px]">
        <div className="mx-auto flex max-w-[1240px] items-center gap-5 px-5 py-3">
          <a href="#top" className="flex items-center gap-3">
            <img src="images/logo-mark.jpg" alt="" className="h-12 w-12 rounded-full object-cover ring-2 ring-cedar/25 ring-offset-2 ring-offset-paper" />
            <span className="leading-tight">
              <span className="block font-display text-[19px]">من أرض الأرز</span>
              <span className="caps block text-[9px] text-stone">Min Ard Al Arz</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[13.5px] text-ink-soft md:flex">
            <a className="transition-colors hover:text-pomegranate" href="#catalog">الكتالوج</a>
            <a className="transition-colors hover:text-pomegranate" href="#sizes">دليل المقاسات</a>
            <a className="transition-colors hover:text-pomegranate" href="#delivery">التوصيل</a>
            <a className="transition-colors hover:text-pomegranate" href="#contact">اتصل بنا</a>
          </nav>

          <div className="ms-auto flex items-center gap-4">
            <SocialRow className="hidden xl:flex" size={30} />
            <span className="hidden text-[12px] text-stone lg:block">
              توصيل داخل <span className="text-ink">{country.nameAr}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setStage("cart");
                setCartOpen(true);
              }}
              className="btn-ghost px-4 py-2 text-[13px]"
            >
              السلة (<span className="num">{count}</span>)
            </button>
          </div>
        </div>
      </header>

      {/* -------------------------------- hero ------------------------------ */}
      <section id="top" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(60% 55% at 50% 0%, rgb(31 107 58 / 0.10), transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-[1240px] px-5 pt-10 text-center sm:pt-12 lg:pt-12">
          <div className="mx-auto flex max-w-max items-center gap-3 text-[12px] text-cedar">
            <span className="h-px w-10 bg-cedar/50" />
            <span className="eyebrow">أزياء الشعوب والحضارات للأطفال</span>
            <span className="h-px w-10 bg-cedar/50" />
          </div>
          <h1 className="mx-auto mt-6 max-w-[14ch] text-[clamp(2.6rem,7.4vw,5.8rem)] leading-[1.02]">
            لكل طفل <span className="text-pomegranate">حكاية</span> يلبسها
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[16px] leading-[1.95] text-ink-soft sm:text-[17px]">
            من الفراعنة والرومان إلى الكيمونو والفلامنكو والمكسيك — أزياء كاملة لحفلات المدرسة
            والمناسبات واليوم الوطني. نوصّلها لباب بيتك في قطر، والدفع عند الاستلام.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#cultures" className="btn-primary px-8 py-3.5 text-[15px]">تسوّق الأزياء</a>
            <a href="#sizes" className="btn-ghost px-8 py-3.5 text-[15px]">دليل المقاسات</a>
          </div>
        </div>

        {/* the costumes themselves are the hero: a slow parade of real photos */}
        <div className="parade relative mt-10" dir="ltr">
          <div className="parade__track">
            {[0, 1].map((copy) => (
              <div key={copy} className="parade__set" aria-hidden={copy === 1 ? true : undefined}>
                {costumes.map((p) => (
                  <button
                    key={`${copy}-${p.slug}`}
                    type="button"
                    tabIndex={copy === 1 ? -1 : 0}
                    onClick={() => openProduct(p)}
                    className="parade__item group"
                    aria-label={p.nameAr}
                  >
                    <img src={p.image} alt={copy === 1 ? "" : p.nameAr} loading={copy === 0 ? "eager" : "lazy"} />
                    <span className="parade__label" dir="rtl">{p.nameAr}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <dl className="mx-auto grid max-w-[880px] grid-cols-3 border-b border-rule px-5 text-center">
          {[
            { t: `${costumes.length} زيّاً`, d: "من حضارات ودول العالم" },
            { t: "1 – 2 يوم", d: "توصيل داخل قطر" },
            { t: "14 يوماً", d: "حق الاستبدال" },
          ].map((s, i) => (
            <div key={s.t} className={`py-6 ${i < 2 ? "border-l border-rule" : ""}`}>
              <dt className="font-display text-[21px] leading-none sm:text-[28px]">{s.t}</dt>
              <dd className="mt-2 text-[11px] leading-relaxed text-stone sm:text-[12.5px]">{s.d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ------------------------------- trust ------------------------------ */}
      <section className="relative border-y border-rule bg-paper-deep/60">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 px-5 sm:grid-cols-3">
          {[
            {
              n: "01",
              t: "توصيل لباب البيت",
              d: "نؤكّد طلبك على الواتساب، ويوصله مندوبنا لبيتك في أي منطقة في قطر.",
            },
            {
              n: "02",
              t: "الدفع عند الاستلام",
              d: "ادفع نقداً عند وصول الطلب، أو عبر التحويل البنكي إن كنت خارج نطاق المندوب.",
            },
            {
              n: "03",
              t: "استبدال خلال 14 يوماً",
              d: "إن ضاق المقاس أو تغيّر اللون، نستبدل القطعة دون أي رسوم إضافية.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.n}
              {...anim(i * 0.08)}
              className={`py-8 ${i < 2 ? "sm:border-l sm:border-rule" : ""} ${i > 0 ? "sm:ps-8" : ""} ${
                i < 2 ? "sm:pe-8" : ""
              } border-b border-rule last:border-b-0 sm:border-b-0`}
            >
              <span className="num eyebrow text-[11px] text-pomegranate">{item.n}</span>
              <h3 className="mt-3 text-[20px]">{item.t}</h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.9] text-ink-soft">{item.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --------------------------- shop by culture ------------------------- */}
      <section id="cultures" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 pt-16 sm:pt-20">
        <div className="text-center">
          <span className="eyebrow text-[12px] text-cedar">تسوّق حسب الحضارة</span>
          <h2 className="mt-4 text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.12]">اختر الرحلة، ونحن نجهّز الزي</h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {CULTURE_TILES.map((tile, i) => {
            const cover = products.find((p) => p.slug === tile.cover);
            const n = products.filter((p) => p.category === tile.category).length;
            return (
              <motion.a
                key={tile.category}
                {...anim(i * 0.06)}
                href="#catalog"
                onClick={() => setCategory(tile.category)}
                className={`group relative block overflow-hidden bg-paper-deep ${
                  "aspect-[3/4.4]"
                }`}
              >
                {cover && (
                  <img
                    src={cover.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-paper sm:p-5">
                  <span className="block font-display text-[20px] leading-tight sm:text-[24px]">{tile.title}</span>
                  <span className="mt-1 flex items-center justify-between text-[12px] text-paper/75">
                    <span>{tile.text}</span>
                    <span className="num">{n}</span>
                  </span>
                </span>
              </motion.a>
            );
          })}
        </div>
      </section>


      {/* ------------------------------ catalogue --------------------------- */}
      <section id="catalog" className="mx-auto max-w-[1240px] px-5 pt-16 pb-6">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[34ch]">
            <Rule label="الكتالوج · دفعة ربيع 2026" />
            <h2 className="mt-5 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.12]">
              كل قطعة تمرّ على الطاولة قبل أن تصل إليك
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14px] leading-[1.95] text-ink-soft">
            أزياء الشعوب والحضارات وفساتين المناسبات، مصوّرة كما هي. كل الأسعار بالريال القطري.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-2 border-y border-rule py-4">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`px-4 py-2 text-[13.5px] transition-colors duration-200 ${
                category === c
                  ? "bg-ink text-paper"
                  : "border border-rule text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
          <span className="ms-auto text-[12px] text-stone">
            <span className="num">{filtered.length}</span> قطعة متاحة
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 border border-rule px-8 py-16 text-center">
            <p className="font-display text-[22px]">لا توجد قطع في هذا القسم حالياً</p>
            <p className="mt-2 text-[13.5px] text-stone">
              جرّب قسماً آخر، أو اكتب لنا ونُخبرك حين تعود القطعة إلى الرفّ.
            </p>
            <button
              type="button"
              onClick={() => setCategory("الكل")}
              className="btn-ghost mt-6 px-6 py-2.5 text-[13px]"
            >
              عرض كل القطع
            </button>
          </div>
        ) : (
          <div className="mt-10 border-r border-rule">
            <AnimatePresence mode="wait">
              <motion.div
                key={category}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filtered.map((p, i) => (
                  <motion.article
                    key={p.slug}
                    {...anim(i * 0.06)}
                    className="group border-b border-l border-rule p-5"
                  >
                    <button
                      type="button"
                      onClick={() => openProduct(p)}
                      className="block w-full text-right"
                      aria-label={`تفاصيل ${p.nameAr}`}
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
                        <img
                          src={p.image}
                          alt={p.nameAr}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                        />
                        {p.badge && (
                          <span className="stamp absolute top-3 right-3 rotate-[-3deg] px-2.5 py-1 text-[11px]">
                            {p.badge}
                          </span>
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-pomegranate/5 mix-blend-multiply" />
                      </div>

                      <div className="mt-4 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-[19px] leading-snug">{p.nameAr}</h3>
                          <p className="mt-1.5 text-[12.5px] text-stone">{p.subtitleAr}</p>
                        </div>
                        <PriceTag product={p} country={country} />
                      </div>
                    </button>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-rule pt-3">
                      <span className="text-[11.5px] leading-relaxed text-stone">
                        {p.fabric}
                        <br />
                        {p.ages}
                      </span>
                      <button
                        type="button"
                        onClick={() => openProduct(p)}
                        className="btn-ghost px-4 py-2 text-[12px]"
                      >
                        اختر المقاس
                      </button>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* ----------------------------- size guide --------------------------- */}
      <section id="sizes" className="mt-16 border-y border-rule bg-paper-deep/70">
        <div className="mx-auto max-w-[1240px] px-5 py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Rule label="دليل المقاسات" />
              <h2 className="mt-5 text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.15]">
                اختر المقاس الصحيح من أول مرة
              </h2>
              <p className="mt-5 text-[14px] leading-[1.95] text-ink-soft">
                قِس الطفل وهو واقف، والقماش مسترخٍ لا مشدود. إن كان المقياس بين مقاسين، اختر
                الأكبر — الأطفال يطولون أسرع مما يعرضون.
              </p>
              <ol className="mt-8 space-y-4">
                {[
                  "الطول: من قدمَي الطفل إلى قمة الرأس، بلا حذاء.",
                  "الصدر: حول أعرض نقطة، مع إصبع واحد حرّاً تحت الشريط.",
                  "الخصر: حول نقطة الخصر الطبيعية دون شدّ الشريط.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-4 border-b border-rule pb-4">
                    <span className="num eyebrow text-[11px] text-pomegranate">0{i + 1}</span>
                    <span className="text-[13.5px] leading-[1.85] text-ink-soft">{t}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-8">
              <div className="overflow-x-auto border border-rule bg-paper">
                <table className="w-full min-w-[520px] border-collapse text-right">
                  <thead>
                    <tr className="bg-ink text-paper">
                      {["المقاس", "العمر", "الطول (سم)", "محيط الصدر (سم)", "محيط الخصر (سم)"].map(
                        (h) => (
                          <th key={h} className="px-4 py-3.5 text-[12px] font-medium tracking-wide">
                            {h}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_ROWS.map((row, i) => (
                      <tr
                        key={row.size}
                        className={`border-b border-rule last:border-b-0 ${
                          i % 2 === 1 ? "bg-paper-deep/50" : ""
                        } transition-colors hover:bg-marigold/20`}
                      >
                        <td className="px-4 py-3.5">
                          <span className="num inline-block bg-marigold px-2.5 py-1 text-[13px] font-semibold">
                            {row.size}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-[13.5px]">{row.age}</td>
                        <td className="num px-4 py-3.5 text-[13.5px]">{row.height}</td>
                        <td className="num px-4 py-3.5 text-[13.5px]">{row.chest}</td>
                        <td className="num px-4 py-3.5 text-[13.5px]">{row.waist}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[12px] leading-relaxed text-stone">
                * القياسات تقريبية وقد تختلف قليلاً من زي لآخر. الأزياء مقاسها واسع قليلاً لتُلبس فوق
                الملابس العادية؛ إن كان طفلك بين مقاسين فاختر الأكبر.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ delivery ---------------------------- */}
      <section id="delivery" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[32ch]">
            <Rule label="التوصيل والدفع" />
            <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.12]">
              نوصّل لباب بيتك في كل قطر
            </h2>
          </div>
          <p className="max-w-[36ch] text-[14px] leading-[1.95] text-ink-soft">
            نؤكّد طلبك على الواتساب، ثم يوصله مندوبنا إلى بيتك. تدفع عند الاستلام نقداً، أو بالتحويل
            البنكي إن فضّلت.
          </p>
        </div>

        <dl className="mt-10 grid grid-cols-2 border border-rule lg:grid-cols-4">
          {[
            { t: "مدة التوصيل", d: country.deliveryDays },
            { t: "رسوم التوصيل", d: formatLocal(country.deliveryUsd, country) },
            { t: "توصيل مجاني", d: `للطلبات فوق ${formatLocal(country.freeOverUsd, country)}` },
            { t: "الدفع", d: "عند الاستلام" },
          ].map((item, i) => (
            <div
              key={item.t}
              className={`border-rule p-5 sm:p-6 ${i % 2 === 0 ? "border-l" : ""} ${
                i < 2 ? "border-b lg:border-b-0" : ""
              } ${i === 1 ? "lg:border-l" : ""}`}
            >
              <dt className="text-[12px] text-stone">{item.t}</dt>
              <dd className="num mt-2 font-display text-[20px] leading-tight sm:text-[24px]">{item.d}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-[13px] text-ink-soft">
          <span className="text-stone">نوصّل إلى:</span>
          {country.cities.map((c) => (
            <span key={c} className="border border-rule bg-paper-deep/50 px-3 py-1">
              {c}
            </span>
          ))}
          <span className="text-stone">وكل مناطق قطر</span>
        </div>
      </section>

      {/* -------------------------------- footer ---------------------------- */}
      <footer id="contact" className="relative border-t border-ink bg-ink text-paper">
        <div className="mx-auto max-w-[1240px] px-5 py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <img src="images/logo-mark.jpg" alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-marigold/50" />
                <span>
                  <span className="block font-display text-[24px]">من أرض الأرز</span>
                  <span className="caps block text-[9px] text-paper/70">Min Ard Al Arz</span>
                </span>
              </div>
              <p className="mt-6 max-w-[42ch] text-[14px] leading-[2] text-paper/75">
                أزياء تراثية وأزياء الشعوب وفساتين المناسبات للأطفال، نوصّلها لكل بيت في قطر
                والدفع عند الاستلام.
              </p>
              <div className="mt-8">
                <div className="rotate-[-2deg]">
                  <Ticket country={country} />
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[15px] text-marigold">تواصل معنا</h3>
              <ul className="mt-5 space-y-3 text-[13.5px] text-paper/80">
                <li>
                  واتساب: <span className="num">+974 0000 0000</span>
                </li>
                <li>البريد: hello@alwaytarasi.com</li>
                <li>الدوحة، قطر — متجر أونلاين</li>
              </ul>

              <h3 className="mt-9 text-[15px] text-marigold">تابعونا</h3>
              <SocialRow className="mt-4" size={42} tone="dark" />
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-paper/60">
                {SOCIALS.slice(0, 3).map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="transition-colors hover:text-marigold"
                    >
                      {s.name} · {s.handle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[15px] text-marigold">المتجر</h3>
              <ul className="mt-5 space-y-3 text-[13.5px] text-paper/80">
                <li><a className="transition-colors hover:text-marigold" href="#catalog">الكتالوج</a></li>
                <li><a className="transition-colors hover:text-marigold" href="#sizes">دليل المقاسات</a></li>
                <li><a className="transition-colors hover:text-marigold" href="#delivery">التوصيل والدفع</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[15px] text-marigold">اطلب أونلاين</h3>
              <ul className="mt-5 space-y-3 text-[13.5px] text-paper/80">
                <li>متجر أونلاين بالكامل</li>
                <li>اطلب في أي وقت، على مدار الساعة</li>
                <li>نؤكّد طلبك على الواتساب</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 text-[11.5px] text-paper/55">
            <p>© 2026 من أرض الأرز — جميع الحقوق محفوظة.</p>
            <p>
              الأسعار بالريال القطري · التوصيل داخل قطر · الاستبدال خلال 14 يوماً · الشروط
              والأحكام
            </p>
          </div>
        </div>
      </footer>

      {/* ------------------------------ overlays ---------------------------- */}
      <AnimatePresence>
        {active && (
          <motion.div
            key="product"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-end justify-center bg-ink/55 p-0 sm:items-center sm:p-6"
            onClick={() => setOpenSlug(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.nameAr}
              initial={reduce ? false : { y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: 20, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-[940px] overflow-y-auto border border-ink bg-paper"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative aspect-[4/5] bg-paper-deep md:aspect-auto md:min-h-[520px]">
                  <img src={active.image} alt={active.nameAr} className="h-full w-full object-cover" />
                  <div className="pointer-events-none absolute inset-0 bg-pomegranate/5 mix-blend-multiply" />
                  {active.badge && (
                    <span className="stamp absolute top-4 right-4 rotate-[-3deg] px-3 py-1.5 text-[12px]">
                      {active.badge}
                    </span>
                  )}
                </div>

                <div className="p-7 sm:p-9">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] leading-tight">{active.nameAr}</h2>
                      <p className="mt-2 text-[13px] text-stone">{active.subtitleAr}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenSlug(null)}
                      aria-label="إغلاق"
                      className="btn-ghost h-9 w-9 shrink-0 text-[16px] leading-none"
                    >
                      ×
                    </button>
                  </div>

                  <div className="mt-5">
                    <PriceTag product={active} country={country} />
                  </div>

                  <p className="mt-5 text-[14px] leading-[2] text-ink-soft">{active.description}</p>

                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-y border-rule py-4 text-[12.5px]">
                    <div>
                      <dt className="text-stone">الخامة</dt>
                      <dd className="mt-1">{active.fabric}</dd>
                    </div>
                    <div>
                      <dt className="text-stone">العمر</dt>
                      <dd className="mt-1">{active.ages}</dd>
                    </div>
                    <div>
                      <dt className="text-stone">العناية</dt>
                      <dd className="mt-1">{active.care}</dd>
                    </div>
                    <div>
                      <dt className="text-stone">المخزون</dt>
                      <dd className="mt-1">
                        <span className="num">{active.stock}</span> قطعة في المستودع
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <p className="eyebrow text-[10px] text-stone">اللون</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {active.colors.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelColor(c.name)}
                          aria-pressed={selColor === c.name}
                          className={`flex items-center gap-2.5 border px-3 py-2 text-[12.5px] transition-colors ${
                            selColor === c.name ? "border-ink bg-marigold/30" : "border-rule hover:border-ink"
                          }`}
                        >
                          <span
                            className="inline-block h-4 w-4 border border-ink/20"
                            style={{ backgroundColor: c.hex }}
                          />
                          {c.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <p className="eyebrow text-[10px] text-stone">المقاس</p>
                      <a href="#sizes" onClick={() => setOpenSlug(null)} className="text-[11.5px] text-pomegranate underline">
                        جدول المقاسات
                      </a>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {active.sizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSelSize(s)}
                          aria-pressed={selSize === s}
                          className={`num min-w-[54px] border px-3 py-2 text-[13px] transition-colors ${
                            selSize === s ? "border-ink bg-ink text-paper" : "border-rule hover:border-ink"
                          }`}
                        >
                          {s}
                          {/^\d+$/.test(s) && <span className="block text-[9.5px] opacity-70">سنوات</span>}
                        </button>
                      ))}
                    </div>
                    <SizeHelper key={active.slug} sizes={active.sizes} selected={selSize} onPick={setSelSize} />
                  </div>

                  <div className="mt-8 flex items-center gap-3">
                    <div className="flex items-center border border-ink">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="إنقاص الكمية"
                        className="px-3.5 py-2.5 text-[16px] leading-none transition-colors hover:bg-ink hover:text-paper"
                      >
                        −
                      </button>
                      <span className="num w-10 text-center text-[14px]">{qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(20, q + 1))}
                        aria-label="زيادة الكمية"
                        className="px-3.5 py-2.5 text-[16px] leading-none transition-colors hover:bg-ink hover:text-paper"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => addLine(active, selSize, selColor, qty)}
                      className="btn-primary flex-1 px-6 py-3.5 text-[15px]"
                    >
                      أضف إلى السلة
                    </button>
                  </div>

                  <p className="mt-4 text-[11.5px] leading-relaxed text-stone">
                    التوصيل إلى {country.nameAr} خلال {country.deliveryDays} · الدفع عند الاستلام ·
                    استبدال مجاني خلال 14 يوماً.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <motion.div
            key="cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-ink/55"
            onClick={() => setCartOpen(false)}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="سلّة الطلب"
              initial={reduce ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: "-100%" }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-y-0 left-0 flex w-full max-w-[460px] flex-col border-r border-ink bg-paper"
            >
              <div className="flex items-center justify-between border-b border-rule px-6 py-5">
                <div>
                  <p className="eyebrow text-[10px] text-pomegranate">
                    {stage === "done" ? "تمّ الطلب" : stage === "checkout" ? "بيانات التوصيل" : "سلّة الطلب"}
                  </p>
                  <h2 className="mt-1.5 text-[22px]">
                    {stage === "done"
                      ? "شكراً لك"
                      : stage === "checkout"
                        ? "أين نرسل الطلب؟"
                        : "قطع اخترتها"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="إغلاق"
                  className="btn-ghost h-9 w-9 text-[16px] leading-none"
                >
                  ×
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {stage === "done" && result ? (
                  <div>
                    <div className="stamp px-6 py-6 rotate-[-1.5deg]">
                      <p className="eyebrow text-[10px] text-pomegranate-dark">رقم الطلب</p>
                      <p className="num mt-2 text-[28px] leading-none">{result.code}</p>
                      <p className="mt-3 text-[13px] text-ink/80">
                        {result.countryNameAr} · {result.deliveryDays}
                      </p>
                      <p className="mt-1 text-[13px] text-ink/80">
                        الوصول المتوقّع: <span className="num">{result.eta}</span>
                      </p>
                      <p className="mt-3 text-[15px] font-semibold">
                        <span className="num">{formatLocal(result.totalUsd, country)}</span>
                      </p>
                    </div>
                    <p className="mt-8 text-[13.5px] leading-[2] text-ink-soft">
                      سيتواصل معك فريقنا خلال ساعات عمل واحدة لتأكيد العنوان. احتفظ برقم الطلب
                      للمتابعة على الواتساب.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStage("cart");
                        setCartOpen(false);
                      }}
                      className="btn-ghost mt-8 w-full px-6 py-3 text-[14px]"
                    >
                      متابعة التسوّق
                    </button>
                  </div>
                ) : lines.length === 0 ? (
                  <div className="border border-dashed border-rule px-6 py-14 text-center">
                    <p className="font-display text-[20px]">السلّة فارغة</p>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-stone">
                      اختر قطعة من الكتالوج وحدّد المقاس، وستظهر هنا.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCartOpen(false)}
                      className="btn-ghost mt-6 px-6 py-2.5 text-[13px]"
                    >
                      تصفّح الكتالوج
                    </button>
                  </div>
                ) : stage === "cart" ? (
                  <div>
                    <ul className="space-y-5">
                      {lines.map((x, i) => (
                        <li key={`${x.line.slug}-${x.line.size}-${x.line.color}`} className="flex gap-4 border-b border-rule pb-5">
                          <div className="h-24 w-20 shrink-0 overflow-hidden border border-rule bg-paper-deep">
                            <img src={x.product.image} alt={x.product.nameAr} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <h3 className="text-[15px] leading-snug">{x.product.nameAr}</h3>
                              <button
                                type="button"
                                onClick={() => removeLine(i)}
                                aria-label="حذف القطعة"
                                className="text-[11px] text-stone underline transition-colors hover:text-pomegranate"
                              >
                                حذف
                              </button>
                            </div>
                            <p className="mt-1 text-[11.5px] text-stone">
                              المقاس <span className="num">{x.line.size}</span> · {x.line.color}
                            </p>
                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center border border-rule">
                                <button
                                  type="button"
                                  onClick={() => updateQty(i, -1)}
                                  aria-label="إنقاص"
                                  className="px-2.5 py-1.5 text-[14px] leading-none hover:bg-ink hover:text-paper"
                                >
                                  −
                                </button>
                                <span className="num w-8 text-center text-[13px]">{x.line.qty}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(i, 1)}
                                  aria-label="زيادة"
                                  className="px-2.5 py-1.5 text-[14px] leading-none hover:bg-ink hover:text-paper"
                                >
                                  +
                                </button>
                              </div>
                              <span className="num text-[13.5px] font-semibold">
                                {formatLocal(x.product.priceUsd * x.line.qty, country)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 border border-rule bg-paper-deep/50 p-5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-stone">المجموع الفرعي</span>
                        <span className="num">{formatLocal(subtotal, country)}</span>
                      </div>
                      <div className="mt-2.5 flex items-center justify-between text-[13px]">
                        <span className="text-stone">التوصيل</span>
                        <span className="num">
                          {shipping === 0 ? "مجاني" : formatLocal(shipping, country)}
                        </span>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-rule pt-4">
                        <span className="text-[15px]">الإجمالي</span>
                        <span className="num text-[19px] font-semibold">{formatLocal(total, country)}</span>
                      </div>
                      <p className="mt-3 text-[11.5px] leading-relaxed text-stone">
                        {shipping === 0
                          ? "التوصيل مجاني لهذا الطلب."
                          : `تبقّى ${formatLocal(country.freeOverUsd - subtotal, country)} للحصول على توصيل مجاني.`}
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-6">
                    <div>
                      <label className="eyebrow text-[10px] text-stone" htmlFor="f-name">الاسم الكامل</label>
                      <input
                        id="f-name"
                        className="field mt-2"
                        placeholder="مثال: سارة أحمد الطيب"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="eyebrow text-[10px] text-stone" htmlFor="f-phone">رقم الهاتف</label>
                      <input
                        id="f-phone"
                        className="field num mt-2"
                        placeholder="+974 5xxx xxxx"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="eyebrow text-[10px] text-stone" htmlFor="f-city">المدينة</label>
                      <select
                        id="f-city"
                        className="field mt-2"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        required
                      >
                        <option value="">اختر المدينة</option>
                        {country.cities.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                        <option value="مدينة أخرى">مدينة أخرى</option>
                      </select>
                    </div>
                    <div>
                      <label className="eyebrow text-[10px] text-stone" htmlFor="f-address">العنوان بالتفصيل</label>
                      <textarea
                        id="f-address"
                        className="field mt-2 min-h-[80px] resize-y"
                        placeholder="الحي، الشارع، رقم البناية، الطابق، علامة مميّزة"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="eyebrow text-[10px] text-stone" htmlFor="f-notes">ملاحظات (اختياري)</label>
                      <textarea
                        id="f-notes"
                        className="field mt-2 min-h-[60px] resize-y"
                        placeholder="وقت مناسب للاتصال، هدية، لون بديل…"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      />
                    </div>

                    <div>
                      <p className="eyebrow text-[10px] text-stone">طريقة الدفع</p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {[
                          { v: "cod", t: "الدفع عند الاستلام" },
                          { v: "transfer", t: "تحويل مصرفي" },
                        ].map((opt) => (
                          <button
                            key={opt.v}
                            type="button"
                            onClick={() => setForm({ ...form, payment: opt.v })}
                            aria-pressed={form.payment === opt.v}
                            className={`border px-3 py-2.5 text-[12.5px] transition-colors ${
                              form.payment === opt.v
                                ? "border-ink bg-marigold/30"
                                : "border-rule hover:border-ink"
                            }`}
                          >
                            {opt.t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-rule pt-5">
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-stone">التوصيل</span>
                        <span className="num">
                          {shipping === 0 ? "مجاني" : formatLocal(shipping, country)}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[15px]">المطلوب دفعه</span>
                        <span className="num text-[19px] font-semibold">{formatLocal(total, country)}</span>
                      </div>
                      <p className="mt-2 text-[11.5px] text-stone">
                        الوصول المتوقّع: <span className="num">{etaRange(country)}</span>
                      </p>
                    </div>

                    {error && (
                      <p className="border border-pomegranate bg-pomegranate-wash px-4 py-3 text-[12.5px] text-pomegranate-dark">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full px-6 py-3.5 text-[15px]"
                    >
                      {submitting ? "جارٍ الإرسال…" : "تأكيد الطلب"}
                    </button>
                  </form>
                )}
              </div>

              {stage === "cart" && lines.length > 0 && (
                <div className="border-t border-rule px-6 py-5">
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setStage("checkout");
                    }}
                    className="btn-primary w-full px-6 py-3.5 text-[15px]"
                  >
                    إتمام الطلب · <span className="num">{formatLocal(total, country)}</span>
                  </button>
                  <p className="mt-3 text-center text-[11px] text-stone">
                    لن تُطلب أي بيانات دفع إلكتروني — الدفع عند الاستلام.
                  </p>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
