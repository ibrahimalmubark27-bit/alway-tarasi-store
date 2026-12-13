# الوي التراسي · Al-Way Al-Tarasi

متجر إلكتروني بسيط لبيع **ملابس الأطفال**، بواجهة عربية كاملة (RTL)، يشحن إلى عشر دول:
لبنان · السودان · سوريا · العراق · مصر · الأردن · المغرب · تونس · السعودية · الإمارات.

المتجر يحسب كل الأسعار **تلقائياً بعملة الدولة المختارة**، ويحفظ الطلبات في قاعدة بيانات
PostgreSQL عبر Drizzle ORM.

---

## المزايا

| الميزة | الوصف |
| --- | --- |
| تسعير متعدّد الدول | اختيار الدولة يعيد تسعير الصفحة كلها بعملتها (ل.ل، ج.س، ل.س، د.ع، ج.م، د.أ، د.م، د.ت، ر.س، د.إ) مع رسوم الشحن ومدة التوصيل |
| كتالوج مسطّر | ٦ قطع حقيقية بفلاتر (فساتين، أطقم، بيجامات، تريكو، مواليد) ونافذة تفصيل لكل قطعة (لون، مقاس، كمية، العناية، المخزون) |
| سلة وطلب حقيقي | نموذج توصيل + دفع عند الاستلام/تحويل، يُرسَل إلى `POST /api/orders` ويُحفَظ في القاعدة ويرجع رقم طلب `WT-2026-XXXX` |
| دليل مقاسات | جدول مسطّر (مقاس/عمر/طول/صدر) مع طريقة القياس |
| جدول الشحن | رسوم ومدد الشحن لكل دولة، قابل للنقر لتغيير الدولة مباشرة |
| أيقونات السوشيال ميديا | إنستغرام، فيسبوك، واتساب، تيك توك، إكس، يوتيوب — مرسومة كـ SVG داخل المشروع |
| إتاحة وحركة | RTL كامل، `prefers-reduced-motion`، حالات فارغة/خطأ/تحميل مصمَّمة |

---

## التقنيات

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (عبر `src/app/globals.css`)
- **Drizzle ORM** + **PostgreSQL**
- **Framer Motion** للحركة

---

## التشغيل محلياً

```bash
# 1) التبعيات
npm install

# 2) متغيّرات البيئة
cp .env.example .env        # ثم عدّل DATABASE_URL ليطابق قاعدة بياناتك

# 3) إنشاء الجداول (countries / products / orders)
npx drizzle-kit push

# 4) التشغيل
npm run dev                 # http://localhost:3000
```

> البيانات الأولية (الدول والمنتجات) تُزرع تلقائياً عند أول طلب للصفحة عبر `src/db/seed.ts`.

### فحص سريع

```bash
curl http://localhost:3000/api/health            # { ok: true }
curl -X POST http://localhost:3000/api/orders \
  -H 'Content-Type: application/json' \
  -d '{"name":"سارة أحمد","phone":"+249912345678","countryCode":"SD",
       "city":"الخرطوم","address":"شارع 41، بحري","payment":"cod",
       "items":[{"slug":"dress-nar","size":"6","color":"رمّاني","qty":1}]}'
```

---

## بنية المشروع

```
src/
├── app/
│   ├── layout.tsx            # الجذر: dir="rtl"، الخطوط (Reem Kufi + IBM Plex Sans Arabic)
│   ├── page.tsx              # الصفحة الرئيسية (Server Component — تقرأ من قاعدة البيانات)
│   ├── globals.css           # نظام التصميم: الألوان، الخطوط، الأدوات، حبيبات الورق
│   └── api/
│       ├── health/route.ts   # فحص الصحّة
│       └── orders/route.ts   # إنشاء الطلب والتحقق من الأسعار من جهة الخادم
├── components/
│   ├── StoreFront.tsx        # الواجهة كاملة: الهيرو، الدول، الكتالوج، السلة، الدفع
│   └── SocialIcons.tsx       # أيقونات السوشيال ميديا (SVG مرسومة يدوياً)
├── db/
│   ├── index.ts              # اتصال Drizzle + pg Pool
│   ├── schema.ts             # countries / products / orders
│   └── seed.ts               # البذر الأولي للبيانات
└── lib/
    └── catalog.ts            # تحويل العملات، التواريخ العربية، الأنواع
public/images/                # صور الكتالوج (flat-lay على ورق كريمي)
```

---

## الرفع إلى مستودع GitHub

المشروع يحتوي سجلّ Git جاهز (فرع `main`)، وكل الأسرار مستثناة عبر `.gitignore`
(ملف `.env` لا يُرفع أبداً — يكفي `.env.example`).

### الخيار A — GitHub CLI

```bash
gh auth login
gh repo create alway-tarasi-store --private --source=. --remote=origin --push
```

### الخيار B — Personal Access Token عبر HTTPS (مضغوط)

1. على GitHub: **Settings → Developer settings → Personal access tokens → Tokens (classic)**
   ثم **Generate new token** مع الصلاحية `repo`.
2. أنشئ المستودع الجديد (Repository name: `alway-tarasi-store`) **فارغاً** — بلا README.
3. من جذر المشروع:

```bash
git remote add origin https://<YOUR_USERNAME>:<TOKEN>@github.com/<YOUR_USERNAME>/alway-tarasi-store.git
git push -u origin main
```

> **طريقة أسرع:** يوجد سكربت جاهز في `push-to-github.sh` ينفّذ الخيار B كاملاً
> (يضيف الـ remote، يرفع الفرع، ثم يزيل التوكين من الإعدادات):
>
> ```bash
> GITHUB_USER=اسمك GITHUB_TOKEN=ghp_xxxx ./push-to-github.sh alway-tarasi-store
> ```

> بدلاً من إظهار التوكين داخل الرابط، يمكن حفظه آمناً ثم استخدامه:
>
> ```bash
> git config --global credential.helper store   # أو osxkeychain على macOS
> git remote add origin https://github.com/<YOUR_USERNAME>/alway-tarasi-store.git
> git push -u origin main                       # يطلب Username + التوكين مرة واحدة
> ```

للتأكد من المحتوى قبل الرفع:

```bash
git log --oneline      # سجلّ الإنشاءات
git status             # يجب أن يكون نظيفاً
```

---

## النشر

- **Vercel / Netlify**: أمر البناء `npm run build`، ثم أضف متغيّر `DATABASE_URL`
  (يفضَّل قاعدة Neon أو Supabase أو Railway).
- بعد النشر: `npx drizzle-kit push` مرة واحدة لإنشاء الجداول، ثم افتح الصفحة ليتم البذر.

---

© 2026 الوي التراسي — ملابس أطفال من القطن الطبيعي لكل بيت في كل بلد.
