import { sql } from "drizzle-orm";
import { db } from "@/db";
import { countries, products, type OrderItem } from "@/db/schema";

const COUNTRY_ROWS: (typeof countries.$inferInsert)[] = [
  {
    code: "LB",
    nameAr: "لبنان",
    currencyAr: "ل.ل",
    currencyCode: "LBP",
    rate: "89500",
    roundTo: "5000",
    deliveryUsd: "3.00",
    freeOverUsd: "75",
    deliveryDays: "3 – 5 أيام عمل",
    deliveryMaxDays: 5,
    cities: ["بيروت", "جونية", "طرابلس", "زحلة", "صيدا", "بعلبك"],
    cod: true,
  },
  {
    code: "SD",
    nameAr: "السودان",
    currencyAr: "ج.س",
    currencyCode: "SDG",
    rate: "2600",
    roundTo: "500",
    deliveryUsd: "5.00",
    freeOverUsd: "90",
    deliveryDays: "5 – 8 أيام عمل",
    deliveryMaxDays: 8,
    cities: ["الخرطوم", "أم درمان", "بورتسودان", "ود مدني", "الأبيض", "عطبرة"],
    cod: true,
  },
  {
    code: "EG",
    nameAr: "مصر",
    currencyAr: "ج.م",
    currencyCode: "EGP",
    rate: "48",
    roundTo: "1",
    deliveryUsd: "3.50",
    freeOverUsd: "75",
    deliveryDays: "4 – 6 أيام عمل",
    deliveryMaxDays: 6,
    cities: ["القاهرة", "الإسكندرية", "الجيزة", "المنصورة", "أسيوط", "الغردقة"],
    cod: true,
  },
  {
    code: "JO",
    nameAr: "الأردن",
    currencyAr: "د.أ",
    currencyCode: "JOD",
    rate: "0.71",
    roundTo: "0.25",
    deliveryUsd: "4.00",
    freeOverUsd: "80",
    deliveryDays: "3 – 5 أيام عمل",
    deliveryMaxDays: 5,
    cities: ["عمان", "إربد", "الزرقاء", "العقبة", "السلط"],
    cod: true,
  },
  {
    code: "SA",
    nameAr: "السعودية",
    currencyAr: "ر.س",
    currencyCode: "SAR",
    rate: "3.75",
    roundTo: "5",
    deliveryUsd: "5.00",
    freeOverUsd: "90",
    deliveryDays: "4 – 7 أيام عمل",
    deliveryMaxDays: 7,
    cities: ["الرياض", "جدة", "الدمام", "مكة المكرمة", "المدينة المنورة", "أبها"],
    cod: true,
  },
  {
    code: "AE",
    nameAr: "الإمارات",
    currencyAr: "د.إ",
    currencyCode: "AED",
    rate: "3.67",
    roundTo: "5",
    deliveryUsd: "5.00",
    freeOverUsd: "90",
    deliveryDays: "4 – 7 أيام عمل",
    deliveryMaxDays: 7,
    cities: ["دبي", "أبوظبي", "الشارقة", "العين", "رأس الخيمة"],
    cod: true,
  },
  {
    code: "MA",
    nameAr: "المغرب",
    currencyAr: "د.م",
    currencyCode: "MAD",
    rate: "9.9",
    roundTo: "5",
    deliveryUsd: "6.00",
    freeOverUsd: "95",
    deliveryDays: "6 – 9 أيام عمل",
    deliveryMaxDays: 9,
    cities: ["الدار البيضاء", "الرباط", "مراكش", "فاس", "طنجة", "أكادير"],
    cod: true,
  },
  {
    code: "TN",
    nameAr: "تونس",
    currencyAr: "د.ت",
    currencyCode: "TND",
    rate: "3.1",
    roundTo: "0.5",
    deliveryUsd: "5.00",
    freeOverUsd: "85",
    deliveryDays: "5 – 7 أيام عمل",
    deliveryMaxDays: 7,
    cities: ["تونس", "صفاقس", "سوسة", "بنزرت", "نابل"],
    cod: true,
  },
  {
    code: "IQ",
    nameAr: "العراق",
    currencyAr: "د.ع",
    currencyCode: "IQD",
    rate: "1310",
    roundTo: "50",
    deliveryUsd: "5.00",
    freeOverUsd: "90",
    deliveryDays: "4 – 7 أيام عمل",
    deliveryMaxDays: 7,
    cities: ["بغداد", "البصرة", "أربيل", "الموصل", "النجف", "كربلاء"],
    cod: true,
  },
  {
    code: "SY",
    nameAr: "سوريا",
    currencyAr: "ل.س",
    currencyCode: "SYP",
    rate: "12500",
    roundTo: "500",
    deliveryUsd: "4.00",
    freeOverUsd: "80",
    deliveryDays: "3 – 6 أيام عمل",
    deliveryMaxDays: 6,
    cities: ["دمشق", "حلب", "حمص", "اللاذقية", "طرطوس"],
    cod: true,
  },
];

