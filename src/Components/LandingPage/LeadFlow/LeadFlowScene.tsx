"use client";

import { useEffect, useRef, useState } from "react";
import {
  RxPerson,
  RxListBullet,
  RxCalendar,
  RxGlobe,
  RxLink2,
  RxMagnifyingGlass,
  RxChevronDown,
  RxPencil1,
  RxArrowLeft,
  RxClock,
  RxChevronLeft,
  RxChevronRight,
} from "react-icons/rx";
import { FaUsers, FaTelegramPlane } from "react-icons/fa";
import { LuCheck } from "react-icons/lu";
import type { Dictionary } from "@/dictionaries/uk";
import { STATUS_COLORS } from "@/dictionaries/status-colors";
import {
  G,
  LOOP_MS,
  NOTE_MS_PER_CHAR,
  T,
  clickPulse,
  cursorAt,
  easeInOut,
  easeOut,
  prog,
  typed,
} from "./timeline";
import "./style.css";

type Dict = Dictionary["leadFlow"];

type Props = {
  dict: Dict;
  /** Controlled time in ms. When omitted the scene plays in a loop. */
  time?: number;
  /** Drop the loop fade (used by the video, which cuts to its outro). */
  noFade?: boolean;
  className?: string;
  /** "crm" shows only the Lentra window. */
  view?: "full" | "crm";
  /** Loop only this part of the timeline. */
  segment?: readonly [number, number];
  /** 0..1: fade the client site back (the video zooms onto the CRM). */
  dimSite?: number;
  /** Switch to the CRM view on narrow screens. */
  responsive?: boolean;
};

// Same palette the CRM uses for statuses (dictionaries/status-colors).
const colour = (id: string) => {
  const c = STATUS_COLORS.find((item) => item.id === id)!;
  return { bg: c.bg, text: c.text };
};
const STATUS_STYLE: Record<string, { bg: string; text: string }> = {
  new: colour("new"),
  progress: colour("blue"),
  booked: colour("green"),
  lost: colour("red"),
};

type Segment = readonly [number, number];

/** Time that runs from mount (inside `segment` when given), frozen under reduced motion. */
function useLoopClock(
  ref: React.RefObject<HTMLDivElement | null>,
  enabled: boolean,
  segment?: Segment,
) {
  const from = segment?.[0] ?? 0;
  const to = segment?.[1] ?? LOOP_MS;
  const [t, setT] = useState(segment ? to - 200 : 0);

  useEffect(() => {
    if (!enabled) return;
    let raf = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      // Rest on a frame that shows the finished flow.
      raf = requestAnimationFrame(() => setT(segment ? to - 200 : 12300));
      return () => cancelAnimationFrame(raf);
    }

    let visible = false;
    let last = performance.now();
    let acc = 0;
    const span = to - from;

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    if (ref.current) io.observe(ref.current);

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      if (visible && !document.hidden) {
        acc = (acc + dt) % span;
        setT(from + acc);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, from, to]);

  return t;
}

function useNarrow(enabled: boolean) {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setNarrow(mq.matches);
    const raf = requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", update);
    };
  }, [enabled]);
  return narrow;
}

/** The part of the 1280x720 board a view shows. */
const VIEWS = {
  full: { x: 0, y: 0, w: 1280, h: 720 },
  crm: { x: 466, y: 0, w: 774, h: 676 },
} as const;

/** Scales the board to the wrapper's width. */
function useBoardScale(
  ref: React.RefObject<HTMLDivElement | null>,
  boardWidth: number,
) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / boardWidth);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, boardWidth]);

  return scale;
}

/** Ukrainian-style plural: 1 запис, 2 записи, 5 записів (English uses the first two). */
function plural(n: number, forms: readonly string[]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
}

const CAL_HOURS = [9, 10, 11, 12, 13, 14] as const;
const CAL_TOP = 64; // day header height
const CAL_ROW = 60; // one hour
const SIDE_FOLD = 100; // how far the sidebar folds for the calendar

function CalEvent({
  hour,
  time,
  name,
  status,
  colors,
  style,
}: {
  hour: number;
  time: string;
  name: string;
  status: string;
  colors: { bg: string; text: string };
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="lf-cal-event"
      style={{
        top: CAL_TOP + (hour - CAL_HOURS[0]) * CAL_ROW + 3,
        background: colors.bg,
        color: colors.text,
        borderLeftColor: colors.text,
        ...style,
      }}
    >
      <b>{time}</b>
      <em>{name}</em>
      <span style={{ background: colors.text, color: colors.bg }}>{status}</span>
    </div>
  );
}

