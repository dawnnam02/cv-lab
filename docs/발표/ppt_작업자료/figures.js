// HTML 발표자료의 SVG 그림을 PPT용으로 바꾼다.
// 도형은 PNG로 만들고, 글자는 빼내서 슬라이드 위의 글상자로 얹을 수 있게 위치와 크기를 돌려준다.
const fs = require("fs");
const sharp = require("sharp");

// HTML의 색 변수를 PPT 테마 색으로 옮긴다. 레이저 빛만 실제 색(파랑)으로 둔다.
const PAL = {
  ink: "22313A", muted: "55636B", line: "C9CCCF", bg: "EEF0F2", card: "FFFFFF", stage: "FFFFFF",
  accent: "2B8573", "accent-soft": "E3F1EE", ok: "2B8573", "ok-soft": "DFF0EC",
  warn: "B7791F", "warn-soft": "F7EBD3", bad: "C24E36", "bad-soft": "F6E1DB",
  beam: "2F7FDB", part: "8CCFBF", metal: "A3ADB3", body: "0F4255",
  s1: "0F4255", s2: "C24E36", s3: "46AC96", bar: "8CCFBF",
  r1: "E3F1EE", r2: "B9DDD4", r3: "8CCFBF", r4: "46AC96", r5: "0F4255",
};
const TEXT_CLASS = { m: PAL.muted, w: "FFFFFF", y: "F2C96B", dim: "AEB6C5" };
// HTML에 직접 적힌 어두운 판 색은 테마의 짙은 글자색으로 맞춘다.
const FIXED = { "#14161c": "#22313A", "#ffd27a": "#F2C96B" };

const attrs = (tag) => {
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)="([^"]*)"/g)) out[m[1]] = m[2];
  return out;
};

// 한 장(section) 안의 그림을 차례대로 돌려준다. viewBox가 없는 작은 범례 조각은 뺀다.
function slideSvgs(htmlPath) {
  const html = fs.readFileSync(htmlPath, "utf8");
  const out = {};
  for (const m of html.matchAll(/<!-- (\d+) [^>]*-->\s*(<section[\s\S]*?<\/section>)/g)) {
    out[m[1]] = [...m[2].matchAll(/<svg[^>]*viewBox="[^"]*"[^>]*>[\s\S]*?<\/svg>/g)].map((x) => x[0]);
  }
  return out;
}

// 이름(data-fig)이 붙은 그림을 이름별로 돌려준다. PPT는 장 번호가 아니라 이 이름으로 그림을 찾는다.
function namedSvgs(htmlPath) {
  const html = fs.readFileSync(htmlPath, "utf8");
  const out = {};
  for (const m of html.matchAll(/<svg[^>]*data-fig="([\w-]+)"[^>]*>[\s\S]*?<\/svg>/g)) {
    if (out[m[1]]) throw new Error(`그림 이름이 겹침: ${m[1]}`);
    out[m[1]] = m[0];
  }
  return out;
}

// 발표 노트(data-notes)를 장 번호별로 돌려준다. 굵게 표시는 뺀다.
function slideNotes(htmlPath) {
  const html = fs.readFileSync(htmlPath, "utf8");
  const out = {};
  for (const m of html.matchAll(/<!-- (\d+) [^>]*-->\s*<section[^>]*data-notes="([^"]*)"/g)) {
    out[m[1]] = m[2].replace(/<\/?b>/g, "").replace(/&nbsp;/g, " ");
  }
  return out;
}

async function convert(svg, scale = 3) {
  let src = svg.replace(/var\(--([\w-]+)\)/g, (_, k) => {
    if (!PAL[k]) throw new Error(`색 변수 없음: ${k}`);
    return "#" + PAL[k];
  });
  for (const [a, b] of Object.entries(FIXED)) src = src.split(a).join(b);
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(src);
  const vw = Number(vb[1]), vh = Number(vb[2]);
  const labels = [];
  const stack = [{}];
  let body = "", skip = null, cur = null;
  for (const t of src.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)) {
    if (skip) { if (t === `</${skip}>`) skip = null; continue; }
    if (cur) {
      if (t === "</text>") { labels.push(cur); cur = null; } else cur.text += t;
      continue;
    }
    if (/^<svg/.test(t) || t === "</svg>") continue;
    if (/^<title/.test(t)) { skip = "title"; continue; }
    if (/^<g[\s>]/.test(t)) { stack.push({ ...stack[stack.length - 1], ...attrs(t) }); body += t; continue; }
    if (t === "</g>") { stack.pop(); body += t; continue; }
    if (/^<text/.test(t)) {
      const a = { ...stack[stack.length - 1], ...attrs(t) };
      if (stack[stack.length - 1].transform) throw new Error("옮겨진 묶음 안에 글자가 있음");
      const own = attrs(t);
      let color = PAL.ink;
      const cls = own.class || stack[stack.length - 1].class;
      if (cls && TEXT_CLASS[cls]) color = TEXT_CLASS[cls];
      const st = /fill:\s*#([0-9a-fA-F]{6})/.exec(own.style || "");
      if (st) color = st[1].toUpperCase();
      cur = { x: Number(a.x), y: Number(a.y), size: Number(a["font-size"]), anchor: a["text-anchor"] || "start", bold: Number(a["font-weight"] || 400) >= 600, color, text: "" };
      if (!cur.size) throw new Error("글자 크기 없음: " + t);
      continue;
    }
    body += t;
  }
  const clean = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(vw * scale)}" height="${Math.round(vh * scale)}" viewBox="0 0 ${vw} ${vh}">${body}</svg>`;
  const buf = await sharp(Buffer.from(clean)).png().toBuffer();
  for (const L of labels) L.text = L.text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
  return { png: "image/png;base64," + buf.toString("base64"), labels, vw, vh };
}

module.exports = { PAL, slideSvgs, slideNotes, namedSvgs, convert };