const PRODUCT_ROWS: (typeof products.$inferInsert)[] = [
  {
    slug: "dress-nar",
    nameAr: "فستان «نار» الصيفي",
    subtitleAr: "قطن مُمشّط بطبعة زهور صغيرة",
    category: "فساتين",
    fabric: "قطن مُمشّط 100%",
    ages: "3 – 9 سنوات",
    sizes: ["3", "4", "6", "8", "10"],
    colors: [
      { name: "رمّاني", hex: "#B23A2E" },
      { name: "كريمي", hex: "#EFE3D0" },
    ],
    priceUsd: "24.00",
    oldPriceUsd: "29.00",
    image: "images/p-dress.jpg",
    badge: "الأكثر طلباً",
    description:
      "فستان صيفي خفيف بقصّة واسعة قليلاً تسمح بالحركة، مصنوع من قطن مُمشّط يتنفّس ولا يحتفظ بالحرارة. أزرار خشبية صغيرة عند الظهر، وجيوب جانبية صغيرة لِما تجمعه اليد الصغيرة.",
    care: "غسيل آلي على 30°، لا يُبيَّض، كي على حرارة منخفضة، يُجفَّف في الظل.",
    stock: 24,
    featured: true,
    sort: 1,
  },
  {
    slug: "set-meadow",
    nameAr: "طقم «مرج» اليومي",
    subtitleAr: "تيشيرت وشورت قطن جيرسيه",
    category: "أطقم",
    fabric: "قطن جيرسيه 100%",
    ages: "2 – 8 سنوات",
    sizes: ["2", "3", "4", "6", "8"],
    colors: [
      { name: "مصفرّ", hex: "#E8A33D" },
      { name: "زيتوني", hex: "#5C6B4E" },
    ],
    priceUsd: "21.00",
    oldPriceUsd: null,
    image: "images/p-set.jpg",
    badge: "جديد",
    description:
      "طقم يومي من قطعتين لِلّعب والمدرسة: تيشيرت بياقة مستديرة وشورت بخصر مطاطيّ لين. القماش مُغسول مسبقاً فلا ينكمش بعد الغسل الأول.",
    care: "غسيل آلي على 30° مع ألوان متشابهة، كي متوسط، بدون تجفيف بالحرارة.",
    stock: 32,
    featured: true,
    sort: 2,
  },
  {
    slug: "pyjama-stripe",
    nameAr: "بيجامة «خطّ الليل»",
    subtitleAr: "قميص وبنطلون بخطوط مخطّطة",
    category: "بيجامات",
    fabric: "قطن مطفيّ 100%",
    ages: "2 – 12 سنة",
    sizes: ["2", "4", "6", "8", "10", "12"],
    colors: [
      { name: "رمّاني وكريمي", hex: "#B23A2E" },
      { name: "أزرق ليلي", hex: "#2C4A63" },
    ],
    priceUsd: "18.00",
    oldPriceUsd: null,
    image: "images/p-pyjama.jpg",
    badge: null,
    description:
      "بيجامة ناعمة بخطوط أفقية وحوافّ مخيطة بخيط مغاير. القطن المطفيّ يحافظ على حرارة الجسم في ليالي الشتاء دون أن يجعل الطفل يعرق.",
    care: "غسيل آلي على 40°، يُغسل من الداخل، كي على حرارة منخفضة.",
    stock: 40,
    featured: true,
    sort: 3,
  },
  {
    slug: "cardigan-olive",
    nameAr: "كارديغان «زيتون» المضفور",
    subtitleAr: "تريكو قطني بأزرار خشبية",
    category: "تريكو",
    fabric: "قطن مضفور 100%",
    ages: "1 – 8 سنوات",
    sizes: ["1", "2", "4", "6", "8"],
    colors: [
      { name: "زيتوني", hex: "#5C6B4E" },
      { name: "حليبي", hex: "#E7D9C3" },
    ],
    priceUsd: "27.00",
    oldPriceUsd: "32.00",
    image: "images/p-cardigan.jpg",
    badge: "كمية محدودة",
    description:
      "كارديغان مضفور يدوياً بغرزة سميكة تحافظ على شكلها بعد الغسل. يُلبس فوق البيجامة في الصباح الباكر أو فوق الفستان في أمسيات الخريف.",
    care: "غسيل يدوي بماء فاتر، يُصفَّف أفقياً للتجفيف، لا يُعلَّق.",
    stock: 11,
    featured: true,
    sort: 4,
  },
  {
    slug: "romper-waffle",
    nameAr: "بادي «وَفَل» للمواليد",
    subtitleAr: "قطن وافل بأزرار لؤلؤية",
    category: "مواليد",
    fabric: "قطن وافل 100%",
    ages: "0 – 18 شهراً",
    sizes: ["0-3 ش", "3-6 ش", "6-9 ش", "9-12 ش", "12-18 ش"],
    colors: [
      { name: "كريمي", hex: "#EFE3D0" },
      { name: "وردي باهت", hex: "#D9A79B" },
    ],
    priceUsd: "16.00",
    oldPriceUsd: null,
    image: "images/p-romper.jpg",
    badge: null,
    description:
      "بادي للمواليد من قطن الوافل الناعم مع أزرار لؤلؤية عند الكتف لتغيير الملابس بسهولة. الحوافّ مخيطة من الداخل لِئلّا تلامس بشرة المولود.",
    care: "غسيل آلي لطيف على 30°، بدون منعّم أقمشة، تجفيف طبيعي.",
    stock: 28,
    featured: false,
    sort: 5,
  },
  {
    slug: "denim-ladder",
    nameAr: "طقم «سُلّم» الجينز",
    subtitleAr: "بنطلون جينز قطني وتيشيرت أبيض",
    category: "أطقم",
    fabric: "دنيم قطني 98% إيلاستين 2%",
    ages: "3 – 12 سنة",
    sizes: ["3", "4", "6", "8", "10", "12"],
    colors: [
      { name: "أزرق باهت", hex: "#6E86A0" },
      { name: "أبيض", hex: "#F2EDE4" },
    ],
    priceUsd: "26.00",
    oldPriceUsd: null,
    image: "images/p-denim.jpg",
    badge: null,
    description:
      "بنطلون جينز ليّن بخصر مطاطيّ داخلي يكبر مع الطفل، مع تيشيرت أبيض من القطن المُمشّط. الحياكة مزدوجة عند الركبة لتتحمّل اللعب على الأرض.",
    care: "غسيل آلي على 30° من الداخل، بدون تبييض، كي على حرارة متوسطة.",
    stock: 19,
    featured: true,
    sort: 6,
  },
  // ── أزياء الشعوب والحضارات (الأسعار مبدئية)
  {
    "slug": "pharaoh-cleopatra-white",
    "nameAr": "زي فرعون وكليوباترا الأبيض",
    "subtitleAr": "طقم مصري قديم بزخارف ذهبية وفيروزية",
    "category": "أزياء تاريخية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "فرعون · ولد",
        "hex": "#F4EFE6"
      },
      {
        "name": "كليوباترا · بنت",
        "hex": "#E9DFC9"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-pharaoh-cleopatra-white.jpg",
    "badge": "جديد",
    "description": "زي مصري قديم باللون الأبيض مع ياقة عريضة وحزام مزخرف بالذهبي والفيروزي، ومعه غطاء الرأس. متوفر للولد (فرعون) وللبنت (كليوباترا).",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": true,
    "sort": 100
  },
  {
    "slug": "pharaoh-cleopatra-black",
    "nameAr": "زي فرعون وكليوباترا الأسود والذهبي",
    "subtitleAr": "تاج فرعوني مخطط وصدرية ذهبية",
    "category": "أزياء تاريخية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "فرعون · ولد",
        "hex": "#1E1B18"
      },
      {
        "name": "كليوباترا · بنت",
        "hex": "#B48A3C"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-pharaoh-cleopatra-black.jpg",
    "badge": "الأكثر طلباً",
    "description": "زي فرعوني فاخر بالأسود والذهبي مع غطاء الرأس المخطط والصدرية المزخرفة. متوفر للولد وللبنت.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": true,
    "sort": 101
  },
  {
    "slug": "pharaoh-blue-crown",
    "nameAr": "زي فرعون بالتاج الأزرق",
    "subtitleAr": "تاج النِّمس الأزرق وحزام مطرّز",
    "category": "أزياء تاريخية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أبيض وأزرق",
        "hex": "#2F5DA8"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-pharaoh-blue-crown.jpg",
    "badge": null,
    "description": "زي فرعون صغير أبيض مع تاج النِّمس الأزرق والذهبي وحزام مزخرف عند الخصر.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": true,
    "sort": 102
  },
  {
    "slug": "roman-toga-blue",
    "nameAr": "توجا روماني أزرق",
    "subtitleAr": "رداء أبيض مع وشاح أزرق وإكليل",
    "category": "أزياء تاريخية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أبيض وأزرق",
        "hex": "#2B3F8C"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-roman-toga-blue.jpg",
    "badge": null,
    "description": "توجا رومانية بيضاء بحواف ذهبية، مع وشاح أزرق على الكتف وإكليل الغار للرأس.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": true,
    "sort": 103
  },
  {
    "slug": "roman-toga-red",
    "nameAr": "توجا روماني أحمر",
    "subtitleAr": "رداء أبيض مع وشاح أحمر وإكليل",
    "category": "أزياء تاريخية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أبيض وأحمر",
        "hex": "#B5302A"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-roman-toga-red.jpg",
    "badge": null,
    "description": "توجا رومانية طويلة بيضاء بحواف ذهبية ووشاح أحمر، مع إكليل الغار.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": true,
    "sort": 104
  },
  {
    "slug": "toga-girls-pink",
    "nameAr": "توجا بنات وردي",
    "subtitleAr": "فستان يوناني أبيض بوشاح وردي",
    "category": "أزياء تاريخية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أبيض ووردي",
        "hex": "#D9478B"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-toga-girls-pink.jpg",
    "badge": null,
    "description": "فستان توجا للبنات باللون الأبيض مع وشاح وردي وحزام وإكليل ذهبي للرأس.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": true,
    "sort": 105
  },
  {
    "slug": "toga-girls-red",
    "nameAr": "توجا بنات أحمر",
    "subtitleAr": "فستان يوناني أبيض بوشاح أحمر",
    "category": "أزياء تاريخية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أبيض وأحمر",
        "hex": "#A8232B"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-toga-girls-red.jpg",
    "badge": null,
    "description": "فستان توجا طويل للبنات بحاشية ذهبية ووشاح أحمر على الكتف، مع إكليل للرأس.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": true,
    "sort": 106
  },
  {
    "slug": "toga-adults",
    "nameAr": "توجا للكبار",
    "subtitleAr": "رداء روماني أبيض بوشاح أحمر",
    "category": "أزياء تاريخية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "للكبار",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "أبيض وأحمر",
        "hex": "#C0392B"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-toga-adults.jpg",
    "badge": null,
    "description": "توجا رومانية للكبار باللون الأبيض مع وشاح أحمر وإكليل ذهبي — مناسبة للأم أو المعلّمة مع الأطفال.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": true,
    "sort": 107
  },
  {
    "slug": "princess-velvet-red",
    "nameAr": "فستان أميرة قطيفة أحمر",
    "subtitleAr": "قطيفة حمراء بصدر ذهبي وطرحة",
    "category": "أمراء وأميرات",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أحمر",
        "hex": "#8E1B24"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-princess-velvet-red.jpg",
    "badge": "الأكثر طلباً",
    "description": "فستان أميرة طويل من القطيفة الحمراء مع لوحة أمامية ذهبية مطرّزة وأكمام منفوخة وطرحة خفيفة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 108
  },
  {
    "slug": "princess-baroque",
    "nameAr": "فستان أميرة باروك",
    "subtitleAr": "فستان منفوش بالذهبي والعنابي مع تاج",
    "category": "أمراء وأميرات",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "ذهبي وعنابي",
        "hex": "#C9A24A"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-princess-baroque.jpg",
    "badge": "جديد",
    "description": "فستان أميرة على طراز الباروك بطبقات منفوشة وكشكش دانتيل، بألوان الذهبي والعنابي، ومعه تاج صغير.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 109
  },
  {
    "slug": "prince-yellow",
    "nameAr": "زي أمير أصفر",
    "subtitleAr": "سترة ملكية صفراء وتاج ذهبي",
    "category": "أمراء وأميرات",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أصفر",
        "hex": "#E3B53A"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-prince-yellow.jpg",
    "badge": null,
    "description": "زي أمير بسترة صفراء مطرّزة وياقة دانتيل وبنطلون عنابي، مع التاج الذهبي.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 110
  },
  {
    "slug": "prince-cream",
    "nameAr": "زي أمير كريمي",
    "subtitleAr": "سترة ملكية كريمية بتطريز ذهبي",
    "category": "أمراء وأميرات",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "كريمي",
        "hex": "#EFE6CF"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-prince-cream.jpg",
    "badge": null,
    "description": "زي أمير أنيق بسترة كريمية مطرّزة بالذهبي وبنطلون أبيض وياقة دانتيل.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 111
  },
  {
    "slug": "hanfu-chinese",
    "nameAr": "هانفو صيني",
    "subtitleAr": "زي صيني تقليدي للبنات والأولاد",
    "category": "أزياء آسيوية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "بنت · أحمر ووردي",
        "hex": "#C8323C"
      },
      {
        "name": "ولد · أبيض",
        "hex": "#F2EEE6"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-hanfu-chinese.jpg",
    "badge": "جديد",
    "description": "زي الهانفو الصيني التقليدي بأكمام واسعة وحزام عريض. متوفر للبنت بالأحمر والوردي وللولد بالأبيض.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 112
  },
  {
    "slug": "qipao-chinese",
    "nameAr": "تشيباو صيني",
    "subtitleAr": "فستان صيني بطبعة زهور لامعة",
    "category": "أزياء آسيوية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "وردي",
        "hex": "#E05A9A"
      },
      {
        "name": "أحمر",
        "hex": "#C21F2B"
      },
      {
        "name": "وردي فاتح",
        "hex": "#F0A7B8"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-qipao-chinese.jpg",
    "badge": null,
    "description": "فستان التشيباو الصيني بياقة عالية وأزرار جانبية وطبعة زهور لامعة، بثلاثة ألوان.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 113
  },
  {
    "slug": "kimono-japanese",
    "nameAr": "كيمونو ياباني",
    "subtitleAr": "كيمونو بطبعة زهور مع حزام أوبي",
    "category": "أزياء آسيوية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أزرق",
        "hex": "#2E9BD6"
      },
      {
        "name": "أحمر",
        "hex": "#C8202F"
      },
      {
        "name": "أسود",
        "hex": "#1F1B1D"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-kimono-japanese.jpg",
    "badge": null,
    "description": "كيمونو ياباني طويل بطبعة زهور الكرز وحزام الأوبي العريض، بثلاثة ألوان.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 114
  },
  {
    "slug": "kungfu-red",
    "nameAr": "زي كونغ فو أحمر",
    "subtitleAr": "بدلة صينية حمراء بأزرار تقليدية",
    "category": "أزياء آسيوية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أحمر",
        "hex": "#C4161C"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-kungfu-red.jpg",
    "badge": null,
    "description": "بدلة كونغ فو حمراء بأكمام قصيرة وأزرار صينية معقودة وتطريز تنين، مع القبعة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 115
  },
  {
    "slug": "kungfu-blue",
    "nameAr": "زي كونغ فو أزرق",
    "subtitleAr": "بدلة صينية فيروزية مطرّزة",
    "category": "أزياء آسيوية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أزرق فيروزي",
        "hex": "#1F8FA0"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-kungfu-blue.jpg",
    "badge": null,
    "description": "بدلة كونغ فو فيروزية بنقشة ذهبية وأزرار صينية معقودة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 116
  },
  {
    "slug": "scotland",
    "nameAr": "زي اسكتلندي",
    "subtitleAr": "تنورة كاروهات وقبعة تقليدية",
    "category": "أزياء أوروبية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "بنت",
        "hex": "#B22B2B"
      },
      {
        "name": "ولد",
        "hex": "#7A1F1F"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-scotland.jpg",
    "badge": null,
    "description": "الزي الاسكتلندي بقماش الكاروهات الأحمر مع القبعة والوشاح. متوفر للبنت وللولد.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 117
  },
  {
    "slug": "germany",
    "nameAr": "زي ألماني تقليدي",
    "subtitleAr": "دِرندل للبنات وليدرهوزن للأولاد",
    "category": "أزياء أوروبية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "دِرندل · بنت",
        "hex": "#7FA650"
      },
      {
        "name": "ليدرهوزن · ولد",
        "hex": "#3B2A20"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-germany.jpg",
    "badge": null,
    "description": "الزي الألماني التقليدي: فستان الدِرندل الأخضر بالمريلة للبنات، وشورت الليدرهوزن مع القبعة للأولاد.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 118
  },
  {
    "slug": "matador-spain",
    "nameAr": "زي ماتادور إسباني",
    "subtitleAr": "سترة حمراء مطرّزة وعباءة",
    "category": "أزياء أوروبية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أحمر وذهبي",
        "hex": "#C0141C"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-matador-spain.jpg",
    "badge": null,
    "description": "زي الماتادور الإسباني بسترة حمراء مطرّزة بالذهبي وحزام وعباءة، مع القبعة السوداء.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 119
  },
  {
    "slug": "flamenco-spain",
    "nameAr": "فستان فلامنكو إسباني",
    "subtitleAr": "فستان أحمر بطبقات كشكش",
    "category": "أزياء أوروبية",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أحمر وأسود",
        "hex": "#D21F2A"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-flamenco-spain.jpg",
    "badge": "الأكثر طلباً",
    "description": "فستان الفلامنكو الإسباني بطبقات كشكش حمراء وحواف سوداء، ومعه وردة للشعر.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 120
  },
  {
    "slug": "cowboy",
    "nameAr": "زي كاوبوي",
    "subtitleAr": "صدرية وقبعة ومنديل للبنات والأولاد",
    "category": "أزياء الأمريكتين",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "بنت",
        "hex": "#8A5A3B"
      },
      {
        "name": "ولد",
        "hex": "#5C3A24"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-cowboy.jpg",
    "badge": null,
    "description": "زي الكاوبوي بالصدرية البنية والقبعة والمنديل الأحمر وبنطلون بنقشة البقرة. متوفر للبنت وللولد.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 121
  },
  {
    "slug": "mexico-dresses",
    "nameAr": "فساتين مكسيكية",
    "subtitleAr": "فساتين ملوّنة بخطوط تقليدية",
    "category": "أزياء الأمريكتين",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "من 3 سنوات وللكبار",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "أبيض بخطوط ملوّنة",
        "hex": "#2E8B57"
      },
      {
        "name": "أبيض وأحمر",
        "hex": "#C62828"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-mexico-dresses.jpg",
    "badge": null,
    "description": "فستان مكسيكي تقليدي بخطوط ملوّنة وكشكش عند الكتف، متوفر بمقاسات الأطفال والكبار.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 122
  },
  {
    "slug": "poncho-mexico",
    "nameAr": "بونشو مكسيكي",
    "subtitleAr": "بونشو مخطط مع قبعة السومبريرو",
    "category": "أزياء الأمريكتين",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "من 3 سنوات وللكبار",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      {
        "name": "مخطط ملوّن",
        "hex": "#E2582C"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-poncho-mexico.jpg",
    "badge": null,
    "description": "بونشو مكسيكي بخطوط ملوّنة وحواف بالكُرات، مع قبعة السومبريرو، للأطفال والكبار.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 123
  },
  {
    "slug": "rumba-cuba",
    "nameAr": "زي رومبا كوبي",
    "subtitleAr": "قميص بأكمام كشكش ملوّنة",
    "category": "أزياء الأمريكتين",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "أسود وألوان",
        "hex": "#1B1B1B"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-rumba-cuba.jpg",
    "badge": null,
    "description": "زي الرومبا الكوبي بقميص أسود وأكمام كشكش ملوّنة وحزام أصفر وبنطلون بحواف ملوّنة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 124
  },
  {
    "slug": "carnival-brazil",
    "nameAr": "فستان كرنفال برازيلي",
    "subtitleAr": "فستان كشكش بألوان الكرنفال",
    "category": "أزياء الأمريكتين",
    "fabric": "قماش أزياء ناعم مع إكسسوارات الزي",
    "ages": "3 – 12 سنة",
    "sizes": [
      "3",
      "4",
      "6",
      "8",
      "10",
      "12"
    ],
    "colors": [
      {
        "name": "ألوان الكرنفال",
        "hex": "#F2C230"
      }
    ],
    "priceUsd": "25.00",
    "oldPriceUsd": null,
    "image": "images/c-carnival-brazil.jpg",
    "badge": "جديد",
    "description": "فستان كرنفال برازيلي بطبقات كشكش بالأصفر والأخضر والأحمر، مع تاج الزهور للرأس.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 125
  },
];

export async function ensureSeed() {
  const countryCount = Number(
    (await db.execute(sql`select count(*)::int as c from countries`)).rows[0]?.c ?? 0,
  );
  if (countryCount === 0) {
    await db.insert(countries).values(COUNTRY_ROWS).onConflictDoNothing();
  }

  const productCount = Number(
    (await db.execute(sql`select count(*)::int as c from products`)).rows[0]?.c ?? 0,
  );
  if (productCount < PRODUCT_ROWS.length) {
    // Adds any catalogue items that are new since the last seed; existing rows are left as they are.
    await db.insert(products).values(PRODUCT_ROWS).onConflictDoNothing({ target: products.slug });
  }
}

export type { OrderItem };
