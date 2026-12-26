"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useCart } from "@/components/cart-provider";
import { formatPrice, getCatalogItem } from "@/lib/catalog";

type CartPreviewContextValue = {
  openCart: (trigger: HTMLElement) => void;
  closeCart: () => void;
};

const CartPreviewContext = createContext<CartPreviewContextValue | undefined>(
  undefined,
);

function CartIcon({ size = 26 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
      <path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
      <path d="M17 17h-11v-14h-2" />
      <path d="M6 5l14 1l-1 7h-13" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function CartPreviewContent({
  mobile,
  onClose,
}: {
  mobile: boolean;
  onClose: () => void;
}) {
  const { items, total, isReady } = useCart();

  return (
    <>
      <div className="lejRnq_scrollContent">
        <div className="lejRnq_heading">
          <h2>
            Your cart{" "}
            <span className="lejRnq_headingCount">{items.length}</span>
          </h2>
          {mobile && (
            <button
              type="button"
              className="lejRnq_closeSheet"
              aria-label="Close cart"
              onClick={onClose}
            >
              <CloseIcon />
            </button>
          )}
        </div>
        {!isReady ? (
          <p className="lejRnq_empty">Loading your cart…</p>
        ) : items.length ? (
          <ul className="lejRnq_items">
            {items.map((line) => {
              const product = getCatalogItem(line.id);
              return (
                <li className="lejRnq_item" key={line.id}>
                  <div className="lejRnq_thumbnail">
                    {product?.image ? (
                      <Image
                        src={product.image}
                        alt=""
                        fill
                        sizes="64px"
                        unoptimized
                      />
                    ) : (
                      <CartIcon size={23} />
                    )}
                  </div>
                  <div className="lejRnq_itemCopy">
                    <span className="lejRnq_productName">
                      {product?.name ?? `Item #${line.id}`}
                    </span>
                    {(line.giftUsername || line.giftcardTo) && (
                      <span className="lejRnq_gift">Gift</span>
                    )}
                    {!product && (
                      <span className="lejRnq_gift">
                        Review availability in your cart
                      </span>
                    )}
                  </div>
                  <div className="lejRnq_price">
                    {product
                      ? `${formatPrice(product.price)}${product.interval ? " /month" : ""}`
                      : "—"}
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="lejRnq_empty">
            <CartIcon size={32} />
            <p>Your cart is empty.</p>
          </div>
        )}
        <div className="lejRnq_scrollEnd" aria-hidden="true" />
      </div>
      {isReady && items.length > 0 && (
        <div className="lejRnq_footer">
          <div className="lejRnq_total">
            <span>Total</span>
            <div>{formatPrice(total)}</div>
          </div>
          <span className="lejRnq_confirmPrice">Confirmed at checkout</span>
          <Link href="/cart" className="lejRnq_viewCart" onClick={onClose}>
            View cart <ArrowIcon />
          </Link>
        </div>
      )}
    </>
  );
}

export function CartPreviewProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const [mobile, setMobile] = useState(false);
  const [position, setPosition] = useState<CSSProperties>({});
  const triggerRef = useRef<HTMLElement | null>(null);
  const sourceRef = useRef<HTMLElement | null>(null);
  const openRef = useRef(false);

  const closeCart = useCallback(() => {
    openRef.current = false;
    setOpen(false);
  }, []);

  const openCart = useCallback(
    (element: HTMLElement) => {
      const placement = element.dataset.cartPlacement;
      const anchor =
        placement === "header" || placement === "sticky"
          ? element
          : (document.querySelector<HTMLElement>(
              '[data-cart-placement="header"][data-cart-trigger="true"]',
            ) ?? element);
      if (
        (sourceRef.current === element || triggerRef.current === anchor) &&
        openRef.current
      ) {
        closeCart();
        return;
      }
      sourceRef.current = element;
      triggerRef.current = anchor;
      openRef.current = true;
      setTrigger(anchor);
      setOpen(true);
    },
    [closeCart],
  );

  const value = useMemo(() => ({ openCart, closeCart }), [openCart, closeCart]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => closeCart(), [pathname, closeCart]);

  useEffect(() => {
    if (!trigger) return;
    trigger.setAttribute("aria-expanded", String(open));
    if (open) trigger.setAttribute("aria-controls", "jg-cart-preview");
    else trigger.removeAttribute("aria-controls");
    return () => {
      trigger.setAttribute("aria-expanded", "false");
      trigger.removeAttribute("aria-controls");
    };
  }, [open, trigger]);

  useEffect(() => {
    if (!open || mobile || !trigger) return;
    const updatePosition = () => {
      const bounds = trigger.getBoundingClientRect();
      const width = 370;
      const left = Math.max(
        12,
        Math.min(window.innerWidth - width - 12, bounds.right - width),
      );
      const top = Math.min(
        window.innerHeight - 120,
        Math.max(12, bounds.bottom + 12),
      );
      setPosition({ top, left, width });
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, [open, mobile, trigger]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    const onScroll = () => closeCart();
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open, closeCart]);

  return (
    <CartPreviewContext.Provider value={value}>
      {children}
      {open &&
        (mobile ? (
          <div
            className="sg-cart-sheet-overlay"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeCart();
            }}
          >
            <div
              id="jg-cart-preview"
              className="lejRnq_sheet sg-cart-sheet"
              role="dialog"
              aria-modal="true"
              aria-label="Shopping cart"
              data-cart-sheet
            >
              <div className="lejRnq_sheetHandle" aria-hidden="true" />
              <CartPreviewContent mobile onClose={closeCart} />
            </div>
          </div>
        ) : (
          <>
            <div
              className="sg-cart-dropdown-dismiss"
              role="presentation"
              onMouseDown={closeCart}
            />
            <div
              id="jg-cart-preview"
              className="eaFMwW_panel lejRnq_dropdown sg-cart-dropdown"
              style={position}
              role="dialog"
              aria-label="Shopping cart"
              data-cart-dropdown
            >
              <CartPreviewContent mobile={false} onClose={closeCart} />
            </div>
          </>
        ))}
    </CartPreviewContext.Provider>
  );
}

export function useCartPreview() {
  const context = useContext(CartPreviewContext);
  if (!context) {
    throw new Error("useCartPreview must be used inside CartPreviewProvider");
  }
  return context;
}
