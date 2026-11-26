// PPT에만 쓰는 그림(HTML 발표자료에 없는 것). 색 변수와 글자 규칙은 HTML의 그림과 같다.
// 글자는 figures.js의 convert가 빼내 슬라이드의 글상자로 옮긴다.

// 보는 각도와 가림: 30°로 보면 홈 바닥이 보이고, 50°로 보면 벽에 가린다.
const angle = `<svg viewBox="0 0 520 300">
  <rect x="20" y="190" width="400" height="80" rx="3" fill="var(--part)"/>
  <rect x="150" y="190" width="80" height="60" fill="var(--card)"/>
  <rect x="166" y="6" width="28" height="24" rx="4" fill="var(--body)"/>
  <line x1="180" y1="30" x2="180" y2="250" stroke="var(--beam)" stroke-width="4"/>
  <circle cx="180" cy="250" r="6" fill="var(--beam)"/>
  <line x1="180" y1="250" x2="275" y2="85" stroke="var(--accent)" stroke-width="2.5"/>
  <g transform="translate(286,64) rotate(30)"><rect x="-16" y="-22" width="32" height="34" rx="4" fill="var(--body)"/><rect x="-9" y="12" width="18" height="10" rx="2" fill="var(--metal)"/></g>
  <line x1="377" y1="85" x2="252" y2="190" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="7 5"/>
  <line x1="252" y1="190" x2="180" y2="250" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="2 5" opacity=".6"/>
  <path d="M245 183 l14 14 M259 183 l-14 14" stroke="var(--bad)" stroke-width="3" stroke-linecap="round"/>
  <g transform="translate(392,66) rotate(50)"><rect x="-16" y="-22" width="32" height="34" rx="4" fill="var(--metal)"/><rect x="-9" y="12" width="18" height="10" rx="2" fill="var(--line)"/></g>
  <g stroke="var(--ink)" stroke-width="1.5"><line x1="134" y1="190" x2="134" y2="250"/><line x1="128" y1="190" x2="140" y2="190"/><line x1="128" y1="250" x2="140" y2="250"/>
    <line x1="150" y1="282" x2="230" y2="282"/><line x1="150" y1="276" x2="150" y2="288"/><line x1="230" y1="276" x2="230" y2="288"/></g>
  <text x="156" y="24" font-size="15" text-anchor="end">레이저</text>
  <text x="124" y="226" font-size="15" text-anchor="end">깊이 h</text>
  <text x="240" y="288" font-size="15">폭 w</text>
  <line x1="318" y1="140" x2="344" y2="140" stroke="var(--accent)" stroke-width="2.5"/>
  <text x="352" y="145" font-size="15" font-weight="700">30°: 바닥이 보임</text>
  <line x1="318" y1="166" x2="344" y2="166" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="7 5"/>
  <text x="352" y="171" font-size="15" font-weight="700">50°: 벽에 가림</text>
</svg>`;

