"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  User,
  ShoppingBag,
  X,
  Menu,
  Globe,
  ChevronDown,
} from "lucide-react";
import { MooMooLogo } from "./MooMooLogo";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { PRODUCTS } from "@/data/products";
import { LOOKBOOK_ENTRIES } from "@/data/lookbook";

type NavKey = "new-drop" | "shop" | "lookbook" | "about" | "archive";

interface SubLink {
  href: string;
  en: string;
  ar: string;
  tagEn?: string;
  tagAr?: string;
}

interface NavTabConfig {
  key: NavKey;
  href: string;
  en: string;
  ar: string;
  headingEn: string;
  headingAr: string;
  items: SubLink[];
  featuredProductSlugs?: string[];
  featuredLookIds?: string[];
  ctaEn: string;
  ctaAr: string;
}

const NAV_TABS: NavTabConfig[] = [
  {
    key: "new-drop",
    href: "/new-drop",
    en: "NEW DROP",
    ar: "أحدث إصدار",
    headingEn: "SS27 // DROP 001 CATEGORIES",
    headingAr: "SS27 // أقسام إصدار 001",
    items: [
      {
        href: "/new-drop",
        en: "ALL DROP 001 RELEASES",
        ar: "كل قطع إصدار 001",
        tagEn: "6 PIECES",
        tagAr: "6 قطع",
      },
      {
        href: "/shop?cat=hoodies",
        en: "480 GSM HEAVY HOODIES",
        ar: "هوديز ثقيلة 480 GSM",
        tagEn: "NEW",
        tagAr: "جديد",
      },
      {
        href: "/shop?cat=tees",
        en: "310 GSM BOXY TEES",
        ar: "تيشيرتات بوكسي 310 GSM",
        tagEn: "NEW",
        tagAr: "جديد",
      },
      {
        href: "/shop?cat=outerwear",
        en: "TACTICAL OUTERWEAR & VESTS",
        ar: "جواكت وفيستات تقنية",
        tagEn: "DROP 001",
        tagAr: "إصدار 001",
      },
    ],
    featuredProductSlugs: ["moomoo-core-hoodie", "tactical-vest-02"],
    ctaEn: "EXPLORE FULL DROP 001",
    ctaAr: "استكشف إصدار 001 بالكامل",
  },
  {
    key: "shop",
    href: "/shop",
    en: "SHOP",
    ar: "المتجر",
    headingEn: "MENSWEAR CATEGORIES",
    headingAr: "أقسام الملابس الرجالية",
    items: [
      {
        href: "/shop",
        en: "ALL MENSWEAR",
        ar: "كل الملابس الرجالية",
        tagEn: "8 ITEMS",
        tagAr: "8 قطع",
      },
      {
        href: "/shop?cat=hoodies",
        en: "HOODIES",
        ar: "هوديز",
      },
      {
        href: "/shop?cat=tees",
        en: "TEES",
        ar: "تيشيرتات",
      },
      {
        href: "/shop?cat=outerwear",
        en: "OUTERWEAR & VESTS",
        ar: "جواكت وفيست",
      },
      {
        href: "/shop?cat=cargos",
        en: "CARGO PANTS",
        ar: "بناطيل كارجو",
      },
      {
        href: "/shop?cat=accessories",
        en: "ACCESSORIES",
        ar: "إكسسوارات",
      },
    ],
    featuredProductSlugs: ["utility-cargo-04", "moomoo-split-tee"],
    ctaEn: "VIEW ALL PRODUCTS",
    ctaAr: "عرض كل المنتجات",
  },
  {
    key: "lookbook",
    href: "/lookbook",
    en: "LOOKBOOK",
    ar: "لوك بوك",
    headingEn: "SS27 // EDITORIAL LOOKS",
    headingAr: "SS27 // إطلالات اللوك بوك",
    items: [
      {
        href: "/lookbook#look-01",
        en: "LOOK 01 — CONCRETE ARMOR",
        ar: "إطلالة 01 — درع الخرسانة",
      },
      {
        href: "/lookbook#look-02",
        en: "LOOK 02 — STRUCTURAL WEIGHT",
        ar: "إطلالة 02 — ثِقل التصميم",
      },
      {
        href: "/lookbook#look-03",
        en: "LOOK 03 — DISTRESSED PROTOCOL",
        ar: "إطلالة 03 — بروتوكول الشارع",
      },
      {
        href: "/lookbook#look-04",
        en: "LOOK 04 — RED LINE UTILITY",
        ar: "إطلالة 04 — الخط الأحمر العملي",
      },
    ],
    featuredLookIds: ["look-01", "look-04"],
    ctaEn: "OPEN FULL LOOKBOOK",
    ctaAr: "فتح اللوك بوك بالكامل",
  },
  {
    key: "about",
    href: "/about",
    en: "ABOUT",
    ar: "عن البراند",
    headingEn: "MOOMOO® // OUR STORE",
    headingAr: "MOOMOO® // عن المتجر",
    items: [
      {
        href: "/about#story",
        en: "OUR STORY — CAIRO 2027",
        ar: "قصتنا — القاهرة 2027",
      },
      {
        href: "/about#materials",
        en: "480 GSM FABRICS & CRAFT",
        ar: "خامات 480 GSM والتصنيع",
      },
      {
        href: "/about#store",
        en: "SHOWROOM, SHIPPING & CARE",
        ar: "المعرض، الشحن والاستبدال",
      },
      {
        href: "/account",
        en: "MEMBER ACCESS PORTAL",
        ar: "بوابة حساب الأعضاء",
      },
    ],
    featuredProductSlugs: ["storm-shell-jacket", "brushed-work-overshirt"],
    ctaEn: "ABOUT MOOMOO STORE",
    ctaAr: "تعرف على متجر MooMoo",
  },
  {
    key: "archive",
    href: "/archive",
    en: "ARCHIVE",
    ar: "الأرشيف",
    headingEn: "VAULT // PAST CAPSULES",
    headingAr: "الأرشيف // الإصدارات السابقة",
    items: [
      {
        href: "/archive#drop-000",
        en: "DROP 000 — PROTOTYPE ZERO",
        ar: "إصدار 000 — النموذج الأول",
        tagEn: "LIMITED",
        tagAr: "محدود",
      },
      {
        href: "/archive#capsule-00b",
        en: "CAPSULE 00B — MONOLITH SERIES",
        ar: "كبسولة 00B — سلسلة مونوليث",
        tagEn: "SOLD OUT",
        tagAr: "نفد",
      },
      {
        href: "/archive#capsule-00a",
        en: "CAPSULE 00A — CONCRETE UNIFORM",
        ar: "كبسولة 00A — يونيفورم الخرسانة",
        tagEn: "SOLD OUT",
        tagAr: "نفد",
      },
      {
        href: "/archive#vault-pieces",
        en: "SELECT STUDIO VAULT PIECES",
        ar: "مختارات الأرشيف المتاحة",
      },
    ],
    featuredProductSlugs: ["archive-distressed-tee", "ribbed-knit-beanie"],
    ctaEn: "ENTER MOOMOO ARCHIVE",
    ctaAr: "دخول أرشيف MooMoo",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, openCart } = useCart();
  const { lang, toggleLang, formatPrice } = useLanguage();
  const isAr = lang === "ar";

  const [activeMenu, setActiveMenu] = useState<NavKey | null>(null);
  const [expandedMobileTab, setExpandedMobileTab] = useState<NavKey | null>(
    null
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTabConfig =
    NAV_TABS.find((t) => t.key === activeMenu) ?? null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    if (q) {
      router.push(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/shop");
    }
  };

  return (
    <header
      onMouseLeave={() => setActiveMenu(null)}
      className="sticky top-0 z-40 w-full bg-[#F4F4F4] border-b border-[#DCDCDC]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setActiveMenu(null)}
          className="shrink-0 focus:outline-none"
        >
          <MooMooLogo />
        </Link>

        {/* Center Navigation with Hover Triggers */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-stretch h-full gap-6 lg:gap-8"
        >
          {NAV_TABS.map((tab) => {
            const isCurrentRoute =
              pathname === tab.href ||
              (tab.href !== "/" && pathname.startsWith(tab.href));
            const isHovered = activeMenu === tab.key;

            return (
              <div
                key={tab.key}
                onMouseEnter={() => {
                  setSearchOpen(false);
                  setActiveMenu(tab.key);
                }}
                className="relative flex items-center h-full"
              >
                <Link
                  href={tab.href}
                  onFocus={() => setActiveMenu(tab.key)}
                  onClick={() => setActiveMenu(null)}
                  className={`inline-flex items-center gap-1 font-mono-tech text-[11px] sm:text-xs tracking-[0.06em] transition-colors relative py-5 ${
                    isCurrentRoute || isHovered
                      ? "text-[#121212] font-bold"
                      : "text-[#555555] hover:text-[#121212]"
                  }`}
                >
                  <span>{isAr ? tab.ar : tab.en}</span>
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-200 ${
                      isHovered ? "rotate-180 text-[#FF1A1A]" : "opacity-60"
                    }`}
                  />
                  {(isCurrentRoute || isHovered) && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF1A1A]" />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Utility Icons, Language Toggle & Cart CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
            dir="ltr"
            className="inline-flex items-center gap-1.5 p-1.5 font-mono-tech text-[11px] font-bold text-[#121212] hover:text-[#FF1A1A] transition-colors cursor-pointer"
          >
            <Globe size={16} strokeWidth={1.75} className="shrink-0" />
            <span className="inline-flex items-center gap-1 tracking-[0.04em]">
              <span className={isAr ? "text-[#FF1A1A]" : "text-[#888888]"}>
                AR
              </span>
              <span className="text-[#BBBBBB]">/</span>
              <span className={!isAr ? "text-[#FF1A1A]" : "text-[#888888]"}>
                EN
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMenu(null);
              setSearchOpen((prev) => !prev);
            }}
            aria-label={isAr ? "بحث" : "Search catalog"}
            className="p-1.5 text-[#121212] hover:text-[#FF1A1A] transition-colors cursor-pointer"
          >
            {searchOpen ? (
              <X size={17} strokeWidth={1.75} />
            ) : (
              <Search size={17} strokeWidth={1.75} />
            )}
          </button>

          <Link
            href="/account"
            aria-label={isAr ? "الحساب" : "Account"}
            className="hidden sm:inline-flex p-1.5 text-[#121212] hover:text-[#FF1A1A] transition-colors"
          >
            <User size={17} strokeWidth={1.75} />
          </Link>

          <button
            type="button"
            onClick={openCart}
            aria-label={isAr ? "فتح السلة" : "Open bag"}
            className="relative inline-flex items-center gap-1 p-1.5 text-[#121212] hover:text-[#FF1A1A] transition-colors cursor-pointer"
          >
            <ShoppingBag size={17} strokeWidth={1.75} />
            <span className="font-mono-tech text-[11px] font-bold">
              {totalItems}
            </span>
            {totalItems > 0 && (
              <span className="w-2 h-2 bg-[#FF1A1A] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            className="hidden sm:inline-flex items-center justify-center bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-[11px] font-semibold tracking-[0.06em] px-4 py-2 transition-colors cursor-pointer"
          >
            {isAr ? `السلة (${totalItems})` : `CART (${totalItems})`}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden p-1.5 text-[#121212] cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* =========================================================
          DESKTOP HOVER DROPDOWN MEGA-MENU (SEAMLESSLY ATTACHED)
      ========================================================== */}
      {activeTabConfig && (
        <div className="hidden md:block absolute left-0 right-0 top-full bg-[#F4F4F4] border-t border-b border-[#121212] shadow-xl z-50">
          <div className="max-w-[1440px] mx-auto px-8 py-7 grid grid-cols-12 gap-8 items-start">
            {/* Left: Categories / Items in this Tab */}
            <div className="col-span-6 lg:col-span-5 space-y-4">
              <p className="font-mono-tech text-[10px] font-bold tracking-[0.12em] text-[#FF1A1A]">
                {isAr ? activeTabConfig.headingAr : activeTabConfig.headingEn}
              </p>

              <ul className="divide-y divide-[#E2E2E2] border-y border-[#E2E2E2]">
                {activeTabConfig.items.map((item) => (
                  <li key={item.href + item.en}>
                    <Link
                      href={item.href}
                      onClick={() => setActiveMenu(null)}
                      className="py-2.5 flex items-center justify-between gap-3 group"
                    >
                      <span className="font-condensed-ui font-bold text-lg text-[#121212] group-hover:text-[#FF1A1A] transition-colors">
                        {isAr ? item.ar : item.en}
                      </span>
                      <div className="flex items-center gap-2">
                        {(item.tagEn || item.tagAr) && (
                          <span className="font-mono-tech text-[9px] font-bold px-1.5 py-0.5 bg-[#121212] text-[#F4F4F4] group-hover:bg-[#FF1A1A] transition-colors">
                            {isAr ? item.tagAr : item.tagEn}
                          </span>
                        )}
                        <span className="font-mono-tech text-xs text-[#888888] group-hover:text-[#121212]">
                          {isAr ? "←" : "→"}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={activeTabConfig.href}
                onClick={() => setActiveMenu(null)}
                className="inline-flex items-center gap-2 bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-[11px] font-bold px-4 py-2.5 transition-colors"
              >
                <span>
                  {isAr ? activeTabConfig.ctaAr : activeTabConfig.ctaEn}
                </span>
                <span>{isAr ? "←" : "→"}</span>
              </Link>
            </div>

            {/* Right: Visual Preview Cards for Products or Lookbook */}
            <div className="col-span-6 lg:col-span-7">
              <p className="font-mono-tech text-[10px] text-[#777777] tracking-[0.1em] mb-3">
                {isAr ? "معاينة مختارة" : "FEATURED PREVIEW"}
              </p>

              {activeTabConfig.featuredProductSlugs && (
                <div className="grid grid-cols-2 gap-4">
                  {activeTabConfig.featuredProductSlugs.map((slug) => {
                    const p = PRODUCTS.find((item) => item.slug === slug);
                    if (!p) return null;
                    return (
                      <Link
                        key={p.id}
                        href={`/product/${p.slug}`}
                        onClick={() => setActiveMenu(null)}
                        className="group flex items-center gap-4 border border-[#DCDCDC] bg-white hover:border-[#121212] p-3 transition-colors"
                      >
                        <div className="w-20 h-24 bg-[#E6E6E6] shrink-0 overflow-hidden">
                          <img
                            src={p.image}
                            alt={isAr ? p.nameAr : p.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono-tech text-[9px] text-[#FF1A1A] font-bold">
                            {isAr ? p.dropAr : p.drop}
                          </p>
                          <p className="font-condensed-ui font-extrabold text-base text-[#121212] group-hover:text-[#FF1A1A] truncate mt-0.5">
                            {isAr ? p.nameAr : p.name}
                          </p>
                          <p className="font-mono-tech text-[10px] text-[#777777] truncate">
                            {isAr ? p.colorwayAr : p.colorway}
                          </p>
                          <p className="font-mono-tech text-xs font-bold text-[#121212] mt-1.5">
                            {formatPrice(p.price)}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}

              {activeTabConfig.featuredLookIds && (
                <div className="grid grid-cols-2 gap-4">
                  {activeTabConfig.featuredLookIds.map((lookId) => {
                    const look = LOOKBOOK_ENTRIES.find((l) => l.id === lookId);
                    if (!look) return null;
                    return (
                      <Link
                        key={look.id}
                        href={`/lookbook#${look.id}`}
                        onClick={() => setActiveMenu(null)}
                        className="group relative flex items-end h-32 bg-[#1A1A1A] overflow-hidden border border-[#DCDCDC]"
                      >
                        <img
                          src={look.image}
                          alt={isAr ? look.titleAr : look.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <div className="relative z-10 p-3 text-[#F4F4F4]">
                          <p className="font-mono-tech text-[9px] text-[#FF1A1A] font-bold">
                            {isAr ? look.lookNumberAr : look.lookNumber}
                          </p>
                          <p className="font-condensed-ui font-bold text-lg leading-tight">
                            {isAr ? look.titleAr : look.title}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#DCDCDC] bg-[#ECECEC]">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex items-center gap-3"
          >
            <Search size={15} className="text-[#666666] shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                isAr
                  ? "ابحث في MooMoo — هودي، كارجو، فيست، تيشيرت..."
                  : "SEARCH MOOMOO GARMENTS — HOODIE, CARGO, VEST, TEE..."
              }
              autoFocus
              className="w-full bg-transparent font-mono-tech text-xs text-[#121212] placeholder:text-[#777777] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#121212] text-[#F4F4F4] font-mono-tech text-[11px] px-4 py-1.5 hover:bg-[#FF1A1A] transition-colors cursor-pointer shrink-0"
            >
              {isAr ? "بحث ←" : "FIND →"}
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer with Accordion Sub-Menus */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DCDCDC] bg-[#F4F4F4] px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
          {NAV_TABS.map((tab) => {
            const expanded = expandedMobileTab === tab.key;
            return (
              <div key={tab.key} className="border-b border-[#E2E2E2]">
                <div className="flex items-center justify-between py-2.5">
                  <Link
                    href={tab.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-condensed-ui text-xl font-bold tracking-tight text-[#121212] hover:text-[#FF1A1A]"
                  >
                    {isAr ? tab.ar : tab.en}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedMobileTab(expanded ? null : tab.key)
                    }
                    aria-label={`Toggle ${tab.en} submenu`}
                    className="p-1.5 text-[#121212] cursor-pointer"
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        expanded ? "rotate-180 text-[#FF1A1A]" : ""
                      }`}
                    />
                  </button>
                </div>

                {expanded && (
                  <ul className="pb-3 ps-3 space-y-1.5 border-s-2 border-[#FF1A1A]">
                    {tab.items.map((item) => (
                      <li key={item.href + item.en}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1 font-mono-tech text-[11px] text-[#444444] hover:text-[#FF1A1A]"
                        >
                          {isAr ? item.ar : item.en}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}

          <div className="pt-3 flex items-center justify-between gap-3">
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono-tech text-xs text-[#121212] underline"
            >
              {isAr ? "الحساب" : "ACCOUNT"}
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openCart();
              }}
              className="bg-[#121212] text-[#F4F4F4] font-mono-tech text-xs px-4 py-2"
            >
              {isAr ? `السلة (${totalItems})` : `CART (${totalItems})`}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
