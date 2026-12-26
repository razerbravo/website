"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties, type FormEvent } from "react";
import { useCart, type CartLine } from "@/components/cart-provider";
import { formatPrice, getCatalogItem, type CatalogItem } from "@/lib/catalog";

const lightButtonStyle = {
  "--button-height": "var(--button-height-md)",
  "--button-padding-x": "var(--button-padding-x-md)",
  "--button-fz": "var(--mantine-font-size-md)",
  "--button-bg": "var(--mantine-color-orange-light)",
  "--button-hover": "var(--mantine-color-orange-light-hover)",
  "--button-color": "var(--mantine-color-orange-light-color)",
  "--button-bd": "calc(0.0625rem * var(--mantine-scale)) solid transparent",
} as CSSProperties;

const filledButtonStyle = {
  "--button-height": "var(--button-height-md)",
  "--button-padding-x": "var(--button-padding-x-md)",
  "--button-fz": "var(--mantine-font-size-md)",
  "--button-bg": "var(--mantine-color-orange-filled)",
  "--button-hover": "var(--mantine-color-orange-filled-hover)",
  "--button-color": "var(--mantine-color-white)",
  "--button-bd": "calc(0.0625rem * var(--mantine-scale)) solid transparent",
} as CSSProperties;

function CloseIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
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

function GiftIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 12v9H4v-9" />
      <path d="M2 7h20v5H2z" />
      <path d="M12 7v14" />
      <path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );
}

function TagIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.6 13.6 11 3H4v7l9.6 10.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8z" />
      <path d="M7.5 7.5h.01" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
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

function priceLabel(product: CatalogItem) {
  return product.price === 0 ? "Free" : formatPrice(product.price);
}

