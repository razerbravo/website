import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

export default function SupportPage() {
  return (
    <>
      <div
        className={
          "relative isolate w-full overflow-hidden mt-[-400px] px-3 pt-[450px]"
        }
      >
        <Image
          alt={""}
          loading={"lazy"}
          width={3000}
          height={1234}
          decoding={"async"}
          className={
            "absolute left-1/2 top-0 -z-10 h-[800px] w-[3000px] max-w-none -translate-x-1/2 object-fill"
          }
          style={{ color: "transparent" } as CSSProperties}
          sizes={"3000px"}
          src={"/assets/media/hero-new-subtle.webp"}
          unoptimized
        />
        <div
          style={
            {
              maxWidth: "calc(93.75rem * var(--mantine-scale))",
            } as CSSProperties
          }
          className={"relative m_7485cace mantine-Container-root"}
          data-strategy={"block"}
        >
          <h1
            className={
              "text-[60px] text-center font-bold !text-white mt-0 mb-20 leading-[70px]"
            }
          >
            {"Support Center"}
          </h1>
          <div className={"flex flex-col gap-[50px] mb-10"}>
            <div>
              <h2
                className={"text-[25px] leading-[40px] font-bold !text-white"}
              >
                {"FAQs"}
              </h2>
              <p className={"text-[#888] text-sm"}>
                {"You've got questions? We've got answers."}
              </p>
              <div className={"mt-5"}>
                <div>
                  <div
                    className={
                      "mb-3 m_46b77525 mantine-InputWrapper-root mantine-TextInput-root"
                    }
                    data-size={"lg"}
                  >
                    <div
                      style={
                        {
                          "--input-height": "var(--input-height-lg)",
                          "--input-fz": "var(--mantine-font-size-lg)",
                        } as CSSProperties
                      }
                      className={
                        "qAWlQq_inputWrapper m_6c018570 mantine-Input-wrapper mantine-TextInput-wrapper"
                      }
                      data-variant={"default"}
                      data-size={"lg"}
                      data-with-left-section={"true"}
                    >
                      <div
                        data-position={"left"}
                        className={
                          "qAWlQq_inputSection m_82577fc2 mantine-Input-section mantine-TextInput-section"
                        }
                      >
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
                          className={"tabler-icon tabler-icon-search"}
                        >
                          <path
                            d={"M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"}
                          />
                          <path d={"M21 21l-6 -6"} />
                        </svg>
                      </div>
                      <input
                        className={
                          "qAWlQq_input m_8fb7ebe7 mantine-Input-input mantine-TextInput-input"
                        }
                        data-variant={"default"}
                        type={"search"}
                        placeholder={"Search for an FAQ"}
                        aria-invalid={"false"}
                        id={"mantine-_R_1rb5fivftb_"}
                        defaultValue={""}
                      />
                    </div>
                  </div>
                  <div
                    style={
                      { "--accordion-chevron-size": "auto" } as CSSProperties
                    }
                    className={"m_9bdbb667 mantine-Accordion-root"}
                    data-variant={"contained"}
                    id={"mantine-_R_2rb5fivftb_"}
                    data-accordion={"true"}
                  >
                    <div
                      className={
                        "m_1f921b3b m_9bd7b098 mantine-Accordion-item bg-[rgb(35,35,35)] border-[#333]"
                      }
                    >
                      <button
                        className={
                          "mantine-focus-auto m_4271d21b m_4ba585b8 mantine-Accordion-control m_87cf2631 mantine-UnstyledButton-root"
                        }
                        data-accordion-control={"true"}
                        data-chevron-position={"right"}
                        type={"button"}
                        aria-expanded={"false"}
                        aria-controls={"mantine-_R_2rb5fivftb_-panel-0"}
                        id={"mantine-_R_2rb5fivftb_-control-0"}
                      >
                        <span
                          className={"m_3f35ae96 mantine-Accordion-chevron"}
                          data-position={"right"}
                        >
                          <svg
                            viewBox={"0 0 15 15"}
                            fill={"none"}
                            xmlns={"http://www.w3.org/2000/svg"}
                            style={
                              {
                                width: "calc(1rem * var(--mantine-scale))",
                                height: "calc(1rem * var(--mantine-scale))",
                                display: "block",
                              } as CSSProperties
                            }
                          >
                            <path
                              d={
                                "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
                              }
                              fill={"currentColor"}
                              fillRule={"evenodd"}
                              clipRule={"evenodd"}
                            />
                          </svg>
                        </span>
                        <span className={"m_df3ffa0f mantine-Accordion-label"}>
                          <div
                            className={"!flex items-center gap-2 text-[17px]"}
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"24"}
                              height={"24"}
                              viewBox={"0 0 24 24"}
                              fill={"currentColor"}
                              stroke={"none"}
                              className={
                                "tabler-icon tabler-icon-help-circle-filled flex-shrink-0"
                              }
                            >
                              <path
                                d={
                                  "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 13a1 1 0 0 0 -.993 .883l-.007 .117l.007 .127a1 1 0 0 0 1.986 0l.007 -.117l-.007 -.127a1 1 0 0 0 -.993 -.883zm1.368 -6.673a2.98 2.98 0 0 0 -3.631 .728a1 1 0 0 0 1.44 1.383l.171 -.18a.98 .98 0 0 1 1.11 -.15a1 1 0 0 1 -.34 1.886l-.232 .012a1 1 0 0 0 .111 1.994a3 3 0 0 0 1.371 -5.673z"
                                }
                              />
                            </svg>
                            <div>
                              {"Where do I download my script after purchase?"}
                            </div>
                          </div>
                        </span>
                      </button>
                      <div
                        style={
                          {
                            boxSizing: "border-box",
                            opacity: "0",
                            transition: "opacity 200ms ease",
                            height: "0",
                            overflow: "hidden",
                            display: "none",
                          } as CSSProperties
                        }
                        className={"m_df78851f mantine-Accordion-panel"}
                        aria-hidden={"true"}
                        role={"region"}
                        id={"mantine-_R_2rb5fivftb_-panel-0"}
                        aria-labelledby={"mantine-_R_2rb5fivftb_-control-0"}
                        inert
                      >
                        <div className={"m_4ba554d4 mantine-Accordion-content"}>
                          <div className={"flex flex-col gap-3"}>
                            <p>
                              {
                                "Immediately after purchase, your asset(s) will be available in the Cfx.re Portal of the account you logged into the store with. You can access Portal by going to"
                              }{" "}
                              <a
                                target={"_blank"}
                                className={"underline"}
                                href={"https://portal.cfx.re"}
                              >
                                {"portal.cfx.re"}
                              </a>
                              {"."}
                            </p>
                            <p>
                              {
                                "You can also see a more a picture guided overview on how to get started with any of our scripts here:"
                              }{" "}
                              <a
                                target={"_blank"}
                                className={"underline"}
                                href={
                                  "https://docs.jgscripts.com/claim-purchase"
                                }
                              >
                                {
                                  "Claiming a purchase from the JG Scripts Store"
                                }
                              </a>
                              {"."}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={
                        "m_1f921b3b m_9bd7b098 mantine-Accordion-item bg-[rgb(35,35,35)] border-[#333]"
                      }
                    >
                      <button
                        className={
                          "mantine-focus-auto m_4271d21b m_4ba585b8 mantine-Accordion-control m_87cf2631 mantine-UnstyledButton-root"
                        }
                        data-accordion-control={"true"}
                        data-chevron-position={"right"}
                        type={"button"}
                        aria-expanded={"false"}
                        aria-controls={"mantine-_R_2rb5fivftb_-panel-1"}
                        id={"mantine-_R_2rb5fivftb_-control-1"}
                      >
                        <span
                          className={"m_3f35ae96 mantine-Accordion-chevron"}
                          data-position={"right"}
                        >
                          <svg
                            viewBox={"0 0 15 15"}
                            fill={"none"}
                            xmlns={"http://www.w3.org/2000/svg"}
                            style={
                              {
                                width: "calc(1rem * var(--mantine-scale))",
                                height: "calc(1rem * var(--mantine-scale))",
                                display: "block",
                              } as CSSProperties
                            }
                          >
                            <path
                              d={
                                "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
                              }
                              fill={"currentColor"}
                              fillRule={"evenodd"}
                              clipRule={"evenodd"}
                            />
                          </svg>
                        </span>
                        <span className={"m_df3ffa0f mantine-Accordion-label"}>
                          <div
                            className={"!flex items-center gap-2 text-[17px]"}
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"24"}
                              height={"24"}
                              viewBox={"0 0 24 24"}
                              fill={"currentColor"}
                              stroke={"none"}
                              className={
                                "tabler-icon tabler-icon-help-circle-filled flex-shrink-0"
                              }
                            >
                              <path
                                d={
                                  "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 13a1 1 0 0 0 -.993 .883l-.007 .117l.007 .127a1 1 0 0 0 1.986 0l.007 -.117l-.007 -.127a1 1 0 0 0 -.993 -.883zm1.368 -6.673a2.98 2.98 0 0 0 -3.631 .728a1 1 0 0 0 1.44 1.383l.171 -.18a.98 .98 0 0 1 1.11 -.15a1 1 0 0 1 -.34 1.886l-.232 .012a1 1 0 0 0 .111 1.994a3 3 0 0 0 1.371 -5.673z"
                                }
                              />
                            </svg>
                            <div>
                              {"How do I install the script onto my server?"}
                            </div>
                          </div>
                        </span>
                      </button>
                      <div
                        style={
                          {
                            boxSizing: "border-box",
                            opacity: "0",
                            transition: "opacity 200ms ease",
                            height: "0",
                            overflow: "hidden",
                            display: "none",
                          } as CSSProperties
                        }
                        className={"m_df78851f mantine-Accordion-panel"}
                        aria-hidden={"true"}
                        role={"region"}
                        id={"mantine-_R_2rb5fivftb_-panel-1"}
                        aria-labelledby={"mantine-_R_2rb5fivftb_-control-1"}
                        inert
                      >
                        <div className={"m_4ba554d4 mantine-Accordion-content"}>
                          <p>
                            {
                              "We have written detailed installation guides on our docs, for all of our scripts:"
                            }{" "}
                            <a
                              href={"https://docs.jgscripts.com"}
                              target={"_blank"}
                              className={"underline"}
                            >
                              {"docs.jgscripts.com"}
                            </a>
                            {"."}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div
                      className={
                        "m_1f921b3b m_9bd7b098 mantine-Accordion-item bg-[rgb(35,35,35)] border-[#333]"
                      }
                    >
                      <button
                        className={
                          "mantine-focus-auto m_4271d21b m_4ba585b8 mantine-Accordion-control m_87cf2631 mantine-UnstyledButton-root"
                        }
                        data-accordion-control={"true"}
                        data-chevron-position={"right"}
                        type={"button"}
                        aria-expanded={"false"}
                        aria-controls={"mantine-_R_2rb5fivftb_-panel-2"}
                        id={"mantine-_R_2rb5fivftb_-control-2"}
                      >
                        <span
                          className={"m_3f35ae96 mantine-Accordion-chevron"}
                          data-position={"right"}
                        >
                          <svg
                            viewBox={"0 0 15 15"}
                            fill={"none"}
                            xmlns={"http://www.w3.org/2000/svg"}
                            style={
                              {
                                width: "calc(1rem * var(--mantine-scale))",
                                height: "calc(1rem * var(--mantine-scale))",
                                display: "block",
                              } as CSSProperties
                            }
                          >
                            <path
                              d={
                                "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
                              }
                              fill={"currentColor"}
                              fillRule={"evenodd"}
                              clipRule={"evenodd"}
                            />
                          </svg>
                        </span>
                        <span className={"m_df3ffa0f mantine-Accordion-label"}>
                          <div
                            className={"!flex items-center gap-2 text-[17px]"}
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"24"}
                              height={"24"}
                              viewBox={"0 0 24 24"}
                              fill={"currentColor"}
                              stroke={"none"}
                              className={
                                "tabler-icon tabler-icon-help-circle-filled flex-shrink-0"
                              }
                            >
                              <path
                                d={
                                  "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 13a1 1 0 0 0 -.993 .883l-.007 .117l.007 .127a1 1 0 0 0 1.986 0l.007 -.117l-.007 -.127a1 1 0 0 0 -.993 -.883zm1.368 -6.673a2.98 2.98 0 0 0 -3.631 .728a1 1 0 0 0 1.44 1.383l.171 -.18a.98 .98 0 0 1 1.11 -.15a1 1 0 0 1 -.34 1.886l-.232 .012a1 1 0 0 0 .111 1.994a3 3 0 0 0 1.371 -5.673z"
                                }
                              />
                            </svg>
                            <div>{"Can I get a refund?"}</div>
                          </div>
                        </span>
                      </button>
                      <div
                        style={
                          {
                            boxSizing: "border-box",
                            opacity: "0",
                            transition: "opacity 200ms ease",
                            height: "0",
                            overflow: "hidden",
                            display: "none",
                          } as CSSProperties
                        }
                        className={"m_df78851f mantine-Accordion-panel"}
                        aria-hidden={"true"}
                        role={"region"}
                        id={"mantine-_R_2rb5fivftb_-panel-2"}
                        aria-labelledby={"mantine-_R_2rb5fivftb_-control-2"}
                        inert
                      >
                        <div className={"m_4ba554d4 mantine-Accordion-content"}>
                          <div className={"flex flex-col gap-3"}>
                            <p>
                              {
                                "Absolutely, we offer a 7 day money-back guarantee in case you change your mind, or something goes wrong with your purchase. In some select cases, we can also offer a refund after 7 days in case there is something we cannot fix, or you are unable to get the script working despite our best efforts."
                              }
                            </p>
                            <p>
                              {
                                "Please note, JG+ Subscriptions are not eligible for refunds."
                              }
                            </p>
                            <p>
                              {
                                "This is subject to our refund terms and conditions;"
                              }{" "}
                              <Link className={"underline"} href={"/refunds"}>
                                {"found here"}
                              </Link>
                              {"."}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={
                        "m_1f921b3b m_9bd7b098 mantine-Accordion-item bg-[rgb(35,35,35)] border-[#333]"
                      }
                    >
                      <button
                        className={
                          "mantine-focus-auto m_4271d21b m_4ba585b8 mantine-Accordion-control m_87cf2631 mantine-UnstyledButton-root"
                        }
                        data-accordion-control={"true"}
                        data-chevron-position={"right"}
                        type={"button"}
                        aria-expanded={"false"}
                        aria-controls={"mantine-_R_2rb5fivftb_-panel-3"}
                        id={"mantine-_R_2rb5fivftb_-control-3"}
                      >
                        <span
                          className={"m_3f35ae96 mantine-Accordion-chevron"}
                          data-position={"right"}
                        >
                          <svg
                            viewBox={"0 0 15 15"}
                            fill={"none"}
                            xmlns={"http://www.w3.org/2000/svg"}
                            style={
                              {
                                width: "calc(1rem * var(--mantine-scale))",
                                height: "calc(1rem * var(--mantine-scale))",
                                display: "block",
                              } as CSSProperties
                            }
                          >
                            <path
                              d={
                                "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
                              }
                              fill={"currentColor"}
                              fillRule={"evenodd"}
                              clipRule={"evenodd"}
                            />
                          </svg>
                        </span>
                        <span className={"m_df3ffa0f mantine-Accordion-label"}>
                          <div
                            className={"!flex items-center gap-2 text-[17px]"}
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"24"}
                              height={"24"}
                              viewBox={"0 0 24 24"}
                              fill={"currentColor"}
                              stroke={"none"}
                              className={
                                "tabler-icon tabler-icon-help-circle-filled flex-shrink-0"
                              }
                            >
                              <path
                                d={
                                  "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 13a1 1 0 0 0 -.993 .883l-.007 .117l.007 .127a1 1 0 0 0 1.986 0l.007 -.117l-.007 -.127a1 1 0 0 0 -.993 -.883zm1.368 -6.673a2.98 2.98 0 0 0 -3.631 .728a1 1 0 0 0 1.44 1.383l.171 -.18a.98 .98 0 0 1 1.11 -.15a1 1 0 0 1 -.34 1.886l-.232 .012a1 1 0 0 0 .111 1.994a3 3 0 0 0 1.371 -5.673z"
                                }
                              />
                            </svg>
                            <div>
                              {"Can I transfer the script to my friend?"}
                            </div>
                          </div>
                        </span>
                      </button>
                      <div
                        style={
                          {
                            boxSizing: "border-box",
                            opacity: "0",
                            transition: "opacity 200ms ease",
                            height: "0",
                            overflow: "hidden",
                            display: "none",
                          } as CSSProperties
                        }
                        className={"m_df78851f mantine-Accordion-panel"}
                        aria-hidden={"true"}
                        role={"region"}
                        id={"mantine-_R_2rb5fivftb_-panel-3"}
                        aria-labelledby={"mantine-_R_2rb5fivftb_-control-3"}
                        inert
                      >
                        <div className={"m_4ba554d4 mantine-Accordion-content"}>
                          {
                            "Yes, you can transfer the script ONCE to another Cfx.re Keymaster of your choice after purchase. After the transfer, the script is now locked inside of that account forever. There are no tools provided to us to get the script back to you after this has been done. If you are looking to buy for a friend, we highly recommend using the 'Gift Package' option."
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      className={
                        "m_1f921b3b m_9bd7b098 mantine-Accordion-item bg-[rgb(35,35,35)] border-[#333]"
                      }
                    >
                      <button
                        className={
                          "mantine-focus-auto m_4271d21b m_4ba585b8 mantine-Accordion-control m_87cf2631 mantine-UnstyledButton-root"
                        }
                        data-accordion-control={"true"}
                        data-chevron-position={"right"}
                        type={"button"}
                        aria-expanded={"false"}
                        aria-controls={"mantine-_R_2rb5fivftb_-panel-4"}
                        id={"mantine-_R_2rb5fivftb_-control-4"}
                      >
                        <span
                          className={"m_3f35ae96 mantine-Accordion-chevron"}
                          data-position={"right"}
                        >
                          <svg
                            viewBox={"0 0 15 15"}
                            fill={"none"}
                            xmlns={"http://www.w3.org/2000/svg"}
                            style={
                              {
                                width: "calc(1rem * var(--mantine-scale))",
                                height: "calc(1rem * var(--mantine-scale))",
                                display: "block",
                              } as CSSProperties
                            }
                          >
                            <path
                              d={
                                "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
                              }
                              fill={"currentColor"}
                              fillRule={"evenodd"}
                              clipRule={"evenodd"}
                            />
                          </svg>
                        </span>
                        <span className={"m_df3ffa0f mantine-Accordion-label"}>
                          <div
                            className={"!flex items-center gap-2 text-[17px]"}
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"24"}
                              height={"24"}
                              viewBox={"0 0 24 24"}
                              fill={"currentColor"}
                              stroke={"none"}
                              className={
                                "tabler-icon tabler-icon-help-circle-filled flex-shrink-0"
                              }
                            >
                              <path
                                d={
                                  "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 13a1 1 0 0 0 -.993 .883l-.007 .117l.007 .127a1 1 0 0 0 1.986 0l.007 -.117l-.007 -.127a1 1 0 0 0 -.993 -.883zm1.368 -6.673a2.98 2.98 0 0 0 -3.631 .728a1 1 0 0 0 1.44 1.383l.171 -.18a.98 .98 0 0 1 1.11 -.15a1 1 0 0 1 -.34 1.886l-.232 .012a1 1 0 0 0 .111 1.994a3 3 0 0 0 1.371 -5.673z"
                                }
                              />
                            </svg>
                            <div>
                              {
                                "Can I buy an unencrypted (source available) version of a script?"
                              }
                            </div>
                          </div>
                        </span>
                      </button>
                      <div
                        style={
                          {
                            boxSizing: "border-box",
                            opacity: "0",
                            transition: "opacity 200ms ease",
                            height: "0",
                            overflow: "hidden",
                            display: "none",
                          } as CSSProperties
                        }
                        className={"m_df78851f mantine-Accordion-panel"}
                        aria-hidden={"true"}
                        role={"region"}
                        id={"mantine-_R_2rb5fivftb_-panel-4"}
                        aria-labelledby={"mantine-_R_2rb5fivftb_-control-4"}
                        inert
                      >
                        <div className={"m_4ba554d4 mantine-Accordion-content"}>
                          {
                            "We do not offer any fully source available versions of our scripts. All our scripts by default come included with an source available bridge that contains all framework-related events and un-encrypted function files which include many various functions that can be customized or edited to your liking."
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      className={
                        "m_1f921b3b m_9bd7b098 mantine-Accordion-item bg-[rgb(35,35,35)] border-[#333]"
                      }
                    >
                      <button
                        className={
                          "mantine-focus-auto m_4271d21b m_4ba585b8 mantine-Accordion-control m_87cf2631 mantine-UnstyledButton-root"
                        }
                        data-accordion-control={"true"}
                        data-chevron-position={"right"}
                        type={"button"}
                        aria-expanded={"false"}
                        aria-controls={"mantine-_R_2rb5fivftb_-panel-5"}
                        id={"mantine-_R_2rb5fivftb_-control-5"}
                      >
                        <span
                          className={"m_3f35ae96 mantine-Accordion-chevron"}
                          data-position={"right"}
                        >
                          <svg
                            viewBox={"0 0 15 15"}
                            fill={"none"}
                            xmlns={"http://www.w3.org/2000/svg"}
                            style={
                              {
                                width: "calc(1rem * var(--mantine-scale))",
                                height: "calc(1rem * var(--mantine-scale))",
                                display: "block",
                              } as CSSProperties
                            }
                          >
                            <path
                              d={
                                "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
                              }
                              fill={"currentColor"}
                              fillRule={"evenodd"}
                              clipRule={"evenodd"}
                            />
                          </svg>
                        </span>
                        <span className={"m_df3ffa0f mantine-Accordion-label"}>
                          <div
                            className={"!flex items-center gap-2 text-[17px]"}
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"24"}
                              height={"24"}
                              viewBox={"0 0 24 24"}
                              fill={"currentColor"}
                              stroke={"none"}
                              className={
                                "tabler-icon tabler-icon-help-circle-filled flex-shrink-0"
                              }
                            >
                              <path
                                d={
                                  "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 13a1 1 0 0 0 -.993 .883l-.007 .117l.007 .127a1 1 0 0 0 1.986 0l.007 -.117l-.007 -.127a1 1 0 0 0 -.993 -.883zm1.368 -6.673a2.98 2.98 0 0 0 -3.631 .728a1 1 0 0 0 1.44 1.383l.171 -.18a.98 .98 0 0 1 1.11 -.15a1 1 0 0 1 -.34 1.886l-.232 .012a1 1 0 0 0 .111 1.994a3 3 0 0 0 1.371 -5.673z"
                                }
                              />
                            </svg>
                            <div>
                              {
                                "What frameworks are your scripts compatible with?"
                              }
                            </div>
                          </div>
                        </span>
                      </button>
                      <div
                        style={
                          {
                            boxSizing: "border-box",
                            opacity: "0",
                            transition: "opacity 200ms ease",
                            height: "0",
                            overflow: "hidden",
                            display: "none",
                          } as CSSProperties
                        }
                        className={"m_df78851f mantine-Accordion-panel"}
                        aria-hidden={"true"}
                        role={"region"}
                        id={"mantine-_R_2rb5fivftb_-panel-5"}
                        aria-labelledby={"mantine-_R_2rb5fivftb_-control-5"}
                        inert
                      >
                        <div className={"m_4ba554d4 mantine-Accordion-content"}>
                          {
                            "The purchase page of the script will outline which framework(s) it is compatible with. Our scripts are typically compatible with QBCore, Qbox & ESX Legacy (v1.3 or later)."
                          }
                        </div>
                      </div>
                    </div>
                    <div
                      className={
                        "m_1f921b3b m_9bd7b098 mantine-Accordion-item bg-[rgb(35,35,35)] border-[#333]"
                      }
                    >
                      <button
                        className={
                          "mantine-focus-auto m_4271d21b m_4ba585b8 mantine-Accordion-control m_87cf2631 mantine-UnstyledButton-root"
                        }
                        data-accordion-control={"true"}
                        data-chevron-position={"right"}
                        type={"button"}
                        aria-expanded={"false"}
                        aria-controls={"mantine-_R_2rb5fivftb_-panel-6"}
                        id={"mantine-_R_2rb5fivftb_-control-6"}
                      >
                        <span
                          className={"m_3f35ae96 mantine-Accordion-chevron"}
                          data-position={"right"}
                        >
                          <svg
                            viewBox={"0 0 15 15"}
                            fill={"none"}
                            xmlns={"http://www.w3.org/2000/svg"}
                            style={
                              {
                                width: "calc(1rem * var(--mantine-scale))",
                                height: "calc(1rem * var(--mantine-scale))",
                                display: "block",
                              } as CSSProperties
                            }
                          >
                            <path
                              d={
                                "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
                              }
                              fill={"currentColor"}
                              fillRule={"evenodd"}
                              clipRule={"evenodd"}
                            />
                          </svg>
                        </span>
                        <span className={"m_df3ffa0f mantine-Accordion-label"}>
                          <div
                            className={"!flex items-center gap-2 text-[17px]"}
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"24"}
                              height={"24"}
                              viewBox={"0 0 24 24"}
                              fill={"currentColor"}
                              stroke={"none"}
                              className={
                                "tabler-icon tabler-icon-help-circle-filled flex-shrink-0"
                              }
                            >
                              <path
                                d={
                                  "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 13a1 1 0 0 0 -.993 .883l-.007 .117l.007 .127a1 1 0 0 0 1.986 0l.007 -.117l-.007 -.127a1 1 0 0 0 -.993 -.883zm1.368 -6.673a2.98 2.98 0 0 0 -3.631 .728a1 1 0 0 0 1.44 1.383l.171 -.18a.98 .98 0 0 1 1.11 -.15a1 1 0 0 1 -.34 1.886l-.232 .012a1 1 0 0 0 .111 1.994a3 3 0 0 0 1.371 -5.673z"
                                }
                              />
                            </svg>
                            <div>{"How do I cancel my subscription?"}</div>
                          </div>
                        </span>
                      </button>
                      <div
                        style={
                          {
                            boxSizing: "border-box",
                            opacity: "0",
                            transition: "opacity 200ms ease",
                            height: "0",
                            overflow: "hidden",
                            display: "none",
                          } as CSSProperties
                        }
                        className={"m_df78851f mantine-Accordion-panel"}
                        aria-hidden={"true"}
                        role={"region"}
                        id={"mantine-_R_2rb5fivftb_-panel-6"}
                        aria-labelledby={"mantine-_R_2rb5fivftb_-control-6"}
                        inert
                      >
                        <div className={"m_4ba554d4 mantine-Accordion-content"}>
                          <div>
                            <p>
                              {
                                "You can cancel your JG+ subscription, you need to navigate to the Tebex Checkout website found here:"
                              }{" "}
                              <a
                                target={"_blank"}
                                className={"underline"}
                                href={
                                  "https://checkout.tebex.io/payment-history/login"
                                }
                              >
                                {"checkout.tebex.io/payment-history"}
                              </a>
                              {
                                '. After logging in, simply navigate to the "Subscriptions" tab to cancel your JG+ subscription.'
                              }
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={
                        "m_1f921b3b m_9bd7b098 mantine-Accordion-item bg-[rgb(35,35,35)] border-[#333]"
                      }
                    >
                      <button
                        className={
                          "mantine-focus-auto m_4271d21b m_4ba585b8 mantine-Accordion-control m_87cf2631 mantine-UnstyledButton-root"
                        }
                        data-accordion-control={"true"}
                        data-chevron-position={"right"}
                        type={"button"}
                        aria-expanded={"false"}
                        aria-controls={"mantine-_R_2rb5fivftb_-panel-7"}
                        id={"mantine-_R_2rb5fivftb_-control-7"}
                      >
                        <span
                          className={"m_3f35ae96 mantine-Accordion-chevron"}
                          data-position={"right"}
                        >
                          <svg
                            viewBox={"0 0 15 15"}
                            fill={"none"}
                            xmlns={"http://www.w3.org/2000/svg"}
                            style={
                              {
                                width: "calc(1rem * var(--mantine-scale))",
                                height: "calc(1rem * var(--mantine-scale))",
                                display: "block",
                              } as CSSProperties
                            }
                          >
                            <path
                              d={
                                "M3.13523 6.15803C3.3241 5.95657 3.64052 5.94637 3.84197 6.13523L7.5 9.56464L11.158 6.13523C11.3595 5.94637 11.6759 5.95657 11.8648 6.15803C12.0536 6.35949 12.0434 6.67591 11.842 6.86477L7.84197 10.6148C7.64964 10.7951 7.35036 10.7951 7.15803 10.6148L3.15803 6.86477C2.95657 6.67591 2.94637 6.35949 3.13523 6.15803Z"
                              }
                              fill={"currentColor"}
                              fillRule={"evenodd"}
                              clipRule={"evenodd"}
                            />
                          </svg>
                        </span>
                        <span className={"m_df3ffa0f mantine-Accordion-label"}>
                          <div
                            className={"!flex items-center gap-2 text-[17px]"}
                          >
                            <svg
                              xmlns={"http://www.w3.org/2000/svg"}
                              width={"24"}
                              height={"24"}
                              viewBox={"0 0 24 24"}
                              fill={"currentColor"}
                              stroke={"none"}
                              className={
                                "tabler-icon tabler-icon-help-circle-filled flex-shrink-0"
                              }
                            >
                              <path
                                d={
                                  "M12 2c5.523 0 10 4.477 10 10a10 10 0 0 1 -19.995 .324l-.005 -.324l.004 -.28c.148 -5.393 4.566 -9.72 9.996 -9.72zm0 13a1 1 0 0 0 -.993 .883l-.007 .117l.007 .127a1 1 0 0 0 1.986 0l.007 -.117l-.007 -.127a1 1 0 0 0 -.993 -.883zm1.368 -6.673a2.98 2.98 0 0 0 -3.631 .728a1 1 0 0 0 1.44 1.383l.171 -.18a.98 .98 0 0 1 1.11 -.15a1 1 0 0 1 -.34 1.886l-.232 .012a1 1 0 0 0 .111 1.994a3 3 0 0 0 1.371 -5.673z"
                                }
                              />
                            </svg>
                            <div>
                              {"How do I contact you if I need further help?"}
                            </div>
                          </div>
                        </span>
                      </button>
                      <div
                        style={
                          {
                            boxSizing: "border-box",
                            opacity: "0",
                            transition: "opacity 200ms ease",
                            height: "0",
                            overflow: "hidden",
                            display: "none",
                          } as CSSProperties
                        }
                        className={"m_df78851f mantine-Accordion-panel"}
                        aria-hidden={"true"}
                        role={"region"}
                        id={"mantine-_R_2rb5fivftb_-panel-7"}
                        aria-labelledby={"mantine-_R_2rb5fivftb_-control-7"}
                        inert
                      >
                        <div className={"m_4ba554d4 mantine-Accordion-content"}>
                          {
                            "We have a large support team active 7 days a week. We offer support primarily through our Discord (discord.gg/jgscripts), but we can also provide support via email: support@jgscripts.com"
                          }
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2
                className={"text-[25px] leading-[40px] font-bold !text-white"}
              >
                {"Documentation"}
              </h2>
              <p className={"text-[#888] text-sm"}>
                {
                  "Whether you're looking for installation guides, integrations help, API documentation or need help troubleshooting, the JG Docs has it all."
                }
              </p>
              <div
                className={
                  "mt-5 w-full p-[25px] bg-gradient-to-br from-orange-600 to-orange-950 rounded-xl shadow-2xl flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center"
                }
              >
                <div className={"flex flex-col gap-2"}>
                  <div
                    style={
                      {
                        "--badge-bg": "var(--mantine-color-white)",
                        "--badge-color": "var(--mantine-color-myColor-filled)",
                        "--badge-bd":
                          "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                      } as CSSProperties
                    }
                    className={"m_347db0ec mantine-Badge-root"}
                    data-variant={"white"}
                  >
                    <span className={"m_5add502a mantine-Badge-label"}>
                      {"Recommended"}
                    </span>
                  </div>
                  <p className={"max-w-[600px]"}>
                    {
                      "All of our scripts include detailed guides available on-demand, with detailed installation instructions, feature guides, troubleshooting & integrations."
                    }
                  </p>
                </div>
                <a
                  style={
                    {
                      "--button-height": "var(--button-height-md)",
                      "--button-padding-x": "var(--button-padding-x-md)",
                      "--button-fz": "var(--mantine-font-size-md)",
                      "--button-bg": "var(--mantine-color-white)",
                      "--button-hover": "rgba(252, 252, 252, 1)",
                      "--button-color": "black",
                      "--button-bd":
                        "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                    } as CSSProperties
                  }
                  className={
                    "mantine-focus-auto mantine-active qAWlQq_button m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                  }
                  data-variant={"white"}
                  data-size={"md"}
                  target={"_blank"}
                  href={"https://docs.jgscripts.com"}
                >
                  <span className={"m_80f1301b mantine-Button-inner"}>
                    <span className={"m_811560b9 mantine-Button-label"}>
                      <div className={"!flex items-center gap-2"}>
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
                          className={"tabler-icon tabler-icon-link"}
                        >
                          <path d={"M9 15l6 -6"} />
                          <path
                            d={
                              "M11 6l.463 -.536a5 5 0 0 1 7.071 7.072l-.534 .464"
                            }
                          />
                          <path
                            d={
                              "M13 18l-.397 .534a5.068 5.068 0 0 1 -7.127 0a4.972 4.972 0 0 1 0 -7.071l.524 -.463"
                            }
                          />
                        </svg>
                        <span>{"View Docs"}</span>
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
                          className={"tabler-icon tabler-icon-arrow-up-right"}
                        >
                          <path d={"M17 7l-10 10"} />
                          <path d={"M8 7l9 0l0 9"} />
                        </svg>
                      </div>
                    </span>
                  </span>
                </a>
              </div>
            </div>
            <div>
              <h2
                className={"text-[25px] leading-[40px] font-bold !text-white"}
              >
                {"Still need help?"}
              </h2>
              <p className={"text-[#888] text-sm"}>
                {
                  "We've got you! Shoot us a message via Discord or email, and we'll get you up and running in no time."
                }
              </p>
              <div className={"grid grid-cols-1 gap-5 lg:grid-cols-2 mt-5"}>
                <div
                  className={
                    "w-full p-[40px] bg-gradient-to-br from-indigo-500 to-gray-950 rounded-xl shadow-2xl flex flex-col gap-5 justify-center items-center"
                  }
                >
                  <div
                    className={
                      "flex flex-col gap-2 justify-center items-center"
                    }
                  >
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      width={"60"}
                      height={"60"}
                      viewBox={"0 0 24 24"}
                      fill={"currentColor"}
                      stroke={"none"}
                      className={"tabler-icon tabler-icon-brand-discord-filled"}
                    >
                      <path
                        d={
                          "M14.983 3l.123 .006c2.014 .214 3.527 .672 4.966 1.673a1 1 0 0 1 .371 .488c1.876 5.315 2.373 9.987 1.451 12.28c-1.003 2.005 -2.606 3.553 -4.394 3.553c-.732 0 -1.693 -.968 -2.328 -2.045a21.512 21.512 0 0 0 2.103 -.493a1 1 0 1 0 -.55 -1.924c-3.32 .95 -6.13 .95 -9.45 0a1 1 0 0 0 -.55 1.924c.717 .204 1.416 .37 2.103 .494c-.635 1.075 -1.596 2.044 -2.328 2.044c-1.788 0 -3.391 -1.548 -4.428 -3.629c-.888 -2.217 -.39 -6.89 1.485 -12.204a1 1 0 0 1 .371 -.488c1.439 -1.001 2.952 -1.459 4.966 -1.673a1 1 0 0 1 .935 .435l.063 .107l.651 1.285l.137 -.016a12.97 12.97 0 0 1 2.643 0l.134 .016l.65 -1.284a1 1 0 0 1 .754 -.54l.122 -.009zm-5.983 7a2 2 0 0 0 -1.977 1.697l-.018 .154l-.005 .149l.005 .15a2 2 0 1 0 1.995 -2.15zm6 0a2 2 0 0 0 -1.977 1.697l-.018 .154l-.005 .149l.005 .15a2 2 0 1 0 1.995 -2.15z"
                        }
                      />
                    </svg>
                    <p className={"font-bold text-3xl text-center"}>
                      {"Discord"}
                    </p>
                    <p className={"text-center"}>
                      {
                        "The fastest way to get one-on-one support, 7 days a week."
                      }
                    </p>
                  </div>
                  <a
                    style={
                      {
                        "--button-height": "var(--button-height-md)",
                        "--button-padding-x": "var(--button-padding-x-md)",
                        "--button-fz": "var(--mantine-font-size-md)",
                        "--button-bg": "var(--mantine-color-white)",
                        "--button-hover": "rgba(252, 252, 252, 1)",
                        "--button-color": "black",
                        "--button-bd":
                          "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                      } as CSSProperties
                    }
                    className={
                      "mantine-focus-auto mantine-active qAWlQq_button m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                    }
                    data-variant={"white"}
                    data-size={"md"}
                    target={"_blank"}
                    href={"https://discord.gg/jgscripts"}
                  >
                    <span className={"m_80f1301b mantine-Button-inner"}>
                      <span className={"m_811560b9 mantine-Button-label"}>
                        <div className={"!flex items-center gap-2"}>
                          <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            width={"24"}
                            height={"24"}
                            viewBox={"0 0 24 24"}
                            fill={"currentColor"}
                            stroke={"none"}
                            className={
                              "tabler-icon tabler-icon-brand-discord-filled"
                            }
                          >
                            <path
                              d={
                                "M14.983 3l.123 .006c2.014 .214 3.527 .672 4.966 1.673a1 1 0 0 1 .371 .488c1.876 5.315 2.373 9.987 1.451 12.28c-1.003 2.005 -2.606 3.553 -4.394 3.553c-.732 0 -1.693 -.968 -2.328 -2.045a21.512 21.512 0 0 0 2.103 -.493a1 1 0 1 0 -.55 -1.924c-3.32 .95 -6.13 .95 -9.45 0a1 1 0 0 0 -.55 1.924c.717 .204 1.416 .37 2.103 .494c-.635 1.075 -1.596 2.044 -2.328 2.044c-1.788 0 -3.391 -1.548 -4.428 -3.629c-.888 -2.217 -.39 -6.89 1.485 -12.204a1 1 0 0 1 .371 -.488c1.439 -1.001 2.952 -1.459 4.966 -1.673a1 1 0 0 1 .935 .435l.063 .107l.651 1.285l.137 -.016a12.97 12.97 0 0 1 2.643 0l.134 .016l.65 -1.284a1 1 0 0 1 .754 -.54l.122 -.009zm-5.983 7a2 2 0 0 0 -1.977 1.697l-.018 .154l-.005 .149l.005 .15a2 2 0 1 0 1.995 -2.15zm6 0a2 2 0 0 0 -1.977 1.697l-.018 .154l-.005 .149l.005 .15a2 2 0 1 0 1.995 -2.15z"
                              }
                            />
                          </svg>
                          <span>{"Join Discord"}</span>
                        </div>
                      </span>
                    </span>
                  </a>
                </div>
                <div
                  className={
                    "w-full p-[40px] bg-white/5 rounded-xl shadow-2xl flex flex-col gap-5 justify-center items-center"
                  }
                >
                  <div
                    className={
                      "flex flex-col gap-2 justify-center items-center"
                    }
                  >
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      width={"60"}
                      height={"60"}
                      viewBox={"0 0 24 24"}
                      fill={"none"}
                      stroke={"currentColor"}
                      strokeWidth={"2"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                      className={"tabler-icon tabler-icon-mail"}
                    >
                      <path
                        d={
                          "M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z"
                        }
                      />
                      <path d={"M3 7l9 6l9 -6"} />
                    </svg>
                    <p className={"font-bold text-3xl text-center"}>
                      {"Email"}
                    </p>
                    <p className={"text-center"}>
                      {"We will respond to queries within 3-5 working days."}
                    </p>
                  </div>
                  <button
                    style={
                      {
                        "--button-height": "var(--button-height-md)",
                        "--button-padding-x": "var(--button-padding-x-md)",
                        "--button-fz": "var(--mantine-font-size-md)",
                        "--button-bg": "var(--mantine-color-white)",
                        "--button-hover": "rgba(252, 252, 252, 1)",
                        "--button-color": "black",
                        "--button-bd":
                          "calc(0.0625rem * var(--mantine-scale)) solid transparent",
                      } as CSSProperties
                    }
                    className={
                      "mantine-focus-auto mantine-active qAWlQq_button m_77c9d27d mantine-Button-root m_87cf2631 mantine-UnstyledButton-root"
                    }
                    data-variant={"white"}
                    data-size={"md"}
                    type={"button"}
                    aria-label={"Copy support email"}
                  >
                    <span className={"m_80f1301b mantine-Button-inner"}>
                      <span className={"m_811560b9 mantine-Button-label"}>
                        <div className={"!flex items-center gap-2"}>
                          <span>
                            <span />
                          </span>
                          <svg
                            xmlns={"http://www.w3.org/2000/svg"}
                            width={"18"}
                            height={"18"}
                            viewBox={"0 0 24 24"}
                            fill={"none"}
                            stroke={"currentColor"}
                            strokeWidth={"2"}
                            strokeLinecap={"round"}
                            strokeLinejoin={"round"}
                            className={"tabler-icon tabler-icon-copy"}
                          >
                            <path
                              d={
                                "M7 7m0 2.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667z"
                              }
                            />
                            <path
                              d={
                                "M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"
                              }
                            />
                          </svg>
                        </div>
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
