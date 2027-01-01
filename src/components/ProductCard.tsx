"use client";

import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

interface ProductCardProps {
  product: Product;
  tall?: boolean;
}

export function ProductCard({ product, tall = false }: ProductCardProps) {
  const { addItem } = useCart();
  const { lang, formatPrice } = useLanguage();
  const isAr = lang === "ar";

  return (
    <article className="group flex flex-col justify-between bg-[#F4F4F4] border border-[#DFDFDF] hover:border-[#121212] transition-colors">
      <Link
        href={`/product/${product.slug}`}
        className={`relative block w-full bg-[#E6E6E6] overflow-hidden ${
          tall ? "aspect-[3/4] sm:aspect-[4/5]" : "aspect-[4/4.3]"
        }`}
      >
        {product.isNew && (
          <span className="absolute top-2.5 start-2.5 z-10 font-mono-tech text-[9px] font-bold tracking-[0.1em] text-[#FF1A1A] bg-[#F4F4F4]/90 px-1.5 py-0.5 border border-[#E0E0E0]">
            {isAr ? "جديد" : "NEW"}
          </span>
        )}
        {product.isArchive && (
          <span className="absolute top-2.5 start-2.5 z-10 font-mono-tech text-[9px] font-bold tracking-[0.1em] text-[#F4F4F4] bg-[#121212] px-1.5 py-0.5">
            {isAr ? "أرشيف" : "ARCHIVE"}
          </span>
        )}

        <img
          src={product.image}
          alt={isAr ? product.nameAr : product.name}
          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        />
      </Link>

      {/* Bottom Metadata Bar */}
      <div className="p-2.5 sm:p-3.5 flex items-end justify-between gap-2 bg-[#F4F4F4]">
        <Link href={`/product/${product.slug}`} className="min-w-0 flex-1">
          <h3 className="font-condensed-ui font-extrabold text-[13px] sm:text-base text-[#121212] tracking-tight leading-tight truncate group-hover:text-[#FF1A1A] transition-colors">
            {isAr ? product.nameAr : product.name}
          </h3>
          <p className="font-mono-tech text-[9px] sm:text-[10px] text-[#777777] tracking-[0.04em] sm:tracking-[0.06em] mt-0.5 truncate">
            {isAr ? product.colorwayAr : product.colorway}
          </p>
          <p className="font-mono-tech text-[11px] sm:text-xs font-bold text-[#121212] mt-1 sm:mt-1.5">
            {formatPrice(product.price)}
          </p>
        </Link>

        <button
          type="button"
          onClick={() => addItem(product, "L", 1)}
          aria-label={
            isAr
              ? `إضافة سريعة ${product.nameAr}`
              : `Quick add ${product.name} to bag`
          }
          title={
            isAr
              ? `إضافة سريعة ${product.nameAr} (مقاس L)`
              : `Quick add ${product.name} (Size L)`
          }
          className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 flex items-center justify-center border border-[#CCCCCC] bg-white text-[#FF1A1A] hover:bg-[#121212] hover:border-[#121212] hover:text-white transition-colors cursor-pointer"
        >
          <Plus size={13} strokeWidth={2.25} />
        </button>
      </div>
    </article>
  );
}
