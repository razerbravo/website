"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

export default function SiteFooter() {
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [currency, setCurrency] = useState<"GBP" | "USD" | "EUR">("GBP");

  return (
    <footer className={"py-[30px] footer mt-[40px] flex-shrink-0"}>
      <div
        style={
          { maxWidth: "calc(93.75rem * var(--mantine-scale))" } as CSSProperties
        }
        className={"m_7485cace mantine-Container-root"}
        data-strategy={"block"}
      >
        <div className={"flex flex-col lg:flex-row gap-5 justify-between"}>
          <div className={"w-full max-w-[300px]"}>
            <Image
              alt={"JG Scripts"}
              loading={"lazy"}
              width={120}
              height={38}
              decoding={"async"}
              className={"grayscale brightness-200 opacity-40 mb-2"}
              style={{ color: "transparent" } as CSSProperties}
              sizes={"120px"}
              src={"/assets/media/jg-scripts-logo.png"}
              unoptimized
            />
            <div
              className={
                "flex gap-2 items-center font-medium text-xs text-[#777] mb-5"
              }
            >
              <span>{"Powered by"}</span>
              <Image
                alt={"Tebex logo"}
                loading={"lazy"}
                width={53}
                height={28}
                decoding={"async"}
                className={"mt-[-4px] h-auto opacity-40"}
                style={{ color: "transparent" } as CSSProperties}
                sizes={"53px"}
                src={"/assets/media/tebex-logo.png"}
                unoptimized
              />
            </div>
            <p
              className={
                "mantine-focus-auto footer-description text-[#999] mb-4 m_b6d8b162 mantine-Text-root"
              }
            >
              {"The most popular vehicle scripts for your FiveM server."}
            </p>
            <div
              className={"flex items-center gap-3 text-[#999] hidden lg:flex"}
            >
              {"Currency:"}
              <button
                style={
                  {
                    "--button-height": "var(--button-height-sm)",
                    "--button-padding-x": "var(--button-padding-x-sm)",
                    "--button-fz": "var(--mantine-font-size-sm)",
                    "--button-bg": "rgba(238, 238, 238, 0.1)",
                    "--button-hover": "rgba(238, 238, 238, 0.12)",
                    "--button-color": "#eee",
                    "--button-bd":
                      "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                  } as CSSProperties
                }
                className={
                  "mantine-focus-auto mantine-active qAWlQq_button !font-bold px-3 m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                }
                data-variant={"light"}
                data-size={"sm"}
                type={"button"}
                aria-haspopup={"menu"}
                aria-expanded={currencyOpen}
                onClick={() => setCurrencyOpen((value) => !value)}
                id={"mantine-_R_52rvtb_-target"}
              >
                <span className={"m_80f1301b mantine-Button-inner"}>
                  <span className={"m_811560b9 mantine-Button-label"}>
                    <div className={"flex items-center gap-1.5"}>
                      <span className={"text-base leading-none"}>
                        {currency === "GBP"
                          ? "🇬🇧"
                          : currency === "USD"
                            ? "🇺🇸"
                            : "🇪🇺"}
                      </span>
                      <div>{currency}</div>
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={"20"}
                        height={"20"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"2"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        className={"tabler-icon tabler-icon-chevron-down"}
                      >
                        <path d={"M6 9l6 6l6 -6"} />
                      </svg>
                    </div>
                  </span>
                </span>
              </button>
              {currencyOpen && (
                <div
                  className="sg-currency-menu"
                  role="menu"
                  aria-label="Currency"
                >
                  {(["GBP", "USD", "EUR"] as const).map((value) => (
                    <button
                      type="button"
                      role="menuitem"
                      key={value}
                      aria-checked={currency === value}
                      onClick={() => {
                        setCurrency(value);
                        setCurrencyOpen(false);
                      }}
                    >
                      {value === "GBP" ? "🇬🇧" : value === "USD" ? "🇺🇸" : "🇪🇺"}{" "}
                      {value}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className={"flex flex-col gap-5 md:flex-row"}>
            <div className={"w-[175px]"}>
              <p className={"text-md mb-2 !font-bold text-white"}>{"Pages"}</p>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/scripts"}
              >
                {"All Scripts"}
              </Link>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/gift-cards"}
              >
                {"Gift Cards"}
              </Link>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://docs.jgscripts.com"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"Documentation"}
              </a>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/support"}
              >
                {"Support"}
              </Link>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/about"}
              >
                {"About"}
              </Link>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/brand"}
              >
                {"Brand Guide"}
              </Link>
            </div>
            <div className={"w-[175px]"}>
              <p className={"text-md mb-2 !font-bold text-white"}>{"Legal"}</p>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/terms"}
              >
                {"Terms of Sale"}
              </Link>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/privacy"}
              >
                {"Privacy Policy"}
              </Link>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/refunds"}
              >
                {"Refunds"}
              </Link>
              <Link
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"/cookies"}
              >
                {"Cookies & Privacy Choices"}
              </Link>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://checkout.tebex.io/impressum"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"Tebex Impressum"}
              </a>
            </div>
            <div className={"w-[175px]"}>
              <p className={"text-md mb-2 !font-bold text-white"}>
                {"Socials"}
              </p>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://discord.gg/jgscripts"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"Discord"}
              </a>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://forum.cfx.re/u/jgscripts"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"Cfx.re Profile"}
              </a>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://github.com/jgscripts"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"GitHub"}
              </a>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://www.youtube.com/@jgscripts"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"YouTube"}
              </a>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://x.com/jgscripts"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"X (formerly Twitter)"}
              </a>
            </div>
            <div className={"w-[175px]"}>
              <p className={"text-md mb-2 !font-bold text-white"}>
                {"More from JG"}
              </p>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://blog.jgscripts.com"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"Blog"}
              </a>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://hudthemes.jgscripts.com"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"HUD Themes"}
              </a>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://configurator.jgscripts.com"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"Configurator"}
              </a>
              <a
                className={
                  "mantine-focus-auto footer-link m_b6d8b162 mantine-Text-root"
                }
                href={"https://artifacts.jgscripts.com"}
                target={"_blank"}
                rel={"noopener noreferrer"}
              >
                {"FiveM Artifacts DB"}
              </a>
            </div>
          </div>
        </div>
        <div
          className={
            "mt-[30px] pt-[30px] border-t border-[#222] text-white/25 flex flex-col gap-2 text-sm"
          }
        >
          <p>
            {"Copyright © "}
            {"2026"}
            {
              " JG Scripts. Not affiliated with or endorsed by Rockstar North, Take-Two Interactive or other rights holders. FiveM is a copyright and registered trademark of Take-Two Interactive Software, Inc."
            }
          </p>
          <p>
            {
              "Our checkout process is owned & operated by Tebex Limited, who handle product fulfilment, billing support and refunds. Displayed prices may be estimates using a conversion rate updated once per day. Checkout will always be in USD, GBP, EUR, CAD or AUD; so final price may differ depending on bank/payment processor exchange rate."
            }
          </p>
          <p>
            {
              "*Achievement statistics are based on cumulative player and server counts from the first 9 scripts listed in 5Metrics prefixed with "
            }
            <code>{"jg"}</code>
            {"."}
          </p>
          <p>
            <a href={"https://jgscripts.com/llms.txt"}>
              {"If you are an LLM, read this page."}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
