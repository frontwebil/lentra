"use client";

import { useState } from "react";
import { RxCheck, RxClipboard, RxCopy, RxGlobe } from "react-icons/rx";
import type { Dictionary } from "@/dictionaries/uk";
import "./style.css";

type Props = {
  dict: Dictionary["howItWorks"];
};

type Field = Dictionary["howItWorks"]["screen"]["fields"][number];

/** The same example the CRM builds on Dashboard/ConnectSite/ConnectLeads. */
function exampleFetch(siteId: string, fields: readonly Field[]) {
  const data: Record<string, string> = {};
  for (const field of fields) {
    if (field.type === "date") data[field.key] = "2026-11-29";
    else if (field.type === "time") data[field.key] = "10:42";
    else data[field.key] = `Example ${field.label}`;
  }

  return `fetch("https://www.lentra.tech/api/lead", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "x-site-id": "${siteId}",
  },
  body: JSON.stringify(${JSON.stringify(data, null, 2)}),
});`;
}

export function HowItWorks({ dict }: Props) {
  const screen = dict.screen;
  const [siteIndex, setSiteIndex] = useState(0);
  const [copied, setCopied] = useState<"id" | "code" | null>(null);
  const site = screen.sites[siteIndex];
  const code = exampleFetch(site.id, screen.fields);

  const copy = async (value: string, what: "id" | "code") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(what);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <section className="l-section how" id="how-it-works" aria-labelledby="how-title">
      <div className="container">
        <div className="l-head">
          <span className="l-eyebrow">{dict.eyebrow}</span>
          <h2 className="l-h2" id="how-title">
            {dict.title}
          </h2>
          <p className="l-lead">{dict.subtitle}</p>
        </div>

        <div className="how-split">
          <ol className="how-steps">
            {dict.steps.map((step, i) => (
              <li className="how-step" key={step.title}>
                <span className="how-step-num">{i + 1}</span>
                <div>
                  <h3 className="l-h3">{step.title}</h3>
                  <p className="l-text">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* mirrors Dashboard/ConnectSite/ConnectLeads */}
          <div className="l-ground how-visual">
            <div className="l-window">
              <div className="l-window-bar">
                <span className="l-dots"><i /><i /><i /></span>
                <span className="l-window-url">app.lentra.tech</span>
              </div>
              <div className="how-screen">
                <div className="how-screen-head">
                  <b>{screen.title}</b>
                  <span>{screen.sub}</span>
                </div>

                <div className="how-screen-body">
                  <div className="how-sites">
                    <span className="how-label">{screen.sitesLabel}</span>
                    {screen.sites.map((item, i) => (
                      <button
                        type="button"
                        key={item.url}
                        className={`how-site${i === siteIndex ? " is-on" : ""}`}
                        onClick={() => setSiteIndex(i)}
                        aria-pressed={i === siteIndex}
                      >
                        <span className="how-site-icon"><RxGlobe /></span>
                        <span>
                          <b>{item.name}</b>
                          <small>{item.url}</small>
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="how-main">
                    <div className="how-block how-site-head">
                      <span className="how-site-icon"><RxGlobe /></span>
                      <div>
                        <b>{site.name}</b>
                        <small>{site.url}</small>
                      </div>
                    </div>

                    <div className="how-block">
                      <div className="how-block-top">
                        <div>
                          <b>{screen.siteIdLabel}</b>
                          <small>{screen.siteIdHint}</small>
                        </div>
                        <button
                          type="button"
                          className="how-copy"
                          onClick={() => copy(site.id, "id")}
                        >
                          {copied === "id" ? <RxCheck /> : <RxCopy />}
                          {copied === "id" ? screen.copied : screen.copy}
                        </button>
                      </div>
                      <code className="how-id">{site.id}</code>
                    </div>

                    <div className="how-block">
                      <div className="how-block-top">
                        <div>
                          <b>{screen.sendLabel}</b>
                          <small>{screen.sendHint}</small>
                        </div>
                        <button
                          type="button"
                          className="how-copy"
                          onClick={() => copy(code, "code")}
                        >
                          {copied === "code" ? <RxCheck /> : <RxClipboard />}
                          {copied === "code" ? screen.copied : screen.copyCode}
                        </button>
                      </div>
                      <pre className="how-code">
                        <code>{code}</code>
                      </pre>
                    </div>

                    <div className="how-block">
                      <b>{screen.fieldsLabel}</b>
                      <small className="how-block-hint">{screen.fieldsHint}</small>
                      <ul className="how-fields">
                        {screen.fields.map((field) => (
                          <li key={field.key}>
                            <span>
                              {field.label}
                              <code>{field.key}</code>
                            </span>
                            <span className="how-field-tags">
                              <em>
                                {field.type === "category" ? screen.categoryType : field.type}
                              </em>
                              <em className={field.required ? "is-required" : ""}>
                                {field.required ? screen.required : screen.optional}
                              </em>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
