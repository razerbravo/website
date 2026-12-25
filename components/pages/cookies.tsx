import Link from "next/link";
import type { CSSProperties } from "react";

export default function CookiesPage() {
  return (
    <>
      <div
        style={
          { maxWidth: "calc(60rem * var(--mantine-scale))" } as CSSProperties
        }
        className={"m_7485cace mantine-Container-root"}
        data-strategy={"block"}
      >
        <article className={"terms-page my-12"}>
          <h1 className={"!text-white"}>{"Cookie Policy"}</h1>
          <p className={"text-sm text-gray-400"}>
            {"Last updated: 20 October 2026"}
          </p>
          <p>
            {
              "This policy explains how JG Software Ltd, trading as JG Scripts, uses cookies and similar technologies on jgscripts.com. It supplements our"
            }{" "}
            <Link href={"/privacy"}>{"Privacy Policy"}</Link>
            {"."}
          </p>
          <h2>{"Cookies and similar technologies"}</h2>
          <p>
            {
              "Cookies are small files stored on your device. Similar technologies may store information in your browser or access information necessary to provide a requested function. Some last for a browsing session; others remain for a specified period or until removed."
            }
          </p>
          <h2>{"How we use these technologies"}</h2>
          <ul>
            <li>
              <strong>{"Shopping and sign-in."}</strong>
              {
                " Browser storage remembers your cart, gift recipients and saved codes for 30 days after the last change. Purchased items are removed after a confirmed checkout. You can remove items or clear site data at any time. Separate session cookies maintain Tebex sign-in and checkout; signing out keeps your local cart. Checkout confirmation data stays in the tab session for up to 30 days. Your browser may restore a session. Some linked-account sessions may remain for up to 30 days."
              }
            </li>
            <li>
              <strong>{"Security."}</strong>
              {
                " Session and short-lived checks protect sign-in, forms and transactions against unauthorised use and automated abuse. These are not used for advertising."
              }
            </li>
            <li>
              <strong>{"Preferences."}</strong>
              {
                " Browser storage remembers choices such as your selected currency and dismissed notices. Those choices remain until cleared or replaced."
              }
            </li>
            <li>
              <strong>{"Privacy choices."}</strong>
              {
                " A first-party preference cookie remembers whether optional audience measurement is enabled in this browser for one year. It records a setting, not a unique visitor identifier."
              }
            </li>
          </ul>
          <h2>{"Audience measurement"}</h2>
          <p>
            {
              "We use limited measurement to understand visits, referrals, approximate country, broad device categories and store performance. Our reporting presents statistical summaries. This includes limited counts of product views, visible recommendations, interactions with product information and progress through basket and checkout steps, together with broad error categories. We do not use persistent analytics cookies, cross-site advertising identifiers or session recordings."
            }
          </p>
          <p>
            {
              "Measurement providers acting on our behalf may process limited request information and use temporary visitor recognition lasting no more than 24 hours. Limited visit information may also be associated with a shopping basket and purchase for up to 24 hours, with the matching association removed once counted or expired. Financial records are maintained separately. Temporary matching is not necessarily anonymous processing. Further information about purposes, recipients and retention is in our"
            }{" "}
            <Link href={"/privacy#analytics"}>{"Privacy Policy"}</Link>
            {"."}
          </p>
          <p>
            {
              "You can disable new optional measurement using the control below. Essential shopping, security and transaction processing are unaffected. Where consent is required by applicable law, an optional use must not be enabled without it; continued browsing is not consent."
            }
          </p>
          <section
            id={"choices"}
            className={
              "my-8 rounded-2xl border border-white/10 bg-white/[.03] p-6"
            }
          >
            <h2 className={"!mt-0"}>{"Your privacy choices"}</h2>
            <p>
              {"Optional audience measurement is "}
              {"disabled"}
              {
                " in this browser. Your choice does not affect shopping or essential security. We also honour browser Do Not Track and Global Privacy Control signals."
              }
            </p>
            <button
              type={"button"}
              className={
                "rounded-lg bg-white px-5 py-3 font-semibold text-black"
              }
            >
              {"Enable audience measurement"}
            </button>
            <p role={"status"} className={"text-sm"} />
            <p className={"text-sm"}>
              {
                "This choice applies to this browser and is remembered for one year. It stops new optional measurement requests from this browser; it does not recall information already sent. Clearing your browser data resets it. Browser-level privacy signals take priority."
              }
            </p>
          </section>
          <h2>{"Content and services provided by others"}</h2>
          <p>
            {
              "External checkout, sign-in, community and media services are subject to their own policies. Embedded video players are loaded only when you choose to play them. Information about the provider and the processing involved is displayed with the player before activation."
            }
          </p>
          <h2>{"Managing cookies and storage"}</h2>
          <p>
            {
              "Your browser settings allow you to review, block or delete cookies and other site data. Blocking essential storage may prevent sign-in, disrupt your basket or affect other requested functions. Deleting stored preferences resets them. Supported browser privacy signals are respected for optional measurement."
            }
          </p>
          <p>
            {
              "Former analytics storage is removed where accessible when the site loads. We cannot remove data held by another website or browser profile. Privacy choices do not retrospectively delete information already provided; the Privacy Policy explains how to exercise your data protection rights."
            }
          </p>
          <h2>{"Contact"}</h2>
          <p>
            {"Contact "}
            <a href={"mailto:support@jgscripts.com"}>
              {"support@jgscripts.com"}
            </a>
            {
              " with questions about this policy. Controller details and your rights are set out in our "
            }
            <Link href={"/privacy"}>{"Privacy Policy"}</Link>
            {"."}
          </p>
        </article>
      </div>
    </>
  );
}
