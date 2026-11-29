"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/dictionaries/uk";
import { LeadFlowScene } from "./LeadFlowScene";
import { T, easeInOut, easeOut, prog } from "./timeline";
import "./video.css";

// A 1920x1080 composition of the scene for recording: intro card, the scene
// with step captions, outro card. window.__seek(ms) sets the frame.

export const INTRO = 2200;
export const SCENE = 15500;
export const OUTRO = 3400;
export const DURATION = INTRO + SCENE + OUTRO;

// Centre of the CRM window on the 1536px stage (board x 466-1240, y 56-664, scale 1.2).
const CRM_CX = ((466 + 1240) / 2) * 1.2;
const CRM_CY = ((56 + 664) / 2) * 1.2;

declare global {
  interface Window {
    __seek?: (ms: number) => Promise<void>;
    __duration?: number;
    __ready?: boolean;
  }
}

type Props = {
  dict: Dictionary["leadFlow"];
  video: Dictionary["video"];
  autoplay?: boolean;
};

const CAPTION_AT = [0, T.sent, T.clickRow, T.clickCal];

export function LeadFlowVideo({ dict, video, autoplay }: Props) {
  const [vt, setVt] = useState(0);

  useEffect(() => {
    window.__duration = DURATION;
    window.__seek = (ms: number) =>
      new Promise((resolve) => {
        setVt(ms);
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
    document.fonts.ready.then(() => {
      window.__ready = true;
    });

    if (!autoplay) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setVt((now - start) % DURATION);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoplay]);

  const st = vt - INTRO; // scene time
  const introOut = easeInOut(prog(vt, INTRO - 500, INTRO));
  const introIn = easeOut(prog(vt, 150, 900));
  const sceneIn = easeOut(prog(vt, INTRO - 500, INTRO + 300));
  const outroK = easeOut(prog(vt, INTRO + SCENE - 300, INTRO + SCENE + 500));
  const zoomK = easeInOut(prog(st, T.clickCal - 100, T.clickCal + 800));
  const showScene =vt > INTRO - 600 && vt < INTRO + SCENE + 600;

  let step = 0;
  CAPTION_AT.forEach((at, i) => {
    if (st >= at) step = i;
  });
  const capK = easeOut(prog(st, CAPTION_AT[step], CAPTION_AT[step] + 450));

  return (
    <div className="lfv">
      <div className="lfv-ground" />

      {/* intro */}
      {vt < INTRO + 50 && (
        <div className="lfv-card" style={{ opacity: 1 - introOut }}>
          <div
            className="lfv-logo"
            style={{ opacity: introIn, transform: `translateY(${(1 - introIn) * 16}px)` }}
          >
            <span className="lfv-mark">L</span> Lentra
          </div>
          <p
            className="lfv-kicker"
            style={{ opacity: easeOut(prog(vt, 350, 1050)) }}
          >
            {video.introKicker}
          </p>
          <h1
            className="lfv-title"
            style={{
              opacity: easeOut(prog(vt, 450, 1200)),
              transform: `translateY(${(1 - easeOut(prog(vt, 450, 1200))) * 24}px)`,
            }}
          >
            {video.introTitle[0]}
            <br />
            <span>{video.introTitle[1]}</span>
          </h1>
        </div>
      )}

      {/* scene */}
      {showScene && (
        <>
          <div
            className="lfv-stage"
            style={{
              opacity: sceneIn * (1 - outroK),
              // Camera push-in on the CRM window for the calendar step:
              // scale about the window's centre, then slide it to the frame's centre.
              transformOrigin: `${CRM_CX}px ${CRM_CY}px`,
              transform: `translate(${-256 * zoomK}px, ${(1 - sceneIn) * 30 + 12 * zoomK}px) scale(${(1 + 0.2 * zoomK) * (1 - outroK * 0.03)})`,
            }}
          >
            <LeadFlowScene
              dict={dict}
              time={Math.max(0, st)}
              noFade
              dimSite={zoomK}
            />
          </div>
          <div
            className="lfv-caption"
            style={{ opacity: sceneIn * (1 - outroK) }}
          >
            <span className="lfv-step">
              {step + 1}
              <i>/{CAPTION_AT.length}</i>
            </span>
            <span
              key={step}
              style={{
                opacity: capK,
                transform: `translateY(${(1 - capK) * 10}px)`,
              }}
            >
              {video.captions[step]}
            </span>
            <span className="lfv-progress">
              {CAPTION_AT.map((_, i) => (
                <i key={i} className={i <= step ? "is-on" : ""} />
              ))}
            </span>
          </div>
        </>
      )}

      {/* outro */}
      {vt > INTRO + SCENE - 400 && (
        <div className="lfv-card" style={{ opacity: outroK }}>
          <div className="lfv-logo">
            <span className="lfv-mark">L</span> Lentra
          </div>
          <h2
            className="lfv-title"
            style={{
              transform: `translateY(${(1 - outroK) * 24}px)`,
            }}
          >
            {video.outroTitle[0]}
            <br />
            <span>{video.outroTitle[1]}</span>
          </h2>
          <div className="lfv-cta" style={{ opacity: easeOut(prog(vt, INTRO + SCENE + 300, INTRO + SCENE + 1000)) }}>
            <b>{video.outroCta}</b>
            <span>{video.outroUrl}</span>
          </div>
        </div>
      )}
    </div>
  );
}
