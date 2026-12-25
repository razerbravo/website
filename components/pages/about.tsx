import Link from "next/link";
import type { CSSProperties } from "react";

export default function AboutPage() {
  return (
    <>
      <div
        style={
          { maxWidth: "calc(75rem * var(--mantine-scale))" } as CSSProperties
        }
        className={"m_7485cace mantine-Container-root"}
        data-strategy={"block"}
      >
        <div className={"mt-16 mb-16"}>
          <div className={"text-center mb-12"}>
            <h1
              className={
                "text-[44px] font-bold !text-white mt-0 !mb-4 leading-tight"
              }
            >
              {"About"}
            </h1>
          </div>
          <div
            style={
              { "--card-padding": "var(--mantine-spacing-xl)" } as CSSProperties
            }
            className={
              "bg-neutral-400 !rounded-2xl border border-[#2c2d31] mb-8 m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
            }
          >
            <h2 className={"text-2xl font-semibold !text-white mt-0 mb-4"}>
              {"Our Story"}
            </h2>
            <p className={"text-gray-300 mb-4 leading-relaxed"}>
              {
                "JG Scripts builds premium vehicle gameplay systems and server tools for FiveM roleplay servers. The company was founded by software developer James in 2022 and focuses on highly scalable vehicle systems such as JG Mechanic, JG Dealerships, JG Advanced Garages and JG HUD."
              }
            </p>
            <p className={"text-gray-300 mb-4 leading-relaxed"}>
              {"JG Scripts products are used by over"}{" "}
              <strong className={"text-white"}>{"8,000 FiveM servers"}</strong>{" "}
              {"worldwide and have achieved more than"}{" "}
              <strong className={"text-white"}>{"40,000 sales"}</strong>
              {
                ". Scripts are compatible with the major FiveM frameworks: QBCore, Qbox & ESX."
              }
            </p>
            <p className={"text-gray-300 leading-relaxed"}>
              {
                "We focus on performance, security and usability. Our systems are designed for large server populations, use secure server events, maintain low resmon usage, and feature modern intuitive user interfaces."
              }
            </p>
          </div>
          <h2 className={"text-2xl font-semibold !text-white mt-12 mb-6"}>
            {"Awards & Recognition"}
          </h2>
          <div
            className={
              "mb-8 m_2415a157 mantine-SimpleGrid-root __m__-_R_ilfivftb_"
            }
          >
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-lg)",
                } as CSSProperties
              }
              className={
                "!bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-transparent border border-amber-500/30 relative overflow-hidden m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <div
                className={
                  "absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-500/20 to-transparent rounded-bl-full"
                }
              />
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"40"}
                height={"40"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                className={"tabler-icon tabler-icon-trophy text-amber-400 mb-3"}
              >
                <path d={"M8 21l8 0"} />
                <path d={"M12 17l0 4"} />
                <path d={"M7 4l10 0"} />
                <path d={"M17 4v8a5 5 0 0 1 -10 0v-8"} />
                <path d={"M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"} />
                <path d={"M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"} />
              </svg>
              <h3 className={"text-lg font-semibold !text-white mt-0 mb-1"}>
                {"Top Creator 2024"}
              </h3>
              <p className={"text-amber-200/70 text-sm m-0 mb-2"}>{"Tebex"}</p>
              <p className={"text-gray-400 text-sm m-0"}>
                {
                  "Recognized as one of Tebex's top performing creators worldwide."
                }
              </p>
            </div>
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-lg)",
                } as CSSProperties
              }
              className={
                "!bg-gradient-to-br from-purple-500/10 via-fuchsia-500/5 to-transparent border border-purple-500/30 relative overflow-hidden m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <div
                className={
                  "absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-500/20 to-transparent rounded-bl-full"
                }
              />
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"40"}
                height={"40"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                className={
                  "tabler-icon tabler-icon-trophy text-purple-400 mb-3"
                }
              >
                <path d={"M8 21l8 0"} />
                <path d={"M12 17l0 4"} />
                <path d={"M7 4l10 0"} />
                <path d={"M17 4v8a5 5 0 0 1 -10 0v-8"} />
                <path d={"M5 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"} />
                <path d={"M19 9m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"} />
              </svg>
              <h3 className={"text-lg font-semibold !text-white mt-0 mb-1"}>
                {"Legends 2025"}
              </h3>
              <p className={"text-purple-200/70 text-sm m-0 mb-2"}>{"Tebex"}</p>
              <p className={"text-gray-400 text-sm m-0"}>
                {
                  "Awarded legendary status for exceptional contributions to the creator ecosystem."
                }
              </p>
            </div>
            <a
              style={
                {
                  "--card-padding": "var(--mantine-spacing-lg)",
                } as CSSProperties
              }
              className={
                "!bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent border border-blue-500/30 relative overflow-hidden hover:border-blue-400/50 transition-colors cursor-pointer m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
              href={
                "https://www.tebex.io/blog/post/tebex-creator-spotlight-jg-scripts-2"
              }
              target={"_blank"}
            >
              <div
                className={
                  "absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-bl-full"
                }
              />
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"40"}
                height={"40"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                className={"tabler-icon tabler-icon-bulb text-blue-400 mb-3"}
              >
                <path
                  d={"M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7"}
                />
                <path
                  d={
                    "M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3"
                  }
                />
                <path d={"M9.7 17l4.6 0"} />
              </svg>
              <h3 className={"text-lg font-semibold !text-white mt-0 mb-1"}>
                {"Creator Spotlight"}
              </h3>
              <p className={"text-blue-200/70 text-sm m-0 mb-2"}>
                {"Tebex Feature"}
              </p>
              <p className={"text-gray-400 text-sm m-0"}>
                {"Featured in Tebex's official Creator Spotlight series."}
              </p>
            </a>
          </div>
          <h2 className={"text-2xl font-semibold !text-white mt-12 mb-6"}>
            {"Why choose JG?"}
          </h2>
          <div
            className={
              "mb-8 m_2415a157 mantine-SimpleGrid-root __m__-_R_qlfivftb_"
            }
          >
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-lg)",
                } as CSSProperties
              }
              className={
                "bg-neutral-400 !rounded-2xl border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"32"}
                height={"32"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                className={
                  "tabler-icon tabler-icon-headset text-orange-500 mb-3"
                }
              >
                <path d={"M4 14v-3a8 8 0 1 1 16 0v3"} />
                <path d={"M18 19c0 1.657 -2.686 3 -6 3"} />
                <path
                  d={
                    "M4 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3z"
                  }
                />
                <path
                  d={
                    "M15 14a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2v-3z"
                  }
                />
              </svg>
              <h3 className={"text-lg font-semibold !text-white mt-0 mb-2"}>
                {"24/7 Support"}
              </h3>
              <p className={"text-gray-400 text-sm m-0"}>
                {
                  "Get help whenever you need it with our round-the-clock support team."
                }
              </p>
            </div>
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-lg)",
                } as CSSProperties
              }
              className={
                "bg-neutral-400 !rounded-2xl border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"32"}
                height={"32"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                className={
                  "tabler-icon tabler-icon-refresh text-orange-500 mb-3"
                }
              >
                <path d={"M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"} />
                <path d={"M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"} />
              </svg>
              <h3 className={"text-lg font-semibold !text-white mt-0 mb-2"}>
                {"Free Lifetime Updates"}
              </h3>
              <p className={"text-gray-400 text-sm m-0"}>
                {"All scripts include free updates forever - no extra cost."}
              </p>
            </div>
            <div
              style={
                {
                  "--card-padding": "var(--mantine-spacing-lg)",
                } as CSSProperties
              }
              className={
                "bg-neutral-400 !rounded-2xl border border-[#2c2d31] m_e615b15f mantine-Card-root m_1b7284a3 mantine-Paper-root"
              }
            >
              <svg
                xmlns={"http://www.w3.org/2000/svg"}
                width={"32"}
                height={"32"}
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"2"}
                strokeLinecap={"round"}
                strokeLinejoin={"round"}
                className={
                  "tabler-icon tabler-icon-shield-check text-orange-500 mb-3"
                }
              >
                <path
                  d={
                    "M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06"
                  }
                />
                <path d={"M15 19l2 2l4 -4"} />
              </svg>
              <h3 className={"text-lg font-semibold !text-white mt-0 mb-2"}>
                {"7 Day Money Back"}
              </h3>
              <p className={"text-gray-400 text-sm m-0"}>
                {"Not satisfied? Get a full refund within 7 days of purchase."}{" "}
                <Link href={"/refunds"}>{"Terms apply"}</Link>
                {"."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
