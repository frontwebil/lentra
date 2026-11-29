import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import type { Dictionary } from "@/dictionaries/uk";
import { LeadFlowScene } from "@/Components/LandingPage/LeadFlow/LeadFlowScene";
import "./style.css";

type Props = {
  dict: Dictionary["hero"];
  flow: Dictionary["leadFlow"];
};

export function Hero({ dict, flow }: Props) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <h1 className="hero-title" id="hero-title">
          {dict.titleLines[0]}
          <br />
          <span className="hero-title-accent">{dict.titleLines[1]}</span>
        </h1>
        <p className="hero-text">{dict.text}</p>

        <div className="hero-buttons">
          <Link href="/register" className="hero-button hero-button-primary">
            {dict.button}
            <FaArrowRight aria-hidden="true" />
          </Link>
          <a href="#consultation" className="hero-button hero-button-secondary">
            {dict.consultButton}
          </a>
        </div>
        <p className="hero-note">
          <b>{dict.underButtonLines[0]}</b>
          <br />
          {dict.underButtonLines[1]}
        </p>

        <div className="hero-stage">
          <LeadFlowScene dict={flow} className="hero-scene" responsive />
        </div>
      </div>
    </section>
  );
}
