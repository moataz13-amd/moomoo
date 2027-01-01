"use client";

import React from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ArrowRight, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { FREE_SHIPPING_THRESHOLD_EGP } from "@/data/products";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    totalItems,
  } = useCart();
  const { lang, formatPrice } = useLanguage();
  const isAr = lang === "ar";

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside
        aria-label={isAr ? "سلة التسوق" : "Shopping Bag"}
        className="relative z-10 w-full max-w-md bg-[#F4F4F4] h-full flex flex-col border-s border-[#121212] shadow-2xl"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#DCDCDC] flex items-center justify-between bg-[#121212] text-[#F4F4F4]">
          <div>
            <p className="font-mono-tech text-[10px] text-[#FF1A1A] tracking-[0.12em]">
              {isAr ? "السلة // إصدار 001" : "BAG // DROP 001"}
            </p>
            <h2 className="font-display-block text-2xl tracking-tight mt-0.5">
              {isAr ? `سلتك (${totalItems})` : `YOUR BAG (${totalItems})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label={isAr ? "إغلاق السلة" : "Close bag"}
            className="p-2 text-[#F4F4F4] hover:text-[#FF1A1A] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="font-mono-tech text-xs text-[#666666] tracking-[0.1em]">
                {isAr ? "00 // السلة فارغة" : "00 // EMPTY BAG"}
              </p>
              <p className="font-display-block text-3xl text-[#121212] mt-2">
                {isAr ? "لا توجد قطع مختارة" : "NO PIECES SELECTED"}
              </p>
              <p className="text-xs text-[#666666] mt-2 max-w-xs">
                {isAr
                  ? "استكشف تشكيلة MooMoo الرجالية وأضف القطع إلى سلتك."
                  : "Explore MooMoo Drop 001 menswear essentials and add garments to your bag."}
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-6 inline-flex items-center gap-2 bg-[#121212] text-[#F4F4F4] font-mono-tech text-xs px-5 py-3 hover:bg-[#FF1A1A] transition-colors"
              >
                <span>{isAr ? "تسوق الإصدار" : "SHOP THE DROP"}</span>
                {isAr ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex gap-4 pb-4 border-b border-[#DCDCDC]"
              >
                <Link
                  href={`/product/${item.product.slug}`}
                  onClick={closeCart}
                  className="w-20 h-24 bg-[#E5E5E5] shrink-0 overflow-hidden border border-[#DCDCDC]"
                >
                  <img
                    src={item.product.image}
                    alt={isAr ? item.product.nameAr : item.product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${item.product.slug}`}
                        onClick={closeCart}
                        className="font-condensed-ui font-bold text-base text-[#121212] hover:text-[#FF1A1A] leading-tight"
                      >
                        {isAr ? item.product.nameAr : item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.id, item.size)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#888888] hover:text-[#FF1A1A] transition-colors cursor-pointer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p className="font-mono-tech text-[10px] text-[#666666] mt-0.5">
                      {isAr ? item.product.colorwayAr : item.product.colorway} —{" "}
                      {isAr ? "مقاس" : "SIZE"}{" "}
                      <span className="text-[#121212] font-bold">
                        {item.size}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#CCCCCC] bg-white">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.size,
                            item.quantity - 1
                          )
                        }
                        className="w-7 h-7 flex items-center justify-center text-[#121212] hover:bg-[#121212] hover:text-white transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="w-7 text-center font-mono-tech text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.size,
                            item.quantity + 1
                          )
                        }
                        className="w-7 h-7 flex items-center justify-center text-[#121212] hover:bg-[#121212] hover:text-white transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus size={11} />
                      </button>
                    </div>
                    <span className="font-mono-tech text-xs font-bold text-[#121212]">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#DCDCDC] bg-[#ECECEC] space-y-3">
            <div className="flex items-center justify-between font-mono-tech text-xs">
              <span className="text-[#666666]">
                {isAr ? "الإجمالي الفرعي" : "SUBTOTAL"}
              </span>
              <span className="text-base font-bold text-[#121212]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <p className="font-mono-tech text-[10px] text-[#777777]">
              {isAr
                ? `شحن سريع مجاني للطلبات فوق ${formatPrice(FREE_SHIPPING_THRESHOLD_EGP)}`
                : `COMPLIMENTARY EXPRESS SHIPPING OVER ${formatPrice(FREE_SHIPPING_THRESHOLD_EGP)}`}
            </p>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full bg-[#121212] hover:bg-[#FF1A1A] text-[#F4F4F4] font-mono-tech text-xs font-semibold tracking-[0.06em] py-3.5 px-4 flex items-center justify-between transition-colors"
              >
                <span>{isAr ? "إتمام الطلب الآن" : "CHECKOUT NOW"}</span>
                <span>
                  {formatPrice(subtotal)} {isAr ? "←" : "→"}
                </span>
              </Link>
              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full border border-[#121212] text-[#121212] hover:bg-[#121212] hover:text-[#F4F4F4] font-mono-tech text-[11px] tracking-[0.06em] py-2.5 text-center transition-colors"
              >
                {isAr ? "عرض السلة بالكامل" : "VIEW FULL BAG"}
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
