import Image from "next/image";
import type { CSSProperties } from "react";

export default function BrandPage() {
  return (
    <>
      <section
        className={
          "relative isolate mt-[-90px] h-screen max-h-[1000px] overflow-hidden border-b border-[#2c2d31] bg-[#111] flex"
        }
      >
        <div className={"absolute inset-0 bg-[#101010]"} />
        <div
          className={
            "absolute inset-0 bg-[linear-gradient(118deg,rgba(255,103,0,0.5)_0%,rgba(255,103,0,0.22)_18%,rgba(8,8,8,0.88)_46%,#242424_100%)]"
          }
        />
        <div
          className={
            "absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.38)_58%,rgba(0,0,0,0.72)_100%)]"
          }
        />
        <div
          className={
            "absolute inset-0 bg-[linear-gradient(145deg,transparent_0%,transparent_55%,rgba(255,103,0,0.24)_78%,rgba(255,103,0,0.08)_100%)]"
          }
        />
        <div className={"brand-hero-logo-pattern"} />
        <div className={"brand-hero-light-sweep"} />
        <div
          className={
            "absolute inset-0 bg-[linear-gradient(90deg,rgba(6,6,6,0.5)_0%,rgba(6,6,6,0.18)_42%,rgba(6,6,6,0)_100%)]"
          }
        />
        <div
          className={
            "absolute bottom-0 left-0 h-32 w-full bg-[linear-gradient(0deg,rgba(255,103,0,0.18),transparent)]"
          }
        />
        <div
          className={
            "absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)]"
          }
        />
        <div
          style={
            {
              maxWidth: "calc(93.75rem * var(--mantine-scale))",
            } as CSSProperties
          }
          className={
            "relative w-full flex justify-start items-center m_7485cace mantine-Container-root"
          }
          data-strategy={"block"}
        >
          <h1
            className={
              "m-0 bg-[linear-gradient(90deg,#fff,#b7b7b7)] bg-clip-text text-[100px] font-black leading-[0.85] text-transparent sm:text-[150px] lg:text-[190px] tracking-tight"
            }
          >
            {"Brand"}
            <span className={"block"}>{"Guide"}</span>
          </h1>
        </div>
      </section>
      <div
        style={
          { maxWidth: "calc(75rem * var(--mantine-scale))" } as CSSProperties
        }
        className={"m_7485cace mantine-Container-root"}
        data-strategy={"block"}
      >
        <div className={"mb-[100px] mt-20"}>
          <p className={"m-0 text-3xl leading-10 font-medium text-neutral-300"}>
            {
              "The core rules for presenting JG Scripts clearly, consistently, and with a premium technical feel across partner pages, community posts, documentation, and promotional material."
            }
          </p>
        </div>
        <div className={"mb-16 mt-14"}>
          <section>
            <div className={"mb-6 flex items-end justify-between gap-4"}>
              <div>
                <h2 className={"m-0 text-2xl font-bold text-white"}>
                  {"Downloadable Logos"}
                </h2>
                <p className={"mt-2 max-w-2xl text-gray-400"}>
                  {
                    "Each logo is supplied as a transparent PNG and should be used without modification."
                  }
                </p>
              </div>
            </div>
            <div
              className={
                "m_2415a157 mantine-SimpleGrid-root __m__-_R_13b5fivftb_"
              }
            >
              <div
                style={
                  {
                    "--card-padding": "var(--mantine-spacing-lg)",
                  } as CSSProperties
                }
                className={
                  "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
                }
              >
                <div
                  className={
                    "mb-5 flex aspect-square items-center justify-center rounded-lg p-8 bg-white"
                  }
                >
                  <Image
                    alt={"JG Scripts coloured logo"}
                    loading={"lazy"}
                    width={190}
                    height={190}
                    decoding={"async"}
                    className={"h-auto w-full max-w-[190px]"}
                    style={{ color: "transparent" } as CSSProperties}
                    sizes={"190px"}
                    src={"/assets/brand/jg-scripts-logo-colour.png"}
                    unoptimized
                  />
                </div>
                <h3 className={"m-0 text-lg font-bold text-white"}>
                  {"Coloured logo"}
                </h3>
                <p
                  className={
                    "mb-5 mt-2 min-h-[44px] text-sm leading-6 text-gray-400"
                  }
                >
                  {"Use on light or neutral backgrounds."}
                </p>
                <a
                  style={
                    {
                      "--button-bg": "rgba(238, 238, 238, 0.1)",
                      "--button-hover": "rgba(238, 238, 238, 0.12)",
                      "--button-color": "#eee",
                      "--button-bd":
                        "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                    } as CSSProperties
                  }
                  className={
                    "mantine-focus-auto mantine-active qAWlQq_button !font-bold m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                  }
                  data-variant={"light"}
                  data-block={"true"}
                  data-with-left-section={"true"}
                  href={"/assets/brand/jg-scripts-logo-colour.png"}
                  download={"jg-scripts-logo-colour.png"}
                >
                  <span className={"m_80f1301b mantine-Button-inner"}>
                    <span
                      className={"m_a74036a mantine-Button-section"}
                      data-position={"left"}
                    >
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={"17"}
                        height={"17"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"2"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        className={"tabler-icon tabler-icon-download"}
                      >
                        <path
                          d={"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"}
                        />
                        <path d={"M7 11l5 5l5 -5"} />
                        <path d={"M12 4l0 12"} />
                      </svg>
                    </span>
                    <span className={"m_811560b9 mantine-Button-label"}>
                      {"Download PNG"}
                    </span>
                  </span>
                </a>
              </div>
              <div
                style={
                  {
                    "--card-padding": "var(--mantine-spacing-lg)",
                  } as CSSProperties
                }
                className={
                  "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
                }
              >
                <div
                  className={
                    "mb-5 flex aspect-square items-center justify-center rounded-lg p-8 bg-[#242424]"
                  }
                >
                  <Image
                    alt={"JG Scripts white logo"}
                    loading={"lazy"}
                    width={190}
                    height={190}
                    decoding={"async"}
                    className={"h-auto w-full max-w-[190px]"}
                    style={{ color: "transparent" } as CSSProperties}
                    sizes={"190px"}
                    src={"/assets/brand/jg-scripts-logo-white.png"}
                    unoptimized
                  />
                </div>
                <h3 className={"m-0 text-lg font-bold text-white"}>
                  {"White logo"}
                </h3>
                <p
                  className={
                    "mb-5 mt-2 min-h-[44px] text-sm leading-6 text-gray-400"
                  }
                >
                  {"Use on dark, high-contrast backgrounds."}
                </p>
                <a
                  style={
                    {
                      "--button-bg": "rgba(238, 238, 238, 0.1)",
                      "--button-hover": "rgba(238, 238, 238, 0.12)",
                      "--button-color": "#eee",
                      "--button-bd":
                        "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                    } as CSSProperties
                  }
                  className={
                    "mantine-focus-auto mantine-active qAWlQq_button !font-bold m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                  }
                  data-variant={"light"}
                  data-block={"true"}
                  data-with-left-section={"true"}
                  href={"/assets/brand/jg-scripts-logo-white.png"}
                  download={"jg-scripts-logo-white.png"}
                >
                  <span className={"m_80f1301b mantine-Button-inner"}>
                    <span
                      className={"m_a74036a mantine-Button-section"}
                      data-position={"left"}
                    >
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={"17"}
                        height={"17"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"2"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        className={"tabler-icon tabler-icon-download"}
                      >
                        <path
                          d={"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"}
                        />
                        <path d={"M7 11l5 5l5 -5"} />
                        <path d={"M12 4l0 12"} />
                      </svg>
                    </span>
                    <span className={"m_811560b9 mantine-Button-label"}>
                      {"Download PNG"}
                    </span>
                  </span>
                </a>
              </div>
              <div
                style={
                  {
                    "--card-padding": "var(--mantine-spacing-lg)",
                  } as CSSProperties
                }
                className={
                  "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
                }
              >
                <div
                  className={
                    "mb-5 flex aspect-square items-center justify-center rounded-lg p-8 bg-[#242424]"
                  }
                >
                  <Image
                    alt={"JG Scripts grey logo"}
                    loading={"lazy"}
                    width={190}
                    height={190}
                    decoding={"async"}
                    className={"h-auto w-full max-w-[190px]"}
                    style={{ color: "transparent" } as CSSProperties}
                    sizes={"190px"}
                    src={"/assets/brand/jg-scripts-logo-grey.png"}
                    unoptimized
                  />
                </div>
                <h3 className={"m-0 text-lg font-bold text-white"}>
                  {"Grey logo"}
                </h3>
                <p
                  className={
                    "mb-5 mt-2 min-h-[44px] text-sm leading-6 text-gray-400"
                  }
                >
                  {"Use only as a subtle effect on dark backgrounds."}
                </p>
                <a
                  style={
                    {
                      "--button-bg": "rgba(238, 238, 238, 0.1)",
                      "--button-hover": "rgba(238, 238, 238, 0.12)",
                      "--button-color": "#eee",
                      "--button-bd":
                        "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                    } as CSSProperties
                  }
                  className={
                    "mantine-focus-auto mantine-active qAWlQq_button !font-bold m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                  }
                  data-variant={"light"}
                  data-block={"true"}
                  data-with-left-section={"true"}
                  href={"/assets/brand/jg-scripts-logo-grey.png"}
                  download={"jg-scripts-logo-grey.png"}
                >
                  <span className={"m_80f1301b mantine-Button-inner"}>
                    <span
                      className={"m_a74036a mantine-Button-section"}
                      data-position={"left"}
                    >
                      <svg
                        xmlns={"http://www.w3.org/2000/svg"}
                        width={"17"}
                        height={"17"}
                        viewBox={"0 0 24 24"}
                        fill={"none"}
                        stroke={"currentColor"}
                        strokeWidth={"2"}
                        strokeLinecap={"round"}
                        strokeLinejoin={"round"}
                        className={"tabler-icon tabler-icon-download"}
                      >
                        <path
                          d={"M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"}
                        />
                        <path d={"M7 11l5 5l5 -5"} />
                        <path d={"M12 4l0 12"} />
                      </svg>
                    </span>
                    <span className={"m_811560b9 mantine-Button-label"}>
                      {"Download PNG"}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </section>
          <section className={"mt-14 grid gap-8 lg:grid-cols-[1fr_0.85fr]"}>
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-xl)",
                } as CSSProperties
              }
              className={
                "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <h2 className={"m-0 text-2xl font-bold text-white"}>
                {"Logo Usage"}
              </h2>
              <div className={"mt-6 grid gap-4"}>
                <div className={"flex gap-3"}>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"22"}
                    height={"22"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={
                      "tabler-icon tabler-icon-check mt-0.5 flex-shrink-0 text-[#FF6700]"
                    }
                  >
                    <path d={"M5 12l5 5l10 -10"} />
                  </svg>
                  <p className={"m-0 leading-7 text-gray-300"}>
                    {"Use the coloured logo on light backgrounds."}
                  </p>
                </div>
                <div className={"flex gap-3"}>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"22"}
                    height={"22"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={
                      "tabler-icon tabler-icon-check mt-0.5 flex-shrink-0 text-[#FF6700]"
                    }
                  >
                    <path d={"M5 12l5 5l10 -10"} />
                  </svg>
                  <p className={"m-0 leading-7 text-gray-300"}>
                    {"Use the white logo on dark or high-contrast backgrounds."}
                  </p>
                </div>
                <div className={"flex gap-3"}>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"22"}
                    height={"22"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={
                      "tabler-icon tabler-icon-check mt-0.5 flex-shrink-0 text-[#FF6700]"
                    }
                  >
                    <path d={"M5 12l5 5l10 -10"} />
                  </svg>
                  <p className={"m-0 leading-7 text-gray-300"}>
                    {
                      "Use the grey logo only as a subtle effect on dark backgrounds."
                    }
                  </p>
                </div>
                <div className={"flex gap-3"}>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"22"}
                    height={"22"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={
                      "tabler-icon tabler-icon-check mt-0.5 flex-shrink-0 text-[#FF6700]"
                    }
                  >
                    <path d={"M5 12l5 5l10 -10"} />
                  </svg>
                  <p className={"m-0 leading-7 text-gray-300"}>
                    {
                      "Keep at least 20% of the logo width as clear space around the mark."
                    }
                  </p>
                </div>
              </div>
            </div>
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-xl)",
                } as CSSProperties
              }
              className={
                "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <h2 className={"m-0 text-2xl font-bold text-white"}>
                {"Keep It Intact"}
              </h2>
              <div className={"mt-6 grid gap-4"}>
                <div className={"flex gap-3"}>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"22"}
                    height={"22"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={
                      "tabler-icon tabler-icon-x mt-0.5 flex-shrink-0 text-red-400"
                    }
                  >
                    <path d={"M18 6l-12 12"} />
                    <path d={"M6 6l12 12"} />
                  </svg>
                  <p className={"m-0 leading-7 text-gray-300"}>
                    {"Do not stretch, squash, rotate, or skew the logo."}
                  </p>
                </div>
                <div className={"flex gap-3"}>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"22"}
                    height={"22"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={
                      "tabler-icon tabler-icon-x mt-0.5 flex-shrink-0 text-red-400"
                    }
                  >
                    <path d={"M18 6l-12 12"} />
                    <path d={"M6 6l12 12"} />
                  </svg>
                  <p className={"m-0 leading-7 text-gray-300"}>
                    {"Do not add shadows, outlines, gradients, or effects."}
                  </p>
                </div>
                <div className={"flex gap-3"}>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"22"}
                    height={"22"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={
                      "tabler-icon tabler-icon-x mt-0.5 flex-shrink-0 text-red-400"
                    }
                  >
                    <path d={"M18 6l-12 12"} />
                    <path d={"M6 6l12 12"} />
                  </svg>
                  <p className={"m-0 leading-7 text-gray-300"}>
                    {
                      "Do not recolour the logo outside the approved colour, white, and grey versions."
                    }
                  </p>
                </div>
                <div className={"flex gap-3"}>
                  <svg
                    xmlns={"http://www.w3.org/2000/svg"}
                    width={"22"}
                    height={"22"}
                    viewBox={"0 0 24 24"}
                    fill={"none"}
                    stroke={"currentColor"}
                    strokeWidth={"2"}
                    strokeLinecap={"round"}
                    strokeLinejoin={"round"}
                    className={
                      "tabler-icon tabler-icon-x mt-0.5 flex-shrink-0 text-red-400"
                    }
                  >
                    <path d={"M18 6l-12 12"} />
                    <path d={"M6 6l12 12"} />
                  </svg>
                  <p className={"m-0 leading-7 text-gray-300"}>
                    {
                      "Do not rearrange, crop, or place the logo where it becomes hard to read."
                    }
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className={"mt-14"}>
            <div className={"mb-6 flex items-center gap-3"}>
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"28"}
                height={"28"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                className={"tabler-icon tabler-icon-palette text-[#FF6700]"}
              >
                <path
                  d={
                    "M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"
                  }
                />
                <path d={"M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
                <path d={"M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
                <path d={"M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"} />
              </svg>
              <h2 className={"m-0 text-2xl font-bold text-white"}>
                {"Colour"}
              </h2>
            </div>
            <div
              className={
                "m_2415a157 mantine-SimpleGrid-root __m__-_R_17b5fivftb_"
              }
            >
              <div
                style={
                  {
                    "--card-padding": "var(--mantine-spacing-lg)",
                  } as CSSProperties
                }
                className={
                  "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
                }
              >
                <div
                  className={
                    "mb-5 flex h-28 items-end rounded-lg p-4 text-white"
                  }
                  style={{ backgroundColor: "#FF6700" } as CSSProperties}
                >
                  <span className={"text-sm font-black uppercase"}>
                    {"Accent"}
                  </span>
                </div>
                <div className={"flex items-center justify-between gap-3"}>
                  <span className={"font-semibold text-white"}>{"Accent"}</span>
                  <code
                    className={
                      "rounded bg-white/10 px-2 py-1 text-sm text-gray-200"
                    }
                  >
                    {"#FF6700"}
                  </code>
                </div>
              </div>
              <div
                style={
                  {
                    "--card-padding": "var(--mantine-spacing-lg)",
                  } as CSSProperties
                }
                className={
                  "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
                }
              >
                <div
                  className={
                    "mb-5 flex h-28 items-end rounded-lg p-4 text-white"
                  }
                  style={{ backgroundColor: "#242424" } as CSSProperties}
                >
                  <span className={"text-sm font-black uppercase"}>
                    {"Dark"}
                  </span>
                </div>
                <div className={"flex items-center justify-between gap-3"}>
                  <span className={"font-semibold text-white"}>{"Dark"}</span>
                  <code
                    className={
                      "rounded bg-white/10 px-2 py-1 text-sm text-gray-200"
                    }
                  >
                    {"#242424"}
                  </code>
                </div>
              </div>
              <div
                style={
                  {
                    "--card-padding": "var(--mantine-spacing-lg)",
                  } as CSSProperties
                }
                className={
                  "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
                }
              >
                <div
                  className={
                    "mb-5 flex h-28 items-end rounded-lg p-4 text-[#242424]"
                  }
                  style={{ backgroundColor: "#FFFFFF" } as CSSProperties}
                >
                  <span className={"text-sm font-black uppercase"}>
                    {"White"}
                  </span>
                </div>
                <div className={"flex items-center justify-between gap-3"}>
                  <span className={"font-semibold text-white"}>{"White"}</span>
                  <code
                    className={
                      "rounded bg-white/10 px-2 py-1 text-sm text-gray-200"
                    }
                  >
                    {"#FFFFFF"}
                  </code>
                </div>
              </div>
            </div>
            <p className={"mt-4 max-w-3xl text-sm leading-6 text-gray-400"}>
              {
                "Supporting neutrals may be used for UI depth, borders, and muted text, but the core brand palette should stay focused on accent, dark, and white."
              }
            </p>
          </section>
          <section className={"mt-14 grid gap-8 lg:grid-cols-[0.8fr_1fr]"}>
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-xl)",
                } as CSSProperties
              }
              className={
                "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <div className={"mb-5 flex items-center gap-3"}>
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={"28"}
                  height={"28"}
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"2"}
                  strokeLinecap={"round"}
                  strokeLinejoin={"round"}
                  className={"tabler-icon tabler-icon-text-size text-[#FF6700]"}
                >
                  <path d={"M3 7v-2h13v2"} />
                  <path d={"M10 5v14"} />
                  <path d={"M12 19h-4"} />
                  <path d={"M15 13v-1h6v1"} />
                  <path d={"M18 12v7"} />
                  <path d={"M17 19h2"} />
                </svg>
                <h2 className={"m-0 text-2xl font-bold text-white"}>
                  {"Typography"}
                </h2>
              </div>
              <p className={"m-0 text-lg leading-8 text-gray-300"}>
                {"The primary typeface is"}{" "}
                <strong className={"text-white"}>{"Plus Jakarta Sans"}</strong>
                {
                  ". Use it for headings, body copy, buttons, and interface text."
                }
              </p>
              <p className={"mb-0 mt-4 leading-7 text-gray-400"}>
                {
                  "Keep the typography clean, modern, and readable. Use confident weights for hierarchy rather than decorative styling."
                }
              </p>
            </div>
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-xl)",
                } as CSSProperties
              }
              className={
                "!rounded-lg border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <h2 className={"m-0 text-2xl font-bold text-white"}>
                {"Voice & References"}
              </h2>
              <div className={"mt-6 grid gap-4"}>
                <div>
                  <h3 className={"m-0 text-base font-bold text-white"}>
                    {"Tone"}
                  </h3>
                  <p className={"mb-0 mt-2 leading-7 text-gray-400"}>
                    {
                      "Confident, technical, direct, and useful. Avoid hype when a clear product benefit says more."
                    }
                  </p>
                </div>
                <div>
                  <h3 className={"m-0 text-base font-bold text-white"}>
                    {"Name"}
                  </h3>
                  <p className={"mb-0 mt-2 leading-7 text-gray-400"}>
                    {"Refer to the brand as "}
                    <strong>{"JG Scripts"}</strong>
                    {"."}
                  </p>
                </div>
                <div>
                  <h3 className={"m-0 text-base font-bold text-white"}>
                    {"Affiliations"}
                  </h3>
                  <p className={"mb-0 mt-2 leading-7 text-gray-400"}>
                    {
                      "Do not imply affiliation with Rockstar, Take-Two, Cfx.re, FiveM, or Tebex unless the relationship is accurate and legally required."
                    }
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
