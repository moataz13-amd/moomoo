export type ProductCategory =
  | "hoodies"
  | "tees"
  | "outerwear"
  | "cargos"
  | "accessories";

export type SizeOption = "S" | "M" | "L" | "XL";

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameAr: string;
  colorway: string;
  colorwayAr: string;
  price: number; // EGP
  category: ProductCategory;
  drop: string;
  dropAr: string;
  gsm: string;
  fit: string;
  fitAr: string;
  finish: string;
  finishAr: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isArchive?: boolean;
  image: string;
  editorialImage?: string;
  description: string;
  descriptionAr: string;
  specs: string[];
  specsAr: string[];
  sizes: SizeOption[];
}

export const FREE_SHIPPING_THRESHOLD_EGP = 4000;
export const STANDARD_SHIPPING_EGP = 120;

export const PRODUCTS: Product[] = [
  {
    id: "mm-001",
    slug: "moomoo-core-hoodie",
    name: "MOOMOO CORE HOODIE",
    nameAr: "هودي MooMoo الأساسي",
    colorway: "BLACK / WASHED",
    colorwayAr: "أسود مغسول",
    price: 2850,
    category: "hoodies",
    drop: "DROP 001",
    dropAr: "إصدار 001",
    gsm: "480 GSM",
    fit: "BOXY FIT",
    fitAr: "قصة بوكسي واسعة",
    finish: "CRACKED PRINT",
    finishAr: "طباعة متشققة",
    isNew: true,
    isFeatured: true,
    image: "/images/product-hoodie.jpg",
    editorialImage: "/images/editorial-1.jpg",
    description:
      "Cut from custom-milled 480 GSM brushed organic cotton fleece with enzyme vintage wash. Features dropped shoulders, double-layered structured hood, and high-density cracked MooMoo chest typography with signature electric red slash.",
    descriptionAr:
      "مصنوع من قطن فليس عضوي ثقيل بوزن 480 جم مع غسيل فينتدج متقن. يتميز بأكتاف ساقطة، وهودي مزدوج البطانة متماسك، وطباعة MooMoo البارزة مع الخط الأحمر الكهربائي المميز.",
    specs: [
      "480 GSM HEAVYWEIGHT FLEECE",
      "RELAXED BOXY MENSWEAR FIT",
      "CRACKED WATER-BASED SCREENPRINT",
      "DOUBLE-LINED STRUCTURED HOOD",
      "RIBBED 2X2 HEAVYWEIGHT CUFFS",
    ],
    specsAr: [
      "قطن فليس ثقيل بوزن 480 GSM",
      "قصة بوكسي رجالية مريحة",
      "طباعة سكرين برينت مائية متشققة",
      "هودي مزدوج الطبقات متماسك",
      "أساور ريب ثقيلة 2×2",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "mm-002",
    slug: "moomoo-split-tee",
    name: "MOOMOO SPLIT TEE",
    nameAr: "تيشيرت MooMoo سبليت",
    colorway: "OFF-WHITE",
    colorwayAr: "أوف وايت",
    price: 1350,
    category: "tees",
    drop: "DROP 001",
    dropAr: "إصدار 001",
    gsm: "310 GSM",
    fit: "OVERSIZED BOXY",
    fitAr: "أوفرسايز بوكسي",
    finish: "MATTE PIGMENT",
    finishAr: "طباعة مطفية",
    isNew: true,
    image: "/images/product-tee.jpg",
    editorialImage: "/images/editorial-3.jpg",
    description:
      "Heavyweight 310 GSM dry-hand combed cotton jersey tee in raw concrete off-white. Engineered with a thick 1.2-inch collar rib, dropped sleeve line, and brutalist MooMoo chest wordmark.",
    descriptionAr:
      "تيشيرت قطن ممشط ثقيل بوزن 310 جم بلون أوف وايت خرساني. مصمم بياقة ريب عريضة، وأكمام ساقطة، وشعار MooMoo الجريء على الصدر.",
    specs: [
      "310 GSM COMBED COTTON JERSEY",
      "OVERSIZED ARCHITECTURAL DRAPE",
      "HIGH-COLLAR 1.2 INCH RIBBING",
      "SOFT DISCHARGE CHEST PRINT",
    ],
    specsAr: [
      "قطن جيرسيه ممشط 310 GSM",
      "قصة أوفرسايز معمارية",
      "ياقة عالية بسمك 1.2 إنش",
      "طباعة صدر ناعمة عالية الثبات",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "mm-003",
    slug: "utility-cargo-04",
    name: "UTILITY CARGO 04",
    nameAr: "بنطلون كارجو يوتيليتي 04",
    colorway: "CHARCOAL",
    colorwayAr: "فحمي داكن",
    price: 2650,
    category: "cargos",
    drop: "DROP 001",
    dropAr: "إصدار 001",
    gsm: "340 GSM",
    fit: "WIDE ARTICULATED",
    fitAr: "واسع بمفاصل ركبة",
    finish: "RIPSTOP TWILL",
    finishAr: "قماش ريبستوب تويل",
    isNew: true,
    image: "/images/product-cargo.jpg",
    editorialImage: "/images/editorial-4.jpg",
    description:
      "Six-pocket technical menswear cargo built from abrasion-resistant cotton-nylon ripstop twill. Articulated knee darts, concealed matte metal snaps, and adjustable ankle cinch cords.",
    descriptionAr:
      "بنطلون كارجو رجالي بستة جيوب مصنوع من قماش ريبستوب تويل مقاوم للاحتكاك. مزود بتفاصيل ركبة مريحة وأزرار معدنية مطفية وأربطة ضبط عند الكاحل.",
    specs: [
      "340 GSM COTTON-NYLON TWILL",
      "ARTICULATED KNEE CONSTRUCTION",
      "BELLOWS THIGH STORAGE POCKETS",
      "MATTE OXIDIZED HARDWARE",
    ],
    specsAr: [
      "قطن-نايلون تويل 340 GSM",
      "تصميم ركبة مرن للحركة",
      "جيوب جانبية واسعة للتخزين",
      "إكسسوارات معدنية مطفية",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "mm-004",
    slug: "ribbed-knit-beanie",
    name: "MOOMOO RIB BEANIE",
    nameAr: "آيس كاب MooMoo ريب",
    colorway: "ONYX BLACK",
    colorwayAr: "أسود أونيكس",
    price: 680,
    category: "accessories",
    drop: "DROP 001",
    dropAr: "إصدار 001",
    gsm: "HEAVY GAUGE",
    fit: "ONE SIZE",
    fitAr: "مقاس موحد",
    finish: "WOVEN EMBLEM",
    finishAr: "شعار منسوج",
    isNew: true,
    image: "/images/product-beanie.jpg",
    editorialImage: "/images/editorial-1.jpg",
    description:
      "Fisherman-ribbed heavyweight knit beanie spun from a soft merino-acrylic blend for zero itch and maximum structure. Finished with a high-definition woven MooMoo mark at the fold.",
    descriptionAr:
      "آيس كاب تريكو ثقيل بغرزة مضلعة، مغزول من مزيج صوف الميرينو والأكريليك الناعم للدفء والثبات، مع باتش شعار MooMoo المنسوج بدقة.",
    specs: [
      "5-GAUGE FISHERMAN RIB KNIT",
      "MERINO-ACRYLIC THERMAL BLEND",
      "CUFFED ARCHITECTURAL SILHOUETTE",
      "HIGH-DENSITY WOVEN PATCH",
    ],
    specsAr: [
      "حياكة فيشرمان ثقيلة",
      "مزيج ميرينو-أكريليك حراري",
      "ثنية أمامية متماسكة",
      "باتش منسوج عالي الكثافة",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "mm-005",
    slug: "tactical-vest-02",
    name: "TACTICAL VEST 02",
    nameAr: "فيست تكتيكال 02",
    colorway: "BLACK / RED ZIP",
    colorwayAr: "أسود / سوستة حمراء",
    price: 3200,
    category: "outerwear",
    drop: "DROP 001",
    dropAr: "إصدار 001",
    gsm: "DWR RIPSTOP",
    fit: "STRUCTURED LAYER",
    fitAr: "قصة لاير متماسكة",
    finish: "ELECTRIC RED ZIP",
    finishAr: "سوستة أحمر كهربائي",
    isNew: true,
    image: "/images/product-vest.jpg",
    editorialImage: "/images/editorial-2.jpg",
    description:
      "Insulated modular layering vest engineered with water-repellent matte nylon ripstop and synthetic thermal baffling. Anchored by a contrast electric red two-way storm zipper.",
    descriptionAr:
      "فيست مبطن مقاوم للماء مصنوع من نايلون ريبستوب مطفي مع عزل حراري خفيف، ومزود بسوستة ثنائية الاتجاه باللون الأحمر الكهربائي الجريء.",
    specs: [
      "MATTE DWR MICRO-RIPSTOP SHELL",
      "ELECTRIC RED TWO-WAY ZIPPER",
      "CONCEALED CHEST UTILITY POCKETS",
      "INTERNAL DRAWCORD HEM",
    ],
    specsAr: [
      "قماش مايكرو ريبستوب طارد للماء",
      "سوستة ثنائية باللون الأحمر الكهربائي",
      "جيوب صدر مخفية",
      "رباط ضبط داخلي من الأسفل",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "mm-006",
    slug: "storm-shell-jacket",
    name: "MONOLITH SHELL 01",
    nameAr: "جاكيت مونوليث شيل 01",
    colorway: "MATTE BLACK",
    colorwayAr: "أسود مطفي",
    price: 4400,
    category: "outerwear",
    drop: "DROP 001",
    dropAr: "إصدار 001",
    gsm: "3-LAYER TECH",
    fit: "TECHNICAL RELAXED",
    fitAr: "قصة تقنية مريحة",
    finish: "SEALED SEAMS",
    finishAr: "خياطة معزولة للماء",
    isNew: true,
    image: "/images/product-jacket.jpg",
    editorialImage: "/images/editorial-2.jpg",
    description:
      "Three-layer seam-sealed urban shell jacket designed for foul-weather transit. Features storm-flapped zips, sculpted hood visor, and minimalist red pull-tab branding.",
    descriptionAr:
      "جاكيت تقني ثلاثي الطبقات معزول بالكامل ضد الرياح والأمطار، مزود بسوست معزولة وقبعة منحوتة ولمسات حمراء بسيطة.",
    specs: [
      "3-LAYER WATERPROOF MEMBRANE",
      "TAPED INTERNAL STORM SEAMS",
      "LASER-CUT UNDERARM VENTING",
      "ELECTRIC RED ZIP PULL DETAIL",
    ],
    specsAr: [
      "غشاء مقاوم للماء 3 طبقات",
      "درزات داخلية معزولة بالشريط",
      "فتحات تهوية مقصوصة بالليزر",
      "سحّاب سوستة باللون الأحمر الكهربائي",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "mm-007",
    slug: "brushed-work-overshirt",
    name: "CONCRETE OVERSHIRT",
    nameAr: "أوفر شيرت كونكريت",
    colorway: "CHARCOAL MELANGE",
    colorwayAr: "رمادي فحمي ميلانج",
    price: 2950,
    category: "outerwear",
    drop: "DROP 001",
    dropAr: "إصدار 001",
    gsm: "420 GSM",
    fit: "BOXY TAILORED",
    fitAr: "بوكسي مفصّل",
    finish: "BRUSHED TWILL",
    finishAr: "تويل صوفي ناعم",
    isNew: false,
    image: "/images/product-overshirt.jpg",
    editorialImage: "/images/editorial-2.jpg",
    description:
      "Clean menswear workwear overshirt cut from dense 420 GSM brushed wool-cotton twill. Designed to bridge tailored structure and relaxed street proportions.",
    descriptionAr:
      "أوفر شيرت رجالي أنيق مقصوص من قماش صوف وقطن تويل بوزن 420 جم يجمع بين التفصيل الكلاسيكي وقصة الشارع العصرية.",
    specs: [
      "420 GSM WOOL-COTTON TWILL",
      "MATTE BLACK SNAP CLOSURES",
      "DUAL WELT CHEST POCKETS",
      "DROPPED BOX PLEAT YOKE",
    ],
    specsAr: [
      "تويل صوف وقطن 420 GSM",
      "كباسين سوداء مطفية",
      "جيوب صدر مزدوجة",
      "قصة ظهر واسعة مريحة",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "mm-008",
    slug: "archive-distressed-tee",
    name: "PROTOCOL GRAPHIC TEE",
    nameAr: "تيشيرت بروتوكول جرافيك",
    colorway: "FADED GRAPHITE",
    colorwayAr: "جرافيت باهت",
    price: 1450,
    category: "tees",
    drop: "DROP 000",
    dropAr: "إصدار 000",
    gsm: "290 GSM",
    fit: "BOXY VINTAGE",
    fitAr: "بوكسي فينتدج",
    finish: "SUN-FADED WASH",
    finishAr: "غسيل باهت",
    isNew: false,
    isArchive: true,
    image: "/images/editorial-3.jpg",
    editorialImage: "/images/editorial-3.jpg",
    description:
      "Archival graphic heavyweight tee from Drop 000 featuring stone-washed charcoal finish and subtle raw hem distressing.",
    descriptionAr:
      "تيشيرت أرشيفي من إصدار Drop 000 يتميز بغسيل حجري فحمي وتفاصيل فينتدج هادئة على الحواف.",
    specs: [
      "290 GSM VINTAGE JERSEY",
      "POTASSIUM STONE WASH",
      "ARCHIVAL EDITION RUN",
    ],
    specsAr: [
      "قطن جيرسيه فينتدج 290 GSM",
      "غسيل حجري خاص",
      "نسخة أرشيفية محدودة",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
];

export const CATEGORY_LABELS: Record<
  ProductCategory | "all",
  { en: string; ar: string }
> = {
  all: { en: "ALL PIECES", ar: "كل القطع" },
  hoodies: { en: "HOODIES", ar: "هوديز" },
  tees: { en: "TEES", ar: "تيشيرتات" },
  outerwear: { en: "OUTERWEAR", ar: "جواكت وفيست" },
  cargos: { en: "CARGOS", ar: "بناطيل كارجو" },
  accessories: { en: "ACCESSORIES", ar: "إكسسوارات" },
};

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
