import type { CSSProperties } from "react";

export default function RefundsPage() {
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
            {"Refunds"}
          </h1>
          <div
            className={"m_66836ed3 mantine-Alert-root"}
            data-variant={"warning"}
            id={"mantine-_R_alfivftb_"}
            role={"alert"}
            aria-describedby={"mantine-_R_alfivftb_-body"}
          >
            <div className={"m_a5d60502 mantine-Alert-wrapper"}>
              <div className={"m_667f2a6a mantine-Alert-icon"}>
                <svg
                  xmlns={"http://www.w3.org/2000/svg"}
                  width={"24"}
                  height={"24"}
                  viewBox={"0 0 24 24"}
                  fill={"currentColor"}
                  stroke={"none"}
                  className={"tabler-icon tabler-icon-alert-triangle-filled"}
                >
                  <path
                    d={
                      "M12 1.67c.955 0 1.845 .467 2.39 1.247l.105 .16l8.114 13.548a2.914 2.914 0 0 1 -2.307 4.363l-.195 .008h-16.225a2.914 2.914 0 0 1 -2.582 -4.2l.099 -.185l8.11 -13.538a2.914 2.914 0 0 1 2.491 -1.403zm.01 13.33l-.127 .007a1 1 0 0 0 0 1.986l.117 .007l.127 -.007a1 1 0 0 0 0 -1.986l-.117 -.007zm-.01 -7a1 1 0 0 0 -.993 .883l-.007 .117v4l.007 .117a1 1 0 0 0 1.986 0l.007 -.117v-4l-.007 -.117a1 1 0 0 0 -.993 -.883z"
                    }
                  />
                </svg>
              </div>
              <div className={"m_667c2793 mantine-Alert-body"}>
                <div
                  id={"mantine-_R_alfivftb_-body"}
                  className={"m_7fa78076 mantine-Alert-message"}
                  data-variant={"warning"}
                >
                  {
                    "Please note: JG+ Subscription payments & all payments made using"
                  }{" "}
                  <strong>{"'Pay with Crypto'"}</strong>
                  {" are non-refundable under any circumstances."}
                </div>
              </div>
            </div>
          </div>
          <p>
            {
              "Our Merchant of Record (MoR), Tebex Limited, is responsible for billing support and refunds. However, as a gesture of goodwill and at our discretion, JG Scripts offers a 7-day money-back guarantee in case you change your mind or if the product is not working as required or as expected. In some cases, and at our sole discretion, we may offer a refund after 7 days if the issue cannot be resolved or if you are unable to get the script working despite our best efforts. PLEASE NOTE: WE RESERVE THE RIGHT TO DENY A REFUND REQUEST AT ANY TIME, FOR ANY REASON. Some of these reasons include, but are not limited to: (1) resources that have been transferred, (2) inability to verify your purchase, (3) personal error such as being logged into the wrong account, purchasing a product twice, or making an accidental purchase, or (4) refusal to accept support or cooperate with our efforts to resolve the issue."
            }
          </p>
          <p>
            {
              "Please note that we offer refunds AS A GESTURE OF GOODWILL AND AT OUR DISCRETION, as well as to demonstrate our level of confidence in what we sell. If you do not wish to co-operate with our refund terms, you can instead contact our MoR Tebex Limited. Due to the nature of digital goods, Tebex Limited do not offer refunds for purchases made on the platform. You can learn more here:"
            }{" "}
            <a href={"https://checkout.tebex.io/terms"} target={"_blank"}>
              {"Tebex Checkout T&Cs"}
            </a>
            {"."}
          </p>
          <p>
            {
              "Subscription packages, such as JG+, are NOT eligible for refunds under any circumstances. You can cancel your subscription at any time, and no further payments will be taken. There are no fees or minimum terms for cancellation. Cancelling a subscription will revoke your access to any packages within the subscription. If you would like to dispute a payment with a subscription purchase, please contact our MoR Tebex Limited."
            }
          </p>
          <p>
            {"You can contact Tebex Limited here:"}{" "}
            <a
              href={"https://www.tebex.io/support-customer-form"}
              target={"_blank"}
            >
              {"tebex.io/support-customer-form"}
            </a>
            {"."}
          </p>
          <br />
          <p>
            <strong>{"Last Updated:"}</strong>
            {" 25th June 2025"}
          </p>
        </div>
      </div>
    </>
  );
}
