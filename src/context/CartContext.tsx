"use client";

import React, {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import type { Product, SizeOption } from "@/data/products";

export interface CartItem {
  product: Product;
  size: SizeOption;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, size?: SizeOption, quantity?: number) => void;
  removeItem: (productId: string, size: SizeOption) => void;
  updateQuantity: (productId: string, size: SizeOption, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "moomoo_cart_v1";
const CART_EVENT = "moomoo_cart_updated";
const EMPTY_ITEMS: CartItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_ITEMS;

function readCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_ITEMS;
    return cachedParsed;
  } catch {
    return EMPTY_ITEMS;
  }
}

function writeCartSnapshot(next: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedParsed = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage errors
  }
}

function subscribeCart(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(CART_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CART_EVENT, handler);
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    readCartSnapshot,
    () => EMPTY_ITEMS
  );
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (
    product: Product,
    size: SizeOption = "L",
    quantity: number = 1
  ) => {
    const current = readCartSnapshot();
    const idx = current.findIndex(
      (item) => item.product.id === product.id && item.size === size
    );
    let next: CartItem[];
    if (idx > -1) {
      next = [...current];
      next[idx] = {
        ...next[idx],
        quantity: next[idx].quantity + quantity,
      };
    } else {
      next = [...current, { product, size, quantity }];
    }
    writeCartSnapshot(next);
    setIsOpen(true);
  };

  const removeItem = (productId: string, size: SizeOption) => {
    const current = readCartSnapshot();
    writeCartSnapshot(
      current.filter(
        (item) => !(item.product.id === productId && item.size === size)
      )
    );
  };

  const updateQuantity = (
    productId: string,
    size: SizeOption,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeItem(productId, size);
      return;
    }
    const current = readCartSnapshot();
    writeCartSnapshot(
      current.map((item) =>
        item.product.id === productId && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => writeCartSnapshot([]);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
