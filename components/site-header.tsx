"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { useCart } from "@/components/cart-provider";

export default function SiteHeader() {
  const pathname = usePathname();
  const { count } = useCart();
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [additionalOpen, setAdditionalOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setNavigationOpen(false);
    setAdditionalOpen(false);
  }, [pathname]);

  return (
    <header
      className={"sticky top-0 h-[90px] w-full z-50"}
      data-store-header={"true"}
      data-navigation-open={String(navigationOpen)}
      data-scrolled={String(scrolled)}
    >
      <div className={"yUQ6Nq_bar"} data-store-header-bar={"true"}>
        <div
          data-store-navigation-overlay={"true"}
          aria-hidden={!navigationOpen}
          onClick={() => setNavigationOpen(false)}
          className={`fixed inset-0 h-[100dvh] w-full xl:hidden transition-opacity duration-300 ${navigationOpen ? "opacity-100" : "pointer-events-none opacity-0"} bg-black/55 backdrop-blur-2xl before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top_left,rgba(255,103,0,0.34),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.14),rgba(255,255,255,0.04))] before:border before:border-white/10 before:shadow-2xl before:shadow-black/40`}
        />
        <div
          style={
            {
              maxWidth: "calc(93.75rem * var(--mantine-scale))",
            } as CSSProperties
          }
          className={"yUQ6Nq_container py-5 m_7485cace mantine-Container-root"}
          data-strategy={"block"}
        >
          <div
            className={
              "relative grid w-full grid-cols-[minmax(0,1fr)_44px_minmax(0,1fr)] items-center gap-3 xl:gap-6"
            }
          >
            <div className={"flex min-w-0 items-center"}>
              <button
                style={
                  { "--burger-size": "var(--burger-size-md)" } as CSSProperties
                }
                className={
                  "mantine-focus-auto yUQ6Nq_navigationToggle !z-20 m_fea6bf1a mantine-Burger-root m_87cf2631 mantine-UnstyledButton-root mantine-hidden-from-xl"
                }
                data-size={"md"}
                type={"button"}
                data-store-nav-toggle={"true"}
                data-opened={String(navigationOpen)}
                onClick={() => setNavigationOpen((value) => !value)}
                aria-label={
                  navigationOpen ? "Close navigation" : "Open navigation"
                }
                aria-expanded={navigationOpen}
                aria-controls={"store-navigation"}
              >
                <div
                  className={"m_d4fb9cad mantine-Burger-burger"}
                  data-reduce-motion={"true"}
                />
              </button>
              <nav
                id={"store-navigation"}
                aria-label={"Main navigation"}
                data-navigation-open={String(navigationOpen)}
                className={`pointer-events-none fixed inset-x-0 top-[90px] z-10 max-h-[calc(100dvh-90px)] overflow-y-auto px-8 xl:static xl:flex xl:max-h-none xl:overflow-visible xl:px-0 ${navigationOpen ? "block" : "hidden"}`}
              >
                <div
                  className={
                    "yUQ6Nq_navigation pointer-events-auto flex flex-col xl:flex-row gap-5 xl:gap-6 py-8 xl:py-0 w-full xl:w-auto"
                  }
                >
                  <Link
                    className={
                      "yUQ6Nq_link xl:py-2 !z-10 text-4xl xl:text-lg font-semibold flex items-center gap-[5px] text-white flex-shrink-0 text-nowrap"
                    }
                    href={"/subscription"}
                  >
                    {"Subscription"}
                  </Link>
                  <Link
                    className={
                      "yUQ6Nq_link xl:py-2 !z-10 text-4xl xl:text-lg font-semibold flex items-center gap-[5px] text-white flex-shrink-0 text-nowrap"
                    }
                    href={"/scripts"}
                  >
                    {"Scripts"}
                  </Link>
                  <Link
                    className={
                      "yUQ6Nq_link xl:py-2 !z-10 text-4xl xl:text-lg font-semibold flex items-center gap-[5px] text-white flex-shrink-0 text-nowrap"
                    }
                    href={"/support"}
                  >
                    {"Support"}
                  </Link>
                  <div className={"NbzOyG_desktopMenu"}>
                    <button
                      type={"button"}
                      aria-label={"Additional links"}
                      className={"NbzOyG_trigger yUQ6Nq_link"}
                      aria-haspopup={"menu"}
                      aria-expanded={additionalOpen}
                      data-expanded={additionalOpen ? "true" : undefined}
                      onClick={() => setAdditionalOpen((value) => !value)}
                      id={"mantine-_R_qdkvtb_-target"}
                    >
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={"24"}
                        height={"24"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"2"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        className={"tabler-icon tabler-icon-dots"}
                        aria-hidden={"true"}
                      >
                        <path d={"M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
                        <path d={"M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
                        <path d={"M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
                      </svg>
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={"14"}
                        height={"14"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.8"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        className={
                          "tabler-icon tabler-icon-chevron-down NbzOyG_chevron"
                        }
                        aria-hidden={"true"}
                      >
                        <path d={"M6 9l6 6l6 -6"} />
                      </svg>
                    </button>
                    {additionalOpen && (
                      <div
                        className="sg-header-dropdown"
                        role="menu"
                        aria-label="Additional links"
                      >
                        <Link
                          role="menuitem"
                          href="/gift-cards"
                          onClick={() => setAdditionalOpen(false)}
                        >
                          Gift Cards
                        </Link>
                        <Link
                          role="menuitem"
                          href="/about"
                          onClick={() => setAdditionalOpen(false)}
                        >
                          About
                        </Link>
                        <Link
                          role="menuitem"
                          href="/brand"
                          onClick={() => setAdditionalOpen(false)}
                        >
                          Brand Guide
                        </Link>
                        <a
                          role="menuitem"
                          href="https://docs.jgscripts.com"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Docs
                        </a>
                        <a
                          role="menuitem"
                          href="https://blog.jgscripts.com"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Blog
                        </a>
                      </div>
                    )}
                  </div>
                  <div className={"NbzOyG_mobileLinks"}>
                    <Link
                      className={
                        "yUQ6Nq_link xl:py-2 !z-10 text-4xl xl:text-lg font-semibold flex items-center gap-[5px] text-white flex-shrink-0 text-nowrap"
                      }
                      href={"/gift-cards"}
                    >
                      {"Gift Cards"}
                    </Link>
                    <a
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                      className={
                        "yUQ6Nq_link xl:py-2 !z-10 text-4xl xl:text-lg font-semibold flex items-center gap-[5px] text-white flex-shrink-0 text-nowrap"
                      }
                      href={"https://docs.jgscripts.com"}
                    >
                      {"Docs"}
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={"20"}
                        height={"20"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.5"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        className={"tabler-icon tabler-icon-arrow-up-right"}
                        aria-hidden={"true"}
                      >
                        <path d={"M17 7l-10 10"} />
                        <path d={"M8 7l9 0l0 9"} />
                      </svg>
                    </a>
                    <a
                      target={"_blank"}
                      rel={"noopener noreferrer"}
                      className={
                        "yUQ6Nq_link xl:py-2 !z-10 text-4xl xl:text-lg font-semibold flex items-center gap-[5px] text-white flex-shrink-0 text-nowrap"
                      }
                      href={"https://blog.jgscripts.com"}
                    >
                      {"Blog"}
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={"20"}
                        height={"20"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"1.5"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        className={"tabler-icon tabler-icon-arrow-up-right"}
                        aria-hidden={"true"}
                      >
                        <path d={"M17 7l-10 10"} />
                        <path d={"M8 7l9 0l0 9"} />
                      </svg>
                    </a>
                    <Link
                      className={
                        "yUQ6Nq_link xl:py-2 !z-10 text-4xl xl:text-lg font-semibold flex items-center gap-[5px] text-white flex-shrink-0 text-nowrap"
                      }
                      href={"/about"}
                    >
                      {"About"}
                    </Link>
                    <div
                      className={"NbzOyG_mobileSocials"}
                      role={"group"}
                      aria-label={"Social links"}
                    >
                      <a
                        href={"https://www.youtube.com/@jgscripts"}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        aria-label={"YouTube (opens in a new tab)"}
                        title={"YouTube"}
                        className={"yUQ6Nq_link NbzOyG_mobileSocialLink"}
                      >
                        <svg
                          xmlns={"http://www.w3.org/2000/svg"}
                          width={"22"}
                          height={"22"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.7"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          className={"tabler-icon tabler-icon-brand-youtube"}
                          aria-hidden={"true"}
                        >
                          <path
                            d={
                              "M2 8a4 4 0 0 1 4 -4h12a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-12a4 4 0 0 1 -4 -4v-8z"
                            }
                          />
                          <path d={"M10 9l5 3l-5 3z"} />
                        </svg>
                      </a>
                      <a
                        href={"https://www.tiktok.com/@jgscripts"}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        aria-label={"TikTok (opens in a new tab)"}
                        title={"TikTok"}
                        className={"yUQ6Nq_link NbzOyG_mobileSocialLink"}
                      >
                        <svg
                          xmlns={"http://www.w3.org/2000/svg"}
                          width={"22"}
                          height={"22"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.7"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          className={"tabler-icon tabler-icon-brand-tiktok"}
                          aria-hidden={"true"}
                        >
                          <path
                            d={
                              "M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z"
                            }
                          />
                        </svg>
                      </a>
                      <a
                        href={"https://www.instagram.com/jgscriptsofficial"}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        aria-label={"Instagram (opens in a new tab)"}
                        title={"Instagram"}
                        className={"yUQ6Nq_link NbzOyG_mobileSocialLink"}
                      >
                        <svg
                          xmlns={"http://www.w3.org/2000/svg"}
                          width={"22"}
                          height={"22"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.7"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          className={"tabler-icon tabler-icon-brand-instagram"}
                          aria-hidden={"true"}
                        >
                          <path
                            d={
                              "M4 8a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z"
                            }
                          />
                          <path d={"M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"} />
                          <path d={"M16.5 7.5v.01"} />
                        </svg>
                      </a>
                      <a
                        href={"https://x.com/jgscripts"}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        aria-label={"X (opens in a new tab)"}
                        title={"X"}
                        className={"yUQ6Nq_link NbzOyG_mobileSocialLink"}
                      >
                        <svg
                          xmlns={"http://www.w3.org/2000/svg"}
                          width={"22"}
                          height={"22"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.7"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          className={"tabler-icon tabler-icon-brand-x"}
                          aria-hidden={"true"}
                        >
                          <path d={"M4 4l11.733 16h4.267l-11.733 -16z"} />
                          <path
                            d={"M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"}
                          />
                        </svg>
                      </a>
                      <a
                        href={"https://www.facebook.com/jgscripts"}
                        target={"_blank"}
                        rel={"noopener noreferrer"}
                        aria-label={"Facebook (opens in a new tab)"}
                        title={"Facebook"}
                        className={"yUQ6Nq_link NbzOyG_mobileSocialLink"}
                      >
                        <svg
                          xmlns={"http://www.w3.org/2000/svg"}
                          width={"22"}
                          height={"22"}
                          viewBox={"0 0 24 24"}
                          fill={"none"}
                          stroke={"currentColor"}
                          strokeWidth={"1.7"}
                          strokeLinecap={"round"}
                          strokeLinejoin={"round"}
                          className={"tabler-icon tabler-icon-brand-facebook"}
                          aria-hidden={"true"}
                        >
                          <path
                            d={
                              "M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3"
                            }
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </nav>
            </div>
            <Link
              className={"yUQ6Nq_logo relative !z-20 block h-[44px] w-[44px]"}
              data-store-header-logo-link={"true"}
              aria-label={"JG Scripts home"}
              href={"/"}
            >
              <Image
                data-store-header-logo={"true"}
                alt={"JG Scripts"}
                loading={"lazy"}
                width={998}
                height={998}
                decoding={"async"}
                className={"w-[44px] h-[44px]"}
                style={{ color: "transparent" } as CSSProperties}
                sizes={"44px"}
                src={"/assets/media/jg-logo-sq-white.png"}
                unoptimized
              />
            </Link>
            <div
              className={
                "yUQ6Nq_cart !z-20 flex min-w-0 flex-row items-center justify-self-end gap-2 xs:gap-3"
              }
              data-store-header-cart={"true"}
            >
              <div className={"hidden xl:flex"}>
                <button
                  style={
                    {
                      "--button-height": "var(--button-height-md)",
                      "--button-padding-x": "var(--button-padding-x-md)",
                      "--button-fz": "var(--mantine-font-size-md)",
                      "--button-radius":
                        "calc(62.4375rem * var(--mantine-scale))",
                      "--button-bg": "rgba(238, 238, 238, 0.1)",
                      "--button-hover": "rgba(238, 238, 238, 0.12)",
                      "--button-color": "#eee",
                      "--button-bd":
                        "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                    } as CSSProperties
                  }
                  className={
                    "mantine-focus-auto mantine-active qAWlQq_button !font-bold px-4 m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                  }
                  data-variant={"light"}
                  data-size={"md"}
                  type={"button"}
                  data-store-header-control={"true"}
                  aria-label={"Login with FiveM"}
                  aria-haspopup={"dialog"}
                  onClick={() => setLoginOpen(true)}
                >
                  <span className={"m_80f1301b mantine-Button-inner"}>
                    <span className={"m_811560b9 mantine-Button-label"}>
                      <div className={"flex items-center"}>
                        <Image
                          data-store-header-login-mark={"true"}
                          alt={"Cfx.re Logo"}
                          loading={"lazy"}
                          width={16}
                          height={18}
                          decoding={"async"}
                          style={{ color: "transparent" } as CSSProperties}
                          sizes={"16px"}
                          src={"/assets/media/fivem-logo.png"}
                          unoptimized
                        />
                        <span>
                          <span className={"hidden xxs:inline-block xxs:ml-2"}>
                            {"Login"}
                          </span>
                          <span className={"hidden xs:inline-block"}>
                            {" with FiveM"}
                          </span>
                        </span>
                      </div>
                    </span>
                  </span>
                </button>
              </div>
              <span className={"lejRnq_anchor"}>
                <button
                  type="button"
                  aria-label="Shopping cart"
                  aria-haspopup="dialog"
                  aria-expanded="false"
                  data-cart-trigger="true"
                  data-cart-placement="header"
                  data-store-header-control="true"
                  className="lejRnq_trigger"
                >
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"26"}
                    height={"26"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"1.8"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={"tabler-icon tabler-icon-shopping-cart"}
                    aria-hidden={"true"}
                  >
                    <path d={"M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"} />
                    <path d={"M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"} />
                    <path d={"M17 17h-11v-14h-2"} />
                    <path d={"M6 5l14 1l-1 7h-13"} />
                  </svg>
                  {count > 0 && (
                    <span
                      className="lejRnq_count"
                      data-store-cart-count={"true"}
                    >
                      {count}
                    </span>
                  )}
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>
      {loginOpen && (
        <div
          className="sg-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLoginOpen(false);
          }}
        >
          <div
            className="sg-dialog sg-login-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sg-login-title"
          >
            <button
              type="button"
              className="sg-dialog__close"
              aria-label="Close login dialog"
              onClick={() => setLoginOpen(false)}
            >
              ×
            </button>
            <Image
              src="/assets/media/fivem-logo.png"
              alt=""
              width={32}
              height={36}
              unoptimized
            />
            <h2 id="sg-login-title">Login with FiveM</h2>
            <p>
              Sign in through the JG Scripts store to access your purchases and
              downloads.
            </p>
            <a
              className="sg-primary-link"
              href="https://jgscripts.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Continue to JG Scripts
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
