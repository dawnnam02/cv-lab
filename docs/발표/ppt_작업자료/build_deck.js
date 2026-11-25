// 레이저 삼각측량 센서의 레이저와 카메라 선정 발표자료(PPT) 생성.
// 사용: NODE_PATH=<node_modules> SKILL_DIR=<pptx 스킬 경로> HTML=<HTML 발표자료> OUT=<pptx 경로> node build_deck.js
// 틀(색, 탭, 주소창, 카드, 출처 줄)은 식품재료학 3조 발표자료의 build_deck.js와 같다.
// 내용과 그림은 같은 폴더의 HTML 발표자료(2026-11-25, 한도 120만 원 · 카메라 두 안 판)를 따른다.
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { applyTheme } = require(path.join(process.env.SKILL_DIR, "scripts", "apply_theme.js"));
const { slideSvgs, slideNotes, convert } = require("./figures.js");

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
const TABS = ["측정 원리", "선정 기준", "후보 조사", "제안"];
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

  // HTML 발표자료에서 그림과 발표 노트를 가져온다. 키는 HTML의 장 번호.
  const SVG = slideSvgs(HTML);
  const NOTES = slideNotes(HTML);
  const fig = {};
  const want = { tri: [3, 0], pipe: [4, 0], line: [5, 0], spec: [7, 0], fan: [8, 0], verdict: [9, 0], mv: [10, 0], quarton: [10, 1],
    shutter: [11, 0], mono: [11, 1], trig: [11, 2], mount: [11, 3], nums: [12, 0], usb: [13, 0], firefly: [14, 0], board: [14, 1] };
  for (const [k, [n, i]] of Object.entries(want)) {
    if (!SVG[n] || !SVG[n][i]) throw new Error(`그림 없음: ${k} (${n}장 ${i}번째)`);
    fig[k] = await convert(SVG[n][i]);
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
      const L = { ...L0, text: (o.rename && o.rename[L0.text]) || L0.text };
      const pt = Math.round(Math.max(L.size * k * 72, o.minPt ?? 12) * 2) / 2;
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
  const content = (active, section, topic, title, noteNo) => {
    const s = newSlide(active < 0 ? "CX" : `C${active}`, section);
    s.addText(topic, { placeholder: "topic" });
    s.addText(title, { placeholder: "title" });
    if (noteNo && NOTES[noteNo]) s.addNotes(NOTES[noteNo]);
    return s;
  };
  const tabSlide = (t, topic, title, noteNo) => content(t, TABS[t], topic, title, noteNo);
  const SEC0 = "도입", SEC9 = "마무리";

  // ── 1. 표지 ───────────────────────────────────────────────
  pres.addSection({ title: SEC0 });
  {
    const s = newSlide("COVER", SEC0);
    s.addText("레이저 삼각측량 센서의\n레이저와 카메라 선정", { placeholder: "title" });
    s.addText("Selecting the Laser and Camera for a Laser Triangulation Sensor", { placeholder: "english" });
    s.addText(AUTHOR, { placeholder: "authors" });
    s.addImage({ path: IMG("logo_cau_white.png"), x: W - 0.85 - LOGO_W, y: 0.62, w: LOGO_W, h: LOGO_W * 975 / 1175, altText: "중앙대학교 로고" });
    if (NOTES[1]) s.addNotes(NOTES[1]);
  }

  // ── 2. 목차 ───────────────────────────────────────────────
  {
    const s = content(-1, SEC0, "목차", "목차");
    const items = [
      ["측정 원리", "삼각측량 · 사진에서 높이 지도까지 · 오차의 원인"],
      ["선정 기준", "레이저 여섯 가지 · 카메라 네 가지"],
      ["후보 조사", "레이저 823개 · 카메라 8종"],
      ["제안", "레이저 · 카메라 두 안 · 예산과 다음 할 일"],
    ];
    const gy = 0.2, h = (6.75 - BT - 3 * gy) / 4, tw = 3.4;
    items.forEach(([t, d], i) => {
      const y = BT + i * (h + gy);
      card(s, MX, y, CW, h, `${t} 줄`);
      tx(s, `0${i + 1}`, { x: MX + 0.4, y, w: 1.0, h, fontSize: 32, bold: true, color: C.accent1, valign: "middle" });
      tx(s, t, { x: MX + 1.5, y, w: tw, h, fontSize: 22, bold: true, color: C.text2, valign: "middle" });
      s.addShape(SH.line, { x: MX + 1.5 + tw + 0.1, y: y + 0.28, w: 0, h: h - 0.56, line: { color: C.accent6, width: 1 }, objectName: "구분선" });
      tx(s, d, { x: MX + 1.5 + tw + 0.4, y, w: CW - 1.5 - tw - 0.7, h, fontSize: 16, color: C.accent5, valign: "middle" });
    });
    s.addNotes("순서는 측정 원리, 선정 기준, 후보 조사, 제안입니다. 예산 한도는 프린터 본체를 빼고 120만 원으로 고정입니다.");
  }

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

  // ── 3. 삼각측량의 원리 ────────────────────────────────────
  pres.addSection({ title: TABS[0] });
  {
    const s = tabSlide(0, "측정 원리 ① 삼각측량", "레이저 삼각측량의 원리", 3);
    const lw = 7.1, h = BB - BT;
    card(s, MX, BT, lw, h, "삼각측량 그림");
    placeFig(s, fig.tri, MX + 0.25, BT + 0.2, lw - 0.5, { alt: "레이저를 수직으로 쏘고 카메라가 30도로 볼 때 높이 차이가 사진 속 선의 이동으로 나타나는 그림", rename: { "레이저, 표면, 카메라가 삼각형을 이룬다. 각도를 알면 밀린 거리에서 높이가 나온다.": "레이저, 표면, 카메라가 삼각형을 이룸. 각도를 알면 밀린 거리에서 높이가 나옴" } });
    const rx = MX + lw + 0.2, rw = CW - lw - 0.2;
    card(s, rx, BT, rw, 1.75, "환산식");
    dotHead(s, rx + 0.3, BT + 0.18, rw - 0.6, "높이로 바꾸는 식");
    tx(s, "Δz = Δ화소 × 화소 크기 ÷ (배율 × sin θ)", { x: rx + 0.3, y: BT + 0.62, w: rw - 0.6, h: 0.4, fontSize: 15, bold: true, valign: "middle" });
    tx(s, "우리 구성: 3 µm ÷ (0.19 × sin 30°)\n= 화소 한 칸이 높이 31.6 µm", { x: rx + 0.3, y: BT + 1.02, w: rw - 0.6, h: 0.62, fontSize: 13.5, color: C.accent5 });
    card(s, rx, BT + 1.95, rw, h - 1.95, "측정 순서");
    steps(s, rx + 0.3, BT + 2.15, rw - 0.6, [
      ["선 모양 레이저를 수직으로 비춤", "한 번에 한 줄의 높이를 봄"],
      ["카메라는 비스듬히 봄", "높이가 다르면 선이 사진 속에서 어긋남"],
      ["어긋난 화소 수를 높이로 바꿈", "각도와 배율은 교정으로 미리 구해 둠"],
    ], { gap: 0.84 });
    source(s, "M54 구성 문서 (화소 3 µm, 배율 0.19, 레이저 수직 + 카메라 30°). 높이 환산값은 계산");
  }

  // ── 4. 사진에서 높이 지도까지 ─────────────────────────────
  {
    const s = tabSlide(0, "측정 원리 ② 사진에서 높이 지도까지", "사진 한 장에서 높이 지도까지", 4);
    const ch = 3.2;
    card(s, MX, BT, CW, ch, "세 단계 그림");
    placeFig(s, fig.pipe, MX + 0.3, BT + 0.2, CW - 0.6, { alt: "카메라 사진에서 밝기 중심을 찾고, 헤드를 옮기며 모아 높이 지도를 만드는 세 단계", rename: { "단차가 있으면 선이 끊겨 보인다": "단차가 있으면 선이 끊겨 보임", "② 열마다 밝기 중심을 찾는다": "② 열마다 밝기 중심 찾기", "화소 한 칸의 약 1/10까지 읽는다": "화소 한 칸의 약 1/10까지 읽음" } });
    const tiles = [["20 × 12.6 mm", "한 번에 보는 넓이 (시야)"], ["16 µm", "화소 한 칸의 가로 폭"], ["31.6 µm", "화소 한 칸의 높이"], ["약 20 µm", "목표 높이 오차 (허용 오차 0.2 mm)"]];
    const gap = 0.2, tw = (CW - 3 * gap) / 4, ty = BT + ch + 0.2, th = BB - ty;
    tiles.forEach(([v, k], i) => {
      const x = MX + i * (tw + gap);
      card(s, x, ty, tw, th, `숫자 ${i + 1}`);
      tx(s, v, { x: x + 0.25, y: ty + 0.15, w: tw - 0.5, h: 0.55, fontSize: 24, bold: true, color: C.text2, valign: "middle" });
      tx(s, k, { x: x + 0.25, y: ty + 0.72, w: tw - 0.5, h: 0.4, fontSize: 13.5, color: C.accent5, valign: "middle" });
    });
    source(s, "M54 구성 문서 (OV9281 1280 × 800, 스캔 간격 20 µm), 판정 규칙 문서. 가상 데이터 단계의 설계값");
  }

  // ── 5. 높이 오차의 원인 ───────────────────────────────────
  {
    const s = tabSlide(0, "측정 원리 ③ 오차의 원인", "높이 오차의 원인", 5);
    const h = BB - BT, fw = 3.2, cw = (CW - fw - 0.4) / 2;
    const col = (x, head, from, items) => {
      card(s, x, BT, cw, h, head);
      dotHead(s, x + 0.3, BT + 0.2, cw - 0.6, head);
      steps(s, x + 0.3, BT + 0.75, cw - 0.6, items, { from, gap: 0.97, fs: 13 });
    };
    col(MX, "레이저가 정하는 것", 1, [
      ["스펙클 (얼룩 잡음)", "거친 면에서 생기는 레이저 얼룩.\n파장이 짧을수록 작음"],
      ["선 두께", "초점 거리와 광학이 정함.\n너무 굵어도, 가늘어도 불리함"],
      ["재료 속 번짐", "빛이 플라스틱 안으로 스며\n실제 면보다 낮게 읽힘"],
      ["선 위치의 흔들림", "온도가 변하면 빔 방향이\n미세하게 틀어짐"],
    ]);
    const fx = MX + cw + 0.2;
    const fh = fig.line.vh * (fw / fig.line.vw);
    placeFig(s, fig.line, fx, BT + (h - fh) / 2, fw, { alt: "이상적인 레이저 선과 얼룩지고 두꺼운 실제 레이저 선의 비교" });
    col(fx + fw + 0.2, "카메라가 정하는 것", 5, [
      ["화소 한 칸의 크기", "센서 화소와 렌즈 배율이\n최소 눈금을 정함"],
      ["움직임 번짐", "움직이며 찍으므로\n셔터 방식과 노출 시간이 중요함"],
      ["촬영 시점", "사진마다 헤드 위치를 알도록\n프린터와 박자를 맞춤"],
      ["밝기의 단계와 감도", "어두운 재료에서도\n선의 중심을 읽을 수 있어야 함"],
    ]);
    source(s, "레이저 조사 보고서(2026-11-03), 카메라 청사진 B4, M54 구성 문서. 헤드 흔들림과 열은 층마다 기준면을 다시 재서 보정");
  }

  // ── 6. 레이저 선정 기준 ───────────────────────────────────
  pres.addSection({ title: TABS[1] });
  {
    const s = tabSlide(1, "선정 기준 ① 레이저", "레이저 선정 기준", 6);
    const items = [
      [ic.wave, "파장", "450 nm (교체 후보 405 nm)", "짧을수록 스펙클과 번짐이 줄고,\n450 nm는 눈으로 맞출 수 있음"],
      [ic.thick, "선 두께와 초점", "초점에서 60~80 µm", "사진에서 화소 3~7칸 폭이어야\n선의 중심을 잘 읽음"],
      [ic.fan, "팬각 (선이 퍼지는 각도)", "약 30°", "70 mm 거리에서\n시야 20 mm를 덮고 끝까지 밝음"],
      [ic.shield, "출력과 안전 등급", "1 mW 이하, Class 2", "신호는 계산상 충분함.\n등급은 제조사 분류 서류로 확인"],
      [ic.ruler, "선의 곧기와 안정성", "직선도 · 온도 사양 명시", "온도가 1 °C 변하면 선이\n수 µm 움직일 수 있음"],
      [ic.weight, "장착과 제어", "20 g 이하, 50 °C 동작", "움직이는 헤드에 실리고\n뜨거운 노즐 옆에 놓임"],
    ];
    const gap = 0.2, w = (CW - 2 * gap) / 3, h = (BB - BT - gap) / 2;
    items.forEach(([img, t, v, d], i) => {
      const x = MX + (i % 3) * (w + gap), y = BT + Math.floor(i / 3) * (h + gap);
      card(s, x, y, w, h, t);
      iconCircle(s, x + 0.3, y + 0.28, 0.7, img, C.accent3, t);
      tx(s, t, { x: x + 1.2, y: y + 0.26, w: w - 1.4, h: 0.38, fontSize: 16, bold: true, color: C.text2, valign: "middle" });
      tx(s, v, { x: x + 1.2, y: y + 0.66, w: w - 1.4, h: 0.34, fontSize: 13.5, bold: true, color: C.accent3, valign: "middle" });
      tx(s, d, { x: x + 0.3, y: y + 1.22, w: w - 0.6, h: h - 1.35, fontSize: 15 });
    });
    source(s, "후보 전수 조사 보고서(2026-11-04)의 판정 기준. 온도 영향은 제조사 사양으로 계산한 값");
  }

  // ── 7. 파장 ───────────────────────────────────────────────
  {
    const s = tabSlide(1, "선정 기준 ② 레이저 · 파장", "레이저 파장", 7);
    const lw = 8.1;
    placeFig(s, fig.spec, MX, BT - 0.05, lw, { alt: "가시광 스펙트럼 위의 후보 파장 405, 450, 520, 650 nm" });
    table(s, MX, BT + 1.15, lw, [1.7, 1.6, 1.6, 1.6, 1.6], ["", "405 nm 보라", "450 nm 파랑", "520 nm 초록", "650 nm 빨강"], [
      ["스펙클 (450 = 1)", "0.90", "1.00", "1.16", "1.44"],
      ["눈으로 맞추기", "잘 안 보임", "보임", "보임", "보임"],
      ["걸리는 점", "흰 PLA 형광,\n필터 필수", "FDM 사례를\n찾지 못함", "파랑보다\n스펙클이 큼", "스펙클 최대,\n더 깊이 번짐"],
      ["쓰인 곳", "FDM 연구용\n산업 센서", "산업용 일부", "산업용 일부", "저가 자작"],
      ["판단", { tag: "교체 후보" }, { tag: "기준안", pick: true }, { tag: "시험용" }, { tag: "비상 대안" }],
    ], { name: "파장 비교 표" });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, ch = BB - BT;
    const name = nextFig();
    card(s, cx, BT, cw, ch, name);
    s.addChart(pres.charts.BAR, [{ name: "스펙클 이론 하한", labels: ["405", "450", "520", "650"], values: [6.4, 7.2, 8.3, 10.3] }], {
      x: cx + 0.15, y: BT + 0.12, w: cw - 0.3, h: ch - 1.2, barDir: "col", chartColors: ["8CCFBF", HEX.accent3, "8CCFBF", "8CCFBF"], showLegend: false,
      showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0", dataLabelFontSize: 13, dataLabelColor: HEX.dk1, dataLabelFontFace: "+mn-lt",
      showValAxisTitle: true, valAxisTitle: "높이 오차의 이론 하한 (µm)", showCatAxisTitle: true, catAxisTitle: "파장 (nm)", valAxisMinVal: 0, valAxisMaxVal: 12, valAxisMajorUnit: 2,
      barGapWidthPct: 60, altText: `${name}. 파장별 스펙클 이론 하한`, ...AXIS,
    });
    caption(s, name, "스펙클이 만드는 높이 오차의 이론 하한(조리개 f/4, 계산). f/8로 조이면 2배가 됨", cx + 0.25, BT + ch - 1.05, cw - 0.5, 0.95);
    source(s, "스펙클 식: Häusler · Willomitzer (arXiv 2112.05113). 사례: Lafirenza 2023, Rana 2025, Faes 2014. 같은 PLA에서의 파장 비교 논문은 못 찾음");
  }

  // ── 8. 선 두께와 팬각 ─────────────────────────────────────
  {
    const s = tabSlide(1, "선정 기준 ③ 레이저 · 선의 모양", "선 두께와 팬각", 8);
    const lw = 5.5, h = BB - BT;
    card(s, MX, BT, lw, h, "팬각 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "팬각: 선이 시야를 넉넉히 덮어야 함");
    placeFig(s, fig.fan, MX + 0.3, BT + 0.65, lw - 0.6, { alt: "레이저를 70 mm 거리에 둘 때 팬각 30도와 20도의 선 길이와 카메라 시야 비교" });
    tx(s, "밝기는 중앙 = 1 기준 (가운데가 밝은 가우시안 선)", { x: MX + 0.3, y: BT + h - 0.62, w: lw - 0.6, h: 0.45, fontSize: 13, color: C.accent5, valign: "middle" });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2;
    const name = nextFig();
    card(s, cx, BT, cw, h, name);
    dotHead(s, cx + 0.3, BT + 0.18, cw - 0.6, "선 두께: 초점을 벗어날 때의 변화");
    // 가우시안 빔 식(450 nm, 밝기 13.5 % 폭)으로 계산한 값
    const mm = ["0", "1", "2", "3", "4", "5", "6", "7", "8"];
    s.addChart(pres.charts.LINE, [
      { name: "허리 30 µm", labels: mm, values: [30, 35.6, 48.6, 64.6, 82.1, 100.1, 118.5, 137.0, 155.7] },
      { name: "허리 60 µm", labels: mm, values: [60, 60.8, 63.0, 66.5, 71.1, 76.7, 83.0, 89.8, 97.1] },
      { name: "허리 80 µm", labels: mm, values: [80, 80.3, 81.3, 82.8, 85.0, 87.7, 90.8, 94.4, 98.4] },
      { name: "화소 3칸", labels: mm, values: mm.map(() => 47) },
      { name: "화소 7칸", labels: mm, values: mm.map(() => 110) },
    ], {
      x: cx + 0.15, y: BT + 0.6, w: cw - 0.3, h: h - 1.55, chartColors: [HEX.accent4, HEX.dk2, HEX.accent1, "A3ADB3", "A3ADB3"],
      lineSize: 2.5, lineDataSymbol: "none",
      showLegend: true, legendPos: "b", showValAxisTitle: true, valAxisTitle: "선 두께 (µm)", showCatAxisTitle: true, catAxisTitle: "초점에서 벗어난 거리 (mm)",
      valAxisMinVal: 0, valAxisMaxVal: 160, valAxisMajorUnit: 40, altText: `${name}. 초점에서 벗어난 거리에 따른 선 두께`, ...AXIS,
    });
    caption(s, name, "허리 30 µm 선은 4~5 mm만 벗어나도 셋 중 가장 굵어짐. 점선 사이(화소 3~7칸)가 읽기 좋은 폭 (450 nm, 계산)", cx + 0.3, BT + h - 0.9, cw - 0.6, 0.78);
    source(s, "선 길이 = 2 × 거리 × tan(팬각 ÷ 2). 선 두께는 가우시안 빔 식으로 계산. 시야 끝 밝기는 후보 전수 조사 보고서의 계산값");
  }

  // ── 9. 카메라 선정 기준 ───────────────────────────────────
  {
    const s = tabSlide(1, "선정 기준 ④ 카메라", "카메라 선정 기준", 11);
    const items = [
      [fig.shutter, "글로벌 셔터", true, "모든 화소를 동시에 찍음.\n롤링 셔터는 움직이는\n장면이 기울어짐", "롤링 셔터는 움직이는 물체가 기울어져 찍히고 글로벌 셔터는 그대로 찍힘"],
      [fig.mono, "흑백 센서", true, "컬러 센서는 파란빛을 받는\n화소가 4칸 중 1칸뿐이라\n해상도와 감도가 떨어짐", "컬러 센서는 파란 화소가 네 칸 중 한 칸이고 흑백 센서는 모든 칸이 빛을 받음"],
      [fig.trig, "외부 트리거 입력", false, "프린터 신호에 맞춰 찍어야\n사진마다 헤드 위치를\n정확히 알 수 있음", "프린터가 보내는 신호마다 사진을 한 장씩 찍는 시간 그림"],
      [fig.mount, "가볍고 열에 강함", false, "헤드에 실려 움직임.\n렌즈 빼고 30 g 이하,\n주변 45~50 °C에서 동작", "움직이는 프린터 헤드에 실린 작은 카메라와 뜨거운 노즐"],
    ];
    const gap = 0.2, w = (CW - 3 * gap) / 4, h = BB - BT;
    items.forEach(([f, t, must, d, alt], i) => {
      const x = MX + i * (w + gap);
      card(s, x, BT, w, h, t);
      const fh = placeFig(s, f, x + 0.2, BT + 0.2, w - 0.4, { alt, minPt: 11 });
      const ty = BT + 0.2 + fh + 0.15;
      tx(s, t, { x: x + 0.25, y: ty, w: w - (must ? 1.2 : 0.5), h: 0.4, fontSize: 16, bold: true, color: C.text2, valign: "middle" });
      if (must) pill(s, "필수", x + w - 0.95, ty + 0.05, 0.7, 0.3, { fontSize: 12 });
      tx(s, d, { x: x + 0.25, y: ty + 0.55, w: w - 0.5, h: h - (ty - BT) - 0.7, fontSize: 14 });
    });
    source(s, "카메라 청사진 B4 2.1절(글로벌 셔터, 모노크롬, 하드웨어 트리거), 프린터 · 펌웨어 선정 문서. 무게와 온도는 헤드 장착을 고려한 기준");
  }

  // ── 10. 카메라 요구 사양 ──────────────────────────────────
  {
    const s = tabSlide(1, "선정 기준 ⑤ 카메라 · 요구 사양", "카메라 요구 사양", 12);
    placeFig(s, fig.nums, MX, BT + 0.1, CW, { alt: "카메라 요구 사양 계산 흐름: 공간, 시간, 밝기 세 줄", rename: { "선이 흐리게 찍힌다": "선이 흐리게 찍힘", "찍는 동안 움직여도 되는 거리": "찍는 동안 움직이는 거리" } });
    source(s, "M54 구성 문서(시야 20.2 mm, 스캔 2.4 mm/s, 간격 20 µm), 카메라 청사진 B4 2.3절 · 6.2절(시뮬레이션). 노출 상한은 계산");
  }

  // ── 11. 레이저 후보 ───────────────────────────────────────
  pres.addSection({ title: TABS[2] });
  {
    const s = tabSlide(2, "후보 조사 ① 레이저", "레이저 후보", 9);
    const fh = placeFig(s, fig.verdict, MX, BT - 0.05, CW, { alt: "조사한 823개 중 적합 0, 조건부 82, 미판정 16, 부적합 725" });
    table(s, MX, BT + fh + 0.1, CW, [2.6, 1.2, 2.3, 2.0, 1.55, 1.4, 1.083],
      ["대표 후보", "파장", "출력 · 등급", "선 두께 · 초점", "무게 · 온도", "도착 가격 (원)", "판단"], [
        [{ name: "FLEXPOINT MVpico" }, ["o", "450 nm"], ["t", "1 mW, 서류 미공개"], ["o", "약 81 µm, 조정"], ["o", "10 g, 50 °C"], ["q", "미상 (견적)"], { tag: "1순위", pick: true }],
        [{ name: "FLEXPOINT FP-L" }, ["o", "450 nm"], ["t", "1 mW 미만, 미상"], ["t", "자료 없음, 고정"], ["o", "16 g, 50 °C"], ["q", "미상 (견적)"], { tag: "예비" }],
        [{ name: "Edmund 450 nm 조합" }, ["o", "450 nm"], ["t", "1 mW, 결합 뒤 미상"], ["x", "자료 없음"], ["t", "미상, 50 °C"], ["x", "66만~71만"], { tag: "한도 밖", bad: true }],
        [{ name: "Quarton VLM-520-56" }, ["t", "520 nm"], ["o", "Class 1M 문서"], ["t", "1 mm 미만 보증"], ["o", "17 g, 60 °C"], ["o", "14만~19만"], { tag: "예산 안", pick: true }],
        [{ name: "Picotronic LH650" }, ["x", "650 nm"], ["o", "Class 2 표기"], ["o", "100 µm 미만"], ["o", "10 g, 60 °C"], ["x", "약 42만"], { tag: "한도 밖", bad: true }],
        [{ name: "이름 없는 450 nm 모듈" }, ["o", "450 nm"], ["x", "문서 없음"], ["x", "자료 없음"], ["q", "미상"], ["o", "3만~7만"], { tag: "제외", bad: true }],
      ], { name: "레이저 후보 표", pick: [0, 3], rowH: 0.47 });
    tx(s, [{ text: "● ", options: { bold: true, color: C.accent3 } }, { text: "충족   " }, { text: "▲ ", options: { bold: true, color: AMBER } }, { text: "일부 충족 또는 확인 필요   " }, { text: "✕ ", options: { bold: true, color: C.accent4 } }, { text: "미충족   " }, { text: "? ", options: { bold: true, color: C.accent5 } }, { text: "자료 없음" }],
      { x: MX, y: 6.36, w: CW, h: 0.3, fontSize: 12.5, color: C.accent5, valign: "middle" });
    source(s, "후보 전수 조사(2026-11-04, 823행). 사양은 제조사 표기, 가격은 11-04 관측값으로 계산. MVpico의 선 두께와 무게는 데이터시트로 계산");
  }

  // ── 12. 카메라 후보 ───────────────────────────────────────
  {
    const s = tabSlide(2, "후보 조사 ② 카메라", "카메라 후보", 13);
    const sh = 0.95;
    card(s, MX, BT, CW, sh, "기존 가정 정정");
    tx(s, [{ text: "기존 가정 정정  ", options: { bold: true, color: C.accent4 } }, { text: "OV9281 USB 카메라는 초당 120장이 압축 영상뿐이고, 압축하지 않으면 초당 10장임. Raspberry Pi 공식 글로벌 셔터 카메라는 컬러 전용임" }],
      { x: MX + 0.25, y: BT, w: CW - 4.4, h: sh, fontSize: 14, valign: "middle" });
    placeFig(s, fig.usb, MX + CW - 3.85, BT + 0.14, 3.6, { alt: "압축 없는 초당 120장에는 123 MB/s가 필요하지만 USB 2.0 상한은 60 MB/s", minPt: 10.5 });
    table(s, MX, BT + sh + 0.15, CW, [3.35, 2.55, 1.6, 1.95, 1.65, 1.033],
      ["대표 후보 (모두 흑백, 글로벌 셔터)", "초당 120장 (비압축)", "트리거 입력", "무게 · 연결", "가격", "판단"], [
        [{ name: "Innomaker CAM-MIPI9281RAW-V2", sub: "OV9281 · 화소 3 µm · 보드형" }, ["o", "10 bit, 720줄에서 137장"], ["o", "절연 3.3~5 V"], ["t", "4 g, Pi 전용"], ["t", "6.7만 원 + Pi"], { tag: "안 B", pick: true }],
        [{ name: "Innomaker CAM-IMX296Mono-GS", sub: "IMX296 · 화소 3.45 µm · 보드형" }, ["t", "532줄 이하 (계산)"], ["o", "절연 3.3~5 V"], ["t", "무게 미상, Pi 전용"], ["t", "8.8만 원, 품절"], { tag: "예비" }],
        [{ name: "Basler dart daA1440-220um", sub: "IMX273 · 화소 3.45 µm · USB3" }, ["o", "전체 화면 227장"], ["t", "3.3 V만"], ["o", "15 g 미만, USB3"], ["x", "41만~50만 원"], { tag: "한도 밖", bad: true }],
        [{ name: "FLIR Firefly S FFY-U3-16S2M", sub: "IMX296 · 화소 3.45 µm · USB3" }, ["t", "약 500줄 이하 (계산)"], ["o", "2.6~24 V"], ["o", "20 g, USB3"], ["t", "약 36만 원"], { tag: "안 A", pick: true }],
        [{ name: "Allied Vision Alvium 1800 U-158m", sub: "IMX273 · 화소 3.45 µm · USB3" }, ["o", "전체 화면 131장, 12 bit"], ["o", "2.0~5.5 V"], ["t", "45~65 g, USB3"], ["x", "58만~62만 원"], { tag: "한도 밖", bad: true }],
        [{ name: "FLIR Blackfly S BFS-U3-16S2M", sub: "IMX273 · 화소 3.45 µm · USB3" }, ["o", "전체 화면 226장"], ["o", "광절연 입력"], ["t", "36 g, USB3"], ["x", "약 57만 원"], { tag: "한도 밖", bad: true }],
      ], { name: "카메라 후보 표", pick: [0, 3], rowH: 0.52 });
    source(s, "카메라 조사 노트(2026-11-25). 보드형은 디바이스마트 가격, 산업용은 DigiKey 한국 표시가에 부가세를 더한 계산. 줄 수 한계는 계산값");
  }

  // 제품 카드: 이름표 + 제품 이름 + 실제 크기 그림 + 항목
  const product = (s, x, y, w, h, tag, name, f, alt, items, o = {}) => {
    card(s, x, y, w, h, name);
    const pw = o.pw ?? 0.85;
    pill(s, tag, x + 0.25, y + 0.2, pw, 0.32, o.tagFill ? { fill: { color: o.tagFill } } : {});
    tx(s, name, { x: x + 0.25 + pw + 0.15, y: y + 0.16, w: w - pw - 0.65, h: 0.4, fontSize: 16, bold: true, color: C.text2, valign: "middle" });
    const fw = o.fw ?? w - 0.7;
    const fh = placeFig(s, f, x + 0.3, y + 0.68, fw, { alt, minPt: o.minPt ?? 10.5 });
    tx(s, bullets(items, { gap: 4 }), { x: x + 0.3, y: y + 0.78 + fh, w: w - 0.6, h: h - 0.9 - fh, fontSize: o.fs ?? 14 });
  };

  // ── 13. 레이저 제안 ───────────────────────────────────────
  pres.addSection({ title: TABS[3] });
  {
    const s = tabSlide(3, "제안 ① 레이저", "레이저 제안", 10);
    const gap = 0.2, w = (CW - gap) / 2, h = 2.9;
    product(s, MX, BT, w, h, "1순위", "FLEXPOINT MVpico 450 nm · 1 mW · 30°", fig.mv, "MVpico 모듈과 100원 동전의 실제 크기 비교", [
      "고른 밝기의 선, 직선도 ±0.1 %, 온도에 따른 방향 변화 10 µrad/K 이하",
      "초점을 조정할 수 있어 거리 60~80 mm에 맞출 수 있음",
      ["남은 확인: ", "가격, 등급 서류, 단품 판매 여부"],
    ], { fw: 5.3, minPt: 9.5 });
    product(s, MX + w + gap, BT, w, h, "예산을 넘을 때", "Quarton VLM-520-56 LPO-D30-F10", fig.quarton, "Quarton 모듈과 100원 동전의 실제 크기 비교", [
      "약 14만~19만 원, 국내 재고, Class 1M 문서 있음",
      ["쓰임: ", "0.2 mm 판정용(추론). 선 두께는 받은 뒤 직접 잼"],
      ["한계: ", "선 두께 보증이 약하고 초점이 100 mm 고정"],
    ], { fw: 5.3, minPt: 9.5, pw: 1.45, tagFill: C.accent2 });
    // 구매 순서: 세 단계와 한도 밖 후보
    const fy = BT + h + 0.2, fh = 1.05, aw = 0.3, bw = (CW - 3 * aw - 0.3) / 4;
    const boxes = [
      ["견적과 등급 서류 요청", "LASER COMPONENTS, 비용 0원\n답을 기다리는 기한 2주"],
      ["예산 안이면 MVpico", "레이저 몫 약 27만~38만 원\n(카메라 구성에 따라 다름)"],
      ["넘으면 Quarton", "520 nm 초록, 국내 재고\n약 14만~19만 원"],
    ];
    boxes.forEach(([t, d], i) => {
      const x = MX + i * (bw + aw + 0.1);
      card(s, x, fy, bw, fh, t);
      numDot(s, i + 1, x + 0.18, fy + 0.14, 0.32);
      tx(s, t, { x: x + 0.6, y: fy + 0.1, w: bw - 0.7, h: 0.38, fontSize: 14, bold: true, color: C.text2, valign: "middle" });
      tx(s, d, { x: x + 0.2, y: fy + 0.5, w: bw - 0.3, h: 0.5, fontSize: 12, color: C.accent5 });
      if (i < 2) arrow(s, x + bw + 0.05, fy + fh / 2 - 0.13, aw, 0.26);
    });
    {
      const x = MX + 3 * (bw + aw + 0.1);
      card(s, x, fy, bw, fh, "한도 밖");
      tx(s, "한도 밖이라 제외", { x: x + 0.2, y: fy + 0.1, w: bw - 0.3, h: 0.38, fontSize: 14, bold: true, color: C.accent4, valign: "middle" });
      tx(s, "Edmund 조합 66만~71만 원\nLH650 약 42만 원", { x: x + 0.2, y: fy + 0.5, w: bw - 0.3, h: 0.5, fontSize: 12, color: C.accent5 });
    }
    strip(s, "구매 전 확인", "학교 안전 담당과 먼저 상의함. 제조사는 빔 출구 100 mm 안쪽에 눈이 닿지 않게 하라고 요구함", { y: fy + fh + 0.15, h: 0.45, warn: true, fs: 13.5 });
    source(s, "FLEXPOINT MVpico 데이터시트(2025), Quarton 매뉴얼, 후보 전수 조사(2026-11-04). 한국 레이저 규정 원문은 아직 확인하지 못함");
  }

  // ── 14. 카메라 두 안 ──────────────────────────────────────
  {
    const s = tabSlide(3, "제안 ② 카메라", "카메라 두 안", 14);
    const gap = 0.2, w = (CW - gap) / 2, h = 3.5;
    product(s, MX, BT, w, h, "안 A", "FLIR Firefly S를 PC에 연결", fig.firefly, "FLIR Firefly S 카메라와 100원 동전의 실제 크기 비교", [
      ["카메라 쪽 약 44만 원", " (본체 35.9만, 렌즈 4.3만, 케이블 약 4만), 재고 있음"],
      "산업용이라 문서가 충실하고, 85 °C까지 견딤",
      ["걸리는 점: ", "약 400~500줄만 읽어야 초당 120장(계산), 프린터 옆에 PC 필요"],
    ], { fw: 5.0, fs: 13, minPt: 9.5 });
    product(s, MX + w + gap, BT, w, h, "안 B", "OV9281 보드 + Raspberry Pi 구입", fig.board, "Innomaker OV9281 보드와 100원 동전의 실제 크기 비교", [
      ["카메라 쪽 약 33만~36만 원", " (보드 6.7만, 렌즈 4.3만, Raspberry Pi 22만~25만)"],
      "지금 설계(화소 3 µm, 시야 20 mm) 그대로, 10 bit로 초당 137장",
      ["걸리는 점: ", "초당 120장을 빠짐없이 저장한 근거 없음, 케이블 연장, 리눅스 설정"],
    ], { fw: 5.0, fs: 13, minPt: 9.5 });
    const ty = BT + h + 0.18, th = BB - ty, tw = (CW - 2 * gap) / 3;
    [
      ["레이저에 남는 돈", "안 A 약 27만 원, 안 B 약 36만~38만 원. Quarton(14만~19만 원)은 두 안 모두 가능"],
      ["한도 밖: Basler dart", "본체와 렌즈가 54만~64만 원. 사면 레이저에 7만~17만 원만 남음"],
      ["두 안 공통", "M12 8 mm 렌즈 사용. 안 A는 거리를 40~45 mm로 줄여 화소당 14~16 µm에 맞춤 (계산)"],
    ].forEach(([t, d], i) => {
      const x = MX + i * (tw + gap);
      card(s, x, ty, tw, th, t);
      tx(s, t, { x: x + 0.22, y: ty + 0.1, w: tw - 0.4, h: 0.34, fontSize: 14, bold: true, color: i === 1 ? C.accent4 : C.accent3, valign: "middle" });
      tx(s, d, { x: x + 0.22, y: ty + 0.46, w: tw - 0.4, h: th - 0.52, fontSize: 12, color: C.text1 });
    });
    source(s, "FLIR 사양 · 프레임률 표, Innomaker 설명서와 README, DigiKey 한국 · 디바이스마트 · 엘레파츠 가격(2026-11-25, 부가세 포함 계산)");
  }

  // ── 15. 한도 안의 두 구성 ─────────────────────────────────
  {
    const s = tabSlide(3, "제안 ③ 예산과 다음 할 일", "한도 120만 원 안의 두 구성", 15);
    const lw = 7.5, h = BB - BT;
    const name = nextFig();
    card(s, MX, BT, lw, h, name);
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "측정 장비 예산 한도 120만 원 (프린터 본체 제외, 고정)");
    const cats = ["안 B: OV9281 보드 + Raspberry Pi", "안 A: Firefly S를 PC에 연결"]; // 가로 막대는 아래에서 위로 쌓임
    s.addChart(pres.charts.BAR, [
      { name: "기준물 · 개조", labels: cats, values: [33.9, 33.9] },
      { name: "카메라 쪽", labels: cats, values: [34.4, 44.2] },
      { name: "거치대 · 배선", labels: cats, values: [15, 15] },
      { name: "레이저에 남는 돈", labels: cats, values: [36.7, 26.9] },
    ], {
      x: MX + 0.15, y: BT + 0.62, w: lw - 0.3, h: h - 1.6, barDir: "bar", barGrouping: "stacked", chartColors: ["8A949A", HEX.accent3, HEX.accent2, HEX.dk2],
      showValue: true, dataLabelPosition: "ctr", dataLabelFormatCode: "0", dataLabelFontSize: 13, dataLabelColor: "FFFFFF", dataLabelFontFace: "+mn-lt",
      showLegend: true, legendPos: "b", showValAxisTitle: true, valAxisTitle: "만 원 (부가세 포함)", valAxisMinVal: 0, valAxisMaxVal: 120, valAxisMajorUnit: 20,
      barGapWidthPct: 55, altText: `${name}. 한도 120만 원 안의 두 구성`, ...AXIS,
    });
    caption(s, name, "한도 120만 원의 배분. 안 B의 카메라 쪽은 33만~36만 원, 레이저 몫은 36만~38만 원. Quarton(14만~19만 원)은 두 안 모두 가능", MX + 0.3, BT + h - 0.92, lw - 0.6, 0.8);
    const rx = MX + lw + 0.2, rw = CW - lw - 0.2;
    card(s, rx, BT, rw, h - 0.95, "다음 할 일");
    steps(s, rx + 0.3, BT + 0.22, rw - 0.6, [
      ["학교 안전 담당 확인", "등급별 요구 사항과 수입 부품 인증"],
      ["MVpico 견적과 등급 서류 요청", "LASER COMPONENTS에 문의, 기한 2주"],
      ["카메라 구성 결정과 구매", "안 A 또는 안 B, 렌즈와 케이블 포함"],
      ["카메라부터 직접 확인", "초당 120장, 트리거, 헤드 위 케이블, 온도"],
      ["견적 결과로 레이저 결정", "남는 돈 안이면 MVpico, 넘으면 Quarton"],
    ], { gap: 0.72, fs: 12.5 });
    strip(s, "오늘 정할 것", "카메라를 PC에 연결할지(안 A),\nRaspberry Pi를 살지(안 B)", { x: rx, w: rw, y: BT + h - 0.8, h: 0.8, warn: true, fs: 13 });
    source(s, "기준물 30.65만 + 개조 3.25만 원(프린터 · 펌웨어 선정 문서), 거치대 15만 원은 추정. 카메라 값은 2026-11-25 관측값. MVpico 가격은 미상");
  }

  // ── 16. 마무리 ────────────────────────────────────────────
  pres.addSection({ title: SEC9 });
  {
    const s = newSlide("CLOSING", SEC9);
    s.addText("감사합니다", { placeholder: "title" });
    s.addText("레이저 삼각측량 센서의\n레이저와 카메라 선정", { placeholder: "desc" });
    tx(s, "제안 요약", { x: 7.3, y: 1.5, w: 5, h: 0.4, fontSize: 18, bold: true, color: C.text2, valign: "middle" });
    [
      [ic.laser, "레이저", "예산 안이면 MVpico, 넘으면 Quarton"],
      [ic.pc, "카메라 안 A", "FLIR Firefly S를 PC에 연결"],
      [ic.chip, "카메라 안 B", "OV9281 보드 + Raspberry Pi"],
      [ic.check, "오늘 정할 것", "카메라 구성 (안 A 또는 안 B)"],
    ].forEach(([img, k, v], i) => {
      const y = 2.15 + i * 0.95;
      iconCircle(s, 7.3, y + 0.06, 0.6, img, C.accent3, k);
      tx(s, k, { x: 8.15, y, w: 4.7, h: 0.34, fontSize: 14.5, bold: true, color: C.accent3, valign: "middle" });
      tx(s, v, { x: 8.15, y: y + 0.36, w: 4.85, h: 0.38, fontSize: 17, bold: true, color: C.text1, valign: "middle" });
    });
    s.addNotes("제안을 다시 정리하면, 레이저는 견적이 예산 안이면 MVpico, 넘으면 Quarton입니다. 카메라는 PC에 연결하는 안 A와 Raspberry Pi를 사는 안 B 중에서 오늘 정했으면 합니다.");
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  await keepKoreanWords(OUT);
  await dashSeries(OUT, ["화소 3칸", "화소 7칸"]);
  console.log("written", OUT, "slides", slideNo, "figures", figNo);
}

main().catch((e) => { console.error(e); process.exit(1); });
