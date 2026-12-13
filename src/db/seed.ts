import { notInArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { countries, products, type OrderItem } from "@/db/schema";

const COUNTRY_ROWS: (typeof countries.$inferInsert)[] = [
  {
    code: "QA",
    nameAr: "قطر",
    currencyAr: "ر.ق",
    currencyCode: "QAR",
    rate: "3.64",
    roundTo: "5",
    deliveryUsd: "4.12",
    freeOverUsd: "82.42",
    deliveryDays: "1 – 2 يوم عمل",
    deliveryMaxDays: 2,
    cities: ["الدوحة", "الريان", "الوكرة", "لوسيل", "الخور", "أم صلال"],
    cod: true,
  },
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
    "priceUsd": "24.73",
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
    "priceUsd": "30.22",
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
    "priceUsd": "27.47",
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
    "priceUsd": "27.47",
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
    "priceUsd": "45.33",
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
    "priceUsd": "42.58",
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
    "priceUsd": "42.58",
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
    "priceUsd": "39.84",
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
    "priceUsd": "37.09",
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
    "priceUsd": "39.84",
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
    "priceUsd": "45.33",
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
    "priceUsd": "50.82",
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
    "priceUsd": "53.57",
    "oldPriceUsd": null,
    "image": "images/c-carnival-brazil.jpg",
    "badge": "جديد",
    "description": "فستان كرنفال برازيلي بطبقات كشكش بالأصفر والأخضر والأحمر، مع تاج الزهور للرأس.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 125
  },
  // ── تشكيلة العنابي (قائمة أسعار Party Time Qatar)
  {
    "slug": "burgundy-bow-dress",
    "nameAr": "فستان عنابي بفيونكة",
    "subtitleAr": "فستان بأكمام منفوخة وفيونكة على الخصر",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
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
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "27.47",
    "oldPriceUsd": null,
    "image": "images/c-burgundy-bow-dress.jpg",
    "badge": "جديد",
    "description": "فستان عنابي أنيق بأكمام طويلة منفوخة وفيونكة كبيرة عند الخصر، مع طوق شعر بفيونكة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 200
  },
  {
    "slug": "velvet-white-fur",
    "nameAr": "فستان قطيفة عنابي بفرو أبيض",
    "subtitleAr": "قطيفة ناعمة بحواف فرو وحزام أسود",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
    "ages": "3 – 7 سنوات",
    "sizes": [
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "colors": [
      {
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "20.60",
    "oldPriceUsd": null,
    "image": "images/c-velvet-white-fur.jpg",
    "badge": null,
    "description": "فستان من القطيفة العنابية بياقة وحاشية من الفرو الأبيض وحزام أسود عند الخصر.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 201
  },
  {
    "slug": "baby-tulle-bows",
    "nameAr": "فستان بيبي تول بفيونكات",
    "subtitleAr": "فستان بلا أكمام بفيونكات صغيرة",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
    "ages": "3 – 7 سنوات",
    "sizes": [
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "colors": [
      {
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "20.60",
    "oldPriceUsd": null,
    "image": "images/c-baby-tulle-bows.jpg",
    "badge": null,
    "description": "فستان بيبي عنابي بفيونكات بيضاء صغيرة وحاشية تول منفوشة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 202
  },
  {
    "slug": "tiered-tulle-dress",
    "nameAr": "فستان تول طبقات",
    "subtitleAr": "طبقات تول منفوشة وفيونكة كبيرة",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
    "ages": "3 – 7 سنوات",
    "sizes": [
      "3",
      "4",
      "5",
      "6",
      "7"
    ],
    "colors": [
      {
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "27.47",
    "oldPriceUsd": null,
    "image": "images/c-tiered-tulle-dress.jpg",
    "badge": "جديد",
    "description": "فستان عنابي بطبقات تول منفوشة وصدر مطرّز وفيونكة كبيرة على الظهر.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 203
  },
  {
    "slug": "velvet-lace-collar",
    "nameAr": "فستان قطيفة بياقة دانتيل",
    "subtitleAr": "قطيفة عنابية بياقة دانتيل بيضاء",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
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
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "32.97",
    "oldPriceUsd": null,
    "image": "images/c-velvet-lace-collar.jpg",
    "badge": null,
    "description": "فستان قطيفة عنابي بأكمام طويلة وياقة دانتيل بيضاء عريضة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 204
  },
  {
    "slug": "shirt-burgundy-skirt",
    "nameAr": "طقم قميص أبيض وتنورة عنابي",
    "subtitleAr": "قميص بفيونكة وتنورة بأزرار لؤلؤ",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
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
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "26.10",
    "oldPriceUsd": null,
    "image": "images/c-shirt-burgundy-skirt.jpg",
    "badge": null,
    "description": "طقم من قطعتين: قميص أبيض بأكمام منفوخة وفيونكة عنابية، وتنورة عنابية بكسرات وأزرار لؤلؤية.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 205
  },
  {
    "slug": "burgundy-tulle-skirt",
    "nameAr": "تنورة تول عنابي",
    "subtitleAr": "تنورة تول منفوشة بخصر مطاطي",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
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
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "13.74",
    "oldPriceUsd": null,
    "image": "images/c-burgundy-tulle-skirt.jpg",
    "badge": null,
    "description": "تنورة تول عنابية بعدة طبقات وخصر مطاطي مريح، تُلبس مع قميص أبيض أو بلوزة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 206
  },
  {
    "slug": "velvet-princess-gold",
    "nameAr": "فستان أميرة قطيفة بأكمام ذهبية",
    "subtitleAr": "قطيفة عنابية بصدر وأكمام ذهبية",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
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
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "46.70",
    "oldPriceUsd": null,
    "image": "images/c-velvet-princess-gold.jpg",
    "badge": "الأكثر طلباً",
    "description": "فستان أميرة طويل من القطيفة العنابية بصدر ذهبي وأكمام واسعة، مع طوق للشعر.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 207
  },
  {
    "slug": "burgundy-pinafore",
    "nameAr": "فستان مريلة بقميص أبيض",
    "subtitleAr": "فستان مريلة عنابي مع قميص بفيونكة",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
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
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "23.35",
    "oldPriceUsd": null,
    "image": "images/c-burgundy-pinafore.jpg",
    "badge": null,
    "description": "فستان مريلة عنابي بكسرات يُلبس فوق قميص أبيض بياقة كشكش وفيونكة.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 208
  },
  {
    "slug": "burgundy-lace-dress",
    "nameAr": "فستان دانتيل عنابي (بنات)",
    "subtitleAr": "دانتيل عنابي بتطريز كريمي",
    "category": "تشكيلة العنابي",
    "fabric": "قماش ناعم بتشطيب فاخر",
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
        "name": "عنابي",
        "hex": "#7A1F2B"
      }
    ],
    "priceUsd": "45.33",
    "oldPriceUsd": null,
    "image": "images/c-burgundy-lace-dress.jpg",
    "badge": "جديد",
    "description": "فستان دانتيل عنابي طويل بأكمام واسعة وحواف مطرّزة باللون الكريمي.",
    "care": "غسيل يدوي بماء بارد، لا يُعصر، يُكوى على حرارة منخفضة من الداخل.",
    "stock": 20,
    "featured": false,
    "sort": 209
  },
];

export async function ensureSeed() {
  const countryCount = Number(
    (await db.execute(sql`select count(*)::int as c from countries`)).rows[0]?.c ?? 0,
  );
  if (countryCount < COUNTRY_ROWS.length) {
    await db.insert(countries).values(COUNTRY_ROWS).onConflictDoNothing({ target: countries.code });
  }

  const productCount = Number(
    (await db.execute(sql`select count(*)::int as c from products`)).rows[0]?.c ?? 0,
  );
  // The catalogue below is the source of truth: drop items that are no longer sold.
  const slugs = PRODUCT_ROWS.map((row) => row.slug);
  await db.delete(products).where(notInArray(products.slug, slugs));

  // Upsert the catalogue so new items appear and price / text changes reach existing rows.
  // Stock is left alone once a product exists.
  void productCount;
  await db
    .insert(products)
    .values(PRODUCT_ROWS)
    .onConflictDoUpdate({
      target: products.slug,
      set: {
        nameAr: sql`excluded.name_ar`,
        subtitleAr: sql`excluded.subtitle_ar`,
        category: sql`excluded.category`,
        fabric: sql`excluded.fabric`,
        ages: sql`excluded.ages`,
        sizes: sql`excluded.sizes`,
        colors: sql`excluded.colors`,
        priceUsd: sql`excluded.price_usd`,
        oldPriceUsd: sql`excluded.old_price_usd`,
        image: sql`excluded.image`,
        badge: sql`excluded.badge`,
        description: sql`excluded.description`,
        care: sql`excluded.care`,
        featured: sql`excluded.featured`,
        sort: sql`excluded.sort`,
      },
    });
}

export type { OrderItem };
