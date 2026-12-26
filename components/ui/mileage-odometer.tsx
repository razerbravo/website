"use client";

import { useState } from "react";

export default function MileageOdometer({
  variant = "feature",
}: {
  variant?: "hero" | "feature" | "positions";
}) {
  const [mileage, setMileage] = useState(12842);
  const [unit, setUnit] = useState<"mi" | "km">("mi");
  const [position, setPosition] = useState(1);
  const displayMileage =
    unit === "km" ? Math.round(mileage * 1.60934) : mileage;

  return (
    <div
      className={`sg-mileage-demo sg-mileage-demo--${variant}`}
      data-position={position}
      aria-label="Interactive vehicle mileage odometer"
    >
      <div className="sg-mileage-demo__grid" aria-hidden="true" />
      <div className="sg-odometer" role="status" aria-live="polite">
        <span className="sg-odometer__label">VEHICLE MILEAGE</span>
        <div className="sg-odometer__digits">
          {displayMileage
            .toLocaleString("en-US")
            .split("")
            .map((digit, index) => (
              <span key={`${index}-${digit}`}>{digit}</span>
            ))}
        </div>
        <span className="sg-odometer__unit">
          {unit === "mi" ? "MILES" : "KM"}
        </span>
      </div>
      {variant !== "hero" && (
        <div className="sg-mileage-demo__controls">
          <button
            type="button"
            className="sg-mileage-demo__drive"
            onClick={() => setMileage((value) => value + 25)}
          >
            Simulate drive
          </button>
          <div
            className="sg-mileage-demo__unitControl"
            aria-label="Distance unit"
          >
            {(["mi", "km"] as const).map((value) => (
              <button
                type="button"
                key={value}
                aria-pressed={unit === value}
                onClick={() => setUnit(value)}
              >
                {value === "mi" ? "Miles" : "Kilometres"}
              </button>
            ))}
          </div>
          {variant === "positions" && (
            <div
              className="sg-mileage-demo__positions"
              aria-label="Odometer position"
            >
              {[1, 2, 3, 4, 5, 6].map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-label={`Place odometer in position ${value}`}
                  aria-pressed={position === value}
                  onClick={() => setPosition(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