// 레이저 출력 눈금(로그): 등급 구간과 우리 조건.
const klass = `<svg viewBox="0 0 1040 150">
  <rect x="40" y="70" width="383" height="34" fill="var(--ok-soft)"/>
  <rect x="425" y="70" width="132" height="34" fill="var(--warn-soft)"/>
  <rect x="559" y="70" width="382" height="34" fill="var(--bad-soft)"/>
  <rect x="943" y="70" width="57" height="34" fill="var(--bad)"/>
  <g font-size="15" font-weight="700" text-anchor="middle">
    <text x="232" y="92">Class 2 이하 (1 mW까지)</text>
    <text x="491" y="92">3R (5 mW)</text>
    <text x="750" y="92">3B (500 mW까지, 직접 보면 위험)</text>
    <text x="971" y="92" class="w">4</text>
  </g>
  <g stroke="var(--muted)" stroke-width="1.5"><line x1="40" y1="104" x2="40" y2="112"/><line x1="232" y1="104" x2="232" y2="112"/><line x1="424" y1="104" x2="424" y2="112"/><line x1="616" y1="104" x2="616" y2="112"/><line x1="808" y1="104" x2="808" y2="112"/><line x1="1000" y1="104" x2="1000" y2="112"/></g>
  <g font-size="14" text-anchor="middle"><text x="40" y="130" class="m">0.01</text><text x="232" y="130" class="m">0.1</text><text x="424" y="130" class="m">1</text><text x="616" y="130" class="m">10</text><text x="808" y="130" class="m">100</text><text x="990" y="130" class="m">1000 mW</text></g>
  <path d="M415 68 l-8 -12 h16 z" fill="var(--accent)"/>
  <text x="415" y="44" font-size="16" font-weight="700" text-anchor="middle" style="fill:var(--accent)">우리 조건: 0.9 mW 이하</text>
  <line x1="153" y1="56" x2="153" y2="70" stroke="var(--ink)" stroke-width="2"/>
  <text x="153" y="44" font-size="14" text-anchor="middle" class="m">오래 봐도 되는 한도 0.039 mW (파란빛)</text>
  <g stroke="var(--ink)" stroke-width="1.5"><line x1="555" y1="56" x2="789" y2="56"/><line x1="555" y1="50" x2="555" y2="62"/><line x1="789" y1="50" x2="789" y2="62"/></g>
  <text x="672" y="44" font-size="14" text-anchor="middle" class="m">FDM 연구 장비 4.8~80 mW</text>
</svg>`;

// 레이저 선이 사진에서 차지하는 화소 수.
const bars = (x0, hs) => hs.map((h, i) => `<rect x="${x0 + i * 15}" y="${112 - h}" width="13" height="${h}" rx="2" fill="var(--bar)"/>`).join("");
const widthpx = `<svg viewBox="0 0 480 172">
  <rect x="165" y="2" width="150" height="168" rx="10" fill="var(--ok-soft)"/>
  ${bars(8, [0, 0, 0, 10, 90, 22, 0, 0, 0])}${bars(173, [4, 12, 34, 66, 90, 72, 40, 16, 5])}${bars(338, [38, 48, 56, 62, 64, 62, 56, 48, 38])}
  <g stroke="var(--muted)"><line x1="6" y1="112" x2="144" y2="112"/><line x1="171" y1="112" x2="309" y2="112"/><line x1="336" y1="112" x2="474" y2="112"/></g>
  <g font-size="16" font-weight="700" text-anchor="middle"><text x="75" y="22">1~2칸</text><text x="240" y="22">3~7칸</text><text x="405" y="22">7칸 초과</text></g>
  <g font-size="14" text-anchor="middle"><text x="75" y="136" class="m">화소에 달라붙음</text><text x="240" y="136" font-weight="700">중심을 잘게 읽음</text><text x="405" y="136" class="m">정밀도가 떨어짐</text></g>
  <g font-size="13" text-anchor="middle"><text x="75" y="156" class="m">너무 가는 선</text><text x="240" y="156" class="m">알맞은 선</text><text x="405" y="156" class="m">너무 굵은 선</text></g>
</svg>`;