function CartItemCard({ line }: { line: CartLine }) {
  const { updateItem, removeItem } = useCart();
  const product = getCatalogItem(line.id);
  const [giftOpen, setGiftOpen] = useState(false);
  const [recipient, setRecipient] = useState(
    line.giftcardTo ?? line.giftUsername ?? "",
  );
  const [giftError, setGiftError] = useState("");
  const name = product?.name ?? `Package ${line.id}`;
  const isGiftCard = product?.id.startsWith("gift-card") ?? false;
  const canGift =
    !!product &&
    product.id !== "subscription" &&
    (isGiftCard || (product.price > 0 && !line.giftcardTo));

  const saveGift = (event: FormEvent) => {
    event.preventDefault();
    event.stopPropagation();
    const value = recipient.trim();
    if (isGiftCard && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setGiftError("Enter a valid recipient email address.");
      return;
    }
    if (!value) {
      setGiftError(
        isGiftCard
          ? "Enter a recipient email address."
          : "Enter a recipient username.",
      );
      return;
    }
    updateItem(
      line.id,
      isGiftCard
        ? { giftcardTo: value, giftUsername: undefined }
        : { giftUsername: value, giftcardTo: undefined },
    );
    setGiftOpen(false);
    setGiftError("");
  };

  const recipientField = (
    <>
      <input
        id={`gift-recipient-${line.id}`}
        className="qAWlQq_input mantine-Input-input w-full"
        type={isGiftCard ? "email" : "text"}
        value={recipient}
        onChange={(event) => {
          setRecipient(event.target.value);
          setGiftError("");
        }}
        placeholder={isGiftCard ? "you@example.com" : "Cfx.re username"}
        aria-label={isGiftCard ? "Recipient email" : "Cfx.re username"}
        maxLength={isGiftCard ? 254 : 100}
        required
      />
      {giftError && (
        <p role="alert" className="qAWlQq_error mantine-InputWrapper-error">
          {giftError}
        </p>
      )}
    </>
  );

  return (
    <div
      className="wRexPG_card m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
      data-with-border="true"
      style={{ padding: 16 }}
    >
      <div
        className={`wRexPG_layout${product?.image ? " wRexPG_withImage" : ""}`}
      >
        {product?.image && (
          <Link
            href={product.href}
            className="wRexPG_thumbnail"
            aria-label={name}
          >
            <Image
              src={product.image}
              alt={name}
              width={160}
              height={90}
              sizes="(min-width: 640px) 144px, 68px"
              className="wRexPG_image"
              unoptimized
            />
          </Link>
        )}
        <div className="wRexPG_details">
          <Link href={product?.href ?? "/scripts"} className="wRexPG_title">
            {name}
          </Link>
          <div className="wRexPG_meta">
            {isGiftCard || line.giftcardTo ? (
              <div className="flex items-center gap-1 font-medium text-[#888]">
                <GiftIcon />
                {line.giftcardTo ? (
                  <span className="break-all">{line.giftcardTo}</span>
                ) : (
                  <button
                    type="button"
                    className="text-orange-400"
                    onClick={() => setGiftOpen(true)}
                  >
                    Enter recipient email
                  </button>
                )}
              </div>
            ) : line.giftUsername ? (
              <div className="flex items-center gap-1 font-medium text-orange-400 min-w-0">
                <GiftIcon />
                <span className="break-all">Gift for {line.giftUsername}</span>
              </div>
            ) : null}
          </div>
        </div>
        <div className="wRexPG_rail">
          <div className="wRexPG_price">
            {product ? priceLabel(product) : "Price confirmed at checkout"}
            {product?.interval && <small>/month</small>}
          </div>
        </div>
        <div className="wRexPG_actions">
          {canGift && (
            <button
              type="button"
              className="wRexPG_giftButton"
              aria-label={
                line.giftUsername
                  ? `Edit gift for ${name}`
                  : `Send ${name} as a gift`
              }
              onClick={() => setGiftOpen(true)}
            >
              <GiftIcon size={13} />{" "}
              {line.giftUsername ? "Edit gift" : "Send as gift"}
            </button>
          )}
          <button
            type="button"
            className="wRexPG_removeButton mantine-ActionIcon-root"
            aria-label={`Remove ${name}`}
            title={`Remove ${name}`}
            onClick={() => removeItem(line.id)}
          >
            <CloseIcon />
          </button>
        </div>
      </div>
      {giftOpen && (
        <div
          className="sg-dialog-backdrop fYZovG_root qLNjnq_backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setGiftOpen(false);
          }}
        >
          <div
            className={`fYZovG_content qLNjnq_modal${isGiftCard ? " qLNjnq_giftCardModal" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`gift-title-${line.id}`}
          >
            <div className="fYZovG_header bg-transparent !pb-5">
              <h2
                id={`gift-title-${line.id}`}
                className={`fYZovG_title ${isGiftCard ? "text-xl font-bold" : "!text-lg !font-semibold"}`}
              >
                {isGiftCard ? "Recipient Email" : "Send as a Gift"}
              </h2>
              <button
                type="button"
                className="fYZovG_close"
                aria-label="Close gift modal"
                onClick={() => setGiftOpen(false)}
              >
                <CloseIcon size={20} />
              </button>
            </div>
            <div className="fYZovG_body">
              {!isGiftCard && product?.image && (
                <div className="qLNjnq_preview qLNjnq_withArtwork">
                  <div className="qLNjnq_artwork">
                    <Image
                      src={product.image}
                      alt={name}
                      width={288}
                      height={162}
                      sizes="(max-width: 480px) 96px, 144px"
                      className="qLNjnq_productImage"
                      unoptimized
                    />
                    <Image
                      src="/assets/media/gift-overlay.webp"
                      alt=""
                      width={3300}
                      height={1532}
                      sizes="(max-width: 480px) 96px, 144px"
                      className="qLNjnq_ribbon"
                      unoptimized
                    />
                  </div>
                  <div className="qLNjnq_productDetails">
                    <p className="qLNjnq_productName">{name}</p>
                    <p className="qLNjnq_description">
                      Delivered directly to their Keymaster account after
                      purchase.
                    </p>
                  </div>
                </div>
              )}
              {isGiftCard && (
                <label
                  htmlFor={`gift-recipient-${line.id}`}
                  className="block text-[#dedede] mb-4 text-[16px] leading-6"
                >
                  Where should we send the gift card code?
                </label>
              )}
              <form
                data-local-form
                onSubmit={saveGift}
                className={isGiftCard ? "flex flex-col gap-3" : "qLNjnq_form"}
              >
                {!isGiftCard ? (
                  <div className="qAWlQq_inputWrapper mantine-InputWrapper-root">
                    <label
                      htmlFor={`gift-recipient-${line.id}`}
                      className="qAWlQq_label mantine-InputWrapper-label"
                    >
                      Cfx.re username <span className="text-red-400">*</span>
                    </label>
                    {recipientField}
                  </div>
                ) : (
                  recipientField
                )}
                <button
                  type="submit"
                  className={`mantine-focus-auto qAWlQq_button w-full ${isGiftCard ? "!font-bold" : "qLNjnq_submit"} m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root`}
                  data-variant="filled"
                  data-size="md"
                >
                  <span className="m_80f1301b mantine-Button-inner">
                    <span className="m_811560b9 mantine-Button-label">
                      <span className="flex items-center justify-center gap-2">
                        <GiftIcon size={18} />
                        <span>{isGiftCard ? "Add to Cart" : "Save gift"}</span>
                      </span>
                    </span>
                  </span>
                </button>
              </form>
              {!isGiftCard && (
                <p className="qLNjnq_note">
                  You can buy one copy of each script per transaction. To gift
                  the same script to multiple people, place separate orders.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CartPage() {
  const { items, codes, total, isReady, addCode, removeCode } = useCart();
  const [codeOpen, setCodeOpen] = useState(false);
  const [codeValue, setCodeValue] = useState("");
  const [codeError, setCodeError] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const applyCode = (event: FormEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (!codeValue.trim()) {
      setCodeError("Enter a code to apply.");
      return;
    }
    addCode(codeValue);
    setCodeValue("");
    setCodeError("");
    setCodeOpen(false);
  };

  return (
    <div
      className="n-3ZgW_page m_7485cace mantine-Container-root"
      data-strategy="block"
      style={
        { maxWidth: "calc(93.75rem * var(--mantine-scale))" } as CSSProperties
      }
    >
      <section className="n-3ZgW_cart" aria-label="Your cart">
        <div>
          <div className="flex flex-col items-center gap-3 text-center mb-8">
            <h1 className="text-[40px] font-bold !text-white mt-0 leading-none">
              Cart
            </h1>
            <p className="text-[#666] font-medium text-sm">
              {items.length} package{items.length === 1 ? "" : "s"}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {!isReady ? (
              <p className="text-[#888]">Loading your cart…</p>
            ) : items.length ? (
              items.map((line) => <CartItemCard key={line.id} line={line} />)
            ) : (
              <div>
                <p className="text-[#888]">
                  Your basket is empty. Your players are missing out on the
                  ultimate FiveM experience.
                </p>
                <Link
                  href="/scripts"
                  className="mantine-focus-auto qAWlQq_button !font-bold mt-5 m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                  data-variant="light"
                  data-size="md"
                  style={lightButtonStyle}
                >
                  <span className="m_80f1301b mantine-Button-inner">
                    <span className="m_811560b9 mantine-Button-label">
                      <span className="flex items-center gap-2">
                        <span>Browse Scripts</span>
                        <ArrowIcon />
                      </span>
                    </span>
                  </span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="n-3ZgW_summary" aria-label="Cart summary">
        <div className="lg:sticky top-8">
          <div
            className="m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
            data-with-border="true"
            style={
              { "--paper-shadow": "var(--mantine-shadow-lg)" } as CSSProperties
            }
          >
            <h3 className="text-lg font-extrabold mb-5 mt-0 text-white">
              Cart Summary
            </h3>
            <div className="mb-4 text-[16px]">
              {items.length ? (
                <>
                  <div className="flex justify-between gap-3 mb-1">
                    <div>Sub total</div>
                    <div>{formatPrice(total)}</div>
                  </div>
                  <div className="flex justify-between gap-3 mb-1 font-bold text-white text-lg">
                    <div>Estimated Total</div>
                    <div>{formatPrice(total)}</div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-[#888]">
                  Prices will be confirmed at checkout.
                </p>
              )}
              {codes.length > 0 && (
                <div
                  aria-label="Cart codes"
                  className="mt-3 flex flex-wrap gap-2 text-xs"
                >
                  {codes.map((code) => (
                    <div
                      key={code.type}
                      aria-label="Gift card"
                      className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-orange-400/25 bg-orange-400/10 py-0.5 pl-2.5 pr-0.5 text-orange-200"
                    >
                      <GiftIcon size={14} />
                      <span className="min-w-0 leading-4 [overflow-wrap:anywhere]">
                        •••• {code.code.slice(-4)}
                      </span>
                      <button
                        type="button"
                        className="rCs21W_removeCode"
                        aria-label="Remove gift card"
                        onClick={() => removeCode()}
                      >
                        <CloseIcon />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <button
                type="button"
                className="mt-3 inline-flex items-center gap-2 text-sm text-white text-left"
                onClick={() => setCodeOpen(true)}
              >
                <TagIcon />
                <span className="underline decoration-[var(--mantine-color-myColor-4)] underline-offset-2">
                  Have a gift card?
                </span>
              </button>
            </div>
            <button
              type="button"
              className="mantine-focus-auto qAWlQq_button rCs21W_checkoutButton !px-4 m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
              data-variant="filled"
              data-size="md"
              data-intentional-disabled="true"
              disabled={!isReady || items.length === 0}
              onClick={() => setCheckoutOpen(true)}
              style={filledButtonStyle}
            >
              <span className="m_80f1301b mantine-Button-inner">
                <span className="m_811560b9 mantine-Button-label">
                  <span className="flex items-center justify-center">
                    <Image
                      src="/assets/media/fivem-logo.png"
                      alt=""
                      width={18}
                      height={20}
                      className="rCs21W_loginIcon mr-2 shrink-0"
                      unoptimized
                    />
                    <span>Login to checkout</span>
                  </span>
                </span>
              </span>
            </button>
            <p className="mt-3 text-xs leading-5 text-[#888] text-center">
              You'll be redirected to Cfx.re to log in with your FiveM account.
            </p>
            <Image
              src="/assets/media/payment-methods.webp"
              alt="Apple Pay, Google Pay, Mastercard, Visa and American Express"
              width={300}
              height={30}
              sizes="(max-width: 359px) 234px, 300px"
              className="rCs21W_paymentMethods"
              unoptimized
            />
            <div className="flex justify-center gap-2 items-center font-medium text-sm text-[#666]">
              <span>Powered by</span>
              <Image
                src="/assets/media/tebex-logo.png"
                alt="Tebex"
                width={60}
                height={32}
                className="mt-[-4px] opacity-40"
                unoptimized
              />
            </div>
            <p className="mt-3 font-medium text-xs text-[#666] text-center">
              Our checkout process is owned &amp; operated by Tebex Limited, who
              handle product fulfilment, billing support and refunds.
            </p>
          </div>
        </div>
      </section>
      {codeOpen && (
        <div className="sg-dialog-backdrop" role="presentation">
          <div
            className="sg-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-code-title"
          >
            <button
              type="button"
              className="sg-dialog__close"
              aria-label="Close code dialog"
              onClick={() => setCodeOpen(false)}
            >
              <CloseIcon size={20} />
            </button>
            <h2 id="cart-code-title">Apply a gift card</h2>
            <p>Add a gift card to your cart.</p>
            <form data-local-form onSubmit={applyCode}>
              <input
                className="qAWlQq_input mantine-Input-input w-full"
                value={codeValue}
                onChange={(event) => setCodeValue(event.target.value)}
                placeholder="XXXX XXXX XXXX XXXX"
                aria-label="Gift card code"
                required
              />
              {codeError && (
                <p role="alert" className="text-red-400 text-sm mt-2">
                  {codeError}
                </p>
              )}
              <div className="flex justify-end gap-2 mt-5">
                <button
                  type="button"
                  className="sg-text-button"
                  onClick={() => setCodeOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="sg-primary-button">
                  Apply code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {checkoutOpen && (
        <div className="sg-dialog-backdrop" role="presentation">
          <div
            className="sg-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-login-title"
          >
            <button
              type="button"
              className="sg-dialog__close"
              aria-label="Close checkout dialog"
              onClick={() => setCheckoutOpen(false)}
            >
              <CloseIcon size={20} />
            </button>
            <h2 id="checkout-login-title">Login to checkout</h2>
            <p>
              You'll be redirected to Cfx.re to log in with your FiveM account.
            </p>
            <a
              className="sg-primary-link"
              href="https://portal.cfx.re"
              target="_blank"
              rel="noopener noreferrer"
            >
              Continue to Cfx.re
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
