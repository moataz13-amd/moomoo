export interface LookbookEntry {
  id: string;
  lookNumber: string;
  lookNumberAr: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  image: string;
  location: string;
  locationAr: string;
  garments: string[];
  garmentsAr: string[];
  featuredSlug: string;
}

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: "look-01",
    lookNumber: "LOOK 01",
    lookNumberAr: "إطلالة 01",
    title: "CONCRETE ARMOR",
    titleAr: "درع الخرسانة",
    subtitle: "480 GSM HOODIE + GAITER SYSTEM",
    subtitleAr: "هودي 480 GSM + قناع عنق متكامل",
    image: "/images/editorial-1.jpg",
    location: "SECTOR 04 — BRUTALIST ATRIUM",
    locationAr: "قطاع 04 — البهو الخرساني",
    garments: ["MOOMOO CORE HOODIE", "MOOMOO RIB BEANIE"],
    garmentsAr: ["هودي MooMoo الأساسي", "آيس كاب MooMoo ريب"],
    featuredSlug: "moomoo-core-hoodie",
  },
  {
    id: "look-02",
    lookNumber: "LOOK 02",
    lookNumberAr: "إطلالة 02",
    title: "STRUCTURAL WEIGHT",
    titleAr: "ثِقل التصميم",
    subtitle: "TAILORED WORKWEAR LAYER + CARGO",
    subtitleAr: "أوفر شيرت مفصل + بنطلون كارجو",
    image: "/images/editorial-2.jpg",
    location: "LEVEL B2 — RAW CONCRETE WALL",
    locationAr: "الطابق B2 — جدار الخرسانة الخام",
    garments: ["CONCRETE OVERSHIRT", "UTILITY CARGO 04"],
    garmentsAr: ["أوفر شيرت كونكريت", "بنطلون كارجو يوتيليتي 04"],
    featuredSlug: "brushed-work-overshirt",
  },
  {
    id: "look-03",
    lookNumber: "LOOK 03",
    lookNumberAr: "إطلالة 03",
    title: "DISTRESSED PROTOCOL",
    titleAr: "بروتوكول الشارع",
    subtitle: "FADED HEAVY JERSEY + SILVER HARDWARE",
    subtitleAr: "قطن جيرسيه ثقيل باهت + إكسسوار فضي",
    image: "/images/editorial-3.jpg",
    location: "EXTERIOR — OVERPASS WALKWAY",
    locationAr: "الخارج — ممر الكوبري العلوي",
    garments: ["MOOMOO SPLIT TEE", "PROTOCOL GRAPHIC TEE"],
    garmentsAr: ["تيشيرت MooMoo سبليت", "تيشيرت بروتوكول جرافيك"],
    featuredSlug: "moomoo-split-tee",
  },
  {
    id: "look-04",
    lookNumber: "LOOK 04",
    lookNumberAr: "إطلالة 04",
    title: "RED LINE UTILITY",
    titleAr: "الخط الأحمر العملي",
    subtitle: "ARTICULATED TWILL + MODULAR STRAP",
    subtitleAr: "تويل بمفاصل مرنة + حزام عملي",
    image: "/images/editorial-4.jpg",
    location: "LOADING DOCK — SOUTH PIER",
    locationAr: "رصيف التحميل — الميناء الجنوبي",
    garments: ["UTILITY CARGO 04", "TACTICAL VEST 02"],
    garmentsAr: ["بنطلون كارجو يوتيليتي 04", "فيست تكتيكال 02"],
    featuredSlug: "utility-cargo-04",
  },
];

export interface ArchiveDrop {
  code: string;
  season: string;
  title: string;
  titleAr: string;
  status: "SOLD OUT" | "LIMITED ARCHIVE";
  statusAr: "نفد بالكامل" | "أرشيف محدود";
  piecesCount: number;
  notes: string;
  notesAr: string;
  image: string;
  slug: string;
}

export const ARCHIVE_DROPS: ArchiveDrop[] = [
  {
    code: "DROP 000",
    season: "AW26",
    title: "PROTOTYPE ZERO",
    titleAr: "النموذج الأول ZERO",
    status: "LIMITED ARCHIVE",
    statusAr: "أرشيف محدود",
    piecesCount: 12,
    notes:
      "Foundational menswear capsule introducing MooMoo's custom 480 GSM fleece milling and articulated six-pocket cargo pattern.",
    notesAr:
      "المجموعة التأسيسية الأولى لـ MooMoo التي قدمت خامة الفليس الثقيل 480 GSM وقصة الكارجو بستة جيوب.",
    image: "/images/editorial-1.jpg",
    slug: "archive-distressed-tee",
  },
  {
    code: "CAPSULE 00B",
    season: "FW26",
    title: "MONOLITH SERIES",
    titleAr: "سلسلة مونوليث",
    status: "SOLD OUT",
    statusAr: "نفد بالكامل",
    piecesCount: 8,
    notes:
      "Weather-sealed outer shells and charcoal twill overshirts engineered for winter city transit.",
    notesAr:
      "جواكت عازلة للطقس وأوفر شيرتات فحمية مصممة للتنقل الشتوي داخل المدينة.",
    image: "/images/editorial-2.jpg",
    slug: "storm-shell-jacket",
  },
  {
    code: "CAPSULE 00A",
    season: "SS26",
    title: "CONCRETE UNIFORM",
    titleAr: "يونيفورم الخرسانة",
    status: "SOLD OUT",
    statusAr: "نفد بالكامل",
    piecesCount: 10,
    notes:
      "First public runway study featuring raw pigment-dyed jersey and electric red industrial webbing accents.",
    notesAr:
      "أول دراسة تصميمية لـ MooMoo بخامات مصبوغة يدويًا ولمسات الحزام الأحمر الكهربائي.",
    image: "/images/editorial-4.jpg",
    slug: "utility-cargo-04",
  },
];