// 온도에 따른 빔 방향 변화: 선이 옆으로 움직이고, 그만큼 높이가 다르게 읽힌다.
const point = `<svg viewBox="0 0 480 290">
  <rect x="140" y="10" width="32" height="44" rx="5" fill="var(--body)" stroke="var(--beam)" stroke-width="2"/>
  <line x1="156" y1="54" x2="156" y2="250" stroke="var(--beam)" stroke-width="4"/>
  <line x1="156" y1="54" x2="180" y2="250" stroke="var(--bad)" stroke-width="2.5" stroke-dasharray="7 5"/>
  <rect x="90" y="250" width="250" height="12" rx="3" fill="var(--part)"/>
  <g stroke="var(--muted)" stroke-width="1.2"><line x1="112" y1="54" x2="112" y2="250"/><line x1="106" y1="54" x2="118" y2="54"/><line x1="106" y1="250" x2="118" y2="250"/></g>
  <g stroke="var(--ink)" stroke-width="1.5"><line x1="156" y1="272" x2="180" y2="272"/><line x1="156" y1="266" x2="156" y2="278"/><line x1="180" y1="266" x2="180" y2="278"/></g>
  <text x="104" y="158" font-size="15" text-anchor="end" class="m">거리 70 mm</text>
  <text x="200" y="88" font-size="16" font-weight="700">온도가 1 °C 변하면</text>
  <text x="200" y="112" font-size="15">빔 방향이 10~50 µrad 틀어짐</text>
  <text x="200" y="178" font-size="16" font-weight="700">70 mm 아래에서는</text>
  <text x="200" y="202" font-size="15">선이 0.7~3.5 µm 이동</text>
  <text x="200" y="226" font-size="15">높이로는 약 1.2~6 µm로 읽힘</text>
  <text x="190" y="284" font-size="14" class="m">선이 움직인 거리 (과장해서 그림)</text>
</svg>`;

// 센서와 시야를 같은 축척으로 그린 그림(1 mm = 18 px).
const grid = (x, y, w, h, nx, ny, stroke) => {
  let s = "";
  for (let i = 1; i < nx; i += 1) s += `<line x1="${x + (w * i) / nx}" y1="${y}" x2="${x + (w * i) / nx}" y2="${y + h}"/>`;
  for (let j = 1; j < ny; j += 1) s += `<line x1="${x}" y1="${y + (h * j) / ny}" x2="${x + w}" y2="${y + (h * j) / ny}"/>`;
  return `<g stroke="${stroke}" stroke-width="1" opacity=".6">${s}</g>`;
};
const space = `<svg viewBox="0 0 640 300">
  <path d="M109 128 L250 36 M109 171 L250 263" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="5 4" fill="none"/>
  <rect x="40" y="128" width="69" height="43" fill="var(--body)"/>${grid(40, 128, 69, 43, 8, 5, "var(--card)")}
  <ellipse cx="176" cy="150" rx="10" ry="42" fill="var(--bar)" stroke="var(--accent)" stroke-width="1.5"/>
  <rect x="250" y="36" width="364" height="227" rx="4" fill="var(--r1)" stroke="var(--accent)" stroke-width="1.5"/>${grid(250, 36, 364, 227, 16, 10, "var(--card)")}
  <text x="74" y="112" font-size="16" font-weight="700" text-anchor="middle">센서</text>
  <text x="74" y="194" font-size="14" text-anchor="middle" class="m">1280 × 800 화소</text>
  <text x="74" y="212" font-size="14" text-anchor="middle" class="m">화소 3 µm</text>
  <text x="176" y="94" font-size="14" text-anchor="middle" class="m">렌즈</text>
  <text x="176" y="214" font-size="14" text-anchor="middle" class="m">배율 0.19</text>
  <text x="264" y="60" font-size="15" font-weight="700">표면에서 한 번에 보는 넓이 (시야)</text>
  <text x="432" y="150" font-size="28" font-weight="800" text-anchor="middle">20.2 × 12.6 mm</text>
  <text x="432" y="186" font-size="16" text-anchor="middle">화소 한 칸 = 표면 16 µm</text>
  <text x="432" y="210" font-size="16" text-anchor="middle">높이로는 31.6 µm</text>
  <text x="74" y="246" font-size="13" text-anchor="middle" class="m">센서와 시야는</text>
  <text x="74" y="262" font-size="13" text-anchor="middle" class="m">같은 축척</text>
</svg>`;

