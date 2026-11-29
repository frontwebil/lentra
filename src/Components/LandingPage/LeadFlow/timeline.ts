// One clock drives the whole lead-flow scene, so the landing loop and the
// recorded video show exactly the same frames. All times are in ms.

export const LOOP_MS = 16200;

export const T = {
  // site form
  moveToName: [200, 650],
  clickName: 680,
  typeName: 750,
  moveToPhone: [1500, 1800],
  clickPhone: 1830,
  typePhone: 1880,
  moveToService: [2750, 3050],
  clickService: 3080,
  moveToDate: [3150, 3450],
  clickDate: 3480,
  moveToTime: [3600, 3850],
  clickTime: 3880,
  moveToSubmit: [4050, 4400],
  clickSubmit: 4450,
  sent: 4800,
  // hand-off
  packet: [4800, 5700],
  rowIn: 5700,
  toast: [5800, 7100],
  // CRM: open the lead page with "View"
  moveToRow: [6150, 6950],
  clickRow: 7050,
  drawer: [7100, 7450],
  // "Change status" next to the badge
  moveToStatus: [7650, 8150],
  clickStatus: 8200,
  moveToOption: [8300, 8700],
  clickOption: 8750,
  statusToast: [8850, 11000],
  // note
  moveToNote: [9100, 9550],
  clickNote: 9600,
  typeNote: 9700,
  moveToSave: [11150, 11500],
  clickSave: 11550,
  // calendar
  moveToCal: [11850, 12350],
  clickCal: 12400,
  calendar: [12450, 12850],
  rest: [13300, 13900],
  fadeOut: [15650, 16100],
} as const;

export const NOTE_MS_PER_CHAR = 56;

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const prog = (t: number, a: number, b: number) =>
  clamp01((t - a) / (b - a));
export const easeInOut = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

export const typed = (text: string, t: number, start: number, msPerChar: number) =>
  t < start ? "" : text.slice(0, Math.floor((t - start) / msPerChar) + 1);

// Canvas geometry (the scene is drawn on a 1280x720 board and scaled).
export const G = {
  site: { x: 40, y: 84, w: 400, h: 560 },
  name: { x: 68, y: 280 },
  phone: { x: 68, y: 352 },
  chips: { x: 68, y: 424 },
  date: { x: 68, y: 496 },
  submit: { x: 68, y: 568 },
  crm: { x: 466, y: 56, w: 774, h: 608 },
  rowTop: 248,
  rowH: 46,
  // the lead page and the calendar cover the CRM's main area
  page: { x: 626, y: 94, w: 614, h: 570 },
} as const;

type Point = { t: number; x: number; y: number };

const STOPS: Point[] = [
  { t: 0, x: 300, y: 700 },
  { t: T.moveToName[0], x: 300, y: 700 },
  { t: T.moveToName[1], x: 170, y: 306 },
  { t: T.moveToPhone[0], x: 170, y: 306 },
  { t: T.moveToPhone[1], x: 170, y: 378 },
  { t: T.moveToService[0], x: 170, y: 378 },
  { t: T.moveToService[1], x: 112, y: 450 },
  { t: T.moveToDate[0], x: 112, y: 450 },
  { t: T.moveToDate[1], x: 150, y: 522 },
  { t: T.moveToTime[0], x: 150, y: 522 },
  { t: T.moveToTime[1], x: 318, y: 522 },
  { t: T.moveToSubmit[0], x: 318, y: 522 },
  { t: T.moveToSubmit[1], x: 240, y: 596 },
  { t: T.moveToRow[0], x: 240, y: 596 },
  { t: T.moveToRow[1], x: 1140, y: 274 },
  { t: T.moveToStatus[0], x: 1140, y: 274 },
  { t: T.moveToStatus[1], x: 1030, y: 180 },
  { t: T.moveToOption[0], x: 1030, y: 180 },
  { t: T.moveToOption[1], x: 980, y: 289 },
  { t: T.moveToNote[0], x: 980, y: 289 },
  { t: T.moveToNote[1], x: 790, y: 504 },
  { t: T.moveToSave[0], x: 790, y: 504 },
  { t: T.moveToSave[1], x: 716, y: 561 },
  { t: T.moveToCal[0], x: 716, y: 561 },
  { t: T.moveToCal[1], x: 540, y: 275 },
  { t: T.rest[0], x: 540, y: 275 },
  { t: T.rest[1], x: 1118, y: 452 },
  { t: LOOP_MS, x: 1118, y: 452 },
];

export function cursorAt(t: number) {
  for (let i = 1; i < STOPS.length; i++) {
    const a = STOPS[i - 1];
    const b = STOPS[i];
    if (t <= b.t) {
      const k = b.t === a.t ? 1 : easeInOut(prog(t, a.t, b.t));
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
    }
  }
  const last = STOPS[STOPS.length - 1];
  return { x: last.x, y: last.y };
}

const CLICKS = [
  T.clickName,
  T.clickPhone,
  T.clickService,
  T.clickDate,
  T.clickTime,
  T.clickSubmit,
  T.clickRow,
  T.clickStatus,
  T.clickOption,
  T.clickNote,
  T.clickSave,
  T.clickCal,
];

/** 0 when idle, 1 at the moment of a click, fading over 360ms. */
export function clickPulse(t: number) {
  for (const c of CLICKS) {
    if (t >= c && t < c + 360) return 1 - (t - c) / 360;
  }
  return 0;
}
