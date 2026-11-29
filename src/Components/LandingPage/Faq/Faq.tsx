"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { FaTelegramPlane } from "react-icons/fa";
import type { Dictionary } from "@/dictionaries/uk";
import { TELEGRAM_URL } from "@/lib/site";
import "./style.css";

type Props = {
  dict: Dictionary["faq"];
};

export function Faq({ dict }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="l-section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-split">
        <div className="faq-side">
          <span className="l-eyebrow">{dict.eyebrow}</span>
          <h2 className="l-h2" id="faq-title">
            {dict.title}
          </h2>
          <p className="l-lead">{dict.subtitle}</p>

          <a
            className="l-card faq-contact"
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="faq-contact-icon" aria-hidden="true">
              <FaTelegramPlane />
            </span>
            <span>
              <b>{dict.contactTitle}</b>
              <small>{dict.contactText}</small>
              <span className="faq-contact-link">{dict.contactButton} →</span>
            </span>
          </a>
        </div>

        <div className="faq-list">
          {dict.questions.map((el, i) => {
            const isOpen = openIndex === i;
            const id = `faq-answer-${i}`;

            return (
              <div className={`faq-item${isOpen ? " open" : ""}`} key={el.question}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span>{el.question}</span>
                  <LuChevronDown className="faq-chevron" aria-hidden="true" />
                </button>

                <div className="faq-answer-wrapper" id={id}>
                  <div>
                    <p className="faq-answer">{el.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
