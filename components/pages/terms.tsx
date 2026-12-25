import Link from "next/link";
import type { CSSProperties } from "react";

export default function TermsPage() {
  return (
    <>
      <div
        style={
          { maxWidth: "calc(93.75rem * var(--mantine-scale))" } as CSSProperties
        }
        className={"m_7485cace mantine-Container-root"}
        data-strategy={"block"}
      >
        <div className={"mt-8 terms-page"}>
          <h1
            className={
              "text-[40px] font-bold !text-white mt-0 !mb-10 leading-none"
            }
          >
            {"Terms of Sale"}
          </h1>
          <p>
            {
              "You automatically accept the following terms when you purchase a script from our Tebex store (JG Scripts Store). When using this site, you are purchasing from Tebex Limited and NOT from JG Scripts C/O JG Software Ltd. Tebex Limited has the exclusive license to sell JG Scripts products. All digital software and other digital items provided by Tebex Limited are licensed, not sold. The license we sell you grants you limited rights to consume and make use of the software and other digital items personally, and only against the account that was originally used to make the purchase. You may not: (1) reverse engineer, or decompile the script in any way; (2) share the script with others or upload to public websites; (3) resell or redistribute the script. Violating these terms will result in your license to the product being removed (if applicable) and may result in your Cfx.re account being reported or banned."
            }
          </p>
          <h2 className={"text-lg"} id={"tebex-checkout-terms"}>
            {"Tebex Checkout Terms"}
          </h2>
          <p>
            {"When you proceed to checkout on our store, you are using"}{" "}
            <strong>{"Tebex Checkout"}</strong>
            {
              ", a service operated by Tebex Limited. By completing a purchase, you agree to be bound by the"
            }{" "}
            <a href={"https://checkout.tebex.io/terms"} target={"_blank"}>
              {"Tebex Limited Terms & Conditions"}
            </a>{" "}
            {
              "in addition to our own terms. Key points from the Tebex Checkout terms include:"
            }
          </p>
          <ul>
            <li>
              {"All digital software and other digital items provided are"}{" "}
              <strong>{"licensed, not sold"}</strong>
              {
                ". The license grants you limited rights to use the software personally, and only against the account used to make the purchase."
              }
            </li>
            <li>
              {
                "You may not distribute, resell or share any digital software or items purchased."
              }
            </li>
            <li>
              {
                "Except where required by applicable consumer law, transactions are final and "
              }
              <strong>{"Tebex does not offer refunds"}</strong>
              {" for purchases made on the platform."}
            </li>
            <li>
              {
                "If you are banned from the platform after delivery of your purchase, you will not be entitled to a refund."
              }
            </li>
            <li>
              {"You must be at least "}
              <strong>{"16 years old"}</strong>
              {" to purchase products."}
            </li>
            <li>
              <strong>{"EU customers"}</strong>
              {
                " have a statutory right of withdrawal which expires 14 days after purchase or when you start downloading the content for the first time, whichever is sooner."
              }
            </li>
            <li>
              {"Subscriptions can be cancelled at any time via"}{" "}
              <a
                href={"https://checkout.tebex.io/payment-history"}
                target={"_blank"}
              >
                {"checkout.tebex.io/payment-history"}
              </a>
              {"."}
            </li>
          </ul>
          <p>
            {"For full details, please read the complete"}{" "}
            <a href={"https://checkout.tebex.io/terms"} target={"_blank"}>
              {"Tebex Limited Terms & Conditions"}
            </a>{" "}
            {"and"}{" "}
            <a
              href={
                "https://www.tebex.io/terms-creator-agreement/privacy-policy"
              }
              target={"_blank"}
            >
              {"Tebex Privacy Policy"}
            </a>
            {"."}
          </p>
          <h2 className={"text-lg"} id={"refunds"}>
            {"Refunds"}
          </h2>
          <p>
            {"Please see our "}
            <Link href={"/refunds"}>{"Refunds Policy"}</Link>
            {" for information about refunds."}
          </p>
          <h2 className={"text-lg"} id={"support"}>
            {"Support"}
          </h2>
          <p>
            {"Support is provided primarily via"}{" "}
            <a href={"https://discord.gg/jgscripts"} target={"_blank"}>
              {"Discord"}
            </a>
            {", but is also available via email"}{" "}
            <Link href={"/support"}>{"(see support page)"}</Link>
            {
              ". You must have the Customer role in Discord to get support. After purchase, you will receive roles automatically IF you logged in with Discord at the time of purchase. Alternatively, you can use /claim in"
            }{" "}
            <kbd className={"bg-purple-950"}>{"#⁠✅-claim-roles"}</kbd>
            {
              " channel. To claim roles manually with our staff team, you can use the create ticket channel(s)."
            }
          </p>
          <p>
            {
              "Support is available 7 days a week to verified customers who have purchased the script through our official store. Leaked, stolen copies of resources from 3rd party sites, or resold scripts are not eligible for support. You must remain a member of the Discord to qualify for lifetime free support. We have a zero-tolerance policy for rudeness or abusive behaviour towards our team. Instances of rudeness or disrespectful behaviour towards our staff may result in temporary timeouts, being refused support, being blacklisted from opening support tickets or, in the most extreme cases, a permanent ban from the server and you will not be able to receive support for your products. This measure is taken to protect our staff from abusive behaviour and to maintain a respectful working environment. We value constructive feedback and are committed to resolving issues amicably and we encourage all customers to communicate respectfully and courteously with our staff to ensure a positive experience for everyone."
            }
          </p>
          <h2 className={"text-lg"} id={"privacy"}>
            {"Privacy"}
          </h2>
          <p>
            {
              "For information about how we collect, use, and protect your personal data, please see our "
            }
            <Link href={"/privacy"}>{"Privacy Policy"}</Link>
            {"."}
          </p>
          <br />
          <p>
            <strong>{"Last Updated:"}</strong>
            {" 12th March 2026"}
          </p>
        </div>
      </div>
    </>
  );
}
