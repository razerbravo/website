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
  giftUsername?: string;
  giftcardTo?: string;
};

export type CartCode = {
  type: "giftcards" | "creator-codes" | "coupons";
  code: string;
};

type CartDetails = Partial<Pick<CartLine, "giftUsername" | "giftcardTo">>;

type CartContextValue = {
  items: CartLine[];
  codes: CartCode[];
  count: number;
  total: number;
  isReady: boolean;
  addItem: (id: string, details?: CartDetails) => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, details: CartDetails) => void;
  addCode: (type: CartCode["type"], code: string) => void;
  removeCode: (type: CartCode["type"]) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const storageKey = "jgscripts-cart-v1";

function readStoredCart(): { items: CartLine[]; codes: CartCode[] } {
  try {
    const value = window.localStorage.getItem(storageKey);
    if (!value) return { items: [], codes: [] };
    const parsed: unknown = JSON.parse(value);
    const source =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as { items?: unknown; codes?: unknown })
        : { items: parsed, codes: [] };
    const items = Array.isArray(source.items)
      ? source.items.flatMap((line): CartLine[] => {
          if (!line || typeof line !== "object") return [];
          const candidate = line as Record<string, unknown>;
          if (
            typeof candidate.id !== "string" ||
            !getCatalogItem(candidate.id)
          ) {
            return [];
          }
          const result: CartLine = { id: candidate.id };
          if (typeof candidate.giftUsername === "string") {
            result.giftUsername = candidate.giftUsername;
          }
          if (typeof candidate.giftcardTo === "string") {
            result.giftcardTo = candidate.giftcardTo;
          }
          return [result];
        })
      : [];
    const codes = Array.isArray(source.codes)
      ? source.codes.flatMap((code): CartCode[] => {
          if (!code || typeof code !== "object") return [];
          const candidate = code as Record<string, unknown>;
          if (
            typeof candidate.type !== "string" ||
            !["giftcards", "creator-codes", "coupons"].includes(
              candidate.type,
            ) ||
            typeof candidate.code !== "string"
          ) {
            return [];
          }
          return [
            {
              type: candidate.type as CartCode["type"],
              code: candidate.code,
            },
          ];
        })
      : [];
    return { items, codes };
  } catch {
    return { items: [], codes: [] };
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [codes, setCodes] = useState<CartCode[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = readStoredCart();
    setItems(stored.items);
    setCodes(stored.codes);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ items, codes }));
    } catch {
      return;
    }
  }, [isReady, items, codes]);

  useEffect(() => {
    const syncCart = (event: StorageEvent) => {
      if (event.key !== storageKey) return;
      const stored = readStoredCart();
      setItems(stored.items);
      setCodes(stored.codes);
    };
    window.addEventListener("storage", syncCart);
    return () => window.removeEventListener("storage", syncCart);
  }, []);

  const addItem = useCallback((id: string, details: CartDetails = {}) => {
    if (!getCatalogItem(id)) return;
    setItems((current) => {
      if (id === "subscription") return [{ id }];
      const existing = current.find((line) => line.id === id);
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, ...details } : line,
        );
      }
      return [...current, { id, ...details }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((line) => line.id !== id));
  }, []);

  const updateItem = useCallback((id: string, details: CartDetails) => {
    setItems((current) =>
      current.map((line) => (line.id === id ? { ...line, ...details } : line)),
    );
  }, []);

  const addCode = useCallback((type: CartCode["type"], code: string) => {
    const normalized = code.trim();
    if (!normalized) return;
    setCodes((current) => {
      const withoutType = current.filter((line) => line.type !== type);
      return [...withoutType, { type, code: normalized }];
    });
  }, []);

  const removeCode = useCallback((type: CartCode["type"]) => {
    setCodes((current) => current.filter((line) => line.type !== type));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCodes([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const total = items.reduce((sum, line) => {
      const product = getCatalogItem(line.id);
      return sum + (product?.price ?? 0);
    }, 0);
    return {
      items,
      codes,
      count: items.length,
      total,
      isReady,
      addItem,
      removeItem,
      updateItem,
      addCode,
      removeCode,
      clearCart,
    };
  }, [
    items,
    codes,
    isReady,
    addItem,
    removeItem,
    updateItem,
    addCode,
    removeCode,
    clearCart,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
