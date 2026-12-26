"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart-provider";
import { formatPrice, getCatalogItem } from "@/lib/catalog";

export default function CartPage() {
  const { items, total, isReady, updateQuantity, removeItem, clearCart } =
    useCart();
  const [message, setMessage] = useState("");

  return (
    <main className="sg-cart-page">
      <div className="sg-cart-page__container">
        <div className="sg-cart-page__heading">
          <div>
            <span className="sg-eyebrow">YOUR ORDER</span>
            <h1>Shopping cart</h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              className="sg-text-button"
              onClick={clearCart}
            >
              Clear cart
            </button>
          )}
        </div>
        {!isReady ? (
          <p className="sg-cart-page__empty" role="status">
            Loading your cart…
          </p>
        ) : items.length === 0 ? (
          <div className="sg-cart-page__empty">
            <div className="sg-cart-page__emptyIcon" aria-hidden="true">
              ◌
            </div>
            <h2>Your cart is empty</h2>
            <p>
              Explore the scripts and find the right upgrade for your server.
            </p>
            <Link className="sg-primary-link" href="/scripts">
              Browse scripts
            </Link>
          </div>
        ) : (
          <div className="sg-cart-page__layout">
            <section className="sg-cart-page__items" aria-label="Cart items">
              {items.map((line) => {
                const product = getCatalogItem(line.id);
                if (!product) return null;
                return (
                  <article className="sg-cart-line" key={line.id}>
                    <Link
                      href={product.href}
                      className="sg-cart-line__image"
                      aria-label={product.name}
                    >
                      <Image
                        src={product.image}
                        alt=""
                        width={112}
                        height={63}
                        unoptimized
                      />
                    </Link>
                    <div className="sg-cart-line__copy">
                      <Link href={product.href}>{product.name}</Link>
                      <p>{product.description}</p>
                      <span>
                        {formatPrice(product.price)}
                        {product.interval ? ` / ${product.interval}` : ""}
                      </span>
                    </div>
                    <div
                      className="sg-cart-line__quantity"
                      aria-label={`Quantity for ${product.name}`}
                    >
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        onClick={() =>
                          updateQuantity(line.id, line.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span aria-live="polite">{line.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() =>
                          updateQuantity(line.id, line.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <strong className="sg-cart-line__total">
                      {formatPrice(product.price * line.quantity)}
                    </strong>
                    <button
                      type="button"
                      className="sg-cart-line__remove"
                      aria-label={`Remove ${product.name}`}
                      onClick={() => removeItem(line.id)}
                    >
                      Remove
                    </button>
                  </article>
                );
              })}
            </section>
            <aside className="sg-cart-page__summary" aria-label="Order summary">
              <h2>Order summary</h2>
              <div>
                <span>Items</span>
                <span>
                  {items.reduce((sum, line) => sum + line.quantity, 0)}
                </span>
              </div>
              <div className="sg-cart-page__total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <p>Taxes and final pricing are confirmed at checkout.</p>
              <button
                type="button"
                className="sg-primary-button"
                onClick={() =>
                  setMessage(
                    "Checkout is ready to connect to the secure store.",
                  )
                }
              >
                Continue to checkout
              </button>
              {message && (
                <p role="status" className="sg-cart-page__message">
                  {message}
                </p>
              )}
              <Link href="/scripts">Continue shopping</Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
