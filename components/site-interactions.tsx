"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useCartPreview } from "@/components/cart-preview";
import { useCart } from "@/components/cart-provider";
import {
  catalog,
  formatPrice,
  productForName,
  productForPath,
  type CatalogItem,
} from "@/lib/catalog";

type DialogState = {
  title: string;
  body?: string;
  image?: string;
  imageAlt?: string;
  href?: string;
  items?: CatalogItem[];
};

type NoticeState = {
  message: string;
  showCart?: boolean;
};

const priceExplanation =
  "Prices are shown in US dollars. The original GBP estimate is provided for reference; the final charge is confirmed at checkout.";

function productNear(element: HTMLElement, pathname: string) {
  const container = element.closest<HTMLElement>("article, li");
  if (container) {
    const labelledBy = container.getAttribute("aria-labelledby");
    const heading = labelledBy
      ? document.getElementById(labelledBy)
      : container.querySelector("h1, h2, h3, h4");
    const namedProduct = productForName(heading?.textContent ?? "");
    if (namedProduct) return namedProduct;
    const text = container.textContent ?? "";
    const textProduct = catalog.find((item) => text.includes(item.name));
    if (textProduct) return textProduct;
  }
  return productForPath(pathname);
}

const audienceStorageKey = "jgscripts-audience-measurement";

function persistAudiencePreference(enabled: boolean) {
  try {
    if (enabled) window.localStorage.setItem(audienceStorageKey, "enabled");
    else window.localStorage.removeItem(audienceStorageKey);
  } catch {
    return false;
  }
  return true;
}

function updateAudienceControl(button: HTMLButtonElement, enabled: boolean) {
  button.textContent = enabled
    ? "Audience measurement enabled"
    : "Enable audience measurement";
  button.setAttribute("aria-pressed", String(enabled));
  const status =
    button.parentElement?.querySelector<HTMLElement>('[role="status"]');
  if (status) {
    status.textContent = enabled
      ? "Audience measurement is enabled for this browser."
      : "Optional audience measurement is disabled in this browser.";
  }
}

function setSliderValue(slider: HTMLElement, value: number) {
  const min = Number(slider.getAttribute("aria-valuemin") ?? 0);
  const max = Number(slider.getAttribute("aria-valuemax") ?? 100);
  const next = Math.max(min, Math.min(max, Math.round(value)));
  const percent = max === min ? 0 : ((next - min) / (max - min)) * 100;
  slider.setAttribute("aria-valuenow", String(next));
  const root = slider.closest<HTMLElement>(".mantine-Slider-root");
  root
    ?.querySelector<HTMLElement>(".mantine-Slider-thumb")
    ?.style.setProperty("--slider-thumb-offset", `${percent}%`);
  root
    ?.querySelector<HTMLElement>(".mantine-Slider-bar")
    ?.style.setProperty(
      "--slider-bar-width",
      `calc(${percent}% + 2 * var(--slider-size))`,
    );
  const input = root?.querySelector<HTMLInputElement>('input[type="hidden"]');
  if (input) input.value = String(next);
}

