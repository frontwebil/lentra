import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { LuCheck } from "react-icons/lu";
import type { Dictionary } from "@/dictionaries/uk";
import { LeadFlowScene } from "@/Components/LandingPage/LeadFlow/LeadFlowScene";
import "./style.css";

type Props = {
  dict: Dictionary["productTour"];
  flow: Dictionary["leadFlow"];
};

export function ProductTour({ dict, flow }: Props) {
  return (
    <section className="l-section l-section--surface product-tour" id="product" aria-labelledby="product-title">
      <div className="container">
        <div className="l-head">
          <span className="l-eyebrow">{dict.eyebrow}</span>
          <h2 className="l-h2" id="product-title">
            {dict.title}
          </h2>
          <p className="l-lead">{dict.subtitle}</p>
        </div>

        <div className="product-tour-list">
          {dict.features.map((feature, index) => (
            <article className="product-tour-feature" key={feature.title}>
              <div className="product-tour-copy">
                <span className="product-tour-number">0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <ul className="product-tour-points">
                  {feature.points.map((point) => (
                    <li key={point}>
                      <LuCheck aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="product-tour-visual">
                <LeadFlowScene
                  dict={flow}
                  view="crm"
                  segment={feature.segment as [number, number]}
                  className="product-tour-scene"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="product-tour-cta">
          <p>{dict.ctaText}</p>
          <Link href="/register" className="l-btn l-btn--primary">
            {dict.ctaButton} <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
