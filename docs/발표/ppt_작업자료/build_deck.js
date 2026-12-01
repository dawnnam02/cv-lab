// 레이저 삼각측량 센서의 레이저와 카메라 선정 발표자료(PPT) 생성.
// 사용: NODE_PATH=<node_modules> SKILL_DIR=<pptx 스킬 경로> HTML=<HTML 발표자료> OUT=<pptx 경로> node build_deck.js
// 틀(색, 탭, 주소창, 카드, 출처 줄)은 식품재료학 3조 발표자료의 build_deck.js와 같다.
// 순서(본인 2026-11-26): 삼각측량 방식 → 레이저 조건(상세) → 카메라 조건(상세) → 추천(짧게) → 부록(후보 비교표).
// 그림은 같은 폴더의 HTML 발표자료에서 이름(data-fig)으로 가져온다. 도형은 PNG로, 글자는 글상자로 옮긴다.
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { applyTheme } = require(path.join(process.env.SKILL_DIR, "scripts", "apply_theme.js"));
const { namedSvgs, convert } = require("./figures.js");

const IMG = (n) => path.join(__dirname, "img", n);
const HTML = process.env.HTML;
const OUT = process.env.OUT || path.join(__dirname, "out", "deck.pptx");
const W = 13.333, MX = 0.6, CW = W - 2 * MX;
const BT = 1.95, BB = 6.7; // 본문 영역의 위·아래
const FONT = "Malgun Gothic";
const BRAND = "cv-lab";
const TOPIC = "레이저 삼각측량 센서의 레이저와 카메라 선정";
const AUTHOR = "김효남";
const LOGO_W = 1.5;

const THEME = {
  name: "cv-lab Teal",
  headFontFace: FONT,
  bodyFontFace: FONT,
  colors: {
    dk1: "22313A", lt1: "FFFFFF", dk2: "0F4255", lt2: "EEF0F2",
    accent1: "46AC96", accent2: "527D79", accent3: "2B8573",
    accent4: "C24E36", accent5: "55636B", accent6: "C9CCCF",
    hlink: "2B8573", folHlink: "527D79",
  },
};
const HEX = THEME.colors;
const TABS = ["삼각측량 방식", "레이저 조건", "카메라 조건", "추천"];
const AMBER = "B7791F"; // 「확인 필요」 표시
const TINT = "E3F1EE"; // 제안한 줄의 바탕

