// 레이저 삼각측량 센서의 레이저와 카메라 선정 발표자료(PPT) 생성.
// 사용: NODE_PATH=<node_modules> SKILL_DIR=<pptx 스킬 경로> HTML=<HTML 발표자료> OUT=<pptx 경로> node build_deck.js
// 틀(색, 탭, 주소창, 카드, 출처 줄)은 식품재료학 3조 발표자료의 build_deck.js와 같다.
// 순서(본인 2026-11-26): 삼각측량 방식 → 레이저 조건(상세) → 카메라 조건(상세) → 추천(짧게) → 부록(후보 비교표).
// 그림은 HTML 발표자료의 SVG와 figs_extra.js의 SVG를 쓴다. 도형은 PNG로, 글자는 글상자로 옮긴다.
const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const { applyTheme } = require(path.join(process.env.SKILL_DIR, "scripts", "apply_theme.js"));
const { slideSvgs, convert } = require("./figures.js");
const EXTRA = require("./figs_extra.js");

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

  // HTML 발표자료에서 그림과 발표 노트를 가져온다. 키는 HTML의 장 번호.
  const SVG = slideSvgs(HTML);
  const fig = {};
  const want = { tri: [3, 0], pipe: [4, 0], line: [5, 0], spec: [7, 0], fan: [8, 0], verdict: [9, 0],
    shutter: [11, 0], mono: [11, 1], trig: [11, 2], mount: [11, 3], usb: [13, 0] };
  for (const [k, [n, i]] of Object.entries(want)) {
    if (!SVG[n] || !SVG[n][i]) throw new Error(`그림 없음: ${k} (${n}장 ${i}번째)`);
    fig[k] = await convert(SVG[n][i]);
  }
  for (const [k, svg] of Object.entries(EXTRA)) fig[k] = await convert(svg);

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
      tx(s, t, { x: cx + 0.25, y: cy + 0.14, w: cw - 0.5, h: 0.36, fontSize: 15, bold: true, color: o.warn === i ? C.accent4 : C.accent3, valign: "middle" });
      let top = 0.54;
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

  // ── 1. 표지 ───────────────────────────────────────────────
  pres.addSection({ title: SEC0 });
  {
    const s = newSlide("COVER", SEC0);
    s.addText("레이저 삼각측량 센서의\n레이저와 카메라 선정", { placeholder: "title" });
    s.addText("Selecting the Laser and Camera for a Laser Triangulation Sensor", { placeholder: "english" });
    s.addText(AUTHOR, { placeholder: "authors" });
    s.addImage({ path: IMG("logo_cau_white.png"), x: W - 0.85 - LOGO_W, y: 0.62, w: LOGO_W, h: LOGO_W * 975 / 1175, altText: "중앙대학교 로고" });
    s.addNotes("지난번에는 프린터와 펌웨어를 정했습니다. 오늘은 그 위에 달 측정 장치를 다룹니다. 먼저 삼각측량 방식이 무엇인지 설명하고, 이 방식에 맞는 레이저와 카메라의 조건을 하나씩 짚은 다음, 끝에 추천을 짧게 말씀드리겠습니다.");
  }

  // ── 2. 목차 ───────────────────────────────────────────────
  {
    const s = page(-1, SEC0, "목차", "목차", "순서는 삼각측량 방식, 레이저 조건, 카메라 조건, 추천입니다. 오늘 발표의 대부분은 가운데 두 부분, 곧 조건을 설명하는 데 씁니다.");
    const items = [
      ["삼각측량 방식", "원리 · 보는 각도 · 사진에서 높이 지도까지 · 오차의 원인"],
      ["레이저 조건", "파장 · 출력과 등급 · 선 두께 · 팬각 · 안정성"],
      ["카메라 조건", "화소와 시야 · 속도와 노출 · 밝기 단계 · 트리거 · 렌즈"],
      ["추천", "추천 구성 · 예산과 다음 할 일"],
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
  }

  // ══ 삼각측량 방식 ═════════════════════════════════════════
  pres.addSection({ title: TABS[0] });
  // ── 3. 원리 ──
  {
    const s = tab(0, "삼각측량 방식 ① 원리", "레이저 삼각측량의 원리", "원리는 삼각형 하나입니다. 레이저를 위에서 똑바로 쏘고 카메라는 30도 비스듬히 봅니다. 표면이 높아지면 카메라 사진 속에서 레이저 선이 옆으로 밀립니다. 각도와 배율을 알고 있으니 밀린 화소 수를 높이로 바꿀 수 있습니다. 우리 구성에서는 화소 한 칸이 높이 31.6 µm에 해당합니다.");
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
  // ── 4. 보는 각도 ──
  {
    const s = tab(0, "삼각측량 방식 ② 보는 각도", "보는 각도와 높이 분해능", "레이저와 카메라 사이의 각도가 이 방식의 성격을 정합니다. 각도를 키우면 같은 높이 차이에도 선이 더 많이 밀려서 높이를 잘게 읽습니다. 대신 벽이나 홈 옆에서는 카메라 시선이 가려서 바닥을 못 보는 곳이 늘어납니다. 그래서 둘 사이의 균형으로 30도를 기준안으로 잡았습니다.");
    const lw = 6.1, h = BB - BT;
    card(s, MX, BT, lw, h, "가림 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "각도를 키우면 가려지는 곳이 늘어남");
    placeFig(s, fig.angle, MX + 0.35, BT + 0.7, lw - 0.7, { alt: "홈이 있는 시편을 30도로 보면 바닥이 보이고 50도로 보면 벽에 가리는 그림" });
    tx(s, "깊이 h인 홈의 바닥은 폭 w가 h × tan θ보다 넓을 때만 보임", { x: MX + 0.3, y: BT + h - 0.75, w: lw - 0.6, h: 0.6, fontSize: 14, valign: "middle" });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, name = nextFig();
    card(s, cx, BT, cw, h, name);
    dotHead(s, cx + 0.3, BT + 0.18, cw - 0.6, "각도가 클수록 높이를 잘게 읽음");
    barChart(s, name, cx + 0.15, BT + 0.6, cw - 0.3, h - 1.75, ["20°", "30°", "40°"], [46.2, 31.6, 24.6], ["8CCFBF", HEX.accent3, "8CCFBF"],
      { series: "화소 한 칸의 높이", yTitle: "화소 한 칸의 높이 (µm)", xTitle: "레이저와 카메라 사이의 각도 θ", max: 60, unit: 20, gapPct: 90 });
    caption(s, name, "각도가 클수록 잘게 읽지만, 홈 바닥이 보이는 최소 폭도 0.36 h, 0.58 h, 0.84 h로 커짐. 기준안은 30° (계산)", cx + 0.3, BT + h - 1.05, cw - 0.6, 0.95);
    source(s, "삼각측량 원리 문서 B1 (δz = p ÷ (M · sin θ)), 광학 배치 문서 B2 (가림 조건, 기준안 30°). 값은 M54 구성으로 계산");
  }
  // ── 5. 사진에서 높이 지도까지 ──
  {
    const s = tab(0, "삼각측량 방식 ③ 사진에서 높이 지도까지", "사진 한 장에서 높이 지도까지", "사진 한 장은 선 한 줄입니다. 열마다 밝기의 중심을 찾으면 화소 한 칸보다 훨씬 잘게, 대략 10분의 1 칸까지 위치를 알 수 있습니다. 헤드를 20 µm씩 옮기며 이 과정을 반복하면 층 전체의 높이 지도가 됩니다. 허용 오차 0.2 mm를 가리려면 높이 오차를 약 20 µm 안으로 잡아야 합니다.");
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
  // ── 6. 오차의 원인 ──
  {
    const s = tab(0, "삼각측량 방식 ④ 오차의 원인", "높이 오차의 원인", "이 장이 조건으로 넘어가는 다리입니다. 높이 오차를 만드는 원인을 레이저 쪽과 카메라 쪽으로 나눴습니다. 레이저는 선 자체의 품질을 정하고, 카메라는 그 선을 얼마나 잘게, 흔들림 없이, 제때 찍느냐를 정합니다. 이어지는 조건은 모두 이 여덟 가지에서 나옵니다.");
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
    const fx = MX + cw + 0.2, fh = fig.line.vh * (fw / fig.line.vw);
    placeFig(s, fig.line, fx, BT + (h - fh) / 2, fw, { alt: "이상적인 레이저 선과 얼룩지고 두꺼운 실제 레이저 선의 비교" });
    col(fx + fw + 0.2, "카메라가 정하는 것", 5, [
      ["화소 한 칸의 크기", "센서 화소와 렌즈 배율이\n최소 눈금을 정함"],
      ["움직임 번짐", "움직이며 찍으므로\n셔터 방식과 노출 시간이 중요함"],
      ["촬영 시점", "사진마다 헤드 위치를 알도록\n프린터와 박자를 맞춤"],
      ["밝기의 단계와 감도", "어두운 재료에서도\n선의 중심을 읽을 수 있어야 함"],
    ]);
    source(s, "레이저 조사 보고서(2026-11-03), 카메라 청사진 B4, M54 구성 문서. 헤드 흔들림과 열은 층마다 기준면을 다시 재서 보정");
  }

  // ══ 레이저 조건 ═══════════════════════════════════════════
  pres.addSection({ title: TABS[1] });
  // ── 7. 한눈에 ──
  {
    const s = tab(1, "레이저 조건 ① 한눈에", "레이저 조건 여섯 가지", "레이저 조건은 여섯 가지입니다. 위의 세 가지, 곧 파장과 선 두께와 팬각이 측정 품질을 직접 정하고, 아래 세 가지는 헤드에 달아 안전하게 쓰기 위한 조건입니다. 이어지는 다섯 장에서 하나씩 설명하겠습니다.");
    const items = [
      [ic.wave, "파장", "450 nm (교체 후보 405 nm)", "짧을수록 스펙클과 번짐이 줄고,\n450 nm는 눈으로 맞출 수 있음"],
      [ic.shield, "출력과 안전 등급", "0.9 mW 이하, Class 2", "신호는 계산상 충분함.\n등급은 제조사 분류 서류로 확인"],
      [ic.thick, "선 두께와 초점", "초점에서 60~80 µm", "사진에서 화소 3~7칸 폭이어야\n선의 중심을 잘 읽음"],
      [ic.fan, "팬각 (선이 퍼지는 각도)", "약 30°", "70 mm 거리에서\n시야 20 mm를 덮고 끝까지 밝음"],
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
  // ── 8. 파장 ──
  {
    const s = tab(1, "레이저 조건 ② 파장", "레이저 파장", "먼저 파장입니다. 스펙클이 만드는 오차의 이론 하한은 파장에 비례해서, 빨강보다 파랑이 약 1.4배 유리합니다. 405 nm는 조금 더 유리하지만 눈에 잘 보이지 않고 흰 PLA에서 형광이 생길 수 있어 필터가 꼭 필요합니다. 그 이득이 11 %뿐이라 다루기 쉬운 450 nm를 기준안으로 잡았습니다. 같은 PLA에서 파장을 직접 비교한 논문은 찾지 못했다는 점은 말씀드립니다.");
    const lw = 8.1;
    placeFig(s, fig.spec, MX, BT - 0.05, lw, { alt: "가시광 스펙트럼 위의 후보 파장 405, 450, 520, 650 nm" });
    table(s, MX, BT + 1.15, lw, [1.7, 1.6, 1.6, 1.6, 1.6], ["", "405 nm 보라", "450 nm 파랑", "520 nm 초록", "650 nm 빨강"], [
      ["스펙클 (450 = 1)", "0.90", "1.00", "1.16", "1.44"],
      ["눈으로 맞추기", "잘 안 보임", "보임", "보임", "보임"],
      ["걸리는 점", "흰 PLA 형광,\n필터 필수", "FDM 사례를\n찾지 못함", "파랑보다\n스펙클이 큼", "스펙클 최대,\n더 깊이 번짐"],
      ["쓰인 곳", "FDM 연구용\n산업 센서", "산업용 일부", "산업용 일부", "저가 자작"],
      ["판단", { tag: "교체 후보" }, { tag: "기준안", pick: true }, { tag: "시험용" }, { tag: "비상 대안" }],
    ], { name: "파장 비교 표" });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, ch = BB - BT, name = nextFig();
    card(s, cx, BT, cw, ch, name);
    barChart(s, name, cx + 0.15, BT + 0.12, cw - 0.3, ch - 1.2, ["405", "450", "520", "650"], [6.4, 7.2, 8.3, 10.3], ["8CCFBF", HEX.accent3, "8CCFBF", "8CCFBF"],
      { series: "스펙클 이론 하한", yTitle: "높이 오차의 이론 하한 (µm)", xTitle: "파장 (nm)", max: 12, unit: 2, gapPct: 60 });
    caption(s, name, "스펙클이 만드는 높이 오차의 이론 하한(조리개 f/4, 계산). f/8로 조이면 2배가 됨", cx + 0.25, BT + ch - 1.05, cw - 0.5, 0.95);
    source(s, "스펙클 식: Häusler · Willomitzer (arXiv 2112.05113). 사례: Lafirenza 2023, Rana 2025, Faes 2014. 같은 PLA에서의 파장 비교 논문은 못 찾음");
  }
  // ── 9. 출력과 안전 등급 ──
  {
    const s = tab(1, "레이저 조건 ③ 출력과 안전 등급", "출력과 안전 등급", "출력은 세면 좋을 것 같지만, 눈의 안전 때문에 등급이 한도를 정합니다. 눈에 보이는 레이저는 1 mW까지가 Class 2로, 눈을 피하는 반응으로 보호되는 수준입니다. 계산해 보면 1 mW로도 신호는 충분합니다. 그래서 출력 편차를 감안해 0.9 mW 이하를 조건으로 잡았습니다. 연구 장비들은 4.8 mW에서 80 mW를 썼다는 점, 한국 규정 원문은 아직 확인하지 못했다는 점은 말씀드립니다.");
    const th = 2.5;
    card(s, MX, BT, CW, th, "출력 눈금");
    dotHead(s, MX + 0.3, BT + 0.18, CW - 0.6, "레이저 등급과 출력 (눈에 보이는 연속광 기준)");
    placeFig(s, fig.klass, MX + 0.3, BT + 0.68, CW - 0.6, { alt: "레이저 출력 눈금 위의 등급 구간. Class 2는 1 mW까지이고 우리 조건은 0.9 mW 이하" });
    infoCards(s, MX, BT + th + 0.2, CW, BB - BT - th - 0.2, [
      ["1 mW로 충분한가", "밝은 PLA는 약 1 ms, 검은 PLA는 약 10 ms 노출이면 밝기가 가득 참 (f/8, 계산). 선 중심은 밝기의 20~30 %면 읽으므로 검은 PLA도 2~3 ms면 됨"],
      ["왜 0.9 mW 이하인가", "Class 2의 한도가 1 mW임. 제품 출력이 ±5 % 달라져도 한도를 넘지 않도록 0.9 mW 이하로 주문함"],
      ["등급을 지키려면", "등급은 제조사의 분류 서류로 확인함. 초점을 바꾸면 등급이 달라질 수 있고, 빔 출구 100 mm 안쪽은 눈이 닿지 않게 막음"],
    ], { dir: "row", fs: 13.5 });
    source(s, "IEC 60825-1 요약(Seibersdorf 백서), ICNIRP 2013, FLEXPOINT 매뉴얼, 레이저 조사 보고서의 노출 계산. 한국 규정 원문은 미확인");
  }
  // ── 10. 선 두께와 초점 ──
  {
    const s = tab(1, "레이저 조건 ④ 선 두께와 초점", "선 두께와 초점", "선 두께입니다. 직관과 달리 가장 가는 선이 가장 좋지 않습니다. 선이 사진에서 화소 한두 칸뿐이면 중심이 화소에 달라붙고, 서너 칸에서 일곱 칸 사이일 때 중심을 가장 잘게 읽습니다. 그리고 허리가 가는 선일수록 초점을 벗어날 때 빠르게 굵어집니다. 그래서 허리를 60에서 80 µm로 잡는 것이 조건입니다.");
    const lw = 5.5, h = BB - BT;
    card(s, MX, BT, lw, h, "화소 수 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "사진에서 화소 3~7칸 폭이 알맞음");
    const fh = placeFig(s, fig.widthpx, MX + 0.3, BT + 0.68, lw - 0.6, { alt: "레이저 선이 화소 1~2칸, 3~7칸, 7칸 초과에 걸칠 때의 밝기 분포", maxPt: 13 });
    tx(s, bullets([
      "화소 한 칸이 표면 16 µm이므로\n3~7칸은 약 47~110 µm",
      "가장 가는 곳(허리)을 60~80 µm로,\n초점은 거리 60~80 mm에",
      "허리가 가늘수록 초점을 벗어날 때\n더 빨리 굵어짐",
    ], { gap: 5 }), { x: MX + 0.3, y: BT + 0.85 + fh, w: lw - 0.6, h: h - 0.95 - fh, fontSize: 14 });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, name = nextFig();
    card(s, cx, BT, cw, h, name);
    dotHead(s, cx + 0.3, BT + 0.18, cw - 0.6, "초점을 벗어날 때의 선 두께");
    const mm = ["0", "1", "2", "3", "4", "5", "6", "7", "8"];
    s.addChart(pres.charts.LINE, [
      { name: "허리 30 µm", labels: mm, values: [30, 35.6, 48.6, 64.6, 82.1, 100.1, 118.5, 137.0, 155.7] },
      { name: "허리 60 µm", labels: mm, values: [60, 60.8, 63.0, 66.5, 71.1, 76.7, 83.0, 89.8, 97.1] },
      { name: "허리 80 µm", labels: mm, values: [80, 80.3, 81.3, 82.8, 85.0, 87.7, 90.8, 94.4, 98.4] },
      { name: "화소 3칸", labels: mm, values: mm.map(() => 47) },
      { name: "화소 7칸", labels: mm, values: mm.map(() => 110) },
    ], {
      x: cx + 0.15, y: BT + 0.6, w: cw - 0.3, h: h - 1.55, chartColors: [HEX.accent4, HEX.dk2, HEX.accent1, "A3ADB3", "A3ADB3"],
      lineSize: 2.5, lineDataSymbol: "none", showLegend: true, legendPos: "b",
      showValAxisTitle: true, valAxisTitle: "선 두께 (µm)", showCatAxisTitle: true, catAxisTitle: "초점에서 벗어난 거리 (mm)",
      valAxisMinVal: 0, valAxisMaxVal: 160, valAxisMajorUnit: 40, altText: `${name}. 초점에서 벗어난 거리에 따른 선 두께`, ...AXIS,
    });
    caption(s, name, "허리 30 µm 선은 4~5 mm만 벗어나도 셋 중 가장 굵어짐. 점선 사이(화소 3~7칸)가 읽기 좋은 폭 (450 nm, 계산)", cx + 0.3, BT + h - 0.9, cw - 0.6, 0.78);
    source(s, "선 두께 3~7칸 기준: BLUEPRINT B6. 선 두께는 가우시안 빔 식으로 계산(450 nm, 밝기가 13.5 %로 떨어지는 폭). 화소 한 칸 = 15.8 µm");
  }
  // ── 11. 팬각과 밝기 균일도 ──
  {
    const s = tab(1, "레이저 조건 ⑤ 팬각", "팬각과 밝기의 고르기", "팬각은 선이 부채꼴로 퍼지는 각도입니다. 레이저를 70 mm 높이에 두면 30도짜리는 선 길이가 37.5 mm라 카메라 시야 20 mm를 넉넉히 덮습니다. 오른쪽은 선을 따라 본 밝기입니다. 값싼 선 레이저는 가운데가 밝고 끝이 어두운데, 30도면 시야 끝에서도 0.8이 남습니다. 시야가 좁아서 선을 고르게 펴 주는 비싼 렌즈는 꼭 필요하지 않다는 것이 조사 결과입니다.");
    const lw = 5.5, h = BB - BT;
    card(s, MX, BT, lw, h, "팬각 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "선이 시야를 넉넉히 덮어야 함");
    placeFig(s, fig.fan, MX + 0.3, BT + 0.65, lw - 0.6, { alt: "레이저를 70 mm 거리에 둘 때 팬각 30도와 20도의 선 길이와 카메라 시야 비교" });
    tx(s, "선 길이 = 2 × 거리 × tan(팬각 ÷ 2)", { x: MX + 0.3, y: BT + h - 0.62, w: lw - 0.6, h: 0.45, fontSize: 13, color: C.accent5, valign: "middle" });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, name = nextFig();
    card(s, cx, BT, cw, h, name);
    dotHead(s, cx + 0.3, BT + 0.18, cw - 0.6, "선을 따라 본 밝기");
    const xs = ["-15", "-10", "-5", "0", "5", "10", "15"];
    const half30 = [0.64, 0.82, 0.95, 1], half20 = [0.36, 0.63, 0.89, 1];
    const mirror = (a) => [...a, ...a.slice(0, -1).reverse()];
    s.addChart(pres.charts.LINE, [
      { name: "팬각 30°", labels: xs, values: mirror(half30) },
      { name: "팬각 20°", labels: xs, values: mirror(half20) },
      { name: "고르게 편 선", labels: xs, values: xs.map(() => 1) },
    ], {
      x: cx + 0.15, y: BT + 0.6, w: cw - 0.3, h: h - 1.75, chartColors: [HEX.dk2, HEX.accent4, "A3ADB3"],
      lineSize: 2.5, lineDataSymbol: "none", showLegend: true, legendPos: "b",
      showValAxisTitle: true, valAxisTitle: "밝기 (가운데 = 1)", showCatAxisTitle: true, catAxisTitle: "선의 가운데에서 떨어진 거리 (mm)",
      valAxisMinVal: 0, valAxisMaxVal: 1.2, valAxisMajorUnit: 0.2, valAxisLabelFormatCode: "0.0", altText: `${name}. 선을 따라 본 밝기`, ...AXIS,
    });
    caption(s, name, "시야 끝(±10 mm)의 밝기는 30°에서 약 0.8, 20°에서 약 0.6. 시야가 20 mm로 좁아 선을 고르게 펴는 렌즈(Powell)는 꼭 필요하지 않음 (70 mm 거리, 계산)", cx + 0.3, BT + h - 1.1, cw - 0.6, 1.0);
    source(s, "레이저 조사 보고서(2026-11-03): 시야 20 mm에서는 Powell 렌즈가 필수 아님. 밝기는 가운데가 밝은 선(가우시안)으로 계산");
  }
  // ── 12. 곧기 · 온도 안정성 · 장착 ──
  {
    const s = tab(1, "레이저 조건 ⑥ 곧기 · 온도 · 장착", "곧기, 온도 안정성, 장착", "남은 세 가지입니다. 선이 조금이라도 휘어 있으면 그만큼 높이가 틀어지므로 직선도 사양이 있어야 합니다. 그리고 온도가 변하면 빔 방향이 미세하게 틀어져 선이 옆으로 움직이는데, 제품에 따라 1도에 높이 1 µm에서 6 µm까지 차이가 납니다. 마지막으로 헤드에 실리니 가볍고, 프린터 신호로 켜고 끌 수 있어야 합니다.");
    const lw = 5.6, h = BB - BT;
    card(s, MX, BT, lw, h, "온도와 선 위치 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "온도가 변하면 선이 움직임");
    placeFig(s, fig.point, MX + 0.35, BT + 0.75, lw - 0.7, { alt: "온도가 1도 변하면 빔 방향이 틀어져 70 mm 아래의 선이 옆으로 움직이는 그림" });
    tx(s, "선이 옆으로 움직이면, 비스듬히 보는 카메라는\n그만큼을 높이 변화로 읽음", { x: MX + 0.3, y: BT + h - 0.85, w: lw - 0.6, h: 0.7, fontSize: 13.5, color: C.accent5, valign: "middle" });
    infoCards(s, MX + lw + 0.2, BT, CW - lw - 0.2, h, [
      ["선의 곧기 (직선도)", "선이 0.1 % 휘면 평면 하나로 보정했을 때 약 23 µm가 남음 (계산). 직선도 사양이 있는 제품을 고르고, 휜 모양까지 교정으로 보정함"],
      ["온도 안정성", "방향 변화가 10 µrad/°C면 높이 약 1.2 µm/°C, 50 µrad/°C면 약 6 µm/°C (계산). 층마다 기준면을 다시 재서 보정함"],
      ["장착과 제어", "20 g 이하, 50 °C에서 동작. 프린터 핀으로는 켜고 끄기만 하고 밝기는 노출로 맞춤. 제어선이 끊기면 꺼지는 제품이어야 함"],
    ]);
    source(s, "레이저 조사 보고서(2026-11-03), 후보 전수 조사(11-04)의 제조사 사양과 계산. FLEXPOINT 데이터시트(직선도, 방향 안정성)");
  }

  // ══ 카메라 조건 ═══════════════════════════════════════════
  pres.addSection({ title: TABS[2] });
  // ── 13. 한눈에 ──
  {
    const s = tab(2, "카메라 조건 ① 한눈에", "카메라 조건 네 가지", "카메라 조건은 크게 네 가지입니다. 헤드가 움직이는 동안 찍으므로 모든 화소를 같은 순간에 찍는 글로벌 셔터여야 하고, 파란 레이저를 모든 화소가 받도록 흑백 센서여야 합니다. 프린터 신호에 맞춰 찍을 수 있어야 하고, 헤드에 실리니 가볍고 열에 견뎌야 합니다. 이어서 숫자로 정해지는 조건을 다섯 장에 걸쳐 설명하겠습니다.");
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
  // ── 14. 화소와 시야 ──
  {
    const s = tab(2, "카메라 조건 ② 화소와 시야", "화소와 시야", "센서의 화소가 표면을 재는 눈금이 됩니다. 시야 20 mm를 가로 1280 화소로 나누면 화소 한 칸이 표면에서 16 µm이고, 높이로는 31.6 µm입니다. 그래서 가로 1280에서 1920 화소, 화소 크기 2.5에서 3.45 µm가 조건입니다. 화소가 3.45 µm인 센서는 지금 배치에서는 눈금이 18 µm로 커지므로 거리를 조금 줄여야 합니다.");
    const lw = 7.5, h = BB - BT;
    card(s, MX, BT, lw, h, "센서와 시야 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "센서의 화소가 표면의 눈금이 됨");
    placeFig(s, fig.space, MX + 0.3, BT + 0.68, lw - 0.6, { alt: "센서 1280 × 800 화소가 렌즈 배율 0.19를 거쳐 표면 20.2 × 12.6 mm를 보는 그림" });
    tx(s, "시야 20 mm ÷ 가로 1280 화소 = 화소 한 칸 16 µm", { x: MX + 0.3, y: BT + h - 0.58, w: lw - 0.6, h: 0.42, fontSize: 14, valign: "middle" });
    infoCards(s, MX + lw + 0.2, BT, CW - lw - 0.2, h, [
      ["가로 화소 수", "시야 20 mm를 화소당 14~16 µm로 나누는 수", "1280~1920 화소"],
      ["화소 크기", "작을수록 잘게 보지만 받는 빛이 줄어듦", "2.5~3.45 µm"],
      ["화소가 3.45 µm인 센서라면", "지금 배치에서는 화소당 약 18 µm가 되므로 거리를 줄이거나 10 mm 렌즈를 씀 (계산)", "거리를 40~45 mm로"],
    ], { fs: 13 });
    source(s, "M54 구성 문서, 카메라 청사진 B4(해상도와 화소 크기 기준), 카메라 조사 노트(2026-11-25)의 계산");
  }
  // ── 15. 속도와 노출 ──
  {
    const s = tab(2, "카메라 조건 ③ 속도와 노출", "속도와 노출", "다음은 시간입니다. 초속 2.4 mm로 훑으면서 20 µm마다 한 장을 찍으려면 초당 120장이 필요합니다. 찍는 동안 헤드가 간격의 4분의 1 넘게 움직이지 않게 하려면 노출은 약 2 ms 이하여야 합니다. 오른쪽은 읽는 줄 수입니다. 높이 8 mm 범위에서 선은 약 253줄 안에서만 움직이므로, 필요한 줄만 읽으면 느린 센서도 초당 120장을 냅니다.");
    const lw = 7.5, h = BB - BT;
    card(s, MX, BT, lw, h, "시간 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "초당 120장, 노출은 약 2 ms 이하");
    const fh = placeFig(s, fig.time, MX + 0.3, BT + 0.65, lw - 0.6, { alt: "8.3 ms마다 사진 한 장을 찍고 그중 2 ms만 노출하는 시간 그림" });
    tx(s, bullets([
      "훑는 속도 2.4 mm/s ÷ 줄 간격 20 µm = 초당 120장",
      "찍는 동안 헤드가 간격의 1/4(5 µm) 넘게 움직이지 않게 함",
      "노출과 밝기는 직접 정함 (자동 노출을 끔)",
    ], { gap: 5 }), { x: MX + 0.3, y: BT + 0.8 + fh, w: lw - 0.6, h: h - 0.9 - fh, fontSize: 14 });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2;
    card(s, cx, BT, cw, h, "읽는 줄 수 그림");
    dotHead(s, cx + 0.3, BT + 0.18, cw - 0.6, "필요한 줄만 읽으면 더 빠름");
    const rh = placeFig(s, fig.roi, cx + 0.25, BT + 0.62, cw - 0.5, { alt: "센서 800줄 가운데 레이저 선이 움직이는 약 253줄만 읽는 그림" });
    tx(s, bullets([
      "OV9281: 800줄 115장,\n720줄 137장 (10 bit)",
      "IMX296: 전체 60장, 약 500줄\n이하면 120장 (계산)",
    ], { gap: 4 }), { x: cx + 0.25, y: BT + 0.72 + rh, w: cw - 0.5, h: h - 0.8 - rh, fontSize: 13 });
    source(s, "M54 구성 문서, 카메라 청사진 B4 2.3절(노출 중 이동은 간격의 1/4 이하, 필요한 줄 수), Innomaker README, FLIR 프레임률 표");
  }
  // ── 16. 밝기 단계와 감도 ──
  {
    const s = tab(2, "카메라 조건 ④ 밝기 단계", "밝기 단계와 감도", "셋째는 밝기입니다. 검은 재료에서는 레이저 선이 흐리게 찍힙니다. 밝기가 최대의 5 %밖에 안 되는 선을 8 bit로 기록하면 13단계뿐이지만 12 bit면 205단계입니다. 시뮬레이션에서 선 중심 오차가 0.048 화소에서 0.035 화소로 줄었습니다. 그래서 압축하지 않은 10에서 12 bit 출력이 조건입니다.");
    const lw = 6.0, h = 3.95;
    card(s, MX, BT, lw, h, "밝기 단계 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "어두운 선일수록 밝기 단계가 중요함");
    placeFig(s, fig.bits, MX + 0.3, BT + 0.7, lw - 0.6, { alt: "어두운 레이저 선을 8 bit는 13단계, 12 bit는 205단계로 기록하는 그림" });
    tx(s, "밝기가 최대의 5 %인 어두운 선을 기록할 때의 단계 수 (계산)", { x: MX + 0.3, y: BT + h - 0.55, w: lw - 0.6, h: 0.4, fontSize: 13, color: C.accent5, valign: "middle" });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2, name = nextFig();
    card(s, cx, BT, cw, h, name);
    barChart(s, name, cx + 0.15, BT + 0.15, cw - 0.3, h - 1.05, ["8 bit", "12 bit"], [0.048, 0.035], ["8CCFBF", HEX.accent3],
      { series: "선 중심 오차", yTitle: "선 중심 오차 (화소)", xTitle: "기록하는 밝기 단계", max: 0.06, unit: 0.02, fmt: "0.000", gapPct: 120 });
    caption(s, name, "밝기가 최대의 5 %일 때 선 중심 오차 (시뮬레이션)", cx + 0.3, BT + h - 0.8, cw - 0.6, 0.65);
    strip(s, "조건", "압축하지 않은 10~12 bit 출력, 노출과 밝기는 수동 설정. 450 nm 감도 수치는 제조사가 공개하지 않아 곡선으로 확인함", { y: BT + h + 0.2, h: BB - BT - h - 0.2, fs: 14 });
    source(s, "카메라 청사진 B4 6.2절(비트 깊이 시뮬레이션), 카메라 조사 노트(2026-11-25, EMVA 1288 자료)");
  }
  // ── 17. 트리거와 전송량 ──
  {
    const s = tab(2, "카메라 조건 ⑤ 트리거와 연결", "트리거와 전송량", "넷째는 프린터와 박자를 맞추는 것과 영상을 보내는 길입니다. 프린터가 20 µm마다 신호를 보내고 카메라는 신호 하나에 한 장을 찍어야 사진마다 헤드 위치를 압니다. 그리고 압축하지 않은 영상을 초당 120장 보내려면 123 MB/s가 필요한데 USB 2.0의 상한은 60 MB/s입니다. 지금까지 가정했던 USB 카메라를 쓸 수 없는 이유가 이것입니다.");
    const lw = 5.6, h = BB - BT;
    card(s, MX, BT, lw, h, "트리거 그림");
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "프린터 신호에 맞춰 찍기 (외부 트리거)");
    const fh = placeFig(s, fig.trig, MX + 0.6, BT + 0.7, lw - 1.2, { alt: "프린터가 보내는 신호마다 사진을 한 장씩 찍는 시간 그림", maxPt: 13 });
    tx(s, bullets([
      "신호 하나에 사진 한 장을 찍어\n사진마다 헤드 위치를 앎",
      "프린터 핀은 3.3 V이므로\n그 전압을 받는 입력이어야 함",
    ], { gap: 5 }), { x: MX + 0.3, y: BT + 0.85 + fh, w: lw - 0.6, h: h - 0.95 - fh, fontSize: 14 });
    const cx = MX + lw + 0.2, cw = CW - lw - 0.2;
    card(s, cx, BT, cw, h, "전송량 그림");
    dotHead(s, cx + 0.3, BT + 0.18, cw - 0.6, "압축 없이 보내려면 USB3나 카메라 전용 단자");
    const uh = placeFig(s, fig.usb, cx + 0.4, BT + 0.8, 4.6, { alt: "압축 없는 초당 120장에는 123 MB/s가 필요하지만 USB 2.0 상한은 60 MB/s", minPt: 11 });
    table(s, cx + 0.25, BT + 1.1 + uh, cw - 0.5, [1.9, 1.75, 2.183], ["연결", "보낼 수 있는 양", "판단"], [
      ["USB 2.0", "60 MB/s (상한)", ["x", "123 MB/s에 부족"]],
      ["USB 3.0", "5 Gbit/s (명목)", ["o", "산업용 카메라"]],
      ["카메라 전용 단자", "초당 137장 확인", ["o", "Raspberry Pi 필요"]],
    ], { name: "연결 방식 표", rowH: 0.5 });
    source(s, "카메라 조사 노트(2026-11-25): USB 2.0 계산, Basler 제품 문서(USB 3.0), Innomaker README(10 bit 1280 × 720에서 초당 137장)");
  }
  // ── 18. 렌즈와 조리개 ──
  {
    const s = tab(2, "카메라 조건 ⑥ 렌즈와 조리개", "렌즈와 조리개", "마지막은 렌즈입니다. 조리개는 맞바꿈이 있습니다. 조리개를 조이면 초점이 맞는 깊이는 늘어나지만 스펙클이 만드는 오차가 커집니다. f/4에서 7 µm이던 이론 하한이 f/11에서는 20 µm로, 목표 오차 전체와 같아집니다. 그래서 조리개는 계산만으로 정하지 않고 받은 뒤 시험으로 정하려 합니다.");
    const lw = 6.3, h = BB - BT, name = nextFig();
    card(s, MX, BT, lw, h, name);
    dotHead(s, MX + 0.3, BT + 0.18, lw - 0.6, "조리개를 조이면 스펙클이 커짐");
    barChart(s, name, MX + 0.15, BT + 0.6, lw - 0.3, h - 1.65, ["f/4", "f/5.6", "f/8", "f/11"], [7.2, 10.0, 14.3, 19.7], ["8CCFBF", "8CCFBF", "8CCFBF", "8CCFBF"],
      { series: "스펙클 이론 하한", yTitle: "높이 오차의 이론 하한 (µm)", xTitle: "조리개 값", max: 24, unit: 4, gapPct: 70 });
    caption(s, name, "조리개별 스펙클 이론 하한(450 nm, 계산). 조이면 초점이 맞는 깊이는 늘지만 f/11에서는 목표 오차 20 µm에 닿음", MX + 0.3, BT + h - 0.95, lw - 0.6, 0.85);
    infoCards(s, MX + lw + 0.2, BT, CW - lw - 0.2, h, [
      ["렌즈", "초점거리 8 mm, 배율 0.19, 거리 약 50 mm. 바꿔 끼울 수 있는 M12 또는 C 마운트"],
      ["조리개", "f/4면 스펙클 약 7 µm, f/8이면 약 14 µm (계산). 초점이 맞는 깊이와 맞바꾸는 값이라 시험으로 정함"],
      ["왜곡과 필터", "왜곡은 교정으로 보정하고, 교정 뒤에는 초점과 조리개를 고정함. 450 nm는 필터 없이 시작해 시험 뒤 정함"],
    ]);
    source(s, "M54 구성 문서, 렌즈 청사진 B5, 레이저 조사 보고서(2026-11-03)의 스펙클 · 필터 계산. 스펙클 식: Häusler · Willomitzer");
  }

  // ══ 추천 ══════════════════════════════════════════════════
  pres.addSection({ title: TABS[3] });
  // ── 19. 추천 구성 ──
  {
    const s = tab(3, "추천 ① 구성", "추천 구성", "추천은 짧게 말씀드립니다. 레이저는 조건에 가장 가까운 FLEXPOINT MVpico 450 nm가 1순위인데 가격을 몰라서, 견적이 예산 안이면 사고 넘으면 Quarton 녹색 레이저로 갑니다. 카메라는 한도 120만 원 안에서 두 안이 있습니다. PC에 바로 연결하는 FLIR Firefly S와, Raspberry Pi를 사서 붙이는 OV9281 보드입니다. 후보 비교표는 부록에 있습니다.");
    const gap = 0.2, w = (CW - 2 * gap) / 3, h = 3.3;
    [
      [ic.laser, "레이저", "FLEXPOINT MVpico\n450 nm · 1 mW · 30°", ["견적이 레이저 몫(약 27만~38만 원) 안일 때 구매", "넘으면 Quarton VLM-520-56\n(520 nm, 14만~19만 원)"]],
      [ic.pc, "카메라 안 A", "FLIR Firefly S를\nPC에 연결", ["카메라 쪽 약 44만 원, 재고 있음", "약 400~500줄만 읽어야\n초당 120장 (계산)"]],
      [ic.chip, "카메라 안 B", "OV9281 보드 +\nRaspberry Pi 구입", ["카메라 쪽 약 33만~36만 원", "초당 120장 저장과 케이블은\n받은 뒤 검증 필요"]],
    ].forEach(([img, k, name, items], i) => {
      const x = MX + i * (w + gap);
      card(s, x, BT, w, h, k);
      iconCircle(s, x + 0.3, BT + 0.3, 0.7, img, C.accent3, k);
      tx(s, k, { x: x + 1.2, y: BT + 0.24, w: w - 1.4, h: 0.34, fontSize: 14, bold: true, color: C.accent3, valign: "middle" });
      tx(s, name, { x: x + 1.2, y: BT + 0.58, w: w - 1.4, h: 0.72, fontSize: 16, bold: true, color: C.text2, valign: "middle" });
      tx(s, bullets(items, { gap: 6 }), { x: x + 0.3, y: BT + 1.55, w: w - 0.6, h: h - 1.65, fontSize: 14 });
    });
    strip(s, "한도 밖", "Basler dart(카메라), Edmund 450 nm 조합과 Picotronic LH650(레이저)은 한도 120만 원 안에서 함께 살 수 없음", { y: BT + h + 0.2, h: 0.55, warn: true, fs: 14 });
    strip(s, "구매 전 확인", "학교 안전 담당과 먼저 상의함. 제조사는 빔 출구 100 mm 안쪽에 눈이 닿지 않게 하라고 요구함", { y: BT + h + 0.9, h: 0.55, warn: true, fs: 14 });
    source(s, "후보 전수 조사(2026-11-04), 카메라 조사 노트(11-25). 가격은 관측일 기준의 계산값이고 MVpico 가격은 미상. 비교표는 부록");
  }
  // ── 20. 예산과 다음 할 일 ──
  {
    const s = tab(3, "추천 ② 예산과 다음 할 일", "예산과 다음 할 일", "한도 120만 원에서 기준물과 거치대를 빼면 카메라와 레이저에 약 71만 원을 쓸 수 있습니다. 안 A는 카메라에 44만 원을 쓰고 레이저에 27만 원이 남고, 안 B는 레이저에 36만 원에서 38만 원이 남습니다. 견적을 먼저 요청하고, 오늘 카메라 구성을 정한 뒤, 견적 결과로 레이저를 정하겠습니다.");
    const lw = 7.5, h = BB - BT, name = nextFig();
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

  // ── 21. 마무리 ────────────────────────────────────────────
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
      [ic.check, "오늘 정할 것", "카메라 구성 (안 A 또는 안 B)"],
    ].forEach(([img, k, v], i) => {
      const y = 2.15 + i * 0.95;
      iconCircle(s, 7.3, y + 0.06, 0.6, img, C.accent3, k);
      tx(s, k, { x: 8.15, y, w: 4.7, h: 0.34, fontSize: 14.5, bold: true, color: C.accent3, valign: "middle" });
      tx(s, v, { x: 8.15, y: y + 0.36, w: 4.85, h: 0.38, fontSize: 17, bold: true, color: C.text1, valign: "middle" });
    });
    s.addNotes("정리하면, 레이저는 견적이 예산 안이면 MVpico, 넘으면 Quarton입니다. 카메라는 PC에 연결하는 안 A와 Raspberry Pi를 사는 안 B 중에서 오늘 정했으면 합니다. 뒤에는 후보 비교표를 부록으로 붙였습니다.");
  }

  // ══ 부록: 후보 비교표 ═════════════════════════════════════
  const SECA = "부록";
  pres.addSection({ title: SECA });
  {
    const s = page(-1, SECA, "부록 ① 레이저 후보 비교", "레이저 후보 비교", "질문이 나오면 보여 드릴 표입니다. 제조사와 판매처 여섯 갈래에서 823개 품목을 조사했고, 조건을 전부 채운 제품은 없었습니다. 표는 그중 대표 여섯 개입니다.");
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
    tx(s, LEGEND_MARKS, { x: MX, y: 6.36, w: CW, h: 0.3, fontSize: 12.5, color: C.accent5, valign: "middle" });
    source(s, "후보 전수 조사(2026-11-04, 823행). 사양은 제조사 표기, 가격은 11-04 관측값으로 계산. MVpico의 선 두께와 무게는 데이터시트로 계산");
  }
  {
    const s = page(-1, SECA, "부록 ② 카메라 후보 비교", "카메라 후보 비교", "카메라 후보 비교표입니다. 모두 흑백, 글로벌 셔터입니다. 색칠한 두 줄이 한도 안에 들어오는 안 A와 안 B입니다.");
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

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  await keepKoreanWords(OUT);
  await dashSeries(OUT, ["화소 3칸", "화소 7칸", "고르게 편 선"]);
  console.log("written", OUT, "slides", slideNo, "figures", figNo);
}

main().catch((e) => { console.error(e); process.exit(1); });
