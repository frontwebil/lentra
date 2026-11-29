"use client";

import { useState } from "react";
import { RxCheck, RxClipboard } from "react-icons/rx";
import type { Dictionary } from "@/dictionaries/uk";
import "./style.css";

type Props = {
  dict: Dictionary["oneApiForAll"];
};

export function OneApiForAll({ dict }: Props) {
  const tabs = [
    { id: "fetch", label: dict.frontendTitle, code: dict.frontendCode },
    { id: "curl", label: dict.backendTitle, code: dict.backendCode },
  ] as const;
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tabs[active].code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="l-section api" id="api" aria-labelledby="api-title">
      <div className="container api-split">
        <div className="api-copy">
          <span className="l-eyebrow api-eyebrow">{dict.eyebrow}</span>
          <h2 className="l-h2 api-title" id="api-title">
            {dict.titleLines[0]}
            <br />
            {dict.titleLines[1]}
          </h2>
          <p className="l-lead api-lead">{dict.subtitle}</p>
          <p className="api-note">{dict.note}</p>
        </div>

        <div className="api-panel">
          <div className="api-tabs" role="tablist" aria-label="API">
            {tabs.map((tab, i) => (
              <button
                type="button"
                role="tab"
                key={tab.id}
                aria-selected={i === active}
                className={i === active ? "is-on" : ""}
                onClick={() => setActive(i)}
              >
                {tab.label}
              </button>
            ))}
            <button type="button" className="api-copy-btn" onClick={copy}>
              {copied ? <RxCheck /> : <RxClipboard />}
              <span className="api-copy-label">{copied ? dict.copied : dict.copy}</span>
            </button>
          </div>
          <pre className="api-code" role="tabpanel">
            <code>{tabs[active].code}</code>
          </pre>
          <div className="api-response">
            <span className="api-status">200</span>
            <span className="api-response-label">{dict.responseLabel}</span>
            <code>{dict.response}</code>
          </div>
        </div>
      </div>
    </section>
  );
}
