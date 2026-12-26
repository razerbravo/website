"use client";

import { useState } from "react";

const rows = [
  { name: "jg-core", cpu: "0.42 ms", memory: "18.2 MB", color: "#ff8a3d" },
  { name: "jg-vehicles", cpu: "0.18 ms", memory: "12.6 MB", color: "#ffbd7a" },
  { name: "jg-interface", cpu: "0.09 ms", memory: "8.4 MB", color: "#e8e8e8" },
];

export default function ResourceMonitor({
  resource = "Garages",
}: {
  resource?: string;
}) {
  const [running, setRunning] = useState(true);

  return (
    <div
      className="sg-resource-monitor"
      aria-label={`${resource} resource monitor`}
    >
      <div className="sg-resource-monitor__header">
        <div className="sg-resource-monitor__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span>FiveM Resource Monitor</span>
        <button
          type="button"
          className="sg-resource-monitor__toggle"
          onClick={() => setRunning((value) => !value)}
          aria-pressed={!running}
        >
          {running ? "Pause" : "Resume"}
        </button>
      </div>
      <div className="sg-resource-monitor__summary">
        <div>
          <span className="sg-resource-monitor__label">Resource</span>
          <strong>{resource}</strong>
        </div>
        <div>
          <span className="sg-resource-monitor__label">Status</span>
          <strong className={running ? "sg-status-live" : ""}>
            {running ? "Running" : "Paused"}
          </strong>
        </div>
        <div>
          <span className="sg-resource-monitor__label">Players</span>
          <strong>300+</strong>
        </div>
      </div>
      <div
        className="sg-resource-monitor__table"
        role="table"
        aria-label="Resource performance"
      >
        <div
          className="sg-resource-monitor__row sg-resource-monitor__row--head"
          role="row"
        >
          <span role="columnheader">Resource</span>
          <span role="columnheader">CPU</span>
          <span role="columnheader">Memory</span>
        </div>
        {rows.map((row) => (
          <div className="sg-resource-monitor__row" role="row" key={row.name}>
            <span role="cell">
              <i style={{ backgroundColor: row.color }} aria-hidden="true" />
              {row.name}
            </span>
            <span role="cell">{running ? row.cpu : "—"}</span>
            <span role="cell">{running ? row.memory : "—"}</span>
          </div>
        ))}
      </div>
      <div className="sg-resource-monitor__footer">
        <span>Protection checks active</span>
        <span className="sg-status-live">● Secure</span>
      </div>
    </div>
  );
}