export function LeadFlowScene({
  dict,
  time,
  noFade,
  className,
  view = "full",
  segment,
  responsive,
  dimSite = 0,
}: Props) {
  const narrow = useNarrow(!!responsive);
  const crop = VIEWS[narrow ? "crm" : view];
  const rootRef = useRef<HTMLDivElement>(null);
  const clockT = useLoopClock(rootRef, time === undefined, segment);
  const scale = useBoardScale(rootRef, crop.w);
  const t = time ?? clockT;

  // ---- site form state
  const name = typed(dict.lead.name, t, T.typeName, 60);
  const phone = typed(dict.lead.phone, t, T.typePhone, 48);
  const serviceOn = t >= T.clickService;
  const pressing = t >= T.clickSubmit && t < T.clickSubmit + 140;
  const sending = t >= T.clickSubmit && t < T.sent;
  const sent = t >= T.sent;
  const dateOn = t >= T.clickDate + 90;
  const timeOn = t >= T.clickTime + 90;
  const focus =
    t >= T.clickName && t < T.clickPhone
      ? "name"
      : t >= T.clickPhone && t < T.clickService
        ? "phone"
        : t >= T.clickDate && t < T.clickTime
          ? "date"
          : t >= T.clickTime && t < T.moveToSubmit[0]
            ? "time"
            : null;

  // ---- hand-off
  const pk = prog(t, T.packet[0], T.packet[1]);
  const packetOn = t >= T.packet[0] && t < T.packet[1] + 120;
  const pkE = easeInOut(pk);
  const p0 = { x: 180, y: 592 };
  const p2 = { x: 712, y: G.rowTop + 23 };
  const p1 = { x: 470, y: 150 };
  const packetX =
    (1 - pkE) ** 2 * p0.x + 2 * (1 - pkE) * pkE * p1.x + pkE ** 2 * p2.x;
  const packetY =
    (1 - pkE) ** 2 * p0.y + 2 * (1 - pkE) * pkE * p1.y + pkE ** 2 * p2.y;

  // ---- CRM state
  const rowIn = t >= T.rowIn;
  const rowK = easeOut(prog(t, T.rowIn, T.rowIn + 420));
  const rowGlow = rowIn ? 1 - prog(t, T.rowIn + 600, T.rowIn + 2600) : 0;
  const toastK =
    easeOut(prog(t, T.toast[0], T.toast[0] + 380)) *
    (1 - easeInOut(prog(t, T.toast[1] - 300, T.toast[1])));
  const statusToastK =
    easeOut(prog(t, T.statusToast[0], T.statusToast[0] + 380)) *
    (1 - easeInOut(prog(t, T.statusToast[1] - 300, T.statusToast[1])));
  const drawerK = easeOut(prog(t, T.drawer[0], T.drawer[1]));
  const menuOpen = t >= T.clickStatus + 30 && t < T.clickOption + 30;
  const statusKey = t >= T.clickOption ? "progress" : "new";
  const statusLogIn = easeOut(prog(t, T.clickOption + 80, T.clickOption + 480));
  const noteSaved = t >= T.clickSave + 120;
  const noteLogIn = easeOut(prog(t, T.clickSave + 160, T.clickSave + 560));
  const note = noteSaved ? "" : typed(dict.lead.note, t, T.typeNote, NOTE_MS_PER_CHAR);
  const noteFocus = t >= T.clickNote && !noteSaved;
  const noteTyping = t < T.typeNote + dict.lead.note.length * NOTE_MS_PER_CHAR;
  const leadsCount = dict.rows.length + (rowIn ? 1 : 0);
  const calOn = t >= T.clickCal;
  const calK = easeOut(prog(t, T.calendar[0], T.calendar[1]));
  // The sidebar folds to icons for the calendar (the CRM's own toggle), so the week gets room.
  const foldK = easeInOut(prog(t, T.clickCal + 60, T.clickCal + 560));
  const fold = SIDE_FOLD * foldK;
  const eventK = easeOut(prog(t, T.calendar[1] - 100, T.calendar[1] + 400));
  const eventGlow = 1 - prog(t, T.calendar[1] + 900, T.calendar[1] + 2600);

  // ---- cursor and loop fade
  const cur = cursorAt(t);
  const pulse = clickPulse(t);
  const fade = noFade || time !== undefined
    ? 1
    : segment
      ? Math.min(prog(t, segment[0], segment[0] + 220), 1 - prog(t, segment[1] - 260, segment[1]))
      : Math.min(prog(t, 0, 260), 1 - prog(t, T.fadeOut[0], T.fadeOut[1]));

  const statusText = (key: string) =>
    dict.statuses[key as keyof Dict["statuses"]];

  const caret = (on: boolean) =>
    on ? <span className="lf-caret" aria-hidden="true" /> : null;

  return (
    <div
      ref={rootRef}
      className={`lf lf--${narrow ? "crm" : view} ${className ?? ""}`}
      style={{ aspectRatio: `${crop.w} / ${crop.h}` }}
      role="img"
      aria-label={dict.ariaLabel}
    >
      <div
        className="lf-board"
        style={{
          transform: `scale(${scale}) translate(${-crop.x}px, ${-crop.y}px)`,
          opacity: fade,
        }}
        aria-hidden="true"
      >
        {/* ------------------------------------------------ client site */}
        <div
          className="lf-win lf-site"
          style={{
            left: G.site.x,
            top: G.site.y,
            width: G.site.w,
            height: G.site.h,
            opacity: 1 - 0.85 * dimSite,
          }}
        >
          <div className="lf-bar">
            <span className="lf-dots"><i /><i /><i /></span>
            <span className="lf-url">{dict.siteUrl}</span>
          </div>
          <div className="lf-site-nav">
            <b>{dict.siteBrand}</b>
            <span>{dict.siteNav[0]}</span>
            <span>{dict.siteNav[1]}</span>
            <span>{dict.siteNav[2]}</span>
          </div>
          <h4 className="lf-site-title">{dict.siteTitle}</h4>
          <p className="lf-site-sub">{dict.siteSub}</p>

          <label className="lf-label" style={{ top: G.name.y - 20 - G.site.y }}>
            {dict.nameLabel}
          </label>
          <div
            className={`lf-input${focus === "name" ? " is-focus" : ""}`}
            style={{ top: G.name.y - G.site.y }}
          >
            {name || <span className="lf-ph">{dict.namePlaceholder}</span>}
            {caret(focus === "name")}
          </div>

          <label className="lf-label" style={{ top: G.phone.y - 20 - G.site.y }}>
            {dict.phoneLabel}
          </label>
          <div
            className={`lf-input${focus === "phone" ? " is-focus" : ""}`}
            style={{ top: G.phone.y - G.site.y }}
          >
            {phone || <span className="lf-ph">+380</span>}
            {caret(focus === "phone")}
          </div>

          <label className="lf-label" style={{ top: G.chips.y - 20 - G.site.y }}>
            {dict.serviceLabel}
          </label>
          <div className="lf-chips" style={{ top: G.chips.y - G.site.y }}>
            {dict.services.map((s, i) => (
              <span key={s} className={i === 0 && serviceOn ? "is-on" : ""}>
                {i === 0 && serviceOn && <LuCheck />}
                {s}
              </span>
            ))}
          </div>

          <label className="lf-label" style={{ top: G.date.y - 20 - G.site.y }}>
            {dict.dateLabel}
          </label>
          <div className="lf-date" style={{ top: G.date.y - G.site.y }}>
            <span className={`lf-input${focus === "date" ? " is-focus" : ""}`}>
              <RxCalendar />
              {dateOn ? dict.dateValue : <span className="lf-ph">{dict.datePlaceholder}</span>}
            </span>
            <span className={`lf-input${focus === "time" ? " is-focus" : ""}`}>
              <RxClock />
              {timeOn ? dict.timeValue : <span className="lf-ph">--:--</span>}
            </span>
          </div>

          <div
            className={`lf-submit${pressing ? " is-press" : ""}${sent ? " is-sent" : ""}`}
            style={{ top: G.submit.y - G.site.y }}
          >
            {sent ? (
              <>
                <LuCheck /> {dict.sent}
              </>
            ) : sending ? (
              <span className="lf-spin" />
            ) : (
              dict.submit
            )}
          </div>
        </div>

        {/* ------------------------------------------------ Lentra CRM */}
        <div
          className="lf-win lf-crm"
          style={{ left: G.crm.x, top: G.crm.y, width: G.crm.w, height: G.crm.h }}
        >
          <div className="lf-bar">
            <span className="lf-dots"><i /><i /><i /></span>
            <span className="lf-url">app.lentra.tech</span>
          </div>

          <aside
            className={`lf-side${foldK > 0.35 ? " is-folded" : ""}`}
            style={{ width: 160 - fold }}
          >
            <b className="lf-company" style={{ opacity: 1 - foldK }}>
              {dict.siteBrand}
            </b>
            <span className={calOn ? "" : "is-on"}>
              <RxPerson /> {dict.nav[0]}
              <em className={rowIn ? "is-bump" : ""}>{leadsCount}</em>
            </span>
            <span><RxListBullet /> {dict.nav[1]}</span>
            <span><FaUsers /> {dict.nav[2]}</span>
            <span className={calOn ? "is-on" : ""}>
              <RxCalendar /> {dict.nav[3]}
            </span>
            <span><RxGlobe /> {dict.nav[4]}</span>
            <span><RxLink2 /> {dict.nav[5]}</span>
          </aside>

          {/* mirrors Dashboard/Leeds/LeedsPage: header, table-nav, leads-overview-table */}
          <div className="lf-main">
            <div className="lf-main-top">
              <div>
                <div className="lf-main-title">{dict.siteBrand}</div>
                <div className="lf-main-sub">https://{dict.siteUrl}</div>
              </div>
              <span className="lf-dark-btn">
                <RxPencil1 /> {dict.editSite}
              </span>
            </div>
            <div className="lf-tools">
              <span className="lf-search"><RxMagnifyingGlass /> {dict.search}</span>
              <span className="lf-btn">{dict.columns}</span>
              <span className="lf-btn">{dict.statusesLabel}</span>
              <span className="lf-btn lf-btn-right">{dict.manageStatuses}</span>
            </div>

            <div className="lf-table">
              <div className="lf-th">
                {dict.cols.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
              <div className="lf-rows">
                <div
                  className="lf-tr lf-tr-new"
                  style={{
                    opacity: rowK,
                    height: G.rowH * rowK,
                    background: `rgba(91, 85, 247, ${0.08 * rowGlow})`,
                    boxShadow: rowGlow > 0 ? `inset 3px 0 0 rgba(91,85,247,${rowGlow})` : "none",
                  }}
                >
                  <span>
                    <i
                      className="lf-badge"
                      style={{
                        background: STATUS_STYLE[statusKey].bg,
                        color: STATUS_STYLE[statusKey].text,
                      }}
                    >
                      {statusText(statusKey)}
                    </i>
                  </span>
                  <span>{dict.lead.name}</span>
                  <span>{dict.lead.phone}</span>
                  <span className="lf-muted">{dict.lead.created}</span>
                  <span>
                    <b className={`lf-view${t >= T.clickRow && t < T.clickRow + 160 ? " is-press" : ""}`}>
                      {dict.view}
                    </b>
                  </span>
                </div>
                {dict.rows.map((r) => (
                  <div className="lf-tr" key={r.name}>
                    <span>
                      <i
                        className="lf-badge"
                        style={{
                          background: STATUS_STYLE[r.status].bg,
                          color: STATUS_STYLE[r.status].text,
                        }}
                      >
                        {statusText(r.status)}
                      </i>
                    </span>
                    <span>{r.name}</span>
                    <span>{r.phone}</span>
                    <span className="lf-muted">{r.time}</span>
                    <span>
                      <b className="lf-view">{dict.view}</b>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------------------------ lead page (mirrors Dashboard/Leeds/LeadPage) */}
        <div
          className="lf-page"
          style={{
            left: G.page.x,
            top: G.page.y,
            width: G.page.w,
            height: G.page.h,
            opacity: drawerK * (1 - calK),
            transform: `translateX(${(1 - drawerK) * 24}px)`,
          }}
        >
          <div className="lf-p-nav">
            <span className="lf-p-back">
              <RxArrowLeft /> {dict.back}
            </span>
            <span className="lf-p-actions">
              <span className="lf-p-edit">{dict.edit}</span>
              <span className="lf-p-del">{dict.remove}</span>
            </span>
          </div>

          <div className="lf-p-head">
            <div>
              <div className="lf-p-title">{dict.pageTitle}</div>
              <div className="lf-p-sub">
                {dict.received}: {dict.receivedAt}
              </div>
            </div>
            <div className="lf-p-right">
              <i
                className="lf-badge"
                style={{
                  background: STATUS_STYLE[statusKey].bg,
                  color: STATUS_STYLE[statusKey].text,
                }}
              >
                {statusText(statusKey)}
              </i>
              <span
                className={`lf-p-change${menuOpen ? " is-open" : ""}${
                  t >= T.clickStatus && t < T.clickStatus + 140 ? " is-press" : ""
                }`}
              >
                {dict.changeStatus} <RxChevronDown />
              </span>
              <span className="lf-p-id">{dict.leadId}</span>
            </div>
          </div>

          <div className="lf-p-card lf-p-fields">
            <div className="lf-p-card-title">{dict.fieldsTitle}</div>
            <div>
              <span>{dict.nameLabel}</span>
              <b>{dict.lead.name}</b>
            </div>
            <div>
              <span>{dict.phoneLabel}</span>
              <b>{dict.lead.phone}</b>
            </div>
            <div>
              <span>{dict.bookingLabel}</span>
              <b>{dict.bookingValue}</b>
            </div>
          </div>

          <div className="lf-p-card lf-p-notes">
            <div className="lf-p-card-title">{dict.notesLabel}</div>
            <div className={`lf-note${noteFocus ? " is-focus" : ""}`}>
              {note || <span className="lf-ph">{dict.notePlaceholder}</span>}
              {caret(noteFocus && noteTyping)}
            </div>
            {note.length > 0 && (
              <span
                className={`lf-p-save${
                  t >= T.clickSave && t < T.clickSave + 140 ? " is-press" : ""
                }`}
              >
                {dict.saveNote}
              </span>
            )}
            {noteSaved && (
              <div className="lf-p-saved" style={{ opacity: noteLogIn }}>
                {dict.lead.note}
                <small>{dict.changedAt}</small>
              </div>
            )}
          </div>

          <div className="lf-p-card lf-p-logs">
            <div className="lf-p-card-title">{dict.historyLabel}</div>
            <div className="lf-log" style={{ opacity: noteLogIn, maxHeight: 56 * noteLogIn }}>
              <i />
              <div>
                <b>{dict.historyNote}</b>
                <small>{dict.changedAt}</small>
              </div>
            </div>
            <div
              className="lf-log is-status"
              style={{ opacity: statusLogIn, maxHeight: 56 * statusLogIn }}
            >
              <i />
              <div>
                <b>
                  {dict.historyStatus} {statusText("new")} → {statusText("progress")}
                </b>
                <small>{dict.changedAt}</small>
              </div>
            </div>
            <div className="lf-log">
              <i />
              <div>
                <b>{dict.historyCreated}</b>
                <small>{dict.receivedAt}</small>
              </div>
            </div>
          </div>

          {menuOpen && (
            <div className="lf-menu">
              <div className="lf-menu-title">{dict.statusMenuTitle}</div>
              {(["new", "progress", "booked", "lost"] as const).map((k) => (
                <div
                  key={k}
                  className={
                    k === "progress" && t >= T.moveToOption[1] - 80 ? "is-hover" : ""
                  }
                >
                  <i
                    className="lf-badge"
                    style={{ background: STATUS_STYLE[k].bg, color: STATUS_STYLE[k].text }}
                  >
                    {statusText(k)}
                  </i>
                  {k === "new" && <LuCheck />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ------------------------------------------------ calendar (mirrors Dashboard/Calendar, week view) */}
        {calOn && (
          <div
            className="lf-cal"
            style={{
              left: G.page.x - fold,
              top: G.page.y,
              width: G.page.w + fold,
              height: G.page.h,
              opacity: calK,
            }}
          >
            <div className="lf-cal-head">
              <div>
                <div className="lf-main-title">{dict.cal.title}</div>
                <div className="lf-main-sub">{dict.cal.sub}</div>
              </div>
              <div className="lf-cal-filters">
                <span className="lf-btn">
                  <RxCalendar /> {dict.siteBrand} <RxChevronDown />
                </span>
                <span className="lf-btn">
                  {dict.cal.allStatuses} <RxChevronDown />
                </span>
              </div>
            </div>
            <div className="lf-cal-toolbar">
              <span className="lf-btn">{dict.cal.today}</span>
              <span className="lf-btn lf-cal-arrow"><RxChevronLeft /></span>
              <span className="lf-btn lf-cal-arrow"><RxChevronRight /></span>
              <strong>{dict.cal.period}</strong>
              <span className="lf-cal-views">
                {dict.cal.views.map((v, i) => (
                  <i key={v} className={i === 1 ? "is-on" : ""}>{v}</i>
                ))}
              </span>
            </div>
            <div className="lf-cal-grid">
              <div className="lf-cal-times">
                <span className="lf-cal-corner" />
                {CAL_HOURS.map((h) => (
                  <span key={h}>{String(h).padStart(2, "0")}:00</span>
                ))}
              </div>
              {dict.cal.weekdays.map((wd, day) => {
                const events = dict.cal.events.filter((e) => e.day === day);
                const count = events.length + (day === 5 ? 1 : 0);
                return (
                  <div className="lf-cal-day" key={wd}>
                    <div className="lf-cal-dayhead">
                      <b>{wd}</b>
                      <strong>{dict.cal.days[day]}</strong>
                      <small>{count} {plural(count, dict.cal.count)}</small>
                    </div>
                    {CAL_HOURS.map((h) => (
                      <div className="lf-cal-cell" key={h} />
                    ))}
                    {events.map((e) => (
                      <CalEvent
                        key={e.name}
                        hour={e.hour}
                        time={e.time}
                        name={e.name}
                        status={statusText(e.status)}
                        colors={STATUS_STYLE[e.status]}
                      />
                    ))}
                    {day === 5 && (
                      <CalEvent
                        hour={11}
                        time={dict.timeValue}
                        name={dict.lead.name}
                        status={statusText(statusKey)}
                        colors={STATUS_STYLE[statusKey]}
                        style={{
                          opacity: eventK,
                          transform: `scale(${0.9 + eventK * 0.1})`,
                          boxShadow: `0 0 0 ${2 * eventGlow}px rgba(91,85,247,${0.9 * eventGlow}), 0 10px 24px -10px rgba(91,85,247,${0.6 * eventGlow})`,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ------------------------------------------------ Telegram */}
        <div
          className="lf-toast"
          style={{
            opacity: toastK,
            transform: `translateY(${(1 - toastK) * -16}px)`,
          }}
        >
          <span className="lf-tg">
            <FaTelegramPlane />
          </span>
          <div>
            <b>{dict.toastTitle}</b>
            <span>
              {dict.lead.name} · {dict.services[0]}
            </span>
          </div>
          <em>{dict.justNow}</em>
        </div>

        {/* ------------------------------------------------ status toast (sonner custom-toast) */}
        <div
          className="lf-sonner"
          style={{
            opacity: statusToastK,
            transform: `translateY(${(1 - statusToastK) * -16}px) scale(${0.96 + statusToastK * 0.04})`,
          }}
        >
          <span className="lf-sonner-icon">
            <LuCheck />
          </span>
          <div>
            <b>{dict.statusToastTitle}</b>
            <span>
              {dict.lead.name} · {statusText("new")} → {statusText("progress")}
            </span>
          </div>
        </div>

        {/* ------------------------------------------------ packet */}
        {packetOn && (
          <div
            className="lf-packet"
            style={{
              left: packetX,
              top: packetY,
              opacity: pk > 0.92 ? 1 - (pk - 0.92) / 0.08 : 1,
            }}
          >
            <span />
            {dict.packet}
          </div>
        )}

        {/* ------------------------------------------------ cursor */}
        <div className="lf-cursor" style={{ left: cur.x, top: cur.y }}>
          {pulse > 0 && (
            <span
              className="lf-ripple"
              style={{
                opacity: pulse,
                transform: `translate(-50%, -50%) scale(${1.6 - pulse * 0.9})`,
              }}
            />
          )}
          <svg
            width="22"
            height="22"
            viewBox="0 0 22 22"
            style={{ transform: `scale(${1 - pulse * 0.12})` }}
          >
            <path
              d="M3 2l15 8.2-6.6 1.6L8.6 18.6z"
              fill="#0f1730"
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
