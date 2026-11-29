"use client";

import { useState } from "react";
import { LuBriefcase, LuCode, LuShoppingCart, LuUsers } from "react-icons/lu";
import { RxPause, RxPlay } from "react-icons/rx";
import type { Dictionary } from "@/dictionaries/uk";
import "./style.css";

const icons = [
  <LuBriefcase key="service" />,
  <LuShoppingCart key="shop" />,
  <LuUsers key="agency" />,
  <LuCode key="custom" />,
];

type Props = {
  dict: Dictionary["forAnyBusiness"];
};

export function ForAnyBusiness({ dict }: Props) {
  const [paused, setPaused] = useState(false);

  return (
    <section className="l-section l-section--surface biz" aria-labelledby="biz-title">
      <div className="container">
        <div className="l-head">
          <span className="l-eyebrow">{dict.eyebrow}</span>
          <h2 className="l-h2" id="biz-title">
            {dict.titleLines[0]}
            <br />
            {dict.titleLines[1]}
          </h2>
        </div>

        <div className="biz-cards">
          {dict.cards.map((card, i) => (
            <article className="l-card biz-card" key={card.title}>
              <span className="biz-icon">{icons[i]}</span>
              <h3 className="l-h3">{card.title}</h3>
              <p className="l-text">{card.description}</p>
            </article>
          ))}
        </div>

        <div className={`biz-ticker${paused ? " is-paused" : ""}`}>
          <div className="biz-ticker-window">
            <div className="biz-ticker-track">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1}>
                  {dict.trades.map((trade) => (
                    <li key={trade}>{trade}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <button
            type="button"
            className="biz-ticker-toggle"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? dict.play : dict.pause}
            aria-pressed={paused}
          >
            {paused ? <RxPlay /> : <RxPause />}
          </button>
        </div>
      </div>
    </section>
  );
}