async function icon(Comp, color, size = 256) {
  if (!Comp) throw new Error("아이콘 없음");
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

// PowerPoint가 한글 단어 중간에서 줄을 바꾸지 않도록 단락 속성을 정리한다.
async function keepKoreanWords(file) {
  const JSZip = require(require.resolve("jszip", { paths: [require.resolve("pptxgenjs")] }));
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  for (const name of Object.keys(zip.files)) {
    if (!/^ppt\/(presentation\.xml$|(slides|slideLayouts|slideMasters)\/[^/]+\.xml$)/.test(name)) continue;
    const xml = await zip.file(name).async("string");
    zip.file(name, xml.replace(/lang="en-US"/g, 'lang="ko-KR" altLang="en-US"').replace(/<a:pPr(?![^>]*latinLnBrk)/g, '<a:pPr latinLnBrk="0"'));
  }
  for (const name of Object.keys(zip.files)) if (zip.files[name].dir) delete zip.files[name];
  fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}

// 꺾은선 그래프에서 이름이 주어진 계열만 점선으로 바꾼다(pptxgenjs는 그래프 전체에 한 가지 선 모양만 준다).
async function dashSeries(file, names) {
  const JSZip = require(require.resolve("jszip", { paths: [require.resolve("pptxgenjs")] }));
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  let done = 0;
  for (const name of Object.keys(zip.files)) {
    if (!/^ppt\/charts\/chart\d+\.xml$/.test(name)) continue;
    const xml = await zip.file(name).async("string");
    const out = xml.replace(/<c:ser>[\s\S]*?<\/c:ser>/g, (ser) => {
      if (!names.some((n) => ser.includes(`<c:v>${n}</c:v>`))) return ser;
      if (!ser.includes('<a:prstDash val="solid"/>')) throw new Error("선 모양 자리를 찾지 못함");
      done += 1;
      return ser.replace('<a:prstDash val="solid"/>', '<a:prstDash val="dash"/>');
    });
    zip.file(name, out);
  }
  if (done !== names.length) throw new Error(`점선 계열 ${names.length}개 중 ${done}개만 바꿈`);
  for (const name of Object.keys(zip.files)) if (zip.files[name].dir) delete zip.files[name];
  fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}

async function main() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
  pres.title = TOPIC;
  pres.author = AUTHOR;
  pres.subject = TOPIC;
  const C = pres.SchemeColor;
  const SH = pres.ShapeType;

  const W_ = "FFFFFF";
  const ic = {
    logoW: await icon(fa.FaLayerGroup, W_),
    logoD: await icon(fa.FaLayerGroup, HEX.dk2),
    back: await icon(fa.FaArrowLeft, HEX.dk1),
    next: await icon(fa.FaArrowRight, HEX.dk1),
    reload: await icon(fa.FaRotateRight, HEX.dk1),
    search: await icon(fa.FaMagnifyingGlass, HEX.dk1),
    wave: await icon(fa.FaRainbow, W_),
    thick: await icon(fa.FaCompress, W_),
    fan: await icon(fa.FaExpand, W_),
    shield: await icon(fa.FaShieldHalved, W_),
    ruler: await icon(fa.FaRulerHorizontal, W_),
    weight: await icon(fa.FaWeightHanging, W_),
    laser: await icon(fa.FaCrosshairs, W_),
    camera: await icon(fa.FaCamera, W_),
    pc: await icon(fa.FaDesktop, W_),
    chip: await icon(fa.FaMicrochip, W_),
    check: await icon(fa.FaListCheck, W_),
  };

  // HTML 발표자료에서 그림을 이름(data-fig)으로 가져온다.
  const NAMED = namedSvgs(HTML);
  const fig = {};
  for (const k of ["tri", "angle", "pipe", "spec", "klass", "widthpx", "fan", "point", "space", "time", "shutter", "roi", "bits", "mono", "trig", "usb", "verdict"]) {
    if (!NAMED[k]) throw new Error(`그림 없음: ${k}`);
    fig[k] = await convert(NAMED[k]);
  }

  // ── 레이아웃 ─────────────────────────────────────────────
  const logoRow = (x, y, img, color, label = BRAND) => [
    { image: { x, y, w: 0.22, h: 0.22, data: img } },
    { text: { text: label, options: { x: x + 0.3, y: y - 0.05, w: 2.2, h: 0.32, fontSize: 12, bold: true, color, margin: 0, valign: "middle" } } },
  ];

  pres.defineSlideMaster({
    title: "COVER",
    background: { path: IMG("bg_cover.jpg") },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.85, y: 1.95, w: 11.6, h: 1.75, fontSize: 44, bold: true, color: C.background1, margin: 0, align: "left", valign: "middle" }, text: "" } },
      { placeholder: { options: { name: "english", type: "body", x: 0.85, y: 3.85, w: 11.6, h: 0.4, fontSize: 16, color: C.background1, margin: 0, valign: "middle" }, text: "" } },
      { placeholder: { options: { name: "authors", type: "body", x: 0.85, y: 4.85, w: 11.6, h: 1.05, fontSize: 17, color: C.background1, margin: 0, valign: "top" }, text: "" } },
    ],
  });

  // 본문 틀: 구역을 탭으로 늘 보여 주고 현재 구역만 밝게 한다. 주소창은 주제어, 제목은 그 장의 이름이다.
  const defineContent = (name, active) => {
    const tw = 2.95, tg = 0.05, x0 = 0.5;
    const objects = [{ image: { x: 0, y: 0, w: W, h: 0.5, path: IMG("bar_tabs.png") } }];
    TABS.forEach((t, i) => {
      const x = x0 + i * (tw + tg);
      if (i === active) {
        objects.push({ text: { text: "", options: { shape: SH.round2SameRect, x, y: 0.08, w: tw, h: 0.42, fill: { color: C.background2 }, line: { color: C.background2, width: 0 } } } });
        objects.push({ text: { text: t, options: { x: x + 0.15, y: 0.11, w: tw - 0.5, h: 0.36, fontSize: 13, bold: true, color: C.text1, margin: 0, valign: "middle" } } });
        objects.push({ text: { text: "×", options: { x: x + tw - 0.28, y: 0.11, w: 0.2, h: 0.36, fontSize: 13, color: C.text1, margin: 0, align: "center", valign: "middle" } } });
      } else {
        objects.push({ text: { text: "", options: { shape: SH.round2SameRect, x, y: 0.13, w: tw, h: 0.37, fill: { color: C.background1, transparency: 88 } } } });
        objects.push({ text: { text: t, options: { x: x + 0.15, y: 0.13, w: tw - 0.3, h: 0.36, fontSize: 13, color: C.background1, margin: 0, valign: "middle" } } });
      }
    });
    objects.push(
      { text: { text: "+", options: { x: x0 + TABS.length * (tw + tg) + 0.04, y: 0.11, w: 0.3, h: 0.36, fontSize: 17, color: C.background1, margin: 0, align: "center", valign: "middle" } } },
      { image: { x: 0.35, y: 0.71, w: 0.18, h: 0.18, data: ic.back } },
      { image: { x: 0.63, y: 0.71, w: 0.18, h: 0.18, data: ic.next } },
      { image: { x: 0.91, y: 0.71, w: 0.18, h: 0.18, data: ic.reload } },
      { text: { text: "", options: { shape: SH.roundRect, rectRadius: 0.19, x: 1.25, y: 0.61, w: 11.75, h: 0.38, fill: { color: C.accent6 } } } },
      { image: { x: 1.39, y: 0.71, w: 0.17, h: 0.17, data: ic.search } },
      { placeholder: { options: { name: "topic", type: "body", x: 1.68, y: 0.61, w: 11.2, h: 0.38, fontSize: 14, color: C.text1, margin: 0, valign: "middle" }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: MX, y: 1.1, w: CW, h: 0.72, fontSize: 30, bold: true, color: C.text2, margin: 0, align: "left", valign: "middle" }, text: "" } },
      ...logoRow(6.2, 7.12, ic.logoD, C.text1),
    );
    pres.defineSlideMaster({
      title: name,
      background: { color: C.background2 },
      slideNumber: { x: 12.23, y: 7.08, w: 0.5, h: 0.3, fontSize: 11, color: C.accent5, align: "right", fontFace: FONT },
      objects,
    });
  };
  defineContent("CX", -1);
  TABS.forEach((_, i) => defineContent(`C${i}`, i));

  pres.defineSlideMaster({
    title: "CLOSING",
    background: { path: IMG("bg_cover.jpg") },
    objects: [
      { image: { x: 0.85, y: 0.95, w: 0.3, h: 0.3, data: ic.logoW } },
      { text: { text: BRAND, options: { x: 1.27, y: 0.92, w: 3, h: 0.36, fontSize: 15, color: C.background1, margin: 0, valign: "middle" } } },
      { placeholder: { options: { name: "title", type: "title", x: 0.85, y: 2.5, w: 5.6, h: 1.0, fontSize: 44, bold: true, color: C.background1, margin: 0, align: "left", valign: "middle" }, text: "" } },
      { placeholder: { options: { name: "desc", type: "body", x: 0.85, y: 3.55, w: 5.3, h: 1.6, fontSize: 16, color: C.background1, margin: 0, valign: "top" }, text: "" } },
      { rect: { x: 6.85, y: 1.25, w: W - 6.85, h: 5.0, fill: { color: C.background1 } } },
    ],
  });

  // ── 공통 도구 ─────────────────────────────────────────────
  const tx = (s, text, o) => s.addText(text, { isTextBox: true, margin: 0, valign: "top", fontSize: 15, color: C.text1, ...o });
  const bullets = (items, o = {}) => items.flatMap((t, i) => {
    const parts = Array.isArray(t) ? [t] : t.split("\n");
    return parts.map((part, j) => {
      const opt = { ...(j === 0 ? { bullet: { indent: 14 } } : { softBreakBefore: true }), paraSpaceAfter: o.gap ?? 6, breakLine: j === parts.length - 1 && i < items.length - 1 };
      // [굵은 머리말, 나머지] 꼴이면 두 조각으로 나눈다.
      if (Array.isArray(part)) return [{ text: part[0], options: { bold: true, bullet: { indent: 14 }, paraSpaceAfter: o.gap ?? 6 } }, { text: part[1], options: { paraSpaceAfter: o.gap ?? 6, breakLine: i < items.length - 1 } }];
      return [{ text: part, options: opt }];
    }).flat();
  });
  const card = (s, x, y, w, h, name, fill = C.background1) => s.addShape(SH.roundRect, {
    x, y, w, h, rectRadius: 0.07, fill: { color: fill }, objectName: name,
    shadow: { type: "outer", color: "22313A", opacity: 0.1, blur: 7, offset: 2, angle: 90 },
  });
  const iconCircle = (s, x, y, d, data, fill = C.accent2, name = "아이콘") => {
    s.addShape(SH.ellipse, { x, y, w: d, h: d, fill: { color: fill }, objectName: name + " 원" });
    const p = d * 0.26;
    s.addImage({ data, x: x + p, y: y + p, w: d - 2 * p, h: d - 2 * p, altText: name });
  };
  const pill = (s, text, x, y, w, h, o = {}) => tx(s, text, { shape: SH.roundRect, rectRadius: h / 2, x, y, w, h, align: "center", valign: "middle", fontSize: 13, bold: true, fill: { color: C.accent3 }, color: C.background1, ...o });
  const dotHead = (s, x, y, w, text, o = {}) => {
    s.addShape(SH.ellipse, { x, y: y + 0.1, w: 0.15, h: 0.15, fill: { color: o.dot ?? C.accent3 }, objectName: "표식 점" });
    tx(s, text, { x: x + 0.25, y, w: w - 0.25, h: 0.35, fontSize: 16, bold: true, valign: "middle", color: C.text2, ...o });
  };
  const arrow = (s, x, y, w, h = 0.3, color = C.accent1) => s.addShape(SH.rightArrow, { x, y, w, h, fill: { color }, objectName: "화살표" });
  const strip = (s, label, text, o = {}) => {
    const y = o.y ?? 6.1, h = o.h ?? 0.55, x = o.x ?? MX, w = o.w ?? CW;
    s.addShape(SH.roundRect, { x, y, w, h, rectRadius: 0.07, fill: { color: C.background1 }, objectName: `${label} 띠` });
    tx(s, [{ text: label + "  ", options: { bold: true, color: o.warn ? C.accent4 : C.accent3 } }, { text }], { x: x + 0.22, y, w: w - 0.44, h, fontSize: o.fs ?? 15, valign: "middle" });
  };
  const numDot = (s, n, x, y, d = 0.36, fill = C.accent3) => tx(s, String(n), { shape: SH.ellipse, x, y, w: d, h: d, fill: { color: fill }, color: C.background1, fontSize: 12, bold: true, align: "center", valign: "middle", objectName: `번호 ${n}` });
  const source = (s, text) => tx(s, `출처: ${text}`, { x: MX, y: 6.78, w: 11.45, h: 0.24, fontSize: 12, color: C.accent5, valign: "middle" });

  // 글자 너비 어림(인치). 한글과 넓은 기호는 1, 영문과 숫자는 0.58, 빈칸은 0.33 글자 폭으로 본다.
  const textW = (t, pt, bold) => [...t].reduce((a, ch) => {
    const c = ch.codePointAt(0);
    return a + (ch === " " ? 0.33 : c >= 0x1100 || (c >= 0x2000 && c <= 0x2bff) ? 1.0 : 0.58);
  }, 0) * pt / 72 * (bold ? 1.05 : 1);

  // 그림 놓기: 도형은 PNG로, 글자는 같은 자리에 글상자로 얹는다(PowerPoint에서 글자를 고칠 수 있게).
  const placeFig = (s, f, x, y, w, o = {}) => {
    const k = w / f.vw, h = f.vh * k;
    s.addImage({ data: f.png, x, y, w, h, altText: o.alt || "그림" });
    f.labels.forEach((L0) => {
      const L = { ...L0, text: o.rename && L0.text in o.rename ? o.rename[L0.text] : L0.text };
      if (!L.text) return;
      const pt = Math.round(Math.min(Math.max(L.size * k * 72, o.minPt ?? 12), o.maxPt ?? 40) * 2) / 2;
      const bh = pt * 1.4 / 72, cy = y + L.y * k - pt * 0.36 / 72;
      const tw = textW(L.text, pt, L.bold) * 1.06 + 0.05;
      const lx = x + L.x * k;
      const bx = L.anchor === "middle" ? lx - tw / 2 : L.anchor === "end" ? lx - tw : lx;
      tx(s, L.text, { x: bx, y: cy - bh / 2, w: tw, h: bh, fontSize: pt, bold: L.bold, color: L.color, align: L.anchor === "middle" ? "center" : L.anchor === "end" ? "right" : "left", valign: "middle", wrap: false, objectName: "그림 글자" });
    });
    return h;
  };

  let figNo = 0;
  const nextFig = () => { figNo += 1; return `그림 ${figNo}`; };
  const caption = (s, name, text, x, y, w, h) => tx(s, [{ text: `${name}. `, options: { bold: true, color: C.text2 } }, { text }], { x, y, w, h, fontSize: 13, valign: "middle" });
  const AXIS = {
    catAxisLabelFontSize: 13, catAxisLabelColor: HEX.dk1, catAxisLabelFontFace: "+mn-lt",
    valAxisLabelFontSize: 12, valAxisLabelColor: HEX.dk1, valAxisLabelFontFace: "+mn-lt",
    valAxisTitleFontSize: 13, valAxisTitleColor: HEX.dk1, valAxisTitleFontFace: "+mn-lt",
    catAxisTitleFontSize: 13, catAxisTitleColor: HEX.dk1, catAxisTitleFontFace: "+mn-lt",
    valGridLine: { color: "E6E9EB", size: 0.5 }, catGridLine: { style: "none" },
    legendFontSize: 12, legendColor: HEX.dk1, legendFontFace: "+mn-lt",
  };

  // 표: 머리 행은 짙은 청록, 본문은 흰 바탕에 가로줄만 둔다. 칸 값은 글 또는 [표시, 글] 꼴이다.
  const MARK = { o: ["●", HEX.accent3], t: ["▲", AMBER], x: ["✕", HEX.accent4], q: ["?", HEX.accent5] };
  const cellRuns = (v, fs) => {
    if (typeof v === "string") return v;
    if (v.name) return [{ text: v.name, options: { bold: true, color: C.text2, breakLine: !!v.sub } }, ...(v.sub ? [{ text: v.sub, options: { fontSize: fs - 1.5, color: C.accent5 } }] : [])];
    if (v.tag) return [{ text: v.tag, options: { bold: true, color: v.bad ? C.accent4 : v.pick ? C.accent3 : C.text2 } }];
    const [m, col] = MARK[v[0]];
    return [{ text: m + " ", options: { bold: true, color: col } }, { text: v[1] }];
  };
  const table = (s, x, y, w, colW, head, rows, o = {}) => {
    const line = { type: "solid", pt: 0.75, color: "D9DDE0" }, none = { type: "none" };
    const fs = o.fs ?? 13;
    const hdr = head.map((t) => ({ text: t, options: { bold: true, color: C.background1, fill: { color: C.text2 }, fontSize: o.hfs ?? 13, valign: "middle", border: [none, none, none, none] } }));
    const body = rows.map((r, ri) => r.map((v, i) => ({ text: cellRuns(v, fs), options: { bold: i === 0 && typeof v === "string", color: i === 0 ? C.text2 : C.text1, fill: { color: (o.pick || []).includes(ri) ? TINT : C.background1 }, fontSize: fs, valign: "middle", border: [none, none, line, none] } })));
    s.addTable([hdr, ...body], { x, y, w, colW, rowH: o.rowH, margin: [0.04, 0.1, 0.04, 0.12], objectName: o.name });
  };

  let slideNo = 0;
  const newSlide = (masterName, section) => { slideNo += 1; return pres.addSlide({ masterName, sectionTitle: section }); };
  const SEC0 = "도입", SEC9 = "마무리";

  // ── 슬라이드 도구 ─────────────────────────────────────────
  // 장 만들기: t는 탭 번호(-1이면 탭 표시 없음), note는 발표 노트.
  const page = (t, section, topic, title, note) => {
    const s = newSlide(t < 0 ? "CX" : `C${t}`, section);
    s.addText(topic, { placeholder: "topic" });
    s.addText(title, { placeholder: "title" });
    if (note) s.addNotes(note);
    return s;
  };
  const tab = (t, topic, title, note) => page(t, TABS[t], topic, title, note);

  // 번호 붙은 항목 목록(제목 + 설명)
  const steps = (s, x, y, w, items, o = {}) => {
    const gap = o.gap ?? 0.9;
    items.forEach(([t, d], i) => {
      const yy = y + i * gap;
      numDot(s, (o.from ?? 1) + i, x, yy + 0.02, 0.36, o.fill ?? C.accent3);
      tx(s, t, { x: x + 0.52, y: yy, w: w - 0.52, h: 0.4, fontSize: 15, bold: true, color: C.text2, valign: "middle" });
      tx(s, d, { x: x + 0.52, y: yy + 0.4, w: w - 0.52, h: gap - 0.42, fontSize: o.fs ?? 13.5, color: C.accent5 });
    });
  };
  // 설명 카드 묶음: 굵은 머리말 아래에 설명을 둔다. dir이 "row"면 가로로, 아니면 세로로 늘어놓는다.
  const infoCards = (s, x, y, w, h, items, o = {}) => {
    const gap = 0.2, n = items.length, row = o.dir === "row";
    const cw = row ? (w - gap * (n - 1)) / n : w, ch = row ? h : (h - gap * (n - 1)) / n;
    items.forEach(([t, d, v], i) => {
      const cx = row ? x + i * (cw + gap) : x, cy = row ? y : y + i * (ch + gap);
      card(s, cx, cy, cw, ch, t);
      tx(s, t, { x: cx + 0.25, y: cy + (o.tight ? 0.06 : 0.14), w: cw - 0.5, h: 0.36, fontSize: 15, bold: true, color: o.warn === i ? C.accent4 : C.accent3, valign: "middle" });
      let top = o.tight ? 0.42 : 0.54;
      if (v) { tx(s, v, { x: cx + 0.25, y: cy + 0.5, w: cw - 0.5, h: 0.4, fontSize: 18, bold: true, color: C.text2, valign: "middle" }); top = 0.94; }
      tx(s, d, { x: cx + 0.25, y: cy + top, w: cw - 0.5, h: ch - top - 0.1, fontSize: o.fs ?? 14, color: v ? C.accent5 : C.text1 });
    });
  };
  // 막대그래프 하나(계열 하나): 값 표시와 축 제목을 둔다.
  const barChart = (s, name, x, y, w, h, labels, values, colors, o) => s.addChart(pres.charts.BAR, [{ name: o.series, labels, values }], {
    x, y, w, h, barDir: "col", chartColors: colors, showLegend: false,
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: o.fmt || "0.0", dataLabelFontSize: 13, dataLabelColor: HEX.dk1, dataLabelFontFace: "+mn-lt",
    showValAxisTitle: true, valAxisTitle: o.yTitle, showCatAxisTitle: true, catAxisTitle: o.xTitle,
    valAxisMinVal: 0, valAxisMaxVal: o.max, valAxisMajorUnit: o.unit, barGapWidthPct: o.gapPct ?? 70, altText: `${name}. ${o.series}`, ...AXIS,
  });
  const LEGEND_MARKS = [{ text: "● ", options: { bold: true, color: HEX.accent3 } }, { text: "충족   " }, { text: "▲ ", options: { bold: true, color: AMBER } }, { text: "일부 충족 또는 확인 필요   " }, { text: "✕ ", options: { bold: true, color: HEX.accent4 } }, { text: "미충족   " }, { text: "? ", options: { bold: true, color: HEX.accent5 } }, { text: "자료 없음" }];

  // ── 표지 ───────────────────────────────────────────────
  pres.addSection({ title: SEC0 });
  {
    const s = newSlide("COVER", SEC0);
    s.addText("레이저 삼각측량 센서의\n레이저와 카메라 선정", { placeholder: "title" });
    s.addText("Selecting the Laser and Camera for a Laser Triangulation Sensor", { placeholder: "english" });
    s.addText(AUTHOR, { placeholder: "authors" });
    s.addNotes("지난번에는 프린터와 펌웨어를 정했고, 오늘은 그 프린터에 달 측정 장치를 정하려고 합니다. 먼저 레이저 삼각측량이 어떻게 높이를 재는지 설명드리고, 레이저와 카메라가 갖춰야 할 조건을 차례로 본 뒤, 마지막에 추천 제품을 짧게 말씀드리겠습니다.");
  }

  // ── 목차 ───────────────────────────────────────────────
  {
    const s = page(-1, SEC0, "목차", "목차", "발표는 네 부분입니다. 시간은 대부분 가운데 두 부분, 레이저와 카메라의 조건에 쓰겠습니다.");
    const items = [
      ["삼각측량 방식", "원리 · 카메라 각도 · 높이 지도 만들기"],
      ["레이저 조건", "파장 · 출력 · 선 두께 · 퍼짐각 · 휨과 온도"],
      ["카메라 조건", "화소 · 속도 · 밝기 · 신호 연결 · 렌즈"],
      ["추천", "추천 제품 · 예산과 할 일"],
    ];
    const gy = 0.2, h = (6.75 - BT - 3 * gy) / 4, tw = 3.4;
    items.forEach(([t, d], i) => {
      const y = BT + i * (h + gy);
      card(s, MX, y, CW, h, `${t} 줄`);
      tx(s, `0${i + 1}`, { x: MX + 0.4, y, w: 1.0, h, fontSize: 32, bold: true, color: C.accent1, valign: "middle" });
      tx(s, t, { x: MX + 1.5, y, w: tw, h, fontSize: 22, bold: true, color: C.text2, valign: "middle" });
      s.addShape(SH.line, { x: MX + 1.5 + tw + 0.1, y: y + 0.28, w: 0, h: h - 0.56, line: { color: C.accent6, width: 1 }, objectName: "구분선" });
      tx(s, d, { x: MX + 1.5 + tw + 0.4, y, w: CW - 1.5 - tw - 0.7, h, fontSize: 17, color: C.accent5, valign: "middle" });
    });
  }

  // ══ 삼각측량 방식 ═════════════════════════════════════════
  pres.addSection({ title: TABS[0] });
  // ── 원리 ──
  {
    const s = tab(0, "삼각측량 방식 ① 원리", "레이저 삼각측량의 원리", "원리는 삼각형 하나로 설명됩니다. 레이저는 위에서 똑바로 비추고, 카메라는 30도 옆에서 비스듬히 봅니다. 그러면 표면이 높은 곳에서는 사진 속 레이저 선이 옆으로 밀려 보입니다. 카메라 각도와 렌즈 배율을 미리 재 두면, 선이 밀린 거리를 높이로 바꿀 수 있습니다. 우리 장치에서는 사진에서 한 칸 밀릴 때마다 높이가 약 32 µm 차이 납니다.");
    const lw = 7.1, h = BB - BT;
    card(s, MX, BT, lw, h, "삼각측량 그림");
    placeFig(s, fig.tri, MX + 0.25, BT + 0.2, lw - 0.5, {
      alt: "레이저를 위에서 비추고 카메라가 30도로 볼 때 높이 차이가 사진 속 선의 이동으로 나타나는 그림",
      rename: {
        "레이저, 표면, 카메라가 삼각형을 이룬다. 각도를 알면 밀린 거리에서 높이가 나온다.": "선이 밀린 거리를 알면 삼각형으로 높이를 구할 수 있음",
        "높이 차 Δz": "높이 차이", "θ = 30°": "30°", "수직으로 비춤": "위에서 비춤", "밀린 화소": "밀린 거리", "Δ화소": "",
      },
    });
    const rx = MX + lw + 0.2, rw = CW - lw - 0.2;
    card(s, rx, BT, rw, 1.45, "우리 장치 값");
    tx(s, "우리 장치에서는", { x: rx + 0.3, y: BT + 0.18, w: rw - 0.6, h: 0.36, fontSize: 15, bold: true, color: C.accent3, valign: "middle" });
    tx(s, "사진 한 칸 = 높이 약 32 µm", { x: rx + 0.3, y: BT + 0.6, w: rw - 0.6, h: 0.6, fontSize: 21, bold: true, color: C.text2, valign: "middle" });
    card(s, rx, BT + 1.65, rw, h - 1.65, "측정 순서");
    steps(s, rx + 0.3, BT + 1.9, rw - 0.6, [
      ["레이저를 위에서 똑바로 비춤", "표면에 빛으로 선 하나를 그림"],
      ["카메라는 30° 옆에서 봄", "높은 곳의 선은 사진에서 옆으로 밀림"],
      ["밀린 거리를 높이로 바꿈", "각도와 배율은 미리 재 둠"],
    ], { gap: 0.98, fs: 15 });
    source(s, "M54 구성 문서(화소 3 µm, 렌즈 배율 0.19, 카메라 30°)로 계산");
  }
  // ── 카메라 각도 ──
  {
    const s = tab(0, "삼각측량 방식 ② 카메라 각도", "카메라 각도", "카메라를 얼마나 기울이느냐에 따라 성격이 달라집니다. 많이 기울일수록 같은 높이 차이에도 선이 더 많이 밀려서, 작은 차이까지 잴 수 있습니다. 대신 홈이나 벽 옆에서는 바닥이 가려 보이지 않는 곳이 늘어납니다. 그래서 둘 사이에서 30도로 정했습니다.");
    const lw = 6.1, h = BB - BT;
    card(s, MX, BT, lw, h, "가림 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "많이 기울이면 홈 바닥이 가려짐");
    placeFig(s, fig.angle, MX + 0.35, BT + 0.7, lw - 0.7, { alt: "홈을 30도로 보면 바닥이 보이고 50도로 보면 벽에 가리는 그림", minPt: 13 });
    tx(s, "깊고 좁은 홈일수록 바닥이 잘 가려짐", { x: MX + 0.3, y: BT + h - 0.7, w: lw - 0.6, h: 0.5, fontSize: 16, valign: "middle" });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, name = nextFig();
    card(s, cx, BT, cw, h, name);
    dotHead(s, cx + 0.3, BT + 0.18, cw - 0.6, "많이 기울이면 작은 높이 차이도 잼");
    barChart(s, name, cx + 0.15, BT + 0.6, cw - 0.3, h - 1.6, ["20°", "30°", "40°"], [46.2, 31.6, 24.6], ["8CCFBF", HEX.accent3, "8CCFBF"],
      { series: "사진 한 칸의 높이", yTitle: "한 칸의 높이 (µm)", xTitle: "카메라 각도", max: 60, unit: 20, gapPct: 90 });
    caption(s, name, "각도가 클수록 사진 한 칸에 해당하는 높이가 작아짐. 가림과 맞춰 30°로 정함 (계산)", cx + 0.3, BT + h - 0.95, cw - 0.6, 0.8);
    source(s, "삼각측량 원리 문서 B1, 광학 배치 문서 B2(가림 조건, 30° 결정). 값은 M54 구성으로 계산");
  }
  // ── 높이 지도 만들기 ──
  {
    const s = tab(0, "삼각측량 방식 ③ 높이 지도 만들기", "높이 지도 만들기", "사진 한 장에는 레이저 선 한 줄이 찍힙니다. 사진의 세로줄마다 가장 밝은 곳을 찾으면, 선의 위치를 사진 한 칸의 10분의 1까지 알 수 있습니다. 헤드를 20 µm씩 옮기면서 이걸 반복해 모으면 층 전체의 높이 지도가 됩니다. 허용 오차가 0.2 mm라서, 높이는 그 10분의 1인 20 µm 안으로 재는 것이 목표입니다. 이제 이 방식에 맞는 레이저와 카메라의 조건을 보겠습니다.");
    const ch = 3.25;
    card(s, MX, BT, CW, ch, "세 단계 그림");
    placeFig(s, fig.pipe, MX + 0.3, BT + 0.2, CW - 0.6, {
      alt: "사진에서 선의 중심을 찾고, 헤드를 옮기며 모아 높이 지도를 만드는 세 단계",
      rename: {
        "단차가 있으면 선이 끊겨 보인다": "높이가 다른 곳에서 선이 끊김",
        "② 열마다 밝기 중심을 찾는다": "② 세로줄마다 가장 밝은 곳 찾기",
        "화소 한 칸의 약 1/10까지 읽는다": "사진 한 칸의 1/10까지 찾을 수 있음",
        "밝기 중심": "선의 중심", "한 열": "세로줄", "화소 →": "위치 →",
        "③ 줄을 모으면 높이 지도": "③ 모으면 층 전체의 높이 지도",
      },
    });
    const tiles = [["20 × 12.6 mm", "한 번에 찍는 넓이"], ["20 µm", "사진 사이에 헤드가 움직이는 거리"], ["약 20 µm", "목표 높이 오차 (허용 오차 0.2 mm의 1/10)"]];
    const gap = 0.2, tw = (CW - 2 * gap) / 3, ty = BT + ch + 0.2, th = BB - ty;
    tiles.forEach(([v, k], i) => {
      const x = MX + i * (tw + gap);
      card(s, x, ty, tw, th, `숫자 ${i + 1}`);
      tx(s, v, { x: x + 0.3, y: ty + 0.18, w: tw - 0.6, h: 0.6, fontSize: 26, bold: true, color: C.text2, valign: "middle" });
      tx(s, k, { x: x + 0.3, y: ty + 0.8, w: tw - 0.6, h: 0.42, fontSize: 15, color: C.accent5, valign: "middle" });
    });
    source(s, "M54 구성 문서(1280 × 800 화소, 20 µm 간격), 판정 규칙 문서(허용 오차 0.2 mm). 가상 데이터 단계의 설계값");
  }

  // ══ 레이저 조건 ═══════════════════════════════════════════
  pres.addSection({ title: TABS[1] });
  // ── 선을 그리는 방식 ──
  {
    const s = tab(1, "레이저 조건 · 선을 그리는 방식", "레이저가 선을 그리는 방식", "조건을 보기 전에, 선 레이저가 어떻게 표면에 선을 그리는지 보겠습니다. 안에 있는 레이저 다이오드는 작은 점 모양의 빛을 냅니다. 이 빛을 초점 렌즈가 모아서, 정한 거리에서 가장 가늘어지게 합니다. 여기서 선 두께가 정해집니다. 이어서 원통형 렌즈가 빛을 한쪽 방향으로만 펼쳐 부채꼴로 만드는데, 이 펼쳐진 각도가 퍼짐각입니다. 이 부채꼴이 표면에 닿으면 선 한 줄이 그려집니다. 렌즈가 조금이라도 비뚤면 선이 휘는데, 이것이 뒤에서 볼 휨입니다.");
    const HF = require("./figs_how.js");
    const f = await convert(HF.how);
    const lw = 5.0, h = BB - BT;
    card(s, MX, BT, lw, h, "선 레이저 구조 그림");
    const fw = (h - 0.3) * f.vw / f.vh;
    placeFig(s, f, MX + (lw - fw) / 2, BT + 0.15, fw, { alt: "레이저 다이오드의 빛이 초점 렌즈와 원통형 렌즈를 지나 부채꼴로 펼쳐져 표면에 선 한 줄을 그리는 그림", minPt: 13, maxPt: 14 });
    const rx = MX + lw + 0.2, rw = CW - lw - 0.2;
    card(s, rx, BT, rw, h, "선을 그리는 순서");
    const items = [
      ["레이저 다이오드가 빛을 냄", "작은 점 모양의 빛", ""],
      ["초점 렌즈가 빛을 모음", "정한 거리에서 빛이 가장 가늘어짐", "선 두께"],
      ["원통형 렌즈가 빛을 펼침", "한쪽 방향으로만 펼쳐 부채꼴이 됨", "퍼짐각"],
      ["표면에 선 한 줄이 그려짐", "렌즈가 비뚤면 선이 휨", "휨"],
    ];
    const gap = 1.08, y0 = BT + 0.3;
    items.forEach(([t, d, tag], i) => {
      const y = y0 + i * gap;
      numDot(s, i + 1, rx + 0.35, y + 0.04, 0.42);
      tx(s, t, { x: rx + 0.95, y, w: rw - 2.6, h: 0.46, fontSize: 18, bold: true, color: C.text2, valign: "middle" });
      tx(s, d, { x: rx + 0.95, y: y + 0.48, w: rw - 2.6, h: 0.42, fontSize: 16, color: C.accent5, valign: "middle" });
      if (tag) pill(s, tag, rx + rw - 1.55, y + 0.25, 1.2, 0.38, { fontSize: 14 });
    });
    source(s, "선 레이저 모듈의 일반 구조(레이저 다이오드 · 초점 렌즈 · 선을 만드는 렌즈), 레이저 조사 보고서(2026-11-03)");
  }
  // ── 파장 ──
  {
    const s = tab(1, "레이저 조건 ① 파장", "레이저 파장", "이제 조건을 파장, 출력, 선 두께, 퍼짐각, 휨과 온도 순으로 보겠습니다. 먼저 파장, 곧 레이저 색입니다. 레이저 빛이 거친 면에 닿으면 스페클이라는 얼룩이 생기고, 이 얼룩이 높이 오차를 만듭니다. 파장이 짧을수록 얼룩이 작아서 빨강보다 파랑이 유리합니다. 보라색 405 nm는 조금 더 유리하지만 눈에 잘 안 보이고 흰 PLA가 빛을 내는 문제가 있어서, 파란색 450 nm를 골랐습니다.");
    const lw = 8.1;
    placeFig(s, fig.spec, MX, BT - 0.05, lw, { alt: "가시광 스펙트럼 위의 후보 파장 405, 450, 520, 650 nm" });
    const cards = [
      ["405 nm 보라", "눈에 잘 안 보이고, 흰 PLA가 빛을 냄"],
      ["450 nm 파랑", "얼룩이 작고, 눈으로 맞추기 쉬움", true],
      ["520 nm 초록", "파랑보다 얼룩이 조금 큼"],
      ["650 nm 빨강", "얼룩이 가장 큼"],
    ];
    const gy = BT + 1.2, gap = 0.2, cw2 = (lw - gap) / 2, ch2 = (BB - gy - gap) / 2;
    cards.forEach(([t, d, pick], i) => {
      const x = MX + (i % 2) * (cw2 + gap), y = gy + Math.floor(i / 2) * (ch2 + gap);
      card(s, x, y, cw2, ch2, t, pick ? TINT : C.background1);
      tx(s, t, { x: x + 0.3, y: y + 0.22, w: cw2 - 1.4, h: 0.42, fontSize: 18, bold: true, color: C.text2, valign: "middle" });
      if (pick) pill(s, "선택", x + cw2 - 1.05, y + 0.26, 0.8, 0.34, { fontSize: 13 });
      tx(s, d, { x: x + 0.3, y: y + 0.75, w: cw2 - 0.6, h: ch2 - 0.9, fontSize: 16 });
    });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, ch = BB - BT, name = nextFig();
    card(s, cx, BT, cw, ch, name);
    tx(s, "스페클: 거친 면에 레이저가\n닿아 생기는 얼룩", { x: cx + 0.25, y: BT + 0.15, w: cw - 0.5, h: 0.7, fontSize: 14, bold: true, color: C.text2, valign: "middle" });
    barChart(s, name, cx + 0.1, BT + 0.9, cw - 0.2, ch - 1.85, ["405", "450", "520", "650"], [6.4, 7.2, 8.3, 10.3], ["8CCFBF", HEX.accent3, "8CCFBF", "8CCFBF"],
      { series: "스페클 오차", yTitle: "높이 오차 (µm)", xTitle: "파장 (nm)", max: 12, unit: 4, gapPct: 60 });
    caption(s, name, "파장이 짧을수록 스페클 오차가 작음 (계산)", cx + 0.25, BT + ch - 0.9, cw - 0.5, 0.75);
    source(s, "스페클 식 Häusler · Willomitzer(arXiv 2112.05113)로 계산(조리개 f/4). 사례 Lafirenza 2023, Rana 2025, Faes 2014");
  }
  // ── 출력과 안전 등급 ──
  {
    const s = tab(1, "레이저 조건 ② 출력과 안전 등급", "출력과 안전 등급", "출력은 셀수록 좋을 것 같지만, 눈 안전 때문에 등급에 따라 상한이 정해집니다. 눈에 보이는 레이저는 1 mW까지가 Class 2이고, 눈이 부시면 저절로 피하는 반응으로 보호되는 수준입니다. 계산해 보면 1 mW로도 검은 PLA까지 충분히 찍힙니다. 제품마다 출력이 조금씩 다르니 여유를 두고 0.9 mW 이하로 정했습니다.");
    const th = 2.5;
    card(s, MX, BT, CW, th, "출력 눈금");
    dotHead(s, MX + 0.3, BT + 0.18, CW - 0.6, "레이저 등급과 출력");
    placeFig(s, fig.klass, MX + 0.3, BT + 0.68, CW - 0.6, {
      alt: "레이저 출력 눈금 위의 등급 구간. Class 2는 1 mW까지이고 우리 조건은 0.9 mW 이하",
      rename: { "3B (500 mW까지, 직접 보면 위험)": "3B (500 mW까지, 눈에 위험)", "오래 봐도 되는 한도 0.039 mW (파란빛)": "", "FDM 연구 장비 4.8~80 mW": "다른 연구 장비 4.8~80 mW" },
    });
    infoCards(s, MX, BT + th + 0.2, CW, BB - BT - th - 0.2, [
      ["1 mW면 충분함", "검은 PLA도 노출 2~3 ms면\n선이 잘 찍힘 (계산)"],
      ["0.9 mW 이하로 주문", "Class 2 한도가 1 mW라서,\n제품마다 다른 출력을 감안해 여유를 둠"],
      ["안전 확인", "등급은 제조사 서류로 확인하고,\n레이저 출구 가까이는 눈이 닿지 않게 가림"],
    ], { dir: "row", fs: 15.5 });
    source(s, "IEC 60825-1 요약(Seibersdorf 백서), ICNIRP 2013, FLEXPOINT 매뉴얼, 레이저 조사 보고서의 노출 계산");
  }
  // ── 선 두께 ──
  {
    const s = tab(1, "레이저 조건 ③ 선 두께", "선 두께와 초점", "선 두께는 가늘수록 좋을 것 같지만 그렇지 않습니다. 사진에서 선이 한두 칸밖에 안 되면 선의 중심을 정확히 찾기 어렵고, 세 칸에서 일곱 칸 정도일 때 가장 잘 찾습니다. 또 아주 가는 선은 초점에서 조금만 벗어나도 금방 굵어집니다. 그래서 초점에서 가장 가는 곳이 60에서 80 µm인 레이저를 고르려고 합니다.");
    const lw = 6.6, h = BB - BT;
    card(s, MX, BT, lw, h, "선 두께 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "사진에서 3~7칸 두께가 알맞음");
    const fh = placeFig(s, fig.widthpx, MX + 0.3, BT + 0.75, lw - 0.6, {
      alt: "레이저 선이 사진에서 1~2칸, 3~7칸, 7칸보다 굵게 찍힐 때의 밝기 분포",
      rename: { "화소에 달라붙음": "중심을 찾기 어려움", "중심을 잘게 읽음": "중심을 가장 잘 찾음", "7칸 초과": "8칸 이상" },
      minPt: 13, maxPt: 14,
    });
    tx(s, "가늘다고 좋은 것이 아님", { x: MX + 0.3, y: BT + 1.4 + fh, w: lw - 0.6, h: 0.5, fontSize: 17, bold: true, color: C.text2, valign: "middle" });
    infoCards(s, MX + lw + 0.2, BT, CW - lw - 0.2, h, [
      ["알맞은 두께", "사진에서 3~7칸, 표면에서는 약 50~110 µm"],
      ["초점", "가장 가는 곳이 60~80 µm이고,\n레이저에서 60~80 mm 거리에 맞춤"],
      ["너무 가늘면 생기는 일", "초점에서 조금만 벗어나도 금방 굵어짐"],
    ], { fs: 15.5 });
    source(s, "BLUEPRINT B6(선 두께 3~7칸 기준). 선 두께는 레이저 빔 식으로 계산(450 nm, 사진 한 칸 = 표면 16 µm)");
  }
  // ── 퍼짐각 ──
  {
    const s = tab(1, "레이저 조건 ④ 퍼짐각", "선의 퍼짐각", "퍼짐각은 선 레이저의 빛이 부채꼴로 퍼지는 각도입니다. 레이저를 70 mm 높이에 두면 30도짜리는 선 길이가 37.5 mm라서, 카메라가 보는 20 mm를 넉넉히 덮습니다. 이런 레이저는 가운데가 밝고 끝으로 갈수록 어두운데, 30도면 시야 끝에서도 가운데 밝기의 80 %가 남습니다. 그래서 빛을 고르게 펴 주는 비싼 렌즈는 없어도 됩니다.");
    const lw = 5.5, h = BB - BT;
    card(s, MX, BT, lw, h, "퍼짐각 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "선이 시야를 넉넉히 덮어야 함");
    placeFig(s, fig.fan, MX + 0.3, BT + 0.65, lw - 0.6, { alt: "레이저를 70 mm 높이에 둘 때 퍼짐각 30도와 20도의 선 길이와 카메라 시야 비교" });
    tx(s, "30°면 선 길이 37.5 mm로 시야 20 mm를 넉넉히 덮음", { x: MX + 0.3, y: BT + h - 0.75, w: lw - 0.6, h: 0.6, fontSize: 15, valign: "middle" });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, name = nextFig();
    card(s, cx, BT, cw, h, name);
    dotHead(s, cx + 0.3, BT + 0.18, cw - 0.6, "선을 따라 본 밝기");
    const xs = ["-15", "-10", "-5", "0", "5", "10", "15"];
    const half30 = [0.64, 0.82, 0.95, 1], half20 = [0.36, 0.63, 0.89, 1];
    const mirror = (a) => [...a, ...a.slice(0, -1).reverse()];
    s.addChart(pres.charts.LINE, [
      { name: "퍼짐각 30°", labels: xs, values: mirror(half30) },
      { name: "퍼짐각 20°", labels: xs, values: mirror(half20) },
      { name: "고르게 편 선", labels: xs, values: xs.map(() => 1) },
    ], {
      x: cx + 0.15, y: BT + 0.6, w: cw - 0.3, h: h - 1.6, chartColors: [HEX.dk2, HEX.accent4, "A3ADB3"],
      lineSize: 2.5, lineDataSymbol: "none", showLegend: true, legendPos: "b",
      showValAxisTitle: true, valAxisTitle: "밝기 (가운데 = 1)", showCatAxisTitle: true, catAxisTitle: "선 가운데에서 떨어진 거리 (mm)",
      valAxisMinVal: 0, valAxisMaxVal: 1.2, valAxisMajorUnit: 0.2, valAxisLabelFormatCode: "0.0", altText: `${name}. 선을 따라 본 밝기`, ...AXIS,
    });
    caption(s, name, "30°는 시야 끝(±10 mm)에서도 밝기가 80 % 남아, 빛을 고르게 펴는 렌즈가 없어도 됨 (계산)", cx + 0.3, BT + h - 0.95, cw - 0.6, 0.85);
    source(s, "레이저 조사 보고서(2026-11-03). 밝기는 가운데가 가장 밝은 선으로 가정해 계산");
  }
  // ── 휨 · 온도 · 장착 ──
  {
    const s = tab(1, "레이저 조건 ⑤ 휨 · 온도 · 장착", "선의 휨, 온도, 장착", "나머지 세 가지입니다. 첫째, 레이저 선이 조금이라도 휘어 있으면 그만큼 높이가 틀어지니 선이 곧아야 합니다. 둘째, 온도가 바뀌면 빛의 방향이 아주 조금 틀어지고, 카메라는 이걸 높이가 바뀐 것으로 봅니다. 그래서 층마다 기준면을 다시 재서 바로잡을 계획입니다. 셋째, 노즐 옆에 달리니 가볍고 열에 견뎌야 하며, 프린터 신호로 켜고 끌 수 있어야 합니다.");
    const lw = 5.6, h = BB - BT;
    card(s, MX, BT, lw, h, "온도와 선 위치 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "온도가 바뀌면 선이 움직임");
    placeFig(s, fig.point, MX + 0.35, BT + 0.75, lw - 0.7, {
      alt: "온도가 1도 바뀌면 빛의 방향이 조금 틀어져 70 mm 아래의 선이 옆으로 움직이는 그림",
      rename: { "온도가 1 °C 변하면": "온도가 1 °C 바뀌면", "빔 방향이 10~50 µrad 틀어짐": "빛의 방향이 아주 조금 틀어짐", "선이 0.7~3.5 µm 이동": "선이 몇 µm 옆으로 움직이고", "높이로는 약 1.2~6 µm로 읽힘": "높이가 1.2~6 µm 달라 보임" },
    });
    tx(s, "카메라는 선이 옆으로 움직인 만큼을\n높이가 바뀐 것으로 봄", { x: MX + 0.3, y: BT + h - 0.85, w: lw - 0.6, h: 0.7, fontSize: 15, color: C.accent5, valign: "middle" });
    infoCards(s, MX + lw + 0.2, BT, CW - lw - 0.2, h, [
      ["선의 휨", "조금만 휘어도 높이가 틀어짐. 직선도가 적힌 제품을 고르고,\n남은 휨은 캘리브레이션으로 바로잡음"],
      ["온도", "1 °C 바뀔 때 높이가 1.2~6 µm 달라짐(제품마다 다름).\n층마다 기준면을 다시 재서 바로잡음"],
      ["장착", "20 g 이하로 가볍고 50 °C에서도 동작.\n프린터 신호로 켜고 끌 수 있어야 함"],
    ], { fs: 15 });
    source(s, "레이저 조사 보고서(2026-11-03), 후보 전수 조사(11-04)의 제조사 사양과 계산, FLEXPOINT 데이터시트");
  }

  // ══ 카메라 조건 ═══════════════════════════════════════════
  pres.addSection({ title: TABS[2] });
  // 카메라 조건 장의 오른쪽 설명: 무엇인가 · 왜 필요한가 · 우리 조건
  const explain = (s, x, y, w, h, what, why, cond, sub) => {
    const h1 = 1.25, h2 = 1.35, h3 = h - h1 - h2 - 0.4;
    [["무엇인가", what, h1, y], ["왜 필요한가", why, h2, y + h1 + 0.2]].forEach(([k, t, hh, yy]) => {
      card(s, x, yy, w, hh, k);
      tx(s, k, { x: x + 0.28, y: yy + 0.12, w: w - 0.56, h: 0.34, fontSize: 14, bold: true, color: C.accent3, valign: "middle" });
      tx(s, t, { x: x + 0.28, y: yy + 0.48, w: w - 0.56, h: hh - 0.56, fontSize: 15.5, color: C.text1 });
    });
    const y3 = y + h1 + h2 + 0.4;
    card(s, x, y3, w, h3, "우리 조건", TINT);
    tx(s, "우리 조건", { x: x + 0.28, y: y3 + 0.12, w: w - 0.56, h: 0.34, fontSize: 14, bold: true, color: C.accent4, valign: "middle" });
    tx(s, cond, { x: x + 0.28, y: y3 + 0.48, w: w - 0.56, h: 0.8, fontSize: 18, bold: true, color: C.text2, valign: "middle" });
    tx(s, sub, { x: x + 0.28, y: y3 + 1.3, w: w - 0.56, h: h3 - 1.38, fontSize: 13.5, color: C.accent5, valign: "middle" });
  };
  const LW = 6.7, RX = MX + LW + 0.2, RW = CW - LW - 0.2, HH = BB - BT;

  // ── 화소와 시야 ──
  {
    const s = tab(2, "카메라 조건 ① 화소", "화소: 사진의 눈금", "이제 카메라 조건입니다. 화소, 속도, 밝기, 신호 연결, 렌즈 다섯 가지를 차례로 보겠습니다. 먼저 화소입니다. 화소는 사진을 이루는 작은 칸이고, 한 칸이 표면에서 보는 크기가 곧 눈금이 됩니다. 시야 20 mm를 가로 1280칸으로 나누면 한 칸이 16 µm입니다. 눈금이 작을수록 작은 높이 차이까지 잴 수 있어서, 가로 1280에서 1920칸, 화소 크기 2.5에서 3.45 µm인 카메라가 맞습니다.");
    card(s, MX, BT, LW, HH, "센서와 시야 그림");
    dotHead(s, MX + 0.3, BT + 0.18, LW - 0.6, "화소 한 칸이 표면을 재는 눈금");
    placeFig(s, fig.space, MX + 0.3, BT + 0.75, LW - 0.6, {
      alt: "센서 1280 × 800 화소가 렌즈를 거쳐 표면 20.2 × 12.6 mm를 찍는 그림",
      rename: { "표면에서 한 번에 보는 넓이 (시야)": "한 번에 찍는 넓이 (시야)", "높이로는 31.6 µm": "높이로는 약 32 µm", "센서와 시야는": "", "같은 축척": "" },
    });
    tx(s, "시야 20 mm ÷ 가로 1280칸 = 한 칸에 16 µm", { x: MX + 0.3, y: BB - 0.75, w: LW - 0.6, h: 0.5, fontSize: 17, bold: true, color: C.text2, valign: "middle" });
    explain(s, RX, BT, RW, HH,
      "사진을 이루는 작은 칸.\n한 칸이 표면에서 보는 크기가 눈금이 됨",
      "눈금이 작을수록\n더 작은 높이 차이까지 잴 수 있음",
      "가로 1280~1920칸\n화소 크기 2.5~3.45 µm",
      "시야 20 mm를 한 칸 약 16 µm로 나눔");
    source(s, "M54 구성 문서, 카메라 청사진 B4, 카메라 조사 노트(2026-11-25)의 계산");
  }
  // ── 속도와 노출 ──
  {
    const s = tab(2, "카메라 조건 ② 속도", "속도: 움직이면서 찍기", "다음은 속도입니다. 헤드가 움직이는 동안 찍기 때문에, 1초에 몇 장을 찍는지와 한 장을 얼마나 빨리 찍는지가 중요합니다. 20 µm마다 한 장씩 찍으려면 초당 120장이 필요하고, 한 장을 찍는 동안 선이 번지지 않으려면 노출은 2 ms 이하여야 합니다. 그리고 모든 칸을 한꺼번에 찍는 글로벌 셔터여야 움직이는 장면이 기울지 않습니다. 센서가 조금 느리면 선이 있는 부분만 찍어서 속도를 맞출 수 있습니다.");
    card(s, MX, BT, LW, HH, "시간 그림");
    dotHead(s, MX + 0.3, BT + 0.18, LW - 0.6, "20 µm마다 한 장, 한 장은 2 ms 안에");
    placeFig(s, fig.time, MX + 0.3, BT + 0.65, LW - 0.6, { alt: "8.3 ms마다 사진 한 장을 찍고 그중 2 ms만 노출하는 시간 그림", minPt: 11.5 });
    const my = BT + 2.75, mw = 2.4;
    placeFig(s, fig.shutter, MX + 0.45, my, mw, { alt: "롤링 셔터는 움직이는 물체가 기울어 찍히고 글로벌 셔터는 그대로 찍힘", minPt: 11, maxPt: 11.5 });
    tx(s, "글로벌 셔터는 움직여도\n기울지 않게 찍힘", { x: MX + 0.3, y: my + 1.5, w: 2.9, h: 0.6, fontSize: 13.5, color: C.accent5, align: "center" });
    placeFig(s, fig.roi, MX + 3.75, my, 2.25, { alt: "센서 800줄 가운데 레이저 선이 있는 약 250줄만 찍는 그림", minPt: 11, maxPt: 11.5, rename: { "읽는 줄: 약 253줄": "찍는 줄: 약 250줄" } });
    tx(s, "선이 있는 부분만 찍으면\n더 빨리 찍을 수 있음", { x: MX + 3.45, y: my + 1.5, w: 2.9, h: 0.6, fontSize: 13.5, color: C.accent5, align: "center" });
    explain(s, RX, BT, RW, HH,
      "1초에 찍는 사진 수와\n한 장을 찍는 시간(노출)",
      "헤드가 움직이며 찍으므로 느리면 빈 곳이\n생기고, 노출이 길면 선이 번짐",
      "초당 120장, 노출 2 ms 이하\n글로벌 셔터",
      "글로벌 셔터: 모든 칸을 한꺼번에 찍는 방식");
    source(s, "M54 구성 문서(헤드 2.4 mm/s, 20 µm 간격), 카메라 청사진 B4, Innomaker README, FLIR 자료로 계산");
  }
  // ── 밝기 ──
  {
    const s = tab(2, "카메라 조건 ③ 밝기", "밝기: 어두운 선도 또렷하게", "셋째는 밝기입니다. 카메라는 밝기를 몇 단계로 나눠 저장하는데, 이것을 비트 수라고 합니다. 검은 PLA에서는 레이저 선이 아주 어둡게 찍혀서, 8비트로는 13단계밖에 안 남고 12비트면 205단계가 남습니다. 단계가 많아야 선의 중심을 정확히 찾을 수 있습니다. 또 컬러 센서는 파란빛을 네 칸 중 한 칸만 받으니 흑백 센서여야 합니다.");
    card(s, MX, BT, LW, HH, "밝기 그림");
    dotHead(s, MX + 0.3, BT + 0.18, LW - 0.6, "어두운 선은 밝기를 여러 단계로 저장해야 함");
    const bw = 5.2, bh = placeFig(s, fig.bits, MX + (LW - bw) / 2, BT + 0.6, bw, {
      alt: "어두운 레이저 선을 8비트는 13단계, 12비트는 205단계로 저장하는 그림",
      rename: { "8 bit": "8비트", "12 bit": "12비트", "밝기 눈금이 성김": "", "밝기 눈금이 촘촘함": "", "13단계로 기록": "13단계", "205단계로 기록": "205단계" },
      minPt: 14, maxPt: 15,
    });
    tx(s, "선이 아주 어두울 때 저장되는 밝기 단계 (계산)", { x: MX + 0.3, y: BT + 0.7 + bh, w: LW - 0.6, h: 0.36, fontSize: 13.5, color: C.accent5, align: "center", valign: "middle" });
    const my = BT + 1.25 + bh, mw = 2.4;
    placeFig(s, fig.mono, MX + 0.5, my, mw, { alt: "컬러 센서는 파란빛을 받는 화소가 네 칸 중 한 칸이고 흑백 센서는 모든 칸이 빛을 받음", minPt: 13, maxPt: 13, rename: { "컬러: 4칸 중 1칸": "컬러", "흑백: 모든 칸": "흑백" } });
    tx(s, "컬러 센서는 파란빛을\n4칸 중 1칸만 받음\n→ 흑백 센서가 필요", { x: MX + 3.2, y: my + 0.05, w: LW - 3.5, h: 1.3, fontSize: 15.5, color: C.text2, valign: "middle" });
    explain(s, RX, BT, RW, HH,
      "밝기를 몇 단계로 나눠 저장하는지(비트 수)\n와 센서 종류(흑백 · 컬러)",
      "검은 PLA에서는 선이 어두워서,\n단계가 적으면 선의 중심을 정확히 못 찾음",
      "흑백 센서\n압축 없는 10~12비트",
      "검은 PLA일 때: 8비트 13단계, 12비트 205단계");
    source(s, "카메라 청사진 B4(흑백 센서, 비트 수), 카메라 조사 노트(2026-11-25). 단계 수는 계산");
  }
  // ── 신호 연결 ──
  {
    const s = tab(2, "카메라 조건 ④ 신호 연결", "신호 연결: 프린터와 박자 맞추기", "넷째는 연결입니다. 프린터가 20 µm마다 신호를 보내면, 카메라는 신호 하나에 사진 한 장씩 찍어야 사진마다 헤드 위치를 알 수 있습니다. 이것을 트리거라고 합니다. 또 찍은 사진을 압축 없이 초당 120장 보내려면 초당 123 MB가 필요한데, USB 2.0은 60 MB까지밖에 못 보냅니다. 그래서 USB 3.0이나 카메라 전용 단자로 연결해야 합니다.");
    card(s, MX, BT, LW, HH, "트리거와 전송량 그림");
    dotHead(s, MX + 0.3, BT + 0.18, LW - 0.6, "신호 하나에 사진 한 장");
    const fh = placeFig(s, fig.trig, MX + 1.7, BT + 0.55, 3.3, { alt: "프린터가 보내는 신호마다 사진을 한 장씩 찍는 시간 그림", minPt: 13, maxPt: 14 });
    dotHead(s, MX + 0.3, BT + 0.8 + fh, LW - 0.6, "압축 없이 보내려면 넓은 길이 필요");
    placeFig(s, fig.usb, MX + 0.6, BT + 1.25 + fh, 5.0, { alt: "압축 없이 초당 120장을 보내려면 123 MB/s가 필요하지만 USB 2.0은 60 MB/s까지", minPt: 12, rename: { "1280 × 800, 8 bit, 초당 120장 기준 (계산)": "압축 없이 초당 120장 보낼 때 (계산)" } });
    explain(s, RX, BT, RW, HH,
      "프린터 신호에 맞춰 찍는 기능(트리거)과\n사진을 컴퓨터로 보내는 연결",
      "사진마다 헤드 위치를 알아야 하고,\n연결이 느리면 사진을 다 못 보냄",
      "3.3 V 트리거 입력\nUSB 3.0 또는 카메라 전용 단자",
      "USB 2.0은 모자람 (필요 123 MB/s, 한도 60 MB/s)");
    source(s, "카메라 조사 노트(2026-11-25): USB 2.0 계산, Basler 제품 문서(USB 3.0), Innomaker README");
  }
  // ── 렌즈 ──
  {
    const s = tab(2, "카메라 조건 ⑤ 렌즈", "렌즈: 넓이와 초점 정하기", "마지막은 렌즈입니다. 렌즈는 찍는 넓이와 초점을 정하고, 조리개는 들어오는 빛의 양을 정합니다. 조리개를 조이면 초점이 맞는 범위는 넓어지지만, 앞에서 본 스페클 오차가 커집니다. f/11까지 조이면 그 오차만으로 목표 20 µm에 닿기 때문에, 조리개는 렌즈를 받아서 시험해 보고 정하겠습니다. 카메라는 헤드에 달리니 가볍고 열에 견뎌야 합니다.");
    const name = nextFig();
    card(s, MX, BT, LW, HH, name);
    dotHead(s, MX + 0.3, BT + 0.18, LW - 0.6, "조리개를 조일수록 스페클 오차가 커짐");
    barChart(s, name, MX + 0.15, BT + 0.6, LW - 0.3, HH - 1.5, ["f/4", "f/5.6", "f/8", "f/11"], [7.2, 10.0, 14.3, 19.7], ["8CCFBF", "8CCFBF", "8CCFBF", HEX.accent4],
      { series: "스페클 오차", yTitle: "높이 오차 (µm)", xTitle: "조리개 (f값)", max: 24, unit: 4, gapPct: 70 });
    caption(s, name, "f/11까지 조이면 목표 오차 20 µm에 닿음 (450 nm, 계산)", MX + 0.3, BT + HH - 0.85, LW - 0.6, 0.7);
    explain(s, RX, BT, RW, HH,
      "렌즈는 찍는 넓이와 초점을,\n조리개는 들어오는 빛의 양을 정함",
      "조리개를 조이면 초점 범위는 넓어지지만\n스페클 오차가 커짐",
      "초점거리 8 mm 렌즈\n조리개는 시험해서 정함",
      "카메라는 렌즈 빼고 30 g 이하, 50 °C에서 동작");
    source(s, "M54 구성 문서, 렌즈 청사진 B5, 레이저 조사 보고서(2026-11-03)의 스페클 계산. 무게와 온도는 헤드 장착 기준");
  }


  // ══ 추천 ══════════════════════════════════════════════════
  pres.addSection({ title: TABS[3] });
  // ── 추천 레이저 ──
  {
    const s = tab(3, "추천 ① 레이저", "추천 레이저: FLEXPOINT MVpico", "추천 제품입니다. 레이저는 FLEXPOINT MVpico 450 nm입니다. 앞에서 본 조건과 하나씩 맞춰 보면, 파장 450 nm, 퍼짐각 30도, 직선도 0.1 %, 온도 1도에 10 µrad 이하로 대부분을 채웁니다. 무게도 약 10 g이라 헤드에 달기 좋습니다. 걸리는 점은 두 가지입니다. 공개된 가격이 없어 견적을 받아야 하고, 켜고 끄는 신호가 10 V 이상이라 전압을 바꿔 주는 부품이 필요합니다. 견적이 예산을 넘으면 Quarton 초록 레이저로 가겠습니다.");
    const lw = 4.3;
    card(s, MX, BT, lw, BB - BT, "MVpico 사진과 가격");
    const pw = lw - 0.6, ph = 2.35, iw0 = ph * 900 / 675;
    s.addImage({ path: IMG("photo_mvpico.jpg"), x: MX + (lw - iw0) / 2, y: BT + 0.3, w: iw0, h: ph, altText: "FLEXPOINT MVpico 레이저 모듈 사진(제조사)" });
    tx(s, "FLEXPOINT MVpico", { x: MX + 0.3, y: BT + 0.45 + ph, w: pw, h: 0.45, fontSize: 20, bold: true, color: C.text2, valign: "middle" });
    tx(s, "450 nm · 1 mW · 퍼짐각 30°", { x: MX + 0.3, y: BT + 0.9 + ph, w: pw, h: 0.38, fontSize: 15, color: C.accent5, valign: "middle" });
    tx(s, [{ text: "가격  ", options: { bold: true, color: C.accent4 } }, { text: "공개 가격 없음 → 견적 요청" }], { x: MX + 0.3, y: BT + 1.4 + ph, w: pw, h: 0.4, fontSize: 16, valign: "middle" });
    tx(s, "남는 예산 약 27만~37만 원 안이면 구매", { x: MX + 0.3, y: BT + 1.8 + ph, w: pw, h: 0.36, fontSize: 14, color: C.accent5, valign: "middle" });
    const tx0 = MX + lw + 0.2, tw = CW - lw - 0.2;
    table(s, tx0, BT, tw, [1.4, 2.4, 3.833], ["조건", "앞에서 정한 기준", "MVpico"], [
      ["파장", "450 nm", ["o", "450 nm"]],
      ["출력 · 등급", "0.9 mW 이하, Class 2", ["t", "1 mW, 등급 서류는 받아야 함"]],
      ["선 두께", "60~80 µm", ["o", "약 81 µm, 초점 조절 가능 (계산)"]],
      ["퍼짐각", "30°", ["o", "30° 주문 가능"]],
      ["휨", "직선도가 적혀 있을 것", ["o", "직선도 ±0.1 %"]],
      ["온도", "방향이 덜 흔들릴 것", ["o", "1 °C에 10 µrad 이하 (높이 약 1.2 µm)"]],
      ["장착", "20 g 이하, 50 °C", ["o", "약 10 g (계산), 50 °C까지"]],
      ["켜고 끄기", "프린터 신호로", ["t", "10~30 V 신호라 전압 변환 필요"]],
    ], { name: "MVpico 조건 대조 표", rowH: 0.44, fs: 14, hfs: 14 });
    strip(s, "예비안", "견적이 예산을 넘으면 Quarton VLM-520-56 (초록 520 nm, 14만~19만 원). 등급 · 무게는 맞지만 파장과 선 두께 보증이 아쉬움", { x: tx0, w: tw, y: BB - 0.85, h: 0.85, fs: 14 });
    source(s, "FLEXPOINT MVpico 데이터시트(2025), 후보 전수 조사(2026-11-04). 사진: LASER COMPONENTS 보도 자료");
  }
  // ── 추천 카메라 ──
  {
    const s = tab(3, "추천 ② 카메라", "추천 카메라: 두 가지 안", "카메라는 두 가지 안입니다. 안 A는 FLIR Firefly S를 PC에 USB 3로 바로 연결하는 방법입니다. 흑백, 글로벌 셔터, 화소, 트리거, 무게를 모두 채우고 재고도 있습니다. 다만 화면 전체로는 초당 60장이라, 선이 있는 부분만 찍어야 120장이 됩니다. 안 B는 Innomaker OV9281 보드를 Raspberry Pi에 연결하는 방법입니다. 보드는 6만 7천 원으로 싸고 초당 137장까지 찍지만, Raspberry Pi를 새로 사야 합니다. 두 안 모두 카메라 조건은 채우니, 연결 방식과 돈 배분을 보고 정하면 됩니다.");
    const gap = 0.2, w = (CW - gap) / 2, h = BB - BT;
    const plans = [
      { tag: "안 A · PC에 연결", name: "FLIR Firefly S\n(FFY-U3-16S2M)", img: "photo_firefly.jpg", ar: 500 / 520, alt: "FLIR Firefly S 카메라 사진(제조사)",
        price: "약 44만 원, 재고 있음", detail: "카메라 35.9만 · 렌즈와 케이블 약 8만",
        rows: [["흑백 · 글로벌 셔터", ["o", "둘 다 맞음"]], ["화소", ["o", "1440 × 1080, 3.45 µm"]], ["초당 120장", ["t", "약 500줄만 찍으면 (계산)"]], ["밝기 단계", ["o", "10비트"]], ["트리거 · 연결", ["o", "2.6~24 V 입력, USB 3"]], ["무게 · 온도", ["o", "20 g, 85 °C까지 (케이스)"]]] },
      { tag: "안 B · Raspberry Pi에 연결", name: "Innomaker OV9281 보드\n(CAM-MIPI9281RAW-V2)", img: "photo_ov9281.jpg", ar: 1, alt: "Innomaker OV9281 카메라 보드를 Raspberry Pi에 연결한 사진(판매처)",
        price: "약 33만~36만 원", detail: "보드 6.7만 · 렌즈 4.3만 · Pi 세트 22만~25만",
        rows: [["흑백 · 글로벌 셔터", ["o", "둘 다 맞음"]], ["화소", ["o", "1280 × 800, 3 µm"]], ["초당 120장", ["o", "720줄에서 137장"]], ["밝기 단계", ["o", "10비트"]], ["트리거 · 연결", ["t", "3.3~5 V 입력, Pi 전용 단자"]], ["무게 · 온도", ["t", "4 g, 센서는 50 °C까지 안정"]]] },
    ];
    plans.forEach((p, i) => {
      const x = MX + i * (w + gap);
      card(s, x, BT, w, h, p.tag);
      const ph = 1.75, pw = ph / p.ar;
      s.addImage({ path: IMG(p.img), x: x + 0.25, y: BT + 0.2, w: pw, h: ph, altText: p.alt });
      const ix = x + 0.45 + pw, iw = w - pw - 0.7;
      tx(s, p.tag, { x: ix, y: BT + 0.18, w: iw, h: 0.34, fontSize: 14, bold: true, color: C.accent3, valign: "middle" });
      tx(s, p.name, { x: ix, y: BT + 0.55, w: iw, h: 0.68, fontSize: 15.5, bold: true, color: C.text2, valign: "middle" });
      tx(s, p.price, { x: ix, y: BT + 1.25, w: iw, h: 0.38, fontSize: 16, bold: true, color: C.accent4, valign: "middle" });
      tx(s, p.detail, { x: ix, y: BT + 1.63, w: iw, h: 0.5, fontSize: 12.5, color: C.accent5, valign: "top" });
      table(s, x + 0.25, BT + 2.25, w - 0.5, [2.0, w - 2.5], ["조건", "이 제품"], p.rows, { name: `${p.tag} 조건 대조 표`, rowH: 0.34, fs: 13.5, hfs: 13.5 });
    });
    source(s, "카메라 조사 노트(2026-11-25). 가격: DigiKey 한국(부가세 더함), 디바이스마트(12-01 확인). 사진: Teledyne, 디바이스마트");
  }
  // ── 예산과 다음 할 일 ──
  {
    const s = tab(3, "추천 ③ 예산과 할 일", "예산과 다음 할 일", "예산 120만 원에서 기준물과 거치대 값을 빼면 카메라와 레이저에 약 71만 원이 남습니다. 안 A를 고르면 레이저에 27만 원 정도, 안 B를 고르면 37만 원 정도가 남습니다. 먼저 견적을 요청해 두고, 오늘 카메라 안을 정한 다음, 견적이 오면 레이저를 정하겠습니다.");
    const lw = 7.5, h = BB - BT, name = nextFig();
    card(s, MX, BT, lw, h, name);
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "측정 장비 예산 120만 원 (프린터 제외)");
    const cats = ["안 B: OV9281 보드 + Raspberry Pi", "안 A: Firefly S + PC"]; // 가로 막대는 아래에서 위로 쌓임
    s.addChart(pres.charts.BAR, [
      { name: "기준물 · 개조", labels: cats, values: [33.9, 33.9] },
      { name: "카메라 쪽", labels: cats, values: [34.4, 44.2] },
      { name: "거치대 · 배선", labels: cats, values: [15, 15] },
      { name: "레이저에 남는 돈", labels: cats, values: [36.7, 26.9] },
    ], {
      x: MX + 0.15, y: BT + 0.62, w: lw - 0.3, h: h - 1.5, barDir: "bar", barGrouping: "stacked", chartColors: ["8A949A", HEX.accent3, HEX.accent2, HEX.dk2],
      showValue: true, dataLabelPosition: "ctr", dataLabelFormatCode: "0", dataLabelFontSize: 13, dataLabelColor: "FFFFFF", dataLabelFontFace: "+mn-lt",
      showLegend: true, legendPos: "b", showValAxisTitle: true, valAxisTitle: "만 원 (부가세 포함)", valAxisMinVal: 0, valAxisMaxVal: 120, valAxisMajorUnit: 20,
      barGapWidthPct: 55, altText: `${name}. 예산 120만 원 안의 두 구성`, ...AXIS,
    });
    caption(s, name, "레이저에 남는 돈은 안 A가 약 27만 원, 안 B가 약 37만 원", MX + 0.3, BT + h - 0.8, lw - 0.6, 0.65);
    const rx = MX + lw + 0.2, rw = CW - lw - 0.2;
    card(s, rx, BT, rw, h - 0.95, "다음 할 일");
    steps(s, rx + 0.3, BT + 0.22, rw - 0.6, [
      ["학교 안전 담당과 상의", "레이저 등급과 수입 부품 확인"],
      ["MVpico 견적 요청", "제조사에 문의, 2주 안"],
      ["카메라 안 정하고 구매", "렌즈와 케이블까지"],
      ["카메라부터 시험", "초당 120장, 신호 연결, 온도"],
      ["견적 보고 레이저 결정", "예산 안이면 MVpico, 넘으면 Quarton"],
    ], { gap: 0.72, fs: 14 });
    strip(s, "오늘 정할 것", "카메라를 PC에 연결할지(안 A),\nRaspberry Pi를 살지(안 B)", { x: rx, w: rw, y: BT + h - 0.8, h: 0.8, warn: true, fs: 14 });
    source(s, "기준물 30.65만 + 개조 3.25만 원(프린터 · 펌웨어 선정 문서), 거치대 15만 원은 어림값. 카메라 값은 2026-11-25 조사");
  }

  // ── 마무리 ────────────────────────────────────────────
  pres.addSection({ title: SEC9 });
  {
    const s = newSlide("CLOSING", SEC9);
    s.addText("감사합니다", { placeholder: "title" });
    s.addText("레이저 삼각측량 센서의\n레이저와 카메라 선정", { placeholder: "desc" });
    tx(s, "추천 요약", { x: 7.3, y: 1.5, w: 5, h: 0.4, fontSize: 18, bold: true, color: C.text2, valign: "middle" });
    [
      [ic.laser, "레이저", "예산 안이면 MVpico, 넘으면 Quarton"],
      [ic.pc, "카메라 안 A", "FLIR Firefly S를 PC에 연결"],
      [ic.chip, "카메라 안 B", "OV9281 보드 + Raspberry Pi"],
      [ic.check, "오늘 정할 것", "카메라 안 A와 B 중 하나"],
    ].forEach(([img, k, v], i) => {
      const y = 2.15 + i * 0.95;
      iconCircle(s, 7.3, y + 0.06, 0.6, img, C.accent3, k);
      tx(s, k, { x: 8.15, y, w: 4.7, h: 0.34, fontSize: 15, bold: true, color: C.accent3, valign: "middle" });
      tx(s, v, { x: 8.15, y: y + 0.36, w: 4.85, h: 0.38, fontSize: 17, bold: true, color: C.text1, valign: "middle" });
    });
    s.addNotes("정리하겠습니다. 레이저는 견적에 따라 MVpico나 Quarton이고, 카메라는 오늘 안 A와 안 B 중에서 정했으면 합니다. 뒤에는 후보 비교표를 붙여 두었습니다. 감사합니다.");
  }

  // ══ 부록: 후보 비교표 ═════════════════════════════════════
  const SECA = "부록";
  pres.addSection({ title: SECA });
  {
    const s = page(-1, SECA, "부록 ① 레이저 후보 비교", "레이저 후보 비교", "질문이 나오면 보여 드릴 표입니다. 823개 제품을 살펴봤는데 조건을 모두 채운 제품은 없었습니다. 표에는 그중 대표 여섯 개를 넣었습니다.");
    const fh = placeFig(s, fig.verdict, MX, BT - 0.05, CW, {
      alt: "조사한 823개 중 모두 충족 0, 조건부 82, 자료 부족 16, 탈락 725",
      rename: { "적합 0": "모두 충족 0", "미판정 16": "자료 부족 16", "부적합 725": "탈락 725", "조건부 = 사양상 가능성이 있어 문의나 시험으로 확인할 대상": "조건부: 문의하거나 시험해 봐야 아는 제품" },
    });
    table(s, MX, BT + fh + 0.1, CW, [2.6, 1.2, 2.3, 2.0, 1.55, 1.4, 1.083],
      ["대표 후보", "파장", "출력 · 등급", "선 두께", "무게 · 온도", "가격 (원)", "판단"], [
        [{ name: "FLEXPOINT MVpico" }, ["o", "450 nm"], ["t", "1 mW, 서류 없음"], ["o", "약 81 µm"], ["o", "10 g, 50 °C"], ["q", "견적 필요"], { tag: "1순위", pick: true }],
        [{ name: "FLEXPOINT FP-L" }, ["o", "450 nm"], ["t", "1 mW 미만"], ["t", "자료 없음, 고정"], ["o", "16 g, 50 °C"], ["q", "견적 필요"], { tag: "예비" }],
        [{ name: "Edmund 450 nm 조합" }, ["o", "450 nm"], ["t", "1 mW, 등급 모름"], ["x", "자료 없음"], ["t", "50 °C"], ["x", "66만~71만"], { tag: "예산 밖", bad: true }],
        [{ name: "Quarton VLM-520-56" }, ["t", "520 nm"], ["o", "Class 1M 서류"], ["t", "1 mm 미만"], ["o", "17 g, 60 °C"], ["o", "14만~19만"], { tag: "예산 안", pick: true }],
        [{ name: "Picotronic LH650" }, ["x", "650 nm"], ["o", "Class 2"], ["o", "100 µm 미만"], ["o", "10 g, 60 °C"], ["x", "약 42만"], { tag: "예산 밖", bad: true }],
        [{ name: "이름 없는 450 nm 모듈" }, ["o", "450 nm"], ["x", "서류 없음"], ["x", "자료 없음"], ["q", "모름"], ["o", "3만~7만"], { tag: "제외", bad: true }],
      ], { name: "레이저 후보 표", pick: [0, 3], rowH: 0.47, fs: 13.5 });
    tx(s, [{ text: "● ", options: { bold: true, color: HEX.accent3 } }, { text: "충족   " }, { text: "▲ ", options: { bold: true, color: AMBER } }, { text: "일부 충족 또는 확인 필요   " }, { text: "✕ ", options: { bold: true, color: HEX.accent4 } }, { text: "못 채움   " }, { text: "? ", options: { bold: true, color: HEX.accent5 } }, { text: "자료 없음" }],
      { x: MX, y: 6.36, w: CW, h: 0.3, fontSize: 13, color: C.accent5, valign: "middle" });
    source(s, "후보 전수 조사(2026-11-04, 823개). 사양은 제조사 표기, 가격은 11-04 조사값. MVpico의 선 두께와 무게는 데이터시트로 계산");
  }
  {
    const s = page(-1, SECA, "부록 ② 카메라 후보 비교", "카메라 후보 비교", "카메라 후보 비교표입니다. 모두 흑백이고 글로벌 셔터입니다. 색을 칠한 두 줄이 예산 안에 들어오는 안 A와 안 B입니다.");
    const sh = 0.95;
    card(s, MX, BT, CW, sh, "처음 생각과 다른 점");
    tx(s, [{ text: "처음 생각과 다른 점  ", options: { bold: true, color: C.accent4 } }, { text: "OV9281 USB 카메라는 압축해야 초당 120장이고, 압축하지 않으면 초당 10장뿐임. Raspberry Pi 공식 글로벌 셔터 카메라는 컬러만 있음" }],
      { x: MX + 0.25, y: BT, w: CW - 4.4, h: sh, fontSize: 14, valign: "middle" });
    placeFig(s, fig.usb, MX + CW - 3.85, BT + 0.14, 3.6, { alt: "압축 없이 초당 120장을 보내려면 123 MB/s가 필요하지만 USB 2.0은 60 MB/s까지", minPt: 10.5, rename: { "1280 × 800, 8 bit, 초당 120장 기준 (계산)": "압축 없이 초당 120장 보낼 때 (계산)" } });
    table(s, MX, BT + sh + 0.15, CW, [3.35, 2.55, 1.6, 1.95, 1.65, 1.033],
      ["대표 후보 (모두 흑백, 글로벌 셔터)", "압축 없이 초당 120장", "신호 입력", "무게 · 연결", "가격", "판단"], [
        [{ name: "Innomaker CAM-MIPI9281RAW-V2", sub: "OV9281 · 화소 3 µm · 보드형" }, ["o", "720줄만 찍으면 137장"], ["o", "3.3~5 V"], ["t", "4 g, Pi에만 연결"], ["t", "6.7만 원 + Pi"], { tag: "안 B", pick: true }],
        [{ name: "Innomaker CAM-IMX296Mono-GS", sub: "IMX296 · 화소 3.45 µm · 보드형" }, ["t", "532줄 이하면 (계산)"], ["o", "3.3~5 V"], ["t", "Pi에만 연결"], ["t", "8.8만 원, 품절"], { tag: "예비" }],
        [{ name: "Basler dart daA1440-220um", sub: "IMX273 · 화소 3.45 µm · USB3" }, ["o", "전체 화면 227장"], ["t", "3.3 V만"], ["o", "15 g 미만, USB3"], ["x", "41만~50만 원"], { tag: "예산 밖", bad: true }],
        [{ name: "FLIR Firefly S FFY-U3-16S2M", sub: "IMX296 · 화소 3.45 µm · USB3" }, ["t", "약 500줄 이하면 (계산)"], ["o", "2.6~24 V"], ["o", "20 g, USB3"], ["t", "약 36만 원"], { tag: "안 A", pick: true }],
        [{ name: "Allied Vision Alvium 1800 U-158m", sub: "IMX273 · 화소 3.45 µm · USB3" }, ["o", "전체 화면 131장"], ["o", "2.0~5.5 V"], ["t", "45~65 g, USB3"], ["x", "58만~62만 원"], { tag: "예산 밖", bad: true }],
        [{ name: "FLIR Blackfly S BFS-U3-16S2M", sub: "IMX273 · 화소 3.45 µm · USB3" }, ["o", "전체 화면 226장"], ["o", "입력 있음"], ["t", "36 g, USB3"], ["x", "약 57만 원"], { tag: "예산 밖", bad: true }],
      ], { name: "카메라 후보 표", pick: [0, 3], rowH: 0.52 });
    source(s, "카메라 조사 노트(2026-11-25). 보드형은 디바이스마트 가격, 산업용은 DigiKey 한국 표시가에 부가세를 더한 값. 줄 수 한계는 계산값");
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  await keepKoreanWords(OUT);
  await dashSeries(OUT, ["고르게 편 선"]);
  console.log("written", OUT, "slides", slideNo, "figures", figNo);
}

main().catch((e) => { console.error(e); process.exit(1); });
