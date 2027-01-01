"use client";

import React from "react";
import type { Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useLanguage } from "@/context/LanguageContext";

export function RelatedProducts({ products }: { products: Product[] }) {
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-12 border-t border-[#DCDCDC]">
      <p className="font-mono-tech text-[11px] font-bold text-[#FF1A1A] tracking-[0.1em]">
        {isAr ? "نسّق مع" : "PAIR WITH"}
      </p>
      <h2 className="font-display-block text-3xl sm:text-4xl text-[#121212] mt-1 mb-7">
        {isAr ? "أكمل الإطلالة" : "COMPLETE THE UNIFORM"}
      </h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