// 시간: 8.3 ms마다 한 장, 그중 2 ms만 노출.
const time = `<svg viewBox="0 0 640 200">
  <line x1="40" y1="120" x2="610" y2="120" stroke="var(--muted)" stroke-width="1.5"/>
  <g fill="var(--accent)"><rect x="60" y="80" width="38" height="40" rx="3"/><rect x="220" y="80" width="38" height="40" rx="3"/><rect x="380" y="80" width="38" height="40" rx="3"/><rect x="540" y="80" width="38" height="40" rx="3"/></g>
  <g stroke="var(--ink)" stroke-width="1.5"><line x1="60" y1="44" x2="220" y2="44"/><line x1="60" y1="38" x2="60" y2="50"/><line x1="220" y1="38" x2="220" y2="50"/>
    <line x1="60" y1="162" x2="220" y2="162"/><line x1="60" y1="156" x2="60" y2="168"/><line x1="220" y1="156" x2="220" y2="168"/></g>
  <text x="140" y="32" font-size="15" font-weight="700" text-anchor="middle">헤드 20 µm 이동</text>
  <text x="106" y="96" font-size="14" font-weight="700">노출 2 ms</text>
  <text x="106" y="114" font-size="13" class="m">5 µm 이동</text>
  <g font-size="13"><text x="60" y="138" class="m">사진 1</text><text x="220" y="138" class="m">사진 2</text><text x="380" y="138" class="m">사진 3</text><text x="540" y="138" class="m">사진 4</text></g>
  <text x="140" y="186" font-size="15" font-weight="700" text-anchor="middle">8.3 ms (초당 120장)</text>
</svg>`;

// 읽는 줄 수: 높이 8 mm 범위의 선은 약 253줄 안에서만 움직인다.
const roi = `<svg viewBox="0 0 360 230">
  <rect x="40" y="26" width="280" height="175" rx="4" fill="#14161c"/>
  <rect x="40" y="86" width="280" height="55" fill="var(--accent)" opacity=".35"/>
  <rect x="40" y="86" width="280" height="55" fill="none" stroke="var(--accent)" stroke-width="2"/>
  <path d="M52 124 H180 V102 H308" fill="none" stroke="#e8f1ff" stroke-width="3" stroke-linecap="round"/>
  <text x="52" y="50" font-size="14" class="w">전체 800줄</text>
  <text x="180" y="222" font-size="15" font-weight="700" text-anchor="middle">읽는 줄: 약 253줄 (높이 8 mm 범위)</text>
</svg>`;

// 밝기 단계: 어두운 선(최대의 5 %)을 8 bit와 12 bit로 기록할 때.
const stair = (x0, hs) => hs.map((h, i) => `<rect x="${x0 + i * 22}" y="${150 - h}" width="20" height="${h}" rx="2" fill="var(--bar)"/>`).join("");
const lines = (x0, step) => {
  let s = "";
  for (let y = 150 - step; y >= 82; y -= step) s += `<line x1="${x0}" y1="${y}" x2="${x0 + 198}" y2="${y}"/>`;
  return `<g stroke="var(--line)" stroke-width="1">${s}</g>`;
};
const bits = `<svg viewBox="0 0 500 200">
  ${lines(20, 20)}${stair(20, [0, 0, 20, 40, 60, 40, 20, 0, 0])}
  ${lines(282, 4)}${stair(282, [2, 8, 22, 44, 60, 47, 25, 10, 3])}
  <g stroke="var(--muted)"><line x1="18" y1="150" x2="220" y2="150"/><line x1="280" y1="150" x2="482" y2="150"/></g>
  <g font-size="17" font-weight="700"><text x="20" y="28">8 bit</text><text x="282" y="28">12 bit</text></g>
  <g font-size="14"><text x="20" y="50" class="m">밝기 눈금이 성김</text><text x="282" y="50" class="m">밝기 눈금이 촘촘함</text></g>
  <g font-size="15" font-weight="700"><text x="20" y="178">13단계로 기록</text><text x="282" y="178">205단계로 기록</text></g>
</svg>`;

module.exports = { angle, klass, widthpx, point, space, time, roi, bits };
