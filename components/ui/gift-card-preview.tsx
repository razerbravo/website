import type { CSSProperties } from "react";

export default function GiftCardPreview({
  amount,
  compact = false,
}: {
  amount: number;
  compact?: boolean;
}) {
  return (
    <div
      className={`sg-gift-card${compact ? " sg-gift-card--compact" : ""}`}
      role="img"
      aria-label={`JG Scripts £${amount} digital gift card`}
      style={
        {
          "--gift-card-amount": amount,
        } as CSSProperties
      }
    >
      <div className="sg-gift-card__shine" aria-hidden="true" />
      <div className="sg-gift-card__topline">
        <span className="sg-gift-card__mark" aria-hidden="true">
          JG
        </span>
        <span>JG SCRIPTS</span>
      </div>
      <div className="sg-gift-card__amount">£{amount}</div>
      <div className="sg-gift-card__bottomline">
        <span>DIGITAL GIFT CARD</span>
        <span className="sg-gift-card__chip" aria-hidden="true" />
      </div>
    </div>
  );
}