export default function SiteInteractions() {
  const pathname = usePathname();
  const { openCart } = useCartPreview();
  const { addItem } = useCart();
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [notice, setNotice] = useState<NoticeState | null>(null);

  const openDialog = useCallback((next: DialogState) => setDialog(next), []);
  const notify = useCallback((message: string, showCart = false) => {
    setNotice({ message, showCart });
  }, []);

  useEffect(() => {
    setDialog(null);
    setNotice(null);
  }, [pathname]);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDialog(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const normalizeCapturedState = () => {
      document
        .querySelectorAll<HTMLElement>("[data-loading]")
        .forEach((element) => {
          element.removeAttribute("data-loading");
        });
      document
        .querySelectorAll<HTMLButtonElement>("button[disabled]")
        .forEach((button) => {
          if (button.dataset.intentionalDisabled === "true") return;
          button.disabled = false;
          button.removeAttribute("data-disabled");
        });
      document
        .querySelectorAll<HTMLElement>("[data-media-ready='waiting']")
        .forEach((element) => {
          element.setAttribute("data-media-ready", "ready");
        });
      document
        .querySelectorAll<HTMLElement>("[data-card-rendered='true']")
        .forEach((element) => {
          element.removeAttribute("data-card-rendered");
        });
      document
        .querySelectorAll<HTMLElement>("[data-card-ready]")
        .forEach((element) => {
          element.setAttribute("data-card-ready", "true");
        });
      document
        .querySelectorAll<HTMLElement>(
          "[data-product-sticky-purchase] [disabled]",
        )
        .forEach((button) => {
          (button as HTMLButtonElement).disabled = false;
        });
      let audienceEnabled = false;
      try {
        audienceEnabled =
          window.localStorage.getItem(audienceStorageKey) === "enabled";
      } catch {
        audienceEnabled = false;
      }
      document
        .querySelectorAll<HTMLButtonElement>("#choices button")
        .forEach((button) => {
          if (/audience measurement/i.test(button.textContent ?? "")) {
            updateAudienceControl(button, audienceEnabled);
          }
        });
    };

    const updateStickyBars = () => {
      document
        .querySelectorAll<HTMLElement>("[data-product-sticky-purchase]")
        .forEach((bar) => {
          const marker = bar.previousElementSibling;
          const markerTop = marker?.getBoundingClientRect().top ?? 0;
          const visible = markerTop < 0 || window.scrollY > 500;
          bar.classList.toggle("_5qiFva_visible", visible);
          bar.setAttribute("aria-hidden", String(!visible));
          if (visible) bar.removeAttribute("inert");
          else bar.setAttribute("inert", "");
        });
    };

    const toggleAccordion = (button: HTMLButtonElement) => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      const panelId = button.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) {
        panel.hidden = expanded;
        panel.style.display = expanded ? "none" : "block";
        panel.style.height = expanded ? "0" : "auto";
        panel.style.opacity = expanded ? "0" : "1";
        panel.setAttribute("aria-hidden", String(expanded));
        if (expanded) panel.setAttribute("inert", "");
        else panel.removeAttribute("inert");
      }
      button
        .closest<HTMLElement>(".mantine-Accordion-item")
        ?.toggleAttribute("data-expanded", !expanded);
    };

    const scrollGallery = (button: HTMLButtonElement) => {
      const direction = button.getAttribute("aria-label")?.includes("left")
        ? -1
        : 1;
      const section =
        button.closest<HTMLElement>("section") ?? button.parentElement;
      const candidates = Array.from(
        section?.querySelectorAll<HTMLElement>(
          "[role='region'], [class*='strip'], [class*='gallery'], ul",
        ) ?? [],
      );
      const scroller =
        candidates.find(
          (element) => element.scrollWidth > element.clientWidth,
        ) ??
        section?.querySelector<HTMLElement>(
          "[role='region'], [class*='strip']",
        );
      scroller?.scrollBy({
        left: direction * Math.max(260, scroller.clientWidth * 0.8),
        behavior: "smooth",
      });
    };

    const showLanguages = (button: HTMLButtonElement) => {
      const product = productNear(button, pathname);
      const count =
        button.getAttribute("aria-label")?.match(/\d+/)?.[0] ?? "13";
      openDialog({
        title: `${count} included languages`,
        body: `${product?.name ?? "This script"} includes English, French, German, Spanish, Portuguese, Dutch, Turkish, Polish, Italian, Russian, Czech, Swedish and Thai.`,
        items: undefined,
      });
      button.setAttribute("aria-expanded", "true");
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target;
      if (!(target instanceof Element)) return;

      const explanation = target.closest<HTMLElement>(
        "[aria-label='About this price'], [aria-label='About this claim']",
      );
      if (explanation) {
        event.preventDefault();
        openDialog({
          title:
            explanation.getAttribute("aria-label") === "About this claim"
              ? "About this claim"
              : "About this price",
          body: priceExplanation,
        });
        return;
      }

      const button = target.closest<HTMLButtonElement>("button");
      if (!button) return;
      if (button.dataset.cartTrigger === "true") {
        event.preventDefault();
        openCart(button);
        return;
      }
      if (button.dataset.storeHeaderControl === "true") return;
      const label = button.getAttribute("aria-label") ?? "";
      const text = button.textContent?.replace(/\s+/g, " ").trim() ?? "";

      if (/subscribe to jg\+/i.test(text)) {
        event.preventDefault();
        addItem("subscription");
        notify("JG+ Subscription added to your cart.", true);
        openCart(button);
        return;
      }

      if (/audience measurement/i.test(text) && button.closest("#choices")) {
        event.preventDefault();
        const enabled = button.getAttribute("aria-pressed") !== "true";
        persistAudiencePreference(enabled);
        updateAudienceControl(button, enabled);
        notify(
          enabled
            ? "Audience measurement enabled for this browser."
            : "Audience measurement disabled for this browser.",
        );
        return;
      }

      if (label === "Copy support email") {
        event.preventDefault();
        const email = "support@jgscripts.com";
        if (navigator.clipboard?.writeText) {
          void navigator.clipboard.writeText(email).then(
            () => notify("Support email copied to your clipboard."),
            () => notify(`Support email: ${email}`),
          );
        } else {
          notify(`Support email: ${email}`);
        }
        return;
      }

      const labelledProduct = label.startsWith("Add to cart:")
        ? productForName(label.slice("Add to cart:".length))
        : undefined;
      const product = labelledProduct ?? productNear(button, pathname);
      if (
        (label.startsWith("Add to cart:") || /add to cart/i.test(text)) &&
        product
      ) {
        event.preventDefault();
        addItem(product.id);
        notify(`${product.name} added to your cart.`, true);
        openCart(button);
        return;
      }

      if (/watch showcase/i.test(`${label} ${text}`)) {
        event.preventDefault();
        if (product) {
          openDialog({
            title: `${product.name} showcase`,
            body: product.description,
            image: product.image,
            imageAlt: `${product.name} product artwork`,
            href: product.href,
          });
        }
        return;
      }

      if (label.startsWith("Enlarge ")) {
        event.preventDefault();
        const image = button
          .closest<HTMLElement>(
            "article, li, [class*='gallery'], [class*='Gallery']",
          )
          ?.querySelector<HTMLImageElement>("img");
        const source = image?.getAttribute("src");
        if (source) {
          openDialog({
            title: label.replace(/^Enlarge\s*/i, "") || "Screenshot",
            image: source,
            imageAlt: image?.alt || label,
          });
        }
        return;
      }

      if (label.startsWith("Scroll screenshots")) {
        event.preventDefault();
        scrollGallery(button);
        return;
      }

      if (/included languages/i.test(label)) {
        event.preventDefault();
        showLanguages(button);
        return;
      }

      if (button.hasAttribute("data-accordion-control")) {
        event.preventDefault();
        toggleAccordion(button);
        return;
      }

      if (label.startsWith("Show ")) {
        event.preventDefault();
        const group = button.parentElement;
        const buttons = Array.from(
          group?.querySelectorAll<HTMLButtonElement>("button") ?? [],
        );
        const index = buttons.indexOf(button);
        buttons.forEach((item, itemIndex) => {
          const active = itemIndex === index;
          if (active) item.setAttribute("aria-current", "true");
          else item.removeAttribute("aria-current");
          const indicator = item.querySelector("span");
          indicator?.classList.toggle("w-4", active);
          indicator?.classList.toggle("w-1.5", !active);
          indicator?.classList.toggle("bg-white", active);
          indicator?.classList.toggle("bg-white/35", !active);
        });
        const cards = document.getElementById(
          button.getAttribute("aria-controls") ?? "",
        );
        cards?.children[index]?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        });
        return;
      }

      if (/pause vehicle preview|resume vehicle preview/i.test(label)) {
        event.preventDefault();
        const paused = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-pressed", String(!paused));
        button.setAttribute(
          "aria-label",
          paused ? "Pause vehicle preview" : "Resume vehicle preview",
        );
        button
          .closest<HTMLElement>("main")
          ?.querySelector("[data-product-hero-artwork-window]")
          ?.toggleAttribute("data-paused", !paused);
        return;
      }
    };

    const onSubmit = (event: SubmitEvent) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (form.hasAttribute("data-local-form")) return;
      event.preventDefault();
      const email = form.querySelector<HTMLInputElement>('input[type="email"]');
      if (email) {
        if (!email.checkValidity()) {
          email.reportValidity();
          return;
        }
        notify("Thanks — you’re subscribed to the JG Scripts newsletter.");
        form.reset();
        return;
      }
      if (/check balance/i.test(form.textContent ?? "")) {
        openDialog({
          title: "Check gift card balance",
          body: "Gift card balances are checked securely through the JG Scripts store. Keep your gift card code private.",
        });
        return;
      }
      notify("Thanks — your details have been submitted.");
      form.reset();
    };

    const onInput = (event: Event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input.type !== "search")
        return;
      const root = input.closest<HTMLElement>("[data-accordion]") ?? document;
      const query = input.value.trim().toLowerCase();
      root
        .querySelectorAll<HTMLElement>("[data-accordion-control]")
        .forEach((button) => {
          const item = button.closest<HTMLElement>(".mantine-Accordion-item");
          if (item)
            item.hidden =
              query.length > 0 &&
              !item.textContent?.toLowerCase().includes(query);
        });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const slider = target.closest<HTMLElement>("[role='slider']");
      if (
        slider &&
        [
          "ArrowLeft",
          "ArrowRight",
          "ArrowUp",
          "ArrowDown",
          "Home",
          "End",
        ].includes(event.key)
      ) {
        event.preventDefault();
        const current = Number(slider.getAttribute("aria-valuenow") ?? 0);
        const min = Number(slider.getAttribute("aria-valuemin") ?? 0);
        const max = Number(slider.getAttribute("aria-valuemax") ?? 100);
        const next =
          event.key === "Home"
            ? min
            : event.key === "End"
              ? max
              : current +
                (["ArrowRight", "ArrowUp"].includes(event.key) ? 1 : -1);
        setSliderValue(slider, next);
        return;
      }
      const explanation = target.closest<HTMLElement>(
        "[aria-label='About this price'], [aria-label='About this claim']",
      );
      if (explanation && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openDialog({ title: "Store pricing", body: priceExplanation });
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const track = target.closest<HTMLElement>(".mantine-Slider-track");
      if (!track || target.closest("[role='slider']")) return;
      const slider =
        track.parentElement?.querySelector<HTMLElement>("[role='slider']");
      if (!slider) return;
      const bounds = track.getBoundingClientRect();
      const min = Number(slider.getAttribute("aria-valuemin") ?? 0);
      const max = Number(slider.getAttribute("aria-valuemax") ?? 100);
      setSliderValue(
        slider,
        min + ((event.clientX - bounds.left) / bounds.width) * (max - min),
      );
    };

    normalizeCapturedState();
    updateStickyBars();
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    document.addEventListener("input", onInput);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", updateStickyBars, { passive: true });
    window.addEventListener("resize", updateStickyBars);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
      document.removeEventListener("input", onInput);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", updateStickyBars);
      window.removeEventListener("resize", updateStickyBars);
    };
  }, [addItem, openCart, openDialog, pathname]);

  return (
    <>
      {notice && (
        <div className="sg-interaction-notice" role="status" aria-live="polite">
          <span>{notice.message}</span>
          {notice.showCart && <Link href="/cart">View cart</Link>}
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      )}
      {dialog && (
        <div
          className="sg-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialog(null);
          }}
        >
          <div
            className="sg-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sg-dialog-title"
          >
            <button
              type="button"
              className="sg-dialog__close"
              aria-label="Close dialog"
              onClick={() => setDialog(null)}
            >
              ×
            </button>
            <h2 id="sg-dialog-title">{dialog.title}</h2>
            {dialog.image && (
              <Image
                src={dialog.image}
                alt={dialog.imageAlt ?? dialog.title}
                width={1200}
                height={675}
                unoptimized
                className="sg-dialog__image"
              />
            )}
            {dialog.body && <p>{dialog.body}</p>}
            {dialog.items && (
              <ul className="sg-dialog__items">
                {dialog.items.map((item) => (
                  <li key={item.id}>
                    <Link href={item.href} onClick={() => setDialog(null)}>
                      {item.name} · {formatPrice(item.price)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {dialog.href && (
              <Link
                className="sg-primary-link"
                href={dialog.href}
                onClick={() => setDialog(null)}
              >
                View product
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
