"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCatalogItem } from "@/lib/catalog";

export type CartLine = {
  id: string;
  quantity: number;
};

type CartContextValue = {
  items: CartLine[];
  count: number;
  total: number;
  isReady: boolean;
  addItem: (id: string, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const storageKey = "jgscripts-cart-v1";

function readStoredCart(): CartLine[] {
  try {
    const value = window.localStorage.getItem(storageKey);
    if (!value) return [];
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((line) => {
      if (!line || typeof line !== "object") return [];
      const candidate = line as { id?: unknown; quantity?: unknown };
      if (typeof candidate.id !== "string" || !getCatalogItem(candidate.id)) {
        return [];
      }
      const quantity =
        typeof candidate.quantity === "number" &&
        Number.isFinite(candidate.quantity)
          ? Math.max(1, Math.min(99, Math.floor(candidate.quantity)))
          : 1;
      return [{ id: candidate.id, quantity }];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setItems(readStoredCart());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      return;
    }
  }, [isReady, items]);

  useEffect(() => {
    const syncCart = (event: StorageEvent) => {
      if (event.key === storageKey) setItems(readStoredCart());
    };
    window.addEventListener("storage", syncCart);
    return () => window.removeEventListener("storage", syncCart);
  }, []);

  const addItem = useCallback((id: string, quantity = 1) => {
    if (!getCatalogItem(id)) return;
    setItems((current) => {
      const existing = current.find((line) => line.id === id);
      if (existing) {
        return current.map((line) =>
          line.id === id
            ? { ...line, quantity: Math.min(99, line.quantity + quantity) }
            : line,
        );
      }
      return [
        ...current,
        { id, quantity: Math.max(1, Math.min(99, quantity)) },
      ];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((line) => line.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) =>
            line.id === id
              ? { ...line, quantity: Math.min(99, Math.floor(quantity)) }
              : line,
          ),
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, line) => sum + line.quantity, 0);
    const total = items.reduce((sum, line) => {
      const product = getCatalogItem(line.id);
      return sum + (product?.price ?? 0) * line.quantity;
    }, 0);
    return {
      items,
      count,
      total,
      isReady,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    };
  }, [items, isReady, addItem, removeItem, updateQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
