import React, { Suspense } from "react";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 font-mono-tech text-xs text-[#666666]">
          LOADING MOOMOO CATALOG...
        </div>
      }
    >
      <ShopCatalogClient />
    </Suspense>
  );
}
